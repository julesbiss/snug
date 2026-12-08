// COTEO — finds the real product (photo, name, price, direct link) for each line of the shopping list.
// Private test version: it reads the shops' public search pages. IKEA answers with clean JSON;
// Leroy Merlin and Castorama often block automated reads, in which case the app keeps its search link.

export const config = { runtime: 'edge' };
const BUILD = 'v44';   // shown by the hand check, so a stale answer from a cache or an older deploy is obvious

const fixEnc = (t) => { try { return /[\u00C2-\u00C5][\u0080-\u00BF]/.test(t) ? decodeURIComponent(escape(t)) : t; } catch { return t; } };
const json = (body, status = 200, fresh = false) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': fresh ? 'no-store, max-age=0' : 'public, max-age=3600' } });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const UA_DESK = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
// A shop's search page is often behind a bot wall that looks at the whole set of headers, not just the agent:
// a bare "user-agent + accept: text/html" is the easiest request in the world to refuse.
const pageHeaders = (ua) => ({
  'user-agent': ua,
  accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  'accept-language': 'fr-FR,fr;q=0.9,en;q=0.8',
  'cache-control': 'no-cache',
  'sec-ch-ua': '"Chromium";v="131", "Not_A Brand";v="24"',
  'sec-ch-ua-mobile': ua === UA_DESK ? '?0' : '?1',
  'sec-ch-ua-platform': ua === UA_DESK ? '"macOS"' : '"iOS"',
  'sec-fetch-dest': 'document', 'sec-fetch-mode': 'navigate', 'sec-fetch-site': 'none', 'sec-fetch-user': '?1',
  'upgrade-insecure-requests': '1',
});
/* Est-ce bien l'article de la ligne ? Une page de recherche renvoie aussi des produits voisins, des
   sponsorises et des accessoires : prendre le premier venu, c'est envoyer la personne sur autre chose
   que ce qu'elle a dans sa liste. On compare donc le nom trouve a la demande, mot a mot, et les
   chiffres — qui sont les cotes et les diametres — comptent double. En dessous du seuil, on ne propose
   pas de produit : le lien reste celui de la recherche, ce qui est honnete. */
const MATCH_MIN = 0.6;
const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/(\d+)[.,](\d)\s*cm\b/g, '$1$2 mm')   // « l.2,2 cm » est une bande de 22 mm : la decimale ne doit pas casser la cote en deux
  .replace(/[^a-z0-9]+/g, ' ')
  .replace(/(\d)(?=[a-z])/g, '$1 ').replace(/([a-z])(?=\d)/g, '$1 ')   // 4x40, 60x42x38, ep18 : des cotes collees aux lettres
  .trim();
const STOP = new Set(['de', 'du', 'la', 'le', 'les', 'un', 'une', 'en', 'et', 'a', 'au', 'aux', 'pour', 'avec', 'sur', 'par', 'x', 'mm', 'cm', 'm', 'd', 'l', 'ep', 'ref', 'lot', 'boite']);
const toks = (s) => norm(s).split(' ').filter((w) => w && !STOP.has(w));
const isNum = (w) => /^\d+$/.test(w);
// Deux cotes sont la meme a l'arrondi pres ; en dessous de 20, un chiffre est un diametre ou un calibre
// et doit tomber juste : une vis de 4 n'est pas une cheville de 6.
const near = (a, b) => (a >= 20 && b >= 20 && Math.abs(a - b) <= Math.max(1, a * .06))
  || (a >= 20 && (a * 10 === b || b * 10 === a));   // 250 x 60 annonce en cm chez l'un, en mm chez l'autre
