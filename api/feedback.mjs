// COTEO — avis des testeurs et compteur d'étapes anonyme, rangés dans un tableur Google.
// L'appli envoie ici ; cette fonction vérifie, nettoie, puis transmet à un petit script Google Apps Script
// lié au tableur (voir tools/coteo-sheet.gs). L'adresse de ce script ne quitte jamais le serveur.
//
// Vercel → Project → Settings → Environment Variables (type Secret) :
//   COTEO_SHEET_URL    l'adresse « /exec » du script déployé en application web
//   COTEO_SHEET_TOKEN  facultatif — un mot de passe partagé, le même que TOKEN dans les propriétés du script
//
// Sans COTEO_SHEET_URL, la fonction répond 503 : l'appli garde alors avis et étapes sur le téléphone
// et les renverra plus tard. Rien n'est perdu pendant qu'on branche le tableur.

export const config = { runtime: 'edge' };

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const MAX_BODY = 40_000;
// Les seules étapes que le compteur connaît : tout autre nom est ignoré.
const EVENTS = new Set(['ouverture', 'nouveau_projet', 'photo', 'ia_analyse', 'ia_utilisee', 'etape_cotes', 'etape_contenu', 'etape_profil', 'resultat',
  'liste', 'notice', 'clic_enseigne', 'pdf', 'enregistrer', 'avis']);
const str = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, n);
const word = (v, n) => str(v, n).replace(/[^\w\u00C0-\u017F .:×'’-]/g, '');
// Un tableur interprète « =… » comme une formule : on désamorce tout texte libre qui commence ainsi.
const cell = (v, n) => { const s = str(v, n); return /^[=+\-@]/.test(s) ? "'" + s : s; };

export default async function handler(req) {
  if (req.method === 'GET') return json({ ok: true, branche: !!process.env.COTEO_SHEET_URL });
  if (req.method !== 'POST') return json({ ok: false }, 405);
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ ok: false, code: 'trop_long' }, 413);
  let b; try { b = JSON.parse(raw); } catch { return json({ ok: false, code: 'illisible' }, 400); }

  let out;
  if (b && b.kind === 'avis') {
    out = { kind: 'avis', t: str(b.t, 30), humeur: word(b.humeur, 20), message: cell(b.message, 2000), email: cell(b.email, 120),
      contexte: cell(b.contexte, 6000), v: word(b.v, 20), dev: word(b.dev, 12), ecran: word(b.ecran, 16) };
    if (!out.message && !out.humeur) return json({ ok: false, code: 'vide' }, 400);
  } else if (b && b.kind === 'etapes' && Array.isArray(b.events)) {
    const events = b.events.slice(0, 60).filter((e) => e && EVENTS.has(e.e)).map((e) => ({ t: str(e.t, 30), e: e.e, p: word(e.p, 20), d: word(e.d, 60) }));
    if (!events.length) return json({ ok: true, n: 0 });
    out = { kind: 'etapes', anon: word(b.anon, 24), session: word(b.session, 24), v: word(b.v, 20), dev: word(b.dev, 12), events };
  } else return json({ ok: false, code: 'inconnu' }, 400);

  const url = process.env.COTEO_SHEET_URL;
  if (!url) return json({ ok: false, code: 'non_branche' }, 503);
  try {
    const r = await fetch(url, { method: 'POST', redirect: 'follow', headers: { 'content-type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...out, token: process.env.COTEO_SHEET_TOKEN || '' }) });
    const d = await r.json().catch(() => null);
    if (!r.ok || !d || !d.ok) return json({ ok: false, code: 'tableur', detail: d && d.error ? str(d.error, 120) : r.status }, 502);
    return json({ ok: true, n: out.kind === 'etapes' ? out.events.length : 1 });
  } catch (e) { return json({ ok: false, code: 'tableur' }, 502); }
}