const BRANDS = new Set(['ikea', 'castorama', 'leroy', 'merlin', 'goodhome', 'delinia', 'brico', 'depot']);
const hasWord = (N, w) => N.includes(w) || (w.length > 4 && N.some((n) => n.startsWith(w.slice(0, Math.max(4, w.length - 2)))));
function matchScore(q, name, need) {
  const Q = toks(q); if (!Q.length) return 0;
  const N = toks(name); if (!N.length) return 0;
  const set = new Set(N), nums = N.filter(isNum).map(Number);
  const qn = Q.filter(isNum).map(Number);
  /* Le premier mot de la demande dit ce qu'est l'article — panneau, vis, pied, poignee, coulisse, caisson.
     S'il manque au nom trouve, c'est un autre article, si proche que soit le reste : « panneau pin 18 mm »
     ne finit plus sur un tasseau de pin, ni « pied de meuble » sur un « plateau de table ». */
  const head = Q.find((w) => !isNum(w) && w.length >= 3 && !BRANDS.has(w));
  if (head && !hasWord(N, head)) return 0;
  /* Ce que la ligne exige (la hauteur d'un pied, la longueur d'une coulisse) doit etre ecrit dans le nom :
     un article qui ne dit pas sa taille ne peut pas etre le bon a coup sur. */
  const nn = toks(need).filter(isNum).map(Number);
  if (nn.some((v) => !nums.some((n) => n === v || near(v, n) || near(n, v)))) return 0;
  /* Les cotes identifient le produit. Si le nom en porte et qu'une cote demandee n'y est pas, ce n'est pas
     le bon article, quels que soient les mots qui collent : c'est comme ca qu'une recherche de caisson
     finit sur la porte de la meme gamme. Si le nom n'en porte aucune, on juge sur les mots seuls. */
  if (nums.length) {
    if (qn.some((v) => !nums.some((n) => n === v || near(v, n)))) return 0;
  }
  const use = nums.length ? Q : Q.filter((w) => !isNum(w));
  if (!use.length) return 0;
  let got = 0, tot = 0;
  for (const w of use) {
    const weight = isNum(w) ? 2 : 1;
    tot += weight;
    if (set.has(w)) { got += weight; continue; }
    if (isNum(w)) { got += weight * .5; continue; }              // proche : deja verifie plus haut
    const stem = w.slice(0, Math.max(4, w.length - 2));          // lamelle / lamelle-colle, panneau / panneaux
    if (w.length > 4 && N.some((n) => n.startsWith(stem))) got += weight * .75;
  }
  return got / tot;
}
// Le nom lisible d'une adresse de produit, quand la page ne donne pas de donnees structurees :
// /panneau-pin-lamelle-colle-250x60/... dit deja de quel produit il s'agit.
const nameFromUrl = (u) => {
  const parts = String(u || '').split('?')[0].split('#')[0].split('/').filter(Boolean)
    .map((x) => x.replace(/\.(html?|prd)$/i, '').replace(/[-_]+/g, ' '))
    .filter((x) => !/^https?:$/i.test(x) && !/\.(fr|com)$/i.test(x));
  // le segment qui porte le plus de mots : la reference produit, elle, n'est que des chiffres
  const best = parts.map((x) => ({ x, w: (x.match(/[a-z]{3,}/gi) || []).length })).sort((a, b) => b.w - a.w)[0];
  return best && best.w >= 2 ? best.x : '';
};

// Why a read failed, for the one-tap check at /api/products?shop=…&q=… — the app itself never shows this.
// Carried as an argument rather than kept in a module variable, so several shops can be probed at once
// without their reasons landing in each other's answer.
const noLog = () => {};

async function ikeaTry(q, want, need) {
  // two spellings of IKEA's search endpoint: the newer one with explicit parameters, then the bare one
  let d = null;
  for (const u of [`https://sik.search.blue.cdtapps.com/fr/fr/search-result-page?c=sr&v=20210322&types=PRODUCT&size=6&q=${encodeURIComponent(q)}`, `https://sik.search.blue.cdtapps.com/fr/fr/search-result-page?q=${encodeURIComponent(q)}&size=6`]) {
    try { const r = await withTimeout(fetch(u, { headers: { 'user-agent': UA, accept: 'application/json', 'accept-language': 'fr-FR,fr;q=0.9' } }), 6000); if (r.ok) { d = JSON.parse(new TextDecoder('utf-8').decode(await r.arrayBuffer())); if (d) break; } } catch { d = null; }
  }
  if (!d) return null;
  const items = (d && d.searchResultPage && d.searchResultPage.products && d.searchResultPage.products.main && d.searchResultPage.products.main.items) || [];
  // IKEA range ses resultats par pertinence a elle : on les repasse quand meme a la mesure, parce que la
  // recherche « BESTA 60x40x38 » remonte volontiers une porte ou une etagere de la meme gamme.
  const all = items.map((it) => it && it.product).filter(Boolean).slice(0, 8).map((p) => ({
    name: fixEnc([p.name, p.typeName, p.itemMeasureReferenceText].filter(Boolean).join(' · ')),
    price: p.salesPrice && p.salesPrice.numeral, image: p.mainImageUrl || p.contextualImageUrl || '',
    url: p.pipUrl || '', ref: p.itemNoGlobal || p.itemNo || p.id || '' }));
  if (!all.length) return null;
  const scored = all.map((c) => ({ ...c, score: matchScore(want || q, c.name, need) })).sort((a, b) => (b.score - a.score) || ((+a.price || 1e9) - (+b.price || 1e9)));
  return scored[0].score >= MATCH_MIN ? scored[0] : null;
}
// IKEA: the exact wording first, then looser ones (sizes with spaces, then the range name alone)
async function ikea(q, log, need) {
  const tries = [q, q.replace(/(\d)x(?=\d)/g, '$1 x '), q.split(/\s+/).filter((w) => !/\d/.test(w)).slice(0, 2).join(' ')].filter((v, i, a) => v && a.indexOf(v) === i);
  // Les formulations plus larges servent a trouver la page ; la mesure, elle, reste celle de la demande d'origine.
  for (const t of tries) { const f = await ikeaTry(t, q, need); if (f && f.url) return f; }
  return null;
}

/* Lecture d'une page de recherche : on ramene plusieurs candidats, pas le premier venu, et c'est la
   mesure de correspondance qui tranche ensuite. Deux tentatives avec des empreintes differentes, le
   navigateur de bureau d'abord, parce que c'est ce que le mur anti-robot attend. */
async function genericShop(base, searchUrl, q, linkRe, log = noLog, need = '') {
  let r = null;
  for (const ua of [UA_DESK, UA]) {
    const tag = ua === UA_DESK ? 'desktop' : 'mobile';
    try { r = await withTimeout(fetch(searchUrl(q), { headers: pageHeaders(ua), redirect: 'follow' }), 7000); } catch (e) { log(`${tag}: ${String(e && e.message || e)}`); r = null; continue; }
    if (r.ok) break;
    log(`${tag}: HTTP ${r.status}`); r = null;
  }
  if (!r) return null;
  const html = await r.text();
  if (!/<script[^>]+application\/ld\+json/.test(html) && !linkRe.test(html)) log(`page lue (${html.length} o) mais aucun produit dedans`);
  const cands = [];
  const ld = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } }).filter(Boolean);
  const flat = ld.flatMap((x) => (Array.isArray(x) ? x : [x])).flatMap((x) => (x.itemListElement ? x.itemListElement.map((e) => e.item || e) : [x]));
  flat.forEach((x) => {
    if (!x || !(x['@type'] === 'Product' || x.url) || !(x.image || x.url)) return;
    const url = x.url && String(x.url).startsWith('http') ? x.url : base + (x.url || '');
    cands.push({ name: fixEnc(x.name || nameFromUrl(url)), price: x.offers && (x.offers.price || x.offers.lowPrice), image: Array.isArray(x.image) ? x.image[0] : x.image || '', url });
  });
  // Sans donnees structurees, le nom se lit dans l'adresse du produit : c'est peu, mais c'est verifiable.
  const re = new RegExp(linkRe.source, linkRe.flags.includes('g') ? linkRe.flags : linkRe.flags + 'g');
  let m, n = 0;
  while ((m = re.exec(html)) && n < 8) {
    n++;
    const url = m[1].startsWith('http') ? m[1] : base + m[1];
    if (cands.some((c) => c.url === url)) continue;
    const img = (html.slice(m.index, m.index + 4000).match(/<img[^>]+src="(https:[^"]+\.(?:jpe?g|png|webp)[^"]*)"/) || [])[1] || '';
    cands.push({ name: nameFromUrl(url), image: img, url, weak: true });
  }
  if (!cands.length) return null;
  // Le meilleur nom gagne ; a correspondance egale, le moins cher.
  const scored = cands.map((c) => ({ ...c, score: matchScore(need ? `${q} ${need}` : q, c.name, need) })).sort((a, b) => (b.score - a.score) || ((+a.price || 1e9) - (+b.price || 1e9)));
  const best = scored[0];
  if (best.score < MATCH_MIN) { log(`${cands.length} produits lus, aucun ne correspond (meilleur « ${String(best.name).slice(0, 60)} » à ${Math.round(best.score * 100)} %)`); return null; }
  return best;
}
const SHOPS = {
  ikea,
  'leroy merlin': (q, log, need) => genericShop('https://www.leroymerlin.fr', (s) => `https://www.leroymerlin.fr/search?q=${encodeURIComponent(s)}`, q, /href="(\/produits\/[^"#?]+\.html)"/, log, need),
  castorama: (q, log, need) => genericShop('https://www.castorama.fr', (s) => `https://www.castorama.fr/search?term=${encodeURIComponent(s)}`, q, /href="(\/[^"#?]+\/\d{8,}_CAFR\.prd)"/, log, need),
  // Candidates, only ever reached by the hand check below: the app never names these shops. Their search paths
  // are guesses, which is on purpose — a 404 means the door is open and the path is wrong (worth pursuing),
  // a 403 means the door is shut to a datacenter address whatever we send (not worth pursuing).
  'brico depot': (q, log) => genericShop('https://www.bricodepot.fr', (s) => `https://www.bricodepot.fr/recherche?q=${encodeURIComponent(s)}`, q, /href="(\/[^"#?]*(?:produit|\/p\/)[^"#?]*)"/, log),
  bricomarche: (q, log) => genericShop('https://www.bricomarche.com', (s) => `https://www.bricomarche.com/recherche?q=${encodeURIComponent(s)}`, q, /href="(\/p\/[^"#?]+)"/, log),
  manomano: (q, log) => genericShop('https://www.manomano.fr', (s) => `https://www.manomano.fr/recherche/${encodeURIComponent(s)}`, q, /href="(\/p\/[^"#?]+)"/, log),
};
const PROBE_Q = { ikea: 'besta', 'leroy merlin': 'panneau pin', castorama: 'panneau pin', 'brico depot': 'panneau pin', bricomarche: 'panneau pin', manomano: 'panneau pin' };

export default async function handler(req) {
  if (req.method === 'GET') { // quick check from a browser: /api/products?shop=ikea&q=besta
    const u = new URL(req.url), fn = SHOPS[String(u.searchParams.get('shop') || 'ikea').toLowerCase()], q = u.searchParams.get('q') || 'besta';
    // never cached: this route exists to say how things stand right now, and an hour-old answer is worse than none
    const probe = async (name) => {
      const w = []; const log = (m) => { if (w.length < 6) w.push(m); };
      let found = null; try { found = await SHOPS[name](PROBE_Q[name] || 'panneau pin', log); } catch (e) { log(String(e && e.message || e)); }
      return { boutique: name, photo: !!(found && found.image), pourquoi: found ? 'trouve' : (w.length ? w : 'aucune piste') };
    };
    if (String(u.searchParams.get('shop') || '').toLowerCase() === 'all') {   // one tap, every shop, side by side
      return json({ build: BUILD, boutiques: await Promise.all(Object.keys(SHOPS).map(probe)) }, 200, true);
    }
    const w = []; const log = (m) => { if (w.length < 6) w.push(m); };
    try { const found = fn ? await fn(q, log) : null; return json({ shop: u.searchParams.get('shop') || 'ikea', q, found, pourquoi: found ? 'trouve' : (w.length ? w : 'aucune piste'), build: BUILD }, 200, true); }
    catch (e) { return json({ error: String(e && e.message || e), pourquoi: w, build: BUILD }, 200, true); }
  }
  if (req.method !== 'POST') return json({ code: 'method_not_allowed' }, 405);
  let body; try { body = await req.json(); } catch { return json({ code: 'invalid_request' }, 400); }
  const items = (Array.isArray(body.items) ? body.items : []).slice(0, 40);
  const out = [];
  let i = 0;
  // A line can name several shops: all of them are asked, and the cheapest real price wins. That is the
  // whole point of the app — the same panel is not the same price in two shops.
  const worker = async () => {
    while (i < items.length) {
      const it = items[i++];
      const names = (Array.isArray(it.shops) ? it.shops : [it.shop]).map((x) => String(x || '').toLowerCase()).filter((x) => SHOPS[x]).slice(0, 4);
      const q = String(it.q || '').slice(0, 120), need = String(it.need || '').slice(0, 40);
      if (!names.length || !q) { out.push({ k: it.k, found: null }); continue; }
      const tries = await Promise.all(names.map(async (name) => {
        try { const f = await SHOPS[name](q, noLog, need); return f ? { ...f, shop: name } : null; } catch { return null; }
      }));
      const got = tries.filter(Boolean);
      /* La pertinence d'abord, le prix ensuite. L'inverse — le moins cher de toutes les boutiques — part
         systematiquement sur l'article le moins cher qui ressemble de loin a la demande : c'est comme ca
         qu'un lien « panneau pin 18 mm » finit sur une tasseau a 3 EUR. */
      const top = Math.max(...got.map((f) => f.score || 0));
      const close = got.filter((f) => (f.score || 0) >= top - .12);
      const priced = close.filter((f) => +f.price > 0).sort((a, b) => +a.price - +b.price);
      const found = priced[0] || close.find((f) => f.image) || close[0] || null;
      out.push({ k: it.k, found, compare: got.map((f) => ({ shop: f.shop, price: +f.price || null, score: Math.round((f.score || 0) * 100) })) });
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return json({ results: out });
}
