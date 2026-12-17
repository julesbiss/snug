(() => {
const $ = (s) => document.querySelector(s);
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const num = (...v) => { for (const x of v) { if (x === null || x === undefined || x === '') continue; const n = +x; if (Number.isFinite(n)) return n; } return 0; };
const pos = (...v) => { for (const x of v) { const n = +x; if (Number.isFinite(n) && n > 0) return n; } return 0; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const R0 = (v) => Math.round(v);
/* The build the phone is actually running, printed on the home screen. Three rounds were spent wondering
   whether a change had arrived at all; now the answer is on screen. */
const BUILD = 'coteo-v29';
/* Les tailles reecrites dans le plan gardent le dixieme de millimetre : arrondies au millimetre, six cases
   d'une colonne perdaient jusqu'a 3 mm que la mise en page redistribuait, et un tiroir de 450 mm
   ressortait a 451 — refuse par sa propre regle. */
const R1 = (v) => Math.round(v * 10) / 10;

/* ================= catalogues ================= */
const FIN = [
  { id: 'chene_clair', nom: 'Chêne clair', c: '#CFA772', g: '#A87E4C', wood: 1 },
  { id: 'chene', nom: 'Chêne naturel', c: '#B98A55', g: '#8E6438', wood: 1 },
  { id: 'chene_fume', nom: 'Chêne fumé', c: '#7B5636', g: '#553A22', wood: 1 },
  { id: 'noyer', nom: 'Noyer', c: '#6E4C34', g: '#4A3020', wood: 1 },
  { id: 'pin', nom: 'Pin naturel', c: '#E3C291', g: '#C49A62', wood: 1 },
  { id: 'bouleau', nom: 'Bouleau', c: '#E9D3AE', g: '#CDB085', wood: 1 },
  { id: 'teck', nom: 'Teck', c: '#9E6B3D', g: '#734A26', wood: 1 },
  { id: 'blanc', nom: 'Blanc mat', c: '#F1EFEA' },
  { id: 'lin', nom: 'Lin', c: '#E3DACA' },
  { id: 'argile', nom: 'Gris argile', c: '#A9A39A' },
  { id: 'sauge', nom: 'Vert sauge', c: '#9BAA8F' },
  { id: 'bleu_nuit', nom: 'Bleu nuit', c: '#27334B' },
  { id: 'terracotta', nom: 'Terracotta', c: '#B5643F' },
  { id: 'noir', nom: 'Noir mat', c: '#262626' }];
const HFIN = [
  { id: 'noir', nom: 'Noir mat', c: '#1F1F1F', metal: .3, rough: .55 },
  { id: 'laiton', nom: 'Laiton', c: '#C9A24A', metal: 1, rough: .28 },
  { id: 'chrome', nom: 'Chromé', c: '#E6E8EA', metal: 1, rough: .08 },
  { id: 'inox', nom: 'Inox brossé', c: '#B9BDC1', metal: 1, rough: .38 },
  { id: 'cuivre', nom: 'Cuivre', c: '#C47A4E', metal: 1, rough: .3 },
  { id: 'blanc', nom: 'Blanc', c: '#F2F1EE', metal: 0, rough: .35 },
  { id: 'bois', nom: 'Bois', c: '#A87A4F', metal: 0, rough: .7, wood: 1 }];
const HANDLES = [
  { id: 'barre_fine', nom: 'Barre fine 128', cat: 'Barres', shape: 'bar', L: 140, r: 5, ent: 128, prix: 6 },
  { id: 'barre_tube', nom: 'Barre tube 192', cat: 'Barres', shape: 'bar', L: 204, r: 7, ent: 192, prix: 8 },
  { id: 'barre_longue', nom: 'Barre longue 320', cat: 'Barres', shape: 'bar', L: 332, r: 6, ent: 320, prix: 12 },
  { id: 'barre_plate', nom: 'Barre plate 160', cat: 'Barres', shape: 'flat', L: 172, ent: 160, prix: 9 },
  { id: 'cannelee', nom: 'Barre cannelée 160', cat: 'Barres', shape: 'bar', L: 172, r: 8, seg: 10, ent: 160, prix: 14 },
  { id: 'arc', nom: 'Poignée arc 96', cat: 'Barres', shape: 'arc', L: 110, ent: 96, prix: 7 },
  { id: 'tbar', nom: 'Poignée en T', cat: 'Barres', shape: 'tbar', ent: 0, prix: 6 },
  { id: 'bouton_rond', nom: 'Bouton rond', cat: 'Boutons', shape: 'knob', ent: 0, prix: 4 },
  { id: 'bouton_carre', nom: 'Bouton carré', cat: 'Boutons', shape: 'knobsq', ent: 0, prix: 5 },
  { id: 'champignon', nom: 'Bouton champignon', cat: 'Boutons', shape: 'mush', ent: 0, prix: 5 },
  { id: 'boule', nom: 'Bouton boule', cat: 'Boutons', shape: 'ball', ent: 0, prix: 5 },
  { id: 'bouton_bois', nom: 'Bouton bois', cat: 'Boutons', shape: 'knob', ent: 0, prix: 4 },
  { id: 'ceramique', nom: 'Bouton céramique', cat: 'Boutons', shape: 'ball', ent: 0, prix: 7 },
  { id: 'coquille', nom: 'Coquille', cat: 'Coquilles et anneaux', shape: 'shell', ent: 64, prix: 7 },
  { id: 'anneau', nom: 'Anneau', cat: 'Coquilles et anneaux', shape: 'ring', ent: 0, prix: 9 },
  { id: 'retro', nom: 'Tirette rétro', cat: 'Coquilles et anneaux', shape: 'drop', ent: 64, prix: 10 },
  { id: 'cuir', nom: 'Tirette cuir', cat: 'Coquilles et anneaux', shape: 'leather', ent: 0, prix: 9 },
  { id: 'cuvette', nom: 'Cuvette encastrée', cat: 'Intégrées', shape: 'recess', ent: 0, prix: 6 },
  { id: 'gorge', nom: 'Profil gorge alu', cat: 'Intégrées', shape: 'gorge', top: 1, ent: 0, prix: 15 },
  { id: 'prise_main', nom: 'Prise de main découpée', cat: 'Intégrées', shape: 'cut', top: 1, ent: 0, prix: 0 },
  { id: 'push', nom: 'Sans poignée (push)', cat: 'Intégrées', shape: 'none', ent: 0, prix: 8 }];
const FEET = [
  { id: 'carre_bois', nom: 'Carré bois', shape: 'square', mat: 'wood', prix: 5 },
  { id: 'fuseau', nom: 'Fuseau bois', shape: 'taper', mat: 'wood', prix: 7 },
  { id: 'compas', nom: 'Compas incliné', shape: 'splay', mat: 'wood', prix: 9 },
  { id: 'cylindre_laiton', nom: 'Cylindre laiton', shape: 'cyl', mat: 'laiton', prix: 12 },
  { id: 'metal_noir', nom: 'Métal noir fin', shape: 'thin', mat: 'noir', prix: 8 },
  { id: 'epingle', nom: 'Épingle', shape: 'hairpin', mat: 'noir', prix: 11 },
  { id: 'roulettes', nom: 'Roulettes', shape: 'caster', mat: 'noir', prix: 6 },
  { id: 'socle', nom: 'Socle en retrait', shape: 'plinth', hidden: 1, inset: 60, prix: 4 },
  { id: 'plinthe', nom: 'Plinthe affleurante', shape: 'plinth', hidden: 1, inset: 0, prix: 4 }];
// ce qu'on tape dans la recherche d'un site pour chaque pied : le nom du rayon, pas celui de notre pastille
const FEET_Q = { carre_bois: 'pied de meuble carré bois', fuseau: 'pied de meuble fuseau bois', compas: 'pied de meuble compas bois', cylindre_laiton: 'pied de meuble laiton',
  metal_noir: 'pied de meuble métal noir', epingle: 'pied épingle métal', roulettes: 'roulette pour meuble' };
const HW = {
  A: { nom: 'Vis à bois 4 × 40 mm', rech: 'vis bois 4 x 40', pack: 200, pp: 9, unit: 'boîte de 200' },
  B: { nom: 'Vis à bois 4 × 16 mm', rech: 'vis bois 4 x 16', pack: 200, pp: 7, unit: 'boîte de 200' },
  C: { nom: 'Pointes 1,6 × 20 mm pour le dos', rech: 'pointe tête plate 20 mm', pack: 250, pp: 4, unit: 'boîte de 250' },
  D: { nom: 'Charnière invisible Ø 35 mm avec embase', rech: 'charnière invisible 35 mm amortisseur', pack: 2, pp: 9, unit: 'lot de 2' },
  E: { nom: 'Équerre d’assemblage 30 mm', rech: 'équerre assemblage meuble 30 mm', pack: 10, pp: 6, unit: 'lot de 10' },
  F: { nom: 'Compas d’abattant', rech: 'compas abattant meuble', pack: 2, pp: 15, unit: 'paire' },
  G: { nom: 'Coulisses de tiroir à billes (paire)', rech: 'coulisse tiroir billes', pack: 1, pp: 14, unit: 'paire' },
  J: { nom: 'Passe-câble Ø 60 mm', rech: 'passe câble 60 mm meuble', pack: 1, pp: 4, unit: 'pièce' },
  K: { nom: 'Fixation anti-basculement', rech: 'fixation anti basculement meuble', pack: 2, pp: 6, unit: 'lot de 2' },
  P: { nom: 'Patins feutre adhésifs', rech: 'patin feutre adhésif', pack: 16, pp: 4, unit: 'lot de 16' },
  V: { nom: 'Vis de jonction de caissons', rech: 'vis de jonction meuble', pack: 10, pp: 5, unit: 'lot de 10' },
  T: { nom: 'Tringle de penderie ovale 1,5 m avec 2 supports', rech: 'tringle penderie ovale 150 cm supports', pack: 1, pp: 15, unit: 'kit' },
  W: { nom: 'Vérin de réglage pour plinthe', rech: 'vérin réglable meuble plinthe', pack: 4, pp: 8, unit: 'lot de 4' },
  R: { nom: 'Rail de portes coulissantes, haut et bas', rech: 'rail porte coulissante placard', pack: 1, pp: 39, unit: 'kit' }};
const finById = (id) => FIN.find((f) => f.id === id) || FIN[4];
const hfinById = (id) => HFIN.find((f) => f.id === id) || HFIN[0];
const handleById = (id) => HANDLES.find((h) => h.id === id) || HANDLES[0];
const feetById = (id) => FEET.find((f) => f.id === id) || FEET[0];
const PROJECTS = [['tv', 'Meuble TV', 'Bas, multimédia', 'M4 30h40v8H4z M8 38v3 M40 38v3 M12 8h24v15H12z M20 23v7 M28 23v7'],
  ['dressing', 'Dressing', 'Penderie, tiroirs', 'M24 9a3 3 0 1 1 3 3l-3 2 M24 14L6 25h36z M10 31h28 M10 36h28'],
  ['biblio', 'Bibliothèque', 'Étagères, niches', 'M8 6v36 M40 6v36 M8 17h32 M8 29h32 M8 41h32 M13 17V9 M17 17V10 M21 17V8 M30 29v-8l4 1v7'],
  ['escalier', 'Sous escalier', 'Placard, tiroirs', 'M6 42h36V8 M6 42v-8h9v-8h9v-8h9v-8h9 M14 42V34'],
  ['bureau', 'Bureau', 'Plan + rangements', 'M4 18h40 M8 18v22 M40 18v22 M28 18v22 M28 26h12 M28 33h12 M18 8h8v10'],
  ['autre', 'Autre projet', 'Étagères, tiroirs, placard', 'M8 8h32v32H8z M8 24h32 M24 8v32 M14 30h4 M30 30h4']];
/* ================= les formes pre-proposees =================
   Choisir « dressing » ne suffit pas a dessiner un dressing : il faut savoir lequel. Chaque type arrive
   donc avec ses formes courantes, de la plus simple a la plus grande — en crescendo — et chacune porte
   ses cotes types. Une forme ne choisit pas a votre place ce que vous rangez : pas de television ni
   d'enceinte cochees d'office. Elle ne fixe que sa structure (sous un escalier : le nombre de marches,
   le sens de la pente, la hauteur du bas). La zone part de la forme choisie au lieu d'une boite vide, et
   on corrige ensuite avec ses propres mesures.
   Une forme, c'est une ou plusieurs zones : x depuis la gauche et D depuis le sol, en millimetres. */
const SHAPES = {
  tv: [
    { id: 'tv_long', nom: 'Bas et long', hint: '2 m, sur pieds', zones: [{ x: 0, A: 2000, B: 500, C: 420, D: 0 }] },
    { id: 'tv_compact', nom: 'Compact', hint: '1,40 m', zones: [{ x: 0, A: 1400, B: 600, C: 400, D: 0 }] },
    { id: 'tv_suspendu', nom: 'Suspendu', hint: 'fixé au mur, 25 cm du sol', zones: [{ x: 0, A: 1800, B: 400, C: 380, D: 250 }] },
    { id: 'tv_colonnes', nom: 'Avec colonnes', hint: 'bas + 2 colonnes', zones: [{ x: 0, A: 450, B: 1900, C: 350, D: 0 }, { x: 470, A: 1800, B: 500, C: 420, D: 0 }, { x: 2290, A: 450, B: 1900, C: 350, D: 0 }] }],
  dressing: [
    { id: 'dr_2', nom: '2 colonnes', hint: '1,20 m', zones: [{ x: 0, A: 1200, B: 2400, C: 600, D: 0 }] },
    { id: 'dr_3', nom: '3 colonnes', hint: '1,80 m', zones: [{ x: 0, A: 1800, B: 2400, C: 600, D: 0 }] },
    { id: 'dr_4', nom: '4 colonnes', hint: '2,40 m', zones: [{ x: 0, A: 2400, B: 2500, C: 600, D: 0 }] },
    { id: 'dr_5', nom: 'Grand dressing', hint: '3 m et plus', zones: [{ x: 0, A: 3000, B: 2500, C: 600, D: 0 }] }],
  escalier: [
    { id: 'esc_3', nom: '3 marches', hint: '1,80 m', zones: [{ x: 0, A: 1800, B: 2200, C: 600, D: 0 }], steps: 3,
      struct: { marches: 3, pente: 'gauche', h_bas: 900 } },
    { id: 'esc_4', nom: '4 marches', hint: '2,40 m', zones: [{ x: 0, A: 2400, B: 2300, C: 600, D: 0 }], steps: 4,
      struct: { marches: 4, pente: 'gauche', h_bas: 800 } },
    { id: 'esc_5', nom: '5 marches', hint: '3 m', zones: [{ x: 0, A: 3000, B: 2400, C: 650, D: 0 }], steps: 5,
      struct: { marches: 5, pente: 'gauche', h_bas: 700 } },
    { id: 'esc_plat', nom: 'Sans pente', hint: 'sous un palier', zones: [{ x: 0, A: 1600, B: 1100, C: 600, D: 0 }],
      struct: { pente: 'aucune' } }],
  biblio: [
    { id: 'bib_haute', nom: 'Pleine hauteur', hint: '1,80 × 2,20 m', zones: [{ x: 0, A: 1800, B: 2200, C: 320, D: 0 }] },
    { id: 'bib_basse', nom: 'Basse', hint: 'à hauteur d’appui', zones: [{ x: 0, A: 1600, B: 900, C: 320, D: 0 }] },
    { id: 'bib_porte', nom: 'Autour d’une porte', hint: 'deux colonnes et un pont', zones: [{ x: 0, A: 700, B: 2200, C: 300, D: 0 }, { x: 720, A: 900, B: 420, C: 300, D: 1780 }, { x: 1640, A: 700, B: 2200, C: 300, D: 0 }] }],
  bureau: [
    { id: 'bur_droit', nom: 'Bureau droit', hint: '1,40 m', zones: [{ x: 0, A: 1400, B: 750, C: 600, D: 0 }] },
    { id: 'bur_long', nom: 'Bureau long', hint: '2 m, deux caissons', zones: [{ x: 0, A: 2000, B: 750, C: 650, D: 0 }] },
    { id: 'bur_haut', nom: 'Bureau + étagère', hint: 'rangement au-dessus', zones: [{ x: 0, A: 1600, B: 750, C: 600, D: 0 }, { x: 0, A: 1600, B: 500, C: 300, D: 1350 }] }],
  autre: [
    { id: 'aut_bas', nom: 'Meuble bas', hint: '1,20 m', zones: [{ x: 0, A: 1200, B: 850, C: 420, D: 0 }] },
    { id: 'aut_haut', nom: 'Meuble haut', hint: '2 m de haut', zones: [{ x: 0, A: 1000, B: 2000, C: 420, D: 0 }] },
    { id: 'aut_mural', nom: 'Mural', hint: 'fixé au mur', zones: [{ x: 0, A: 1200, B: 600, C: 300, D: 1400 }] }],
};
const shapesOf = (p) => SHAPES[p] || SHAPES.autre;
/* La silhouette d'une forme, dessinee a l'echelle de ses propres cotes : on reconnait d'un coup d'oeil
   « trois colonnes » ou « cinq marches », mieux qu'avec un nom. */
function shapeSVG(sh, pente) {
  const zs = sh.zones, W = Math.max(...zs.map((z) => z.x + z.A)), H = Math.max(...zs.map((z) => z.D + z.B));
  const VW = 120, VH = 78, pad = 6, s = Math.min((VW - 2 * pad) / W, (VH - 2 * pad - 4) / H);
  const ox = (VW - W * s) / 2, floor = VH - pad, out = [];
  out.push(`<line x1="4" y1="${floor}" x2="${VW - 4}" y2="${floor}" class="sfl"/>`);
  zs.forEach((z) => {
    const x = ox + z.x * s, w = z.A * s, h = z.B * s, y = floor - (z.D + z.B) * s;
    if (sh.steps) {
      // sous l'escalier : des tranches qui montent avec les marches, et la ligne de l'escalier au-dessus
      const k = sh.steps, hb = (num(sh.struct && sh.struct.h_bas) || 900) * s, left = (pente || 'gauche') === 'gauche';
      for (let j = 0; j < k; j++) {
        const lo = left ? j : k - 1 - j, hj = hb + (h - hb) * ((lo + .5) / k), xj = x + j * w / k;
        out.push(`<rect x="${(xj + .6).toFixed(1)}" y="${(floor - hj).toFixed(1)}" width="${(w / k - 1.2).toFixed(1)}" height="${hj.toFixed(1)}" rx="1.5" class="sbx"/>`);
      }
      const pts = []; for (let j = 0; j <= k; j++) { const lo = left ? j : k - j, hj = hb + (h - hb) * (lo / k) + 6; pts.push(`${(x + j * w / k).toFixed(1)},${(floor - hj).toFixed(1)}`); }
      out.push(`<polyline points="${pts.join(' ')}" class="sst"/>`);
      return;
    }
    out.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2" class="sbx"/>`);
    // les colonnes, a peu pres comme le moteur les coupera
    const n = Math.max(1, Math.round(z.A / (z.B > 1500 ? 600 : 700)));
    for (let i = 1; i < n; i++) out.push(`<line x1="${(x + w * i / n).toFixed(1)}" y1="${(y + 2).toFixed(1)}" x2="${(x + w * i / n).toFixed(1)}" y2="${(y + h - 2).toFixed(1)}" class="sdv"/>`);
    if (z.D > 0) out.push(`<line x1="${(x + w / 2).toFixed(1)}" y1="${(y + h + 2).toFixed(1)}" x2="${(x + w / 2).toFixed(1)}" y2="${(floor - 2).toFixed(1)}" class="sdim"/>`);
  });
  return `<svg viewBox="0 0 ${VW} ${VH}" class="shsvg" aria-hidden="true">${out.join('')}</svg>`;
}
const ICON = (d, s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const HANGER = 'M24 8a3 3 0 1 1 3 3l-3 2 M24 13L8 22h32z';
const ITEM_ICONS = {
  tv: 'M6 10h36v24H6z M18 40h12 M24 34v6', platine: 'M6 12h36v26H6z M11 25a9 9 0 1 0 18 0a9 9 0 1 0 -18 0 M18.5 25a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0 M36 16v14l-6 4',
  box: 'M8 18h32v12H8z M13 24h.01 M18 24h.01 M28 24h7 M30 18l3-6', ampli: 'M5 16h38v16H5z M10 24a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M30 24a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M21 22h6 M21 26h6',
  console: 'M12 16h24a8 8 0 0 1 8 8v2a6 6 0 0 1-11 3l-2-3H17l-2 3a6 6 0 0 1-11-3v-2a8 8 0 0 1 8-8z M14 21v6 M11 24h6 M33 23h.01 M36 26h.01',
  enceinte: 'M14 6h20v36H14z M18 30a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M21 15a3 3 0 1 0 6 0a3 3 0 1 0 -6 0', vinyles: 'M10 20h28v20H10z M16 20a8 8 0 0 1 16 0 M10 28h28',
  livres: 'M8 40V10h6v30 M14 40V14h6v26 M22 40l4-28 6 1-4 28z M6 40h36', poches: 'M10 40V20h5v20 M15 40V22h5v18 M20 40V18h5v22 M28 40l3-16 4 1-3 15z M6 40h36',
  beaux: 'M6 30h36v10H6z M9 21h30v9H9z M12 13h24v8H12z', deco: 'M16 30h16l-2 10H18z M24 30V18 M24 22c-6 0-9-4-9-9 6 0 9 4 9 9z M24 18c4 0 7-3 7-7-4 0-7 3-7 7z',
  tiroirs: 'M6 14h36v20H6z M18 24h12 M8 34v4 M40 34v4', caisses: 'M6 16h36v22H6z M6 24h36 M6 31h36 M18 20h12',
  ferme: 'M10 6h28v36H10z M24 6v36 M20 22v4 M28 22v4', linge: 'M8 32h32v8H8z M8 24h32v8H8z M8 16h32v8H8z M33 16v24',
  penderie_l: HANGER + ' M14 22v20h20V22', penderie_c: HANGER + ' M14 22v11h20V22', penderie: HANGER + ' M14 22v11h20V22', manteaux: HANGER + ' M14 22v20h20V22 M24 22v20',
  pulls: 'M8 31h32v8H8z M10 23h28v8H10z M12 15h24v8H12z', chaussures: 'M6 28h14l6-4 8 2 8 4v8H6z M6 34h36', valises: 'M10 16h28v24H10z M18 16v-6h12v6 M18 22v12 M30 22v12',
  aspirateur: 'M30 6v28 M30 34l-14 6h20v-6z M26 10h8v10h-8z', balais: 'M24 6v22 M16 28h16l4 12H12z M20 34v6 M28 34v6',
  etageres: 'M8 8v32 M40 8v32 M8 18h32 M8 30h32 M8 40h32', classeurs: 'M8 14h14l4 4h14v22H8z M8 22h32', imprimante: 'M14 8h20v10H14z M8 18h32v14H8z M14 28h20v12H14z M34 23h.01' };
/* « En kit » : rien à découper. Des meubles du commerce, montés tels quels, façades de la même gamme ; le
   dessus des caissons fait le dessus du meuble. L'id reste « standard » pour les projets déjà enregistrés. */
const FABS = [['standard','En kit','Meubles du commerce, aucune découpe'],['mixte','Mixte','Caissons du commerce + plateau sur mesure'],['sur_mesure','Sur mesure','Panneaux découpés aux cotes exactes']];
const LEVELS = [['debutant','Débutant','Je monte un meuble en kit'],['bricoleur','Bricoleur','Je perce et je fixe'],['expert','Expert','Je découpe moi-même']];
const TOOLS = ['Visseuse','Perceuse','Niveau','Scie sauteuse','Scie circulaire','Ponceuse','Défonceuse'];
const SHOPS = ['IKEA','Leroy Merlin','Castorama','But','Autoriser le mélange'];
const VARIANTS = [
  { nom: 'Économique', desc: "le moins cher possible : un maximum d'éléments standard, peu ou pas de découpe" },
  { nom: 'Équilibrée', desc: 'le meilleur compromis entre prix, rangement et finitions' },
  { nom: 'Optimale', desc: "l'espace exploité au centimètre, plus de sur-mesure et de beaux matériaux" }];
const TYPES = ['ouvert', 'porte', 'coulissant', 'rainure', 'tiroir', 'caisse', 'abattant'];
const DEFZ = { x: .1, y: .42, w: .8, h: .4, A: 2450, B: 620, C: 440, D: 0 };
const STORE_KEY = 'atelier.projets.v1';

const S = {
  step: 0, photo: null, photoData: null, example: true, project: 'tv', fab: 'mixte',
  zones: [], sel: 0, redraw: null,
  level: 'bricoleur', tools: new Set(['Visseuse', 'Perceuse', 'Niveau']), shops: new Set(['IKEA', 'Leroy Merlin', 'Castorama', 'Autoriser le mélange']),
  result: [null, null, null], custom: [null, null, null], active: -1, genZones: null, itemsBy: {}, customBy: {}, ambiance: 'bois', drawMode: false, selCell: null,
  view: '3d', hcat: 'Toutes', stageMode: 'edit',
  hits: [], keys2d: [], anim2d: false, pane: 'modele', ntab: 'steps', nstep: 0, notice: null, projId: null, projName: '',
  budget: 0, fit: [null, null, null], bgUndo: null };

/* ================= l'unité des cotes =================
   Les cotes du meuble s'affichent en millimètres ou en centimètres, au choix : beaucoup de gens pensent
   leur meuble en centimètres. Le modèle, lui, reste en millimètres — c'est l'unité des panneaux et de la
   découpe, et arrondir à l'affichage ne doit jamais arrondir la pièce. Ce qui ne bouge pas : les
   références de quincaillerie (vis 4 × 40, charnière Ø 35), les épaisseurs de panneau et les cotes de
   perçage de la notice, qui se disent en millimètres dans n'importe quel atelier. */
let UNIT = 'mm'; try { if (localStorage.getItem('snug.unit') === 'cm') UNIT = 'cm'; } catch {}
const uv = (mm) => (UNIT === 'cm' ? +mm / 10 : +mm);
const unum = (mm) => {
  const v = uv(mm); if (!isFinite(v)) return '?';
  const d = UNIT === 'cm' && Math.round(v * 10) % 10 ? 1 : 0;
  return v.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
};
const dim = (mm) => `${unum(mm)} ${UNIT}`;                        // « 1 590 mm » ou « 159 cm »
const dimx = (...v) => v.map(unum).join(' × ') + ' ' + UNIT;      // « 1 590 × 900 × 330 mm »
const toMM = (v) => (UNIT === 'cm' ? +v * 10 : +v);               // ce qui est tapé → millimètres
// Le moteur marque ses cotes ⟨1590⟩ au lieu de les écrire : on les rend ici, dans l'unité du moment.
const unmark = (t) => String(t == null ? '' : t).replace(/\u27e8(\d+(?:[.,]\d+)?)\u27e9/g, (_, n) => dim(+String(n).replace(',', '.')));
const unitStep = () => (UNIT === 'cm' ? 'any' : '1');
function setUnit(u) {
  UNIT = u === 'cm' ? 'cm' : 'mm'; try { localStorage.setItem('snug.unit', UNIT); } catch {}
  document.querySelectorAll('.useg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.unit === UNIT)));
  if (S.zones.length) { S.zones.forEach((z, i) => syncZoneInputs(i)); drawCotes(); }
  if (S.active >= 0 && S.result[S.active]) { renderResult(); if (S.selCell) renderCell(); }
}
// Le même petit sélecteur partout : l'unité se change là où on lit les chiffres.
function unitSeg(label) {
  return `<div class="urow">${label ? `<span class="ulab">${label}</span>` : ''}<div class="useg" role="group" aria-label="Unité des cotes">
    <button type="button" data-unit="mm" aria-pressed="${UNIT === 'mm'}">mm</button>
    <button type="button" data-unit="cm" aria-pressed="${UNIT === 'cm'}">cm</button></div></div>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('.useg button'); if (b) setUnit(b.dataset.unit);
});

/* ================= textures and lighting ================= */
const TEX = {}, DURL = {};
function hashStr(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hexRGB(h) { const n = parseInt(String(h).replace('#', ''), 16) || 0; return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function periodicNoise(seed) {
  const r = rng(seed), a = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  const P = new Uint8Array(512); for (let i = 0; i < 512; i++) P[i] = a[i & 255];
  const V = new Float32Array(256); for (let i = 0; i < 256; i++) V[i] = r();
  const lat = (i, j, px, py) => { i = ((i % px) + px) % px; j = ((j % py) + py) % py; return V[P[(i & 255) + P[j & 255]]]; };
  const n = (x, y, px, py) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
    const a0 = lat(xi, yi, px, py), a1 = lat(xi + 1, yi, px, py), b0 = lat(xi, yi + 1, px, py), b1 = lat(xi + 1, yi + 1, px, py);
    const top = a0 + (a1 - a0) * sx, bot = b0 + (b1 - b0) * sx; return top + (bot - top) * sy;
  };
  return (x, y, px, py, oct) => { let s = 0, amp = .5, f = 1, norm = 0; for (let o = 0; o < oct; o++) { s += amp * n(x * f, y * f, px * f, py * f); norm += amp; amp *= .5; f *= 2; } return s / norm; };
}
/* Tileable wood: long fibres along u, growth rings warped by noise, slow colour drift; paint: fine roller texture */
function woodPixel(fb, u, v, A, B, tint) {
  // Real oak: a broad cathedral figure (rings slowly crossing the board, strongly warped along the length),
  // low contrast, plus fine straight pores. The old version drew tight parallel stripes, which read as "3D".
  const warp = fb(u * 1, v * 2, 1, 2, 3), low = fb(u, v, 1, 1, 2), fib = fb(u * 8, v * 128, 8, 128, 2), pores = fb(u * 4, v * 256, 4, 256, 1);
  const ring = Math.sin(2 * Math.PI * (v * 6 + warp * 2.2 + (u - .5) * (u - .5) * 1.5)), band = Math.pow(.5 + .5 * ring, 2.5);
  const t = clamp(band * .34 + (low - .5) * .42 + (fib - .5) * .26 + (pores - .5) * .12 + .26, 0, 1), lum = (1 + (low - .5) * .1 - (pores > .7 ? .07 : 0)) * (tint || 1);
  return [(A[0] + (B[0] - A[0]) * t) * lum, (A[1] + (B[1] - A[1]) * t) * lum, (A[2] + (B[2] - A[2]) * t) * lum];
}
function texCanvas(f, size) {
  const N = size || 512, key = f.id + '|' + N; if (TEX[key]) return TEX[key];
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); const img = g.createImageData(N, N), d = img.data;
  const fb = periodicNoise(hashStr(f.id)), A = hexRGB(f.c), B = hexRGB(f.g || f.c);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, i = (y * N + x) * 4;
    let col;
    if (f.wood) col = woodPixel(fb, u, v, A, B);
    else { const nn = fb(u * 6, v * 6, 6, 6, 3), sp = fb(u * 64, v * 64, 64, 64, 1), lum = 1 + (nn - .5) * .07 + (sp - .5) * .05; col = [A[0] * lum, A[1] * lum, A[2] * lum]; }
    d[i] = clamp(col[0], 0, 255); d[i + 1] = clamp(col[1], 0, 255); d[i + 2] = clamp(col[2], 0, 255); d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); TEX[key] = c; return c;
}
function parquetCanvas() {
  if (TEX._parquet) return TEX._parquet;
  const N = 512, rows = 6, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); const img = g.createImageData(N, N), d = img.data;
  const fb = periodicNoise(77), A = hexRGB('#B88F63'), B = hexRGB('#87603C'), rh = N / rows;
  for (let y = 0; y < N; y++) {
    const row = Math.floor(y / rh), off = ((row * 0.37) % 1) * N, vy = (y % rh) / rh;
    for (let x = 0; x < N; x++) {
      const xx = (x + off) % N, plank = Math.floor(xx / (N / 2)), seed = (row * 7 + plank * 13) % 17, tint = .9 + (seed / 17) * .2;
      const col = woodPixel(fb, x / N, ((row + vy * .9) / rows + seed * .031) % 1, A, B, tint);
      const joint = (y % rh) < 1.2 || (xx % (N / 2)) < 1.2 ? .55 : 1, i = (y * N + x) * 4;
      d[i] = clamp(col[0] * joint, 0, 255); d[i + 1] = clamp(col[1] * joint, 0, 255); d[i + 2] = clamp(col[2] * joint, 0, 255); d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0); TEX._parquet = c; return c;
}
function plasterCanvas() {
  if (TEX._plaster) return TEX._plaster;
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); const img = g.createImageData(N, N), d = img.data; const fb = periodicNoise(91), A = hexRGB('#ECE7DF');
  for (let i = 0, y = 0; y < N; y++) for (let x = 0; x < N; x++, i += 4) { const l = 1 + (fb(x / N * 4, y / N * 4, 4, 4, 4) - .5) * .06; d[i] = A[0] * l; d[i + 1] = A[1] * l; d[i + 2] = A[2] * l; d[i + 3] = 255; }
  g.putImageData(img, 0, 0); TEX._plaster = c; return c;
}
function contactCanvas() {
  if (TEX._contact) return TEX._contact;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.6, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); TEX._contact = c; return c;
}
function texURL(f) { return DURL[f.id] || (DURL[f.id] = texCanvas(f, 128).toDataURL('image/jpeg', .85)); }
function shade(hex, f) { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); const n = m ? parseInt(m[1], 16) : 0xC8A273; const k = (v) => clamp(Math.round(v * f), 0, 255); return `rgb(${k((n >> 16) & 255)},${k((n >> 8) & 255)},${k(n & 255)})`; }
function envCanvas() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(.42, '#ECE7DF'); gr.addColorStop(.55, '#B6A795'); gr.addColorStop(1, '#4E4339');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#FFFFFF'; g.fillRect(48, 38, 80, 62); g.fillRect(300, 26, 120, 72); g.fillStyle = '#FFF4E2'; g.fillRect(200, 8, 50, 20);
  return c;
}
function makeEnv(renderer) {
  // A small photo studio rendered once into the reflection map: bright softboxes on a grey room. Unlike a flat
  // gradient it carries real highlights (values above white), which is what makes varnish, paint and metal read as real.
  try {
    const sc = new THREE.Scene(), geo = new THREE.BoxGeometry(1, 1, 1);
    const box = (w, h, d, x, y, z, c, k, side) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).convertSRGBToLinear().multiplyScalar(k), side: side || THREE.FrontSide })); m.scale.set(w, h, d); m.position.set(x, y, z); sc.add(m); return m; };
    box(12, 6, 12, 0, 2.5, 0, '#BDB7AF', 1, THREE.BackSide);
    box(12, .1, 12, 0, -.45, 0, '#8E8172', 1);
    box(5.5, .05, 4.5, 0, 5.4, 1.2, '#FFFFFF', 11);
    box(.05, 3.2, 4.5, -5.9, 2.6, 1.8, '#FFF0DC', 8);
    box(.05, 2.2, 3, 5.9, 2.2, 1, '#DCE6FF', 2.2);
    box(5, 3, .05, 0, 2.6, 5.9, '#FFFFFF', 2.6);
    const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(sc, .035, .1, 40); pm.dispose(); geo.dispose(); sc.traverse((o) => { if (o.material) o.material.dispose(); });
    return rt.texture;
  } catch {
    try { const tex = new THREE.CanvasTexture(envCanvas()); tex.mapping = THREE.EquirectangularReflectionMapping; tex.encoding = THREE.sRGBEncoding;
      const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromEquirectangular(tex); pm.dispose(); tex.dispose(); return rt.texture; } catch { return null; }
  }
}
/* Soft darkening where panels meet (inside a case, the light never reaches the corners): the cue the eye uses most to tell a real object from a drawing */
/* Le fond de studio : un blanc qui n'est pas tout a fait plat. Les deux couleurs de la marque, posees
   tres diluees dans les angles du mur — chaude en bas a droite, froide en haut a gauche. Le meuble reste
   decoupe sur du blanc la ou il se tient, et le verre pose par-dessus a enfin quelque chose a prendre.
   C'est ce que fait un fond de studio peint : il n'est jamais uniforme, sinon l'image est morte. */
function bgCanvas() {
  if (TEX._bg) return TEX._bg;
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, N, N);
  const wash = (x, y, r, col, a) => {
    const gr = g.createRadialGradient(N * x, N * y, 0, N * x, N * y, N * r);
    gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, N, N);
  };
  /* Le mur fait quatorze metres de large pour cinq de haut, et la vue n'en montre qu'une bande basse :
     les couleurs sont donc posees la, au ras du sol, sinon elles tombent hors cadre. En canvas, y = 1
     est le bas de la texture. */
  wash(.06, .95, .62, '54,112,114', .46);   // teal, a gauche
  wash(.94, .95, .62, '250,72,0', .48);     // orange, a droite
  wash(.50, 1.04, .52, '200,190,181', .30); // greige, au ras du sol
  TEX._bg = c; return c;
}
function haloCanvas() {
  if (TEX._halo) return TEX._halo;
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  const gr = g.createRadialGradient(N / 2, N * .56, 6, N / 2, N * .56, N * .5);
  gr.addColorStop(0, 'rgba(255,248,236,.5)'); gr.addColorStop(.45, 'rgba(255,245,230,.22)'); gr.addColorStop(1, 'rgba(255,245,230,0)');
  g.fillStyle = gr; g.fillRect(0, 0, N, N); TEX._halo = c; return c;
}
function aoCanvas() {
  if (TEX._ao) return TEX._ao;
  const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), img = g.createImageData(N, N), d = img.data;
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i += 4) {
    const u = x / (N - 1), v = y / (N - 1), e = Math.min(u, 1 - u, v * 1.25, (1 - v) * .8), t = clamp(e / .3, 0, 1), sm = t * t * (3 - 2 * t);
    d[i] = 26; d[i + 1] = 18; d[i + 2] = 12; d[i + 3] = 255 * (.05 + .4 * (1 - sm));
  }
  g.putImageData(img, 0, 0); TEX._ao = c; return c;
}

/* ================= example photo ================= */
function examplePhoto() {
  // No photo yet: a quiet, empty wall to draw on (no fake objects).
  const c = document.createElement('canvas'); c.width = 1200; c.height = 840; const g = c.getContext('2d');
  const wall = g.createLinearGradient(0, 0, 0, 640); wall.addColorStop(0, '#E9E5DE'); wall.addColorStop(1, '#DDD8CF'); g.fillStyle = wall; g.fillRect(0, 0, 1200, 660);
  const fl = g.createLinearGradient(0, 660, 0, 840); fl.addColorStop(0, '#C9B9A2'); fl.addColorStop(1, '#B7A58C'); g.fillStyle = fl; g.fillRect(0, 660, 1200, 180);
  g.fillStyle = '#F4F1EC'; g.fillRect(0, 648, 1200, 14);
  g.strokeStyle = 'rgba(0,0,0,.06)'; g.lineWidth = 2; for (let x = -200; x < 1400; x += 150) { g.beginPath(); g.moveTo(x, 662); g.lineTo(x - 90, 840); g.stroke(); }
  const img = new Image(); img.src = c.toDataURL('image/jpeg', .9); return img;
}

/* ================= canvas helpers ================= */
function fitCanvas(cv) {
  const img = S.photo; if (!img || !img.naturalWidth) return;
  const W = 1000, H = Math.round(W * img.naturalHeight / img.naturalWidth);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
}
function photoCache(W, H) { // the photo, once, at the size of the canvas: redrawing a 12-megapixel image at every finger move is what made dragging stutter
  const c = S._pc; if (c && c.img === S.photo && c.W === W && c.H === H) return c.cv;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.getContext('2d').drawImage(S.photo, 0, 0, W, H); S._pc = { img: S.photo, W, H, cv }; return cv;
}
function drawPhoto(cv) {
  fitCanvas(cv); const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
  if (S.photo && S.photo.naturalWidth) g.drawImage(photoCache(cv.width, cv.height), 0, 0);
  return g;
}
function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
function head(g, x1, y1, x2, y2, s) { const a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - s * Math.cos(a - .45), y2 - s * Math.sin(a - .45)); g.lineTo(x2 - s * Math.cos(a + .45), y2 - s * Math.sin(a + .45)); g.closePath(); g.fill(); }
function arrow(g, x1, y1, x2, y2, s) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); head(g, x1, y1, x2, y2, s); head(g, x2, y2, x1, y1, s); }
function badge(g, x, y, t, r) {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = '#0E0F11'; g.fill(); g.lineWidth = r * .16; g.strokeStyle = '#FA4800'; g.stroke();
  g.fillStyle = '#FA4800'; g.font = `700 ${Math.round(r * 1.05)}px "Geist", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + r * .06); g.restore();
}
/* Zones on the photo: the selected one has round handles in its corners and labelled dimensions that can be tapped. */
const fmtMM = (v) => (pos(v) ? unum(pos(v)) + ' ' + UNIT : '?');   // les étiquettes posées sur la photo suivent l'unité choisie
function pill(g, x, y, txt, k, strong) {
  g.font = `700 ${Math.round(12.5 * k)}px "Geist", system-ui, sans-serif`;
  const w = g.measureText(txt).width + 16 * k, h = 24 * k;
  g.fillStyle = strong ? '#FA4800' : 'rgba(14,15,17,.85)'; rr(g, x - w / 2, y - h / 2, w, h, h / 2); g.fill();
  if (!strong) { g.strokeStyle = '#FA4800'; g.lineWidth = 1.2 * k; g.stroke(); }
  g.fillStyle = strong ? '#17130C' : '#F2F1EE'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x, y + .5 * k);
  return { x: x - w / 2, y: y - h / 2, w, h };
}
/* ================= zones in perspective =================
   A zone is the rectangle of wall the furniture stands against, as seen in the photo: 4 free corners
   (z.q, normalised, top-left → top-right → bottom-right → bottom-left) plus a depth pulled toward the viewer.
   From the shape of that rectangle COTEO recovers the camera (focal length, position), hence the real
   proportions of the space: one typed measure gives the two others, and the furniture is later rendered
   in the photo with the very same camera. z.x/z.y/z.w/z.h stay the bounding box of the 4 corners. */
const R10 = (v) => Math.round(v / 10) * 10;
function zq(z) { return z.q || (z.q = [[z.x, z.y], [z.x + z.w, z.y], [z.x + z.w, z.y + z.h], [z.x, z.y + z.h]]); }
/* ================= la zone, un rectangle sur le mur =================
   Le premier modele etait un quadrilatere libre : quatre coins independants, chacun tire a part. Mathema-
   tiquement juste — c'est ce qu'il faut pour une photo de biais — mais a l'usage, chaque coin tire
   deformait la zone dans tous les sens, et personne ne savait comment la remettre d'aplomb.
   Une zone est donc d'abord un rectangle : on le deplace en le glissant, on l'agrandit par un coin, et il
   reste un rectangle. Ce qu'une photo de biais change, c'est une seule chose — le cote le plus loin parait
   plus court — et ca se regle avec un seul curseur, l'angle du mur. Les quatre coins du modele en sont
   deduits, et tout le reste (la pose 3D, les cotes, le rendu dans la photo) continue d'en partir. */
const ANG_MAX = 40;
function rectToQ(z) {
  const r = z.rect; if (!r) return;
  const a = clamp(num(z.ang), -ANG_MAX, ANG_MAX) * Math.PI / 180;
  const d = r.h * Math.min(.42, Math.abs(Math.sin(a)) * .55) / 2;   // de combien le cote lointain raccourcit, en haut et en bas
  const tl = [r.x, r.y], bl = [r.x, r.y + r.h], tr = [r.x + r.w, r.y], br = [r.x + r.w, r.y + r.h];
  if (a > 0) { tr[1] += d; br[1] -= d; } else if (a < 0) { tl[1] += d; bl[1] -= d; }
  z.q = [tl, tr, br, bl]; z._pk = null;
}
function presetRect() {
  const tall = ['dressing', 'biblio', 'escalier'].includes(S.project);
  return tall ? { x: .2, y: .14, w: .6, h: .72 } : { x: .12, y: .46, w: .76, h: .34 };
}
function rectZone(x, y, w, h, extra) {
  const z = { rect: { x, y, w, h }, ang: 0, A: '', B: '', C: '', D: 0, man: {}, dr: .22, ...(extra || {}) };
  rectToQ(z); zBox(z); return z;
}
// le retrait du cote lointain, pour qu'un coin tire sur ce cote-la tombe sous le doigt
function rectInset(z) { const a = clamp(num(z.ang), -ANG_MAX, ANG_MAX) * Math.PI / 180; return { side: a > 0 ? 'R' : a < 0 ? 'L' : '', d: z.rect.h * Math.min(.42, Math.abs(Math.sin(a)) * .55) / 2 }; }
function zBox(z) { const q = zq(z), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]); z.x = Math.min(...xs); z.y = Math.min(...ys); z.w = Math.max(...xs) - z.x; z.h = Math.max(...ys) - z.y; }
function zMan(z) { return z.man || (z.man = { A: !!pos(z.A), B: !!pos(z.B), C: !!pos(z.C) }); }
function zDepth(z) { const m = zMan(z); return m.C && pos(z.C) && pos(z.A) ? clamp(pos(z.C) / pos(z.A), .02, 3) : (z.dr || (z.dr = pos(z.C) && pos(z.A) ? pos(z.C) / pos(z.A) : .22)); }
function zonePoseH(z, W, H, f) {
  const [p0, p1, p2, p3] = zq(z).map(([x, y]) => [x * W - W / 2, y * H - H / 2]);
  // homography of the unit square onto the 4 corners (Heckbert)
  const dx1 = p1[0] - p2[0], dx2 = p3[0] - p2[0], sx = p0[0] - p1[0] + p2[0] - p3[0];
  const dy1 = p1[1] - p2[1], dy2 = p3[1] - p2[1], sy = p0[1] - p1[1] + p2[1] - p3[1];
  const den = dx1 * dy2 - dx2 * dy1 || 1e-9, g = (sx * dy2 - dx2 * sy) / den, h = (dx1 * sy - sx * dy1) / den;
  const a = p1[0] - p0[0] + g * p1[0], b = p3[0] - p0[0] + h * p3[0], c = p0[0];
  const d = p1[1] - p0[1] + g * p1[1], e = p3[1] - p0[1] + h * p3[1], f0 = p0[1];
  const n1 = [a / f, d / f, g], n2 = [b / f, e / f, h], l1 = Math.hypot(...n1) || 1e-9, l2 = Math.hypot(...n2) || 1e-9;
  const r1 = n1.map((v) => v / l1); let r2 = n2.map((v) => v / l2); const dt = r1[0] * r2[0] + r1[1] * r2[1] + r1[2] * r2[2];
  r2 = r2.map((v, i) => v - dt * r1[i]); const l = Math.hypot(...r2) || 1e-9; r2 = r2.map((v) => v / l);
  const r3 = [r1[1] * r2[2] - r1[2] * r2[1], r1[2] * r2[0] - r1[0] * r2[2], r1[0] * r2[1] - r1[1] * r2[0]];
  // o: top-left corner, r1: along the width, r2: downward, r3: into the wall — camera axes (x right, y down, z forward), in units of the width A
  return { f, ratio: clamp(l2 / l1, .02, 50), o: [c / f / l1, f0 / f / l1, 1 / l1], r1, r2, r3, W, H };
}
/* The pose of the wall rectangle, made robust. Four corners placed with a finger never form a perfect perspective
   rectangle, and a free fit turns that noise into a tilted, "falling" piece of furniture. So the fit knows what a
   room is: the wall is vertical, its top and bottom edges are horizontal, and the phone was held nearly level.
   Unknowns: camera pitch and (penalised) roll, the wall's angle, where the rectangle is, and its proportions.
   The focal length comes from the photo's own data (EXIF) when present, else a phone main camera is assumed. */
function photoFocal(W, H) { const f35 = S.f35 > 8 && S.f35 < 200 ? S.f35 : 26; return f35 / 43.27 * Math.hypot(W, H); }
function zonePose(z, W, H, fForce) {
  const f = fForce || photoFocal(W, H), P0 = zonePoseH(z, W, H, f), q = zq(z).map(([x, y]) => [x * W - W / 2, y * H - H / 2]);
  const key = q.flat().map((v) => v.toFixed(1)).join() + '|' + f.toFixed(1); if (z._pk === key && z._pp) return z._pp;
  const basis = (th, ps, ph) => {
    const ct = Math.cos(th), st = Math.sin(th), cp = Math.cos(ps), sp = Math.sin(ps);
    const g = [-sp * ct, cp * ct, st], e1 = [cp, sp, 0], e3 = [sp * st, -cp * st, ct], c = Math.cos(ph), s2 = Math.sin(ph);
    const r1 = [c * e1[0] + s2 * e3[0], c * e1[1] + s2 * e3[1], c * e1[2] + s2 * e3[2]];
    return { r1, r2: g, r3: [r1[1] * g[2] - r1[2] * g[1], r1[2] * g[0] - r1[0] * g[2], r1[0] * g[1] - r1[1] * g[0]] };
  };
  const g0 = P0.r2, th0 = Math.asin(clamp(g0[2], -1, 1)), ps0 = Math.atan2(-g0[0], g0[1]);
  const e1 = [Math.cos(ps0), Math.sin(ps0), 0], e3 = [Math.sin(ps0) * Math.sin(th0), -Math.cos(ps0) * Math.sin(th0), Math.cos(th0)];
  const dot = (a, b2) => a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2];
  let p = [th0, ps0, Math.atan2(dot(P0.r1, e3), dot(P0.r1, e1)), P0.o[0], P0.o[1], P0.o[2], P0.ratio];
  const long = Math.max(W, H), LAM = long * .22, C4 = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const res = (v) => {
    const B = basis(v[0], v[1], v[2]), out = [];
    C4.forEach(([s, t], i) => { const X = v[3] + s * B.r1[0] + t * v[6] * B.r2[0], Y = v[4] + s * B.r1[1] + t * v[6] * B.r2[1], Z = Math.max(1e-4, v[5] + s * B.r1[2] + t * v[6] * B.r2[2]); out.push(f * X / Z - q[i][0], f * Y / Z - q[i][1]); });
    out.push(LAM * v[1]); return out; // the roll costs: a level phone is the rule
  };
  const sq = (r) => r.reduce((a, b2) => a + b2 * b2, 0);
  let r = res(p), cost = sq(r), mu = 1e-3;
  if (isFinite(cost)) for (let it = 0; it < 24 && cost > 1e-6; it++) { // Levenberg-Marquardt, numeric Jacobian (7 unknowns, 9 residuals)
    const n = 7, m = r.length, J = []; for (let j = 0; j < n; j++) { const h = 1e-5 * Math.max(1, Math.abs(p[j])), v = p.slice(); v[j] += h; const r2 = res(v); J.push(r2.map((x, i) => (x - r[i]) / h)); }
    const A = [], g = []; for (let i = 0; i < n; i++) { A.push([]); let gi = 0; for (let k2 = 0; k2 < m; k2++) gi += J[i][k2] * r[k2]; g.push(-gi); for (let j = 0; j < n; j++) { let a2 = 0; for (let k2 = 0; k2 < m; k2++) a2 += J[i][k2] * J[j][k2]; A[i].push(a2); } }
    let ok = false;
    for (let tr = 0; tr < 6 && !ok; tr++) {
      const M = A.map((row, i) => row.map((x, j) => (i === j ? x * (1 + mu) + 1e-12 : x)).concat([g[i]]));
      for (let c = 0; c < n; c++) { let pv = c; for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[pv][c])) pv = i; [M[c], M[pv]] = [M[pv], M[c]]; const d = M[c][c] || 1e-12; for (let i = 0; i < n; i++) if (i !== c) { const k2 = M[i][c] / d; for (let j = c; j <= n; j++) M[i][j] -= k2 * M[c][j]; } }
      const v = p.map((x, i) => x + M[i][n] / (M[i][i] || 1e-12)); v[6] = clamp(v[6], .02, 50);
      const r2 = res(v), c2 = sq(r2);
      if (isFinite(c2) && c2 < cost) { const gain = cost - c2; p = v; r = r2; cost = c2; mu = Math.max(1e-7, mu * .3); ok = true; if (gain < 1e-7) it = 99; } else mu *= 8;
    }
    if (!ok) break;
  }
  let out = P0;
  if (p.every(isFinite) && p[5] > 0) { const B = basis(p[0], p[1], p[2]); out = { f, ratio: clamp(p[6], .02, 50), o: [p[3], p[4], p[5]], r1: B.r1, r2: B.r2, r3: B.r3, W, H, roll: p[1], pitch: p[0] }; }
  z._pk = key; z._pp = out; return out;
}
// point of the box: s along the width (0..1), t down the height (0..1), c toward the viewer (in widths) → canvas pixel
function zonePt(P, s, t, c) {
  const X = P.o[0] + s * P.r1[0] + t * P.ratio * P.r2[0] - c * P.r3[0], Y = P.o[1] + s * P.r1[1] + t * P.ratio * P.r2[1] - c * P.r3[1], Z = Math.max(1e-4, P.o[2] + s * P.r1[2] + t * P.ratio * P.r2[2] - c * P.r3[2]);
  return [P.W / 2 + P.f * X / Z, P.H / 2 + P.f * Y / Z];
}
function zone3(P, s, t, c) { return [0, 1, 2].map((i) => P.o[i] + s * P.r1[i] + t * P.ratio * P.r2[i] - c * P.r3[i]); }
/* ================= les obstacles du mur =================
   Un radiateur, une prise, un tuyau, une plinthe : ce qui est sur le mur decide de ce qu'on peut y poser.
   On les marque sur la photo, dans le repere de la zone elle-meme : un rectangle en (s, t), s de gauche a
   droite, t du haut vers le bas, comme les quatre coins de la zone. Les millimetres en decoulent, puisque
   la zone, elle, est cotee. */
const OBS = [
  ['radiateur', 'Radiateur', 120, 'Le meuble ne peut ni le couvrir ni passer devant : il faut le contourner ou passer au-dessus.'],
  ['tuyau', 'Tuyau', 60, 'Une saignée dans le dos suffit s’il est fin ; sinon le meuble le contourne.'],
  ['appui', 'Appui de fenêtre', 40, 'Le meuble s’arrête dessous, ou le contourne.'],
  ['prise', 'Prise ou interrupteur', 25, 'Rien à contourner : le meuble aura un passe-câble dans le dos, juste en face, à ces cotes.'],
  ['plinthe', 'Plinthe', 20, 'Une découpe dans le bas du dos et des côtés, pour que le meuble touche le mur.'],
  ['autre', 'Autre', 50, ''],
];
const obsDef = (k) => OBS.find((o) => o[0] === k) || OBS[OBS.length - 1];
// Le rectangle marque, en millimetres de la zone : x depuis le bord gauche, y depuis le sol.
/* Une cote de zone pas encore mesurée : l'estimation de l'IA, à défaut une valeur par défaut. Les obstacles
   en ont besoin pour se lire en millimètres avant qu'on ait tout mesuré. */
const zoneDim = (z, k, d) => pos(z[k]) || (z.est && pos(z.est[k])) || d;
function obsMM(z, o) {
  const A = zoneDim(z, 'A', 1000), B = zoneDim(z, 'B', 600);
  /* Des cotes prises au mètre font foi : le rectangle sur la photo s'y recale, même si la zone change de
     taille ensuite. Sans elles, ce sont les fractions du tracé qui donnent les millimètres. */
  if (o.mm) {
    const m = o.mm; Object.assign(o, { s0: clamp(m.x / A, 0, 1), s1: clamp((m.x + m.w) / A, 0, 1), t1: clamp(1 - m.y / B, 0, 1), t0: clamp(1 - (m.y + m.h) / B, 0, 1) });
    return { x: m.x, w: m.w, y: m.y, h: m.h, d: Math.max(0, num(o.d)) };
  }
  const s0 = Math.min(o.s0, o.s1), s1 = Math.max(o.s0, o.s1), t0 = Math.min(o.t0, o.t1), t1 = Math.max(o.t0, o.t1);
  return { x: s0 * A, w: Math.max(1, (s1 - s0) * A), y: (1 - t1) * B, h: Math.max(1, (t1 - t0) * B), d: Math.max(0, num(o.d)) };
}
/* L'inverse de la projection : un point de la photo, ou en est-il sur le mur ? Les quatre coins de la zone
   forment une homographie du carre unite ; on l'inverse une fois, et chaque point se relit en (s, t). */
function quadInv(q) {
  const [x0, y0] = q[0], [x1, y1] = q[1], [x2, y2] = q[2], [x3, y3] = q[3];
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  let a, b, c, d, e, f, g, h;
  const den = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(sx) < 1e-9 && Math.abs(sy) < 1e-9) { g = 0; h = 0; a = x1 - x0; b = x3 - x0; d = y1 - y0; e = y3 - y0; }
  else if (Math.abs(den) < 1e-9) return null;
  else { g = (sx * dy2 - dx2 * sy) / den; h = (dx1 * sy - sx * dy1) / den; a = x1 - x0 + g * x1; b = x3 - x0 + h * x3; d = y1 - y0 + g * y1; e = y3 - y0 + h * y3; }
  c = x0; f = y0;
  const A = [[a, b, c], [d, e, f], [g, h, 1]];
  const det = A[0][0] * (A[1][1] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
  if (!isFinite(det) || Math.abs(det) < 1e-12) return null;
  const I = [
    [(A[1][1] - A[1][2] * A[2][1]) / det, -(A[0][1] - A[0][2] * A[2][1]) / det, (A[0][1] * A[1][2] - A[0][2] * A[1][1]) / det],
    [-(A[1][0] - A[1][2] * A[2][0]) / det, (A[0][0] - A[0][2] * A[2][0]) / det, -(A[0][0] * A[1][2] - A[0][2] * A[1][0]) / det],
    [(A[1][0] * A[2][1] - A[1][1] * A[2][0]) / det, -(A[0][0] * A[2][1] - A[0][1] * A[2][0]) / det, (A[0][0] * A[1][1] - A[0][1] * A[1][0]) / det]];
  return (px, py) => {
    const w = I[2][0] * px + I[2][1] * py + I[2][2];
    if (!w) return null;
    return [clamp((I[0][0] * px + I[0][1] * py + I[0][2]) / w, 0, 1), clamp((I[1][0] * px + I[1][1] * py + I[1][2]) / w, 0, 1)];
  };
}
// one typed measure is enough: the others follow from the photo (and stay editable)
function zoneAuto(z) {
  const cv = $('#cv1'), P = zonePose(z, cv.width, cv.height), m = zMan(z), dr = zDepth(z);
  const A = m.A && pos(z.A), B = m.B && pos(z.B), C = m.C && pos(z.C), base = A || (B ? B / P.ratio : 0) || (C ? C / dr : 0);
  if (!base) { ['A', 'B', 'C'].forEach((k) => { if (!m[k]) z[k] = ''; }); return; }
  if (!m.A) z.A = R10(base); if (!m.B) z.B = R10(base * P.ratio); if (!m.C) z.C = R10(base * dr);
}
function syncZoneInputs(i) {
  const z = S.zones[i]; if (!z) return; const m = zMan(z);
  ['A', 'B', 'C', 'D'].forEach((k) => {
    const inp = $(`#z${i}${k}`); if (!inp) return;
    if (document.activeElement !== inp) { inp.step = unitStep(); inp.value = pos(z[k]) ? unum(z[k]).replace(/\s/g, '').replace(',', '.') : ''; }
    const u = inp.parentElement.querySelector('.uu'); if (u) u.textContent = UNIT;
    if (z.est && +z.est[k] > 0) inp.placeholder = '≈ ' + unum(z.est[k]);
    if (k !== 'D') { const auto = !m[k] && pos(z[k]); inp.closest('.cote').classList.toggle('auto', !!auto); }
  });
}
function drawZonesOn(g, W, H, zones, sel, full, k) {
  k = k || 1; const hits = []; const GOLD = '#FA4800';
  const path = (pts) => { g.beginPath(); pts.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); };
  zones.forEach((z, i) => {
    const on = !full && i === sel, P = zonePose(z, W, H), dr = zDepth(z), m = zMan(z);
    const B4 = [[0, 0], [1, 0], [1, 1], [0, 1]], bk = B4.map(([s, t]) => zonePt(P, s, t, 0)), fr = B4.map(([s, t]) => zonePt(P, s, t, dr));
    g.save(); g.lineJoin = 'round';
    // The furniture as a solid, translucent block standing against the wall: only the faces turned toward
    // the camera are painted (top lighter, sides darker), hidden edges stay thin and dashed.
    const c3 = (pts) => pts.reduce((a, [s, t, c]) => { const v = zone3(P, s, t, c); return [a[0] + v[0] / 4, a[1] + v[1] / 4, a[2] + v[2] / 4]; }, [0, 0, 0]);
    const F = (n, sign, st3, pts, tone) => { const ctr = c3(st3); return { vis: sign * (n[0] * ctr[0] + n[1] * ctr[1] + n[2] * ctr[2]) < 0, pts, tone }; };
    const q3 = (c) => B4.map(([s, t]) => [s, t, c]);
    const faces = [
      F(P.r2, 1, [[0, 1, 0], [1, 1, 0], [1, 1, dr], [0, 1, dr]], [bk[3], bk[2], fr[2], fr[3]], 'rgba(120,80,35,A)'),
      F(P.r1, -1, [[0, 0, 0], [0, 1, 0], [0, 1, dr], [0, 0, dr]], [bk[0], bk[3], fr[3], fr[0]], 'rgba(196,140,72,A)'),
      F(P.r1, 1, [[1, 0, 0], [1, 1, 0], [1, 1, dr], [1, 0, dr]], [bk[1], bk[2], fr[2], fr[1]], 'rgba(196,140,72,A)'),
      F(P.r2, -1, [[0, 0, 0], [1, 0, 0], [1, 0, dr], [0, 0, dr]], [bk[0], bk[1], fr[1], fr[0]], 'rgba(255,222,170,A)'),
      F(P.r3, -1, q3(dr), fr, 'rgba(250,72,0,A)')];
    const al = on ? 1 : .6;
    path([bk[3], bk[2], fr[2], fr[3]]); g.fillStyle = `rgba(0,0,0,${.2 * al})`; g.fill(); // where it stands on the floor
    g.setLineDash([5 * k, 5 * k]); g.strokeStyle = `rgba(250,72,0,${.55 * al})`; g.lineWidth = 1.1 * k;
    path(bk); g.stroke(); path(fr); g.stroke(); bk.forEach((pt, j) => { g.beginPath(); g.moveTo(...pt); g.lineTo(...fr[j]); g.stroke(); }); g.setLineDash([]);
    faces.filter((f) => f.vis).forEach((f, j) => { path(f.pts); g.fillStyle = f.tone.replace('A', String((f.tone.includes('255,222') ? .5 : f.tone.includes('196,') ? .46 : .34) * al)); g.fill(); g.strokeStyle = on ? GOLD : 'rgba(250,72,0,.8)'; g.lineWidth = (on ? 2 : 1.4) * k; g.stroke(); });
    // number
    const r = 10 * k, nx = (fr[0][0] * 3 + fr[2][0]) / 4, ny = (fr[0][1] * 3 + fr[2][1]) / 4;
    g.fillStyle = on ? GOLD : 'rgba(250,72,0,.85)'; g.beginPath(); g.arc(nx, ny, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#17130C'; g.font = `700 ${Math.round(12 * k)}px "Geist", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), nx, ny + .5 * k);
    if (on) {
      // the 4 corners on the wall
      /* Des poignees qu'on voit et qu'on vise : un disque blanc de bonne taille, avec une fleche qui dit
         dans quel sens il tire. Les petits points d'avant ne se distinguaient pas de la photo. */
      const cq = zq(z).map(([a, b]) => [a * W, b * H]), cx0 = cq.reduce((t, p) => t + p[0], 0) / 4, cy0 = cq.reduce((t, p) => t + p[1], 0) / 4;
      cq.forEach(([x, y]) => {
        const R = 15 * k;
        g.save(); g.shadowColor = 'rgba(17,54,62,.35)'; g.shadowBlur = 10 * k; g.shadowOffsetY = 3 * k;
        g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.fillStyle = '#FFFFFF'; g.fill(); g.restore();
        g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.strokeStyle = GOLD; g.lineWidth = 2.6 * k; g.stroke();
        // la fleche pointe vers l'exterieur : on tire le coin pour agrandir
        const ux = Math.sign(x - cx0) || 1, uy = Math.sign(y - cy0) || 1, a = 5.5 * k;
        g.strokeStyle = '#11363E'; g.lineWidth = 2.2 * k; g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath(); g.moveTo(x - ux * a, y - uy * a); g.lineTo(x + ux * a, y + uy * a);
        g.moveTo(x + ux * a, y + uy * a - uy * a * .9); g.lineTo(x + ux * a, y + uy * a); g.lineTo(x + ux * a - ux * a * .9, y + uy * a); g.stroke();
      });
      if (z.rect) {   // au centre, la croix de deplacement : glisser ici deplace toute la zone
        const R = 17 * k;
        g.save(); g.shadowColor = 'rgba(17,54,62,.35)'; g.shadowBlur = 12 * k; g.shadowOffsetY = 3 * k;
        g.beginPath(); g.arc(cx0, cy0, R, 0, Math.PI * 2); g.fillStyle = 'rgba(17,54,62,.88)'; g.fill(); g.restore();
        g.strokeStyle = '#FFFFFF'; g.lineWidth = 2 * k; g.lineCap = 'round'; g.lineJoin = 'round'; const a = 8 * k, h2 = 3.2 * k;
        g.beginPath(); g.moveTo(cx0 - a, cy0); g.lineTo(cx0 + a, cy0); g.moveTo(cx0, cy0 - a); g.lineTo(cx0, cy0 + a);
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { g.moveTo(cx0 + dx * a - dy * h2 - dx * h2, cy0 + dy * a - dx * h2 - dy * h2); g.lineTo(cx0 + dx * a, cy0 + dy * a); g.lineTo(cx0 + dx * a + dy * h2 - dx * h2, cy0 + dy * a + dx * h2 - dy * h2); });
        g.stroke();
      }
      // depth handle: the front corner that sits best inside the photo
      const inside = ([x, y]) => x > 24 * k && x < W - 24 * k && y > 24 * k && y < H - 24 * k;
      /* Une zone rectangle n'a pas de poignee de profondeur : elle tombait sur un coin et rendait le geste
         ambigu. Sa profondeur est le chiffre C, calcule d'apres la photo et corrigeable a la main. */
      const hi = [3, 2, 0, 1].find((j) => inside(fr[j])); const hj = hi === undefined ? 3 : hi, hp = [clamp(fr[hj][0], 16 * k, W - 16 * k), clamp(fr[hj][1], 16 * k, H - 16 * k)];
      z._dh = z.rect ? null : { j: hj, x: hp[0], y: hp[1] };
      if (!z.rect) {
      g.beginPath(); g.arc(hp[0], hp[1], 11 * k, 0, Math.PI * 2); g.fillStyle = GOLD; g.fill(); g.strokeStyle = '#17130C'; g.lineWidth = 2 * k;
      const ux = hp[0] - bk[hj][0], uy = hp[1] - bk[hj][1], ul = Math.hypot(ux, uy) || 1, ax = ux / ul * 5 * k, ay = uy / ul * 5 * k;
      g.beginPath(); g.moveTo(hp[0] - ax, hp[1] - ay); g.lineTo(hp[0] + ax, hp[1] + ay); g.moveTo(hp[0] + ax - ay * .7 - ax * .6, hp[1] + ay + ax * .7 - ay * .6); g.lineTo(hp[0] + ax, hp[1] + ay); g.lineTo(hp[0] + ax + ay * .7 - ax * .6, hp[1] + ay - ax * .7 - ay * .6); g.stroke();
      }
      // Les obstacles marques sur ce mur : poses a plat sur la face avant de la zone, hachures.
      (z.obs || []).forEach((ob) => {
        if (ob.mm) obsMM(z, ob);   // recale le tracé sur les cotes mesurées
        const s0 = Math.min(ob.s0, ob.s1), s1 = Math.max(ob.s0, ob.s1), t0 = Math.min(ob.t0, ob.t1), t1 = Math.max(ob.t0, ob.t1);
        const pts = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]].map(([a, b]) => zonePt(P, a, b, 0));
        path(pts); g.fillStyle = 'rgba(17,54,62,.42)'; g.fill(); g.strokeStyle = '#11363E'; g.lineWidth = 2 * k; g.stroke();
        const cx = (pts[0][0] + pts[2][0]) / 2, cy = (pts[0][1] + pts[2][1]) / 2;
        g.font = `700 ${Math.round(11 * k)}px "Geist", system-ui, sans-serif`; g.fillStyle = '#FFFFFF'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(obsDef(ob.kind)[1].split(' ')[0], cx, cy);
      });
      
      // measures: A under the front, B beside it, C along the depth
      const lbl = (key) => `${key}  ${!m[key] && pos(z[key]) ? '≈ ' : ''}${fmtMM(z[key])}`, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      // un bord qui sort de la photo est mesure sur sa partie visible : sinon son chiffre partait hors cadre
      const cl = (q) => [clamp(q[0], 0, W), clamp(q[1], 0, H)];
      const pa = mid(cl(fr[3]), cl(fr[2])), pb = mid(cl(fr[1]), cl(fr[2])), oj = hj === 3 ? 2 : hj === 2 ? 3 : hj === 0 ? 1 : 0, pc = mid(bk[oj], fr[oj]);
      // labels step aside from the corners, the handle and each other
      // les poignees sont prises : les quatre coins, et selon la zone la croix du centre ou la poignee de profondeur
      const busy = [...bk, ...cq].map(([x, y]) => ({ x: x - 18 * k, y: y - 18 * k, w: 36 * k, h: 36 * k })).concat([
        z.rect ? { x: cx0 - 21 * k, y: cy0 - 21 * k, w: 42 * k, h: 42 * k } : { x: hp[0] - 18 * k, y: hp[1] - 18 * k, w: 36 * k, h: 36 * k }]);
      const put = (key, x, y, txt, strong, dirY) => {
        g.font = `700 ${Math.round(12.5 * k)}px "Geist", system-ui, sans-serif`; const w = g.measureText(txt).width + 16 * k, h = 24 * k;
        // la place la plus proche qui ne touche ni un coin, ni la poignee, ni une autre etiquette
        ({ x, y } = placeLabels([{ x, y, w, h, stepY: 14 * k, stepX: w * .55, dirs: [[0, dirY], [0, -dirY], [1, 0], [-1, 0], [1, dirY], [-1, dirY]] }], W, H, busy, { margin: 4 * k, pad: 3 * k, rings: 9 })[0]);
        const r = pill(g, x, y, txt, k, strong); busy.push(r); hits.push({ zone: i, key, r });
      };
      put('A', pa[0], pa[1] + 22 * k, lbl('A'), !pos(z.A), 1);
      put('B', pb[0] + (fr[1][0] >= fr[0][0] ? 1 : -1) * 34 * k, pb[1], lbl('B'), !pos(z.B), -1);
      put('C', pc[0], pc[1], lbl('C'), !pos(z.C), -1);
      const topY = Math.min(bk[0][1], bk[1][1], fr[0][1], fr[1][1]), cxm = (bk[0][0] + bk[1][0]) / 2;
      put('del', cxm, topY - 24 * k > 16 * k ? topY - 24 * k : Math.max(bk[2][1], fr[2][1]) - 44 * k, '✕  Supprimer', false, -1);
    }
    g.restore();
  });
  return hits;
}
function drawCotes() {
  const cv = $('#cv1'); const g = drawPhoto(cv); const W = cv.width, H = cv.height, k = W / Math.max(200, cv.clientWidth || 360);
  S.zoneLabels = drawZonesOn(g, W, H, S.zones, S.sel, false, k) || [];
  const r = S.obsRect, zz = S.zones[S.sel];
  if (r && zz) {
    const P = zonePose(zz, W, H);
    const s0 = Math.min(r.s0, r.s1), s1 = Math.max(r.s0, r.s1), t0 = Math.min(r.t0, r.t1), t1 = Math.max(r.t0, r.t1);
    const pts = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]].map(([a, b]) => zonePt(P, a, b, 0));
    g.save(); g.beginPath(); pts.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath();
    g.fillStyle = 'rgba(17,54,62,.30)'; g.fill(); g.strokeStyle = '#11363E'; g.lineWidth = 2 * k; g.setLineDash([7 * k, 5 * k]); g.stroke(); g.restore();
  }
  const d = S.drawRect;
  if (d) { g.save(); g.fillStyle = 'rgba(250,72,0,.14)'; g.strokeStyle = '#FA4800'; g.lineWidth = 2 * k; g.setLineDash([7 * k, 5 * k]); const x = Math.min(d.x0, d.x1) * W, y = Math.min(d.y0, d.y1) * H, w = Math.abs(d.x1 - d.x0) * W, h = Math.abs(d.y1 - d.y0) * H; g.fillRect(x, y, w, h); g.strokeRect(x, y, w, h); g.restore(); }
  const lp = S.loupe;
  if (lp && S.photo && S.photo.naturalWidth) { // magnifier above the finger, to land a corner precisely
    const R = Math.min(64 * k, H * .24), Z = 2.4, px = lp.x * W, py = lp.y * H, cx = px < W / 2 ? W - R - 8 * k : R + 8 * k, cy = py < H / 2 ? H - R - 8 * k : R + 8 * k; // in the opposite corner of the photo, never under the finger
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
    g.fillStyle = '#0E0F11'; g.fillRect(cx - R, cy - R, R * 2, R * 2);
    { const nw = S.photo.naturalWidth, nh = S.photo.naturalHeight, hw2 = R / Z; g.drawImage(S.photo, (px - hw2) / W * nw, (py - hw2) / H * nh, 2 * hw2 / W * nw, 2 * hw2 / H * nh, cx - R, cy - R, 2 * R, 2 * R); }
    g.translate(cx, cy); g.scale(Z, Z); g.translate(-px, -py);
    const z = S.zones[S.sel]; if (z) { g.strokeStyle = '#FA4800'; g.lineWidth = 1.4 * k / Z; g.beginPath(); zq(z).forEach(([a, b], j) => (j ? g.lineTo(a * W, b * H) : g.moveTo(a * W, b * H))); g.closePath(); g.stroke(); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.restore(); g.save();
    g.strokeStyle = '#FA4800'; g.lineWidth = 3 * k; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.2 * k; g.beginPath(); g.moveTo(cx - 12 * k, cy); g.lineTo(cx - 3 * k, cy); g.moveTo(cx + 3 * k, cy); g.lineTo(cx + 12 * k, cy); g.moveTo(cx, cy - 12 * k); g.lineTo(cx, cy - 3 * k); g.moveTo(cx, cy + 3 * k); g.lineTo(cx, cy + 12 * k); g.stroke(); g.restore();
  }
}

/* ================= zones ================= */
// "Dessiner" arms the photo: one diagonal stroke of the finger creates the zone. Then each corner moves freely
// (with a magnifier), the round handle pulls the depth, and the whole box moves when dragged by its middle.
function setDrawing(on) {
  S.drawing = !!on; S.drawRect = null;
  $('.zphoto').classList.toggle('drawing', S.drawing); $('#drawBanner').hidden = !S.drawing; $('#drawStart').hidden = S.drawing || S.zones.length > 0;
  if (S.drawing) $('.zphoto').scrollIntoView({ behavior: 'smooth', block: 'center' });
}
(function () {
  const cv = $('#cv1'); let act = null, raf = 0, rafCb = null;
  const queueDraw = (cb) => { if (cb) rafCb = cb; if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (rafCb) { rafCb(); rafCb = null; } drawCotes(); }); }; // one redraw per screen frame, however fast the finger moves
  const pt = (cx, cy) => { const r = cv.getBoundingClientRect(); return { x: clamp((cx - r.left) / r.width, 0, 1), y: clamp((cy - r.top) / r.height, 0, 1), sx: cv.width / r.width, rx: cx - r.left, ry: cy - r.top }; };
  const inPoly = (x, y, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i][1] > y) !== (q[j][1] > y) && x < (q[j][0] - q[i][0]) * (y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) c = !c; return c; };
  function hitTest(cx, cy) {
    const p = pt(cx, cy), k = p.sx, X = p.rx * k, Y = p.ry * k, W = cv.width, H = cv.height;
    const z = S.zones[S.sel];
    if (z) { // corners first: they must stay reachable even under a label
      const q = zq(z); let best = -1, bd = 30 * k;
      q.forEach(([a, b], j) => { const d = Math.hypot(X - a * W, Y - b * H); if (d < bd) { bd = d; best = j; } });
      if (best >= 0) return { type: 'corner', c: best, i: S.sel };
      if (!z.rect && z._dh && Math.hypot(X - z._dh.x, Y - z._dh.y) < 24 * k) return { type: 'depth', i: S.sel };
    }
    for (const l of S.zoneLabels || []) if (X >= l.r.x - 4 * k && X <= l.r.x + l.r.w + 4 * k && Y >= l.r.y - 6 * k && Y <= l.r.y + l.r.h + 6 * k) return { type: 'label', l };
    for (let i = S.zones.length - 1; i >= 0; i--) {
      const zz = S.zones[i], P = zonePose(zz, W, H), dr = zDepth(zz), B4 = [[0, 0], [1, 0], [1, 1], [0, 1]];
      if (inPoly(X, Y, B4.map(([s, t]) => zonePt(P, s, t, dr))) || inPoly(X, Y, B4.map(([s, t]) => zonePt(P, s, t, 0)))) return { type: 'move', i };
    }
    return null;
  }
  // the page scrolls normally, except when drawing or when the finger lands on a zone
  cv.addEventListener('touchstart', (e) => { const t = e.touches[0]; if (S.drawing || (t && hitTest(t.clientX, t.clientY))) e.preventDefault(); }, { passive: false });
  // Le repere de la zone selectionnee, pour relire un point de la photo en (s, t) sur le mur.
  const zoneInv = () => {
    const z = S.zones[S.sel]; if (!z) return null;
    const P = zonePose(z, cv.width, cv.height);
    return quadInv([[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => zonePt(P, a, b, 0)));
  };
  cv.addEventListener('pointerdown', (e) => {
    if (S.obsDraw) {
      const inv = zoneInv(); if (!inv) return;
      const p = pt(e.clientX, e.clientY), st = inv(p.x * cv.width, p.y * cv.height); if (!st) return;
      act = { h: { type: 'obs' } }; S.obsRect = { s0: st[0], t0: st[1], s1: st[0], t1: st[1] };
      cv.setPointerCapture(e.pointerId); e.preventDefault(); return;
    }
    if (S.drawing) { const p = pt(e.clientX, e.clientY); act = { h: { type: 'draw' } }; S.drawRect = { x0: p.x, y0: p.y, x1: p.x, y1: p.y }; cv.setPointerCapture(e.pointerId); return; }
    const h = hitTest(e.clientX, e.clientY); if (!h) return;
    if (h.type === 'label') { act = { h, x0: e.clientX, y0: e.clientY }; return; }
    if (h.i !== S.sel) { S.sel = h.i; renderZones(); }
    const z = S.zones[h.i]; act = { h, start: pt(e.clientX, e.clientY), q0: zq(z).map((c) => [...c]), r0: z.rect ? { ...z.rect } : null, x0: e.clientX, y0: e.clientY };
    cv.setPointerCapture(e.pointerId); S.zonesTouched = true; $('.zonetip').hidden = true;
    if (h.type === 'corner') S.loupe = { x: z.q[h.c][0], y: z.q[h.c][1] };
    drawCotes();
  });
  cv.addEventListener('pointermove', (e) => {
    if (!act || act.h.type === 'label') return; const p = pt(e.clientX, e.clientY);
    if (act.h.type === 'obs') { const inv = zoneInv(); const st = inv && inv(p.x * cv.width, p.y * cv.height);
      if (st) { S.obsRect.s1 = st[0]; S.obsRect.t1 = st[1]; } queueDraw(); return; }
    if (act.h.type === 'draw') { S.drawRect.x1 = p.x; S.drawRect.y1 = p.y; queueDraw(); return; }
    const z = S.zones[act.h.i], dx = p.x - act.start.x, dy = p.y - act.start.y;
    if (z.rect && act.r0 && (act.h.type === 'move' || act.h.type === 'corner')) {
      const r0 = act.r0, MINW = .08, MINH = .05;
      if (act.h.type === 'move') {
        // toute la zone suit le doigt, sans jamais sortir de la photo
        z.rect = { ...r0, x: clamp(r0.x + dx, 0, 1 - r0.w), y: clamp(r0.y + dy, 0, 1 - r0.h) };
      } else {
        /* Un coin tire, le coin oppose reste ou il est : la zone s'agrandit ou se reduit, et reste un
           rectangle. Sur le cote lointain d'un mur de biais, le coin affiche est en retrait du rectangle ;
           on rend ce retrait au doigt, sinon la zone sauterait d'un cran au premier contact. */
        const c = act.h.c, ins = rectInset({ ...z, rect: r0 });
        const onFar = (ins.side === 'R' && (c === 1 || c === 2)) || (ins.side === 'L' && (c === 0 || c === 3));
        const fx = clamp(p.x, 0, 1), fy0 = clamp(p.y, 0, 1);
        const fy = onFar ? (c === 0 || c === 1 ? fy0 - ins.d : fy0 + ins.d) : fy0;
        let x0 = r0.x, x1 = r0.x + r0.w, y0 = r0.y, y1 = r0.y + r0.h;
        if (c === 0 || c === 3) x0 = Math.min(fx, x1 - MINW); else x1 = Math.max(fx, x0 + MINW);
        if (c === 0 || c === 1) y0 = Math.min(fy, y1 - MINH); else y1 = Math.max(fy, y0 + MINH);
        z.rect = { x: clamp(x0, 0, 1), y: clamp(y0, 0, 1), w: clamp(x1, 0, 1) - clamp(x0, 0, 1), h: clamp(y1, 0, 1) - clamp(y0, 0, 1) };
        S.loupe = { x: fx, y: fy0 };
      }
      rectToQ(z);
    } else if (act.h.type === 'move') {
      const xs = act.q0.map((c) => c[0]), ys = act.q0.map((c) => c[1]), mx = clamp(dx, -Math.min(...xs), 1 - Math.max(...xs)), my = clamp(dy, -Math.min(...ys), 1 - Math.max(...ys));
      z.q = act.q0.map(([a, b]) => [a + mx, b + my]);
    } else if (act.h.type === 'corner') {
      // the corner follows the finger; it only stops where the outline would fold over itself
      const c = act.h.c, q = act.q0.map((v) => [...v]); q[c] = [clamp(act.q0[c][0] + dx, 0, 1), clamp(act.q0[c][1] + dy, 0, 1)];
      const W = cv.width, H = cv.height, cr = (o, a, b) => ((a[0] - o[0]) * W) * ((b[1] - o[1]) * H) - ((a[1] - o[1]) * H) * ((b[0] - o[0]) * W);
      if ([0, 1, 2, 3].every((j) => cr(q[j], q[(j + 1) % 4], q[(j + 2) % 4]) > W * H * .0004)) z.q = q;
      S.loupe = { x: z.q[c][0], y: z.q[c][1] };
    } else if (act.h.type === 'depth') {
      // slide along the real depth direction: the closest point of that line to the finger
      const W = cv.width, H = cv.height, P = zonePose(z, W, H), [s, t] = [[0, 0], [1, 0], [1, 1], [0, 1]][z._dh.j], X = p.rx * p.sx, Y = p.ry * p.sx;
      let best = z.dr || .22, bd = Infinity; for (let c = .03; c <= 1.6; c += .01) { const [a, b] = zonePt(P, s, t, c), d = Math.hypot(a - X, b - Y); if (d < bd) { bd = d; best = c; } }
      z.dr = best; zMan(z).C = false;
    }
    zBox(z); zoneAuto(z); const zi = act.h.i; queueDraw(() => syncZoneInputs(zi));
  });
  const end = (e) => {
    if (!act) return; const a = act; act = null; S.loupe = null;
    if (a.h.type === 'obs') {
      const r = S.obsRect; S.obsRect = null;
      const z = S.zones[S.sel];
      if (e.type === 'pointerup' && r && z && Math.abs(r.s1 - r.s0) > .012 && Math.abs(r.t1 - r.t0) > .012) {
        const kind = S.obsKind || 'radiateur';
        z.obs = z.obs || [];
        z.obs.push({ kind, s0: r.s0, t0: r.t0, s1: r.s1, t1: r.t1, d: obsDef(kind)[2] });
        S.obsDraw = false; S.obsKind = null; renderZones(); drawCotes();
        toast(`${obsDef(kind)[1]} marqué · vérifiez sa saillie`); return;
      }
      drawCotes(); if (e.type === 'pointerup') toast('Glissez le doigt en diagonale pour entourer l’obstacle, dans la zone');
      return;
    }
    if (a.h.type === 'draw') {
      const d = S.drawRect; S.drawRect = null;
      if (e.type === 'pointerup' && d && Math.abs(d.x1 - d.x0) > .08 && Math.abs(d.y1 - d.y0) > .05) {
        const x = Math.min(d.x0, d.x1), y = Math.min(d.y0, d.y1), w = Math.abs(d.x1 - d.x0), h = Math.abs(d.y1 - d.y0);
        S.zones.push(rectZone(x, y, w, h)); S.sel = S.zones.length - 1; S.zonesTouched = false;
        setDrawing(false); renderZones(); drawCotes(); return;
      }
      drawCotes(); if (e.type === 'pointerup') toast('Glissez le doigt en diagonale, d’un coin à l’autre'); return;
    }
    if (a.h.type === 'label' && e.type === 'pointerup' && Math.hypot(e.clientX - a.x0, e.clientY - a.y0) < 10 && a.h.l.key === 'del') {
      S.zones.splice(a.h.l.zone, 1); S.zonesTouched = true; S.sel = clamp(S.sel, 0, Math.max(0, S.zones.length - 1)); renderZones(); drawCotes(); toast('Zone supprimée'); return;
    }
    if (a.h.type === 'label' && e.type === 'pointerup' && Math.hypot(e.clientX - a.x0, e.clientY - a.y0) < 10) {
      S.sel = a.h.l.zone; renderZones(); drawCotes();
      const inp = $(`#z${a.h.l.zone}${a.h.l.key}`); if (inp) { inp.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => inp.focus(), 300); }
      return;
    }
    drawCotes();
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  /* Ajouter une zone pose directement un rectangle a cote des autres. L'ancien bouton armait un mode
     « dessin » ou il fallait ensuite tracer au doigt : personne ne comprenait qu'il fallait appuyer avant,
     et on pouvait tracer par-dessus une zone existante. */
  $('#drawBtn').onclick = () => {
    const last = S.zones[S.zones.length - 1], r0 = last && last.rect ? last.rect : null;
    let r = presetRect();
    if (r0) {
      // a cote, du cote ou il reste le plus de mur ; s'il n'en reste nulle part, au-dessus ou au-dessous
      const gap = .03, right = 1 - (r0.x + r0.w) - gap, left = r0.x - gap;
      if (Math.max(right, left) >= .14) {
        const w = Math.min(.4, Math.max(right, left));
        r = right >= left ? { x: r0.x + r0.w + gap, y: r0.y, w, h: r0.h } : { x: r0.x - gap - w, y: r0.y, w, h: r0.h };
      } else {
        const h = Math.min(r0.h, .3), above = r0.y - gap - h;
        r = above >= 0 ? { x: r0.x, y: above, w: r0.w, h } : { x: r0.x, y: Math.min(1 - h, r0.y + r0.h + gap), w: r0.w, h };
      }
    }
    S.zones.push(rectZone(r.x, r.y, r.w, r.h)); S.sel = S.zones.length - 1; S.zonesTouched = true;
    renderZones(); drawCotes(); tap(10); toast('Zone ajoutée · glissez-la à sa place');
  };
  $('#drawStart').onclick = () => setDrawing(true);
  $('#drawCancel').onclick = () => setDrawing(false);
})();
const DIM_SVG = `<svg class="dimsvg" viewBox="0 0 300 186" role="img" aria-label="A largeur, B hauteur, C profondeur, D hauteur au-dessus du sol">
  <line x1="8" y1="176" x2="292" y2="176" stroke="#4A4E55" stroke-width="2"/>
  <path d="M62 40 L92 16 L236 16 L206 40 Z" fill="#1F2227" stroke="#C9CACD" stroke-width="2" stroke-linejoin="round"/>
  <path d="M206 40 L236 16 L236 90 L206 114 Z" fill="#191B1F" stroke="#C9CACD" stroke-width="2" stroke-linejoin="round"/>
  <rect x="62" y="40" width="144" height="74" fill="#24272D" stroke="#C9CACD" stroke-width="2"/>
  <g stroke="#2E6E78" stroke-width="2.4" fill="#FA4800" stroke-linecap="round">
    <line x1="64" y1="130" x2="204" y2="130"/><path d="M64 130l8-5v10z M204 130l-8-5v10z" stroke="none"/>
    <line x1="44" y1="42" x2="44" y2="112"/><path d="M44 42l-5 8h10z M44 112l-5-8h10z" stroke="none"/>
    <line x1="246" y1="94" x2="268" y2="76"/><path d="M246 94l9-1-5-7z M268 76l-9 1 5 7z" stroke="none"/>
    <line x1="222" y1="108" x2="222" y2="172" stroke-dasharray="4 4"/><path d="M222 172l-5-8h10z M222 108l-5 8h10z" stroke="none"/>
  </g>
  <g font-family="Geist, sans-serif" font-weight="700" font-size="15" text-anchor="middle">
    <circle cx="134" cy="130" r="12" fill="#0E0F11" stroke="#2E6E78" stroke-width="2"/><text x="134" y="135" fill="#FA4800">A</text>
    <circle cx="44" cy="77" r="12" fill="#0E0F11" stroke="#2E6E78" stroke-width="2"/><text x="44" y="82" fill="#FA4800">B</text>
    <circle cx="278" cy="68" r="12" fill="#0E0F11" stroke="#2E6E78" stroke-width="2"/><text x="278" y="73" fill="#FA4800">C</text>
    <circle cx="246" cy="146" r="12" fill="#0E0F11" stroke="#2E6E78" stroke-width="2"/><text x="246" y="151" fill="#FA4800">D</text>
  </g></svg>`;
const DIMS = [['A', 'Largeur', 'La place disponible, d’un bord à l’autre'], ['B', 'Hauteur', 'La hauteur maximale du meuble'],
  ['C', 'Profondeur', 'Depuis le mur, sans gêner le passage'], ['D', 'Hauteur au-dessus du sol', '0 si le meuble est posé au sol']];
function renderZones() {
  const box = $('#zoneList'); box.innerHTML = '';
  $('#drawStart').hidden = S.drawing || S.zones.length > 0; $('#drawBtn').hidden = !S.zones.length;
  $('#zoneHint').textContent = !S.zones.length ? '' : S.zones.length > 1 ? `${S.zones.length} zones : chacune devient un module. Touchez une zone pour la sélectionner.` : '';
  $('.zonetip').hidden = !S.zones.length || !!S.zonesTouched;
  /* L'angle du mur, pour une photo prise de biais : un seul curseur, au lieu de quatre coins a placer un
     par un. A zero, le rectangle est de face ; vers un cote, le bord lointain raccourcit. */
  const zs = S.zones[S.sel], ab = $('#angBox');
  ab.hidden = !(zs && zs.rect && S.photo && !S.example);
  if (!ab.hidden) { $('#angIn').value = String(Math.round(num(zs.ang))); angLabel(num(zs.ang)); }
  $('#zoneUnit').innerHTML = S.zones.length ? unitSeg('Vos cotes en') : '';
  S.zones.forEach((z, i) => {
    const card = document.createElement('div'); card.className = 'card zonecard' + (i === S.sel ? ' sel' : '');
    card.innerHTML = `<div class="zhead"><span class="znum">${i + 1}</span><b>Zone ${i + 1}</b><span class="sp"></span><button type="button" class="link danger" data-act="del">Supprimer</button></div>${i === 0 || i === S.sel ? DIM_SVG : ''}<p class="onemeasure"><b>Une seule mesure suffit.</b> Entrez la largeur, la hauteur ou la profondeur : COTEO calcule les deux autres d’après la photo. Vous pouvez les corriger au mètre.</p><div class="cotes"></div>`;
    const ct = card.querySelector('.cotes');
    DIMS.forEach(([k, l, sub]) => {
      const id = `z${i}${k}`; const row = document.createElement('div'); row.className = 'cote';
      row.innerHTML = `<span class="k">${k}</span><label for="${id}"><b>${l}</b><small>${sub}</small></label><span class="u"><em class="autotag">calculé</em><input id="${id}" type="number" inputmode="decimal" min="0" step="${unitStep()}" placeholder="0"><span class="uu">${UNIT}</span></span>`;
      const inp = row.querySelector('input'); inp.value = pos(z[k]) ? unum(z[k]) .replace(/\s/g, '').replace(',', '.') : ''; if (z.est && +z.est[k] > 0) inp.placeholder = '≈ ' + unum(z.est[k]);
      inp.addEventListener('input', () => { z[k] = inp.value === '' ? '' : toMM(inp.value); if (k !== 'D') { zMan(z)[k] = !!pos(z[k]); zoneAuto(z); syncZoneInputs(i); } drawCotes(); });
      inp.addEventListener('focus', () => { if (S.sel !== i) { S.sel = i; drawCotes(); document.querySelectorAll('.zonecard').forEach((c, j) => c.classList.toggle('sel', j === i)); } });
      ct.appendChild(row);
    });
    renderObs(card, z, i);
    card.querySelector('[data-act=del]').onclick = () => { S.zones.splice(i, 1); S.zonesTouched = true; S.sel = clamp(S.sel, 0, Math.max(0, S.zones.length - 1)); renderZones(); drawCotes(); };
    box.appendChild(card); syncZoneInputs(i);
  });
}
/* La liste des obstacles d'une zone. Le rectangle se trace sur la photo ; ici on dit ce que c'est et de
   combien il depasse du mur — la saillie, elle, ne se lit pas sur une photo. Le reste se deduit des cotes
   de la zone. */
function renderObs(card, z, i) {
  const wrap = document.createElement('div'); wrap.className = 'obsbox';
  const list = (z.obs || []).map((ob, j) => {
    const m = obsMM(z, ob), def = obsDef(ob.kind), v = (x) => unum(x).replace(/\s/g, '').replace(',', '.');
    /* Les cotes de l'obstacle se saisissent : le rectangle tracé (ou deviné par l'IA) place l'obstacle à peu
       près, le mètre ruban le place au millimètre — et c'est là que le meuble percera son passe-câble. */
    const fld = (k, lab, val) => `<label class="obsf"><span>${lab}</span><input type="number" inputmode="decimal" min="0" step="${unitStep()}" data-k="${k}" value="${v(val)}"><i class="uu">${UNIT}</i></label>`;
    return `<div class="obsrow${ob.est ? ' est' : ''}" data-j="${j}">
      <select class="obskind" aria-label="Nature de l’obstacle">${OBS.map(([k, nom]) => `<option value="${k}"${k === ob.kind ? ' selected' : ''}>${nom}</option>`).join('')}</select>
      ${ob.est ? '<p class="obsest">Repéré par l’IA, à peu près : mesurez-le au mètre et corrigez les cotes.</p>' : ''}
      <div class="obsgrid">${fld('y', 'Bas, depuis le sol', m.y)}${fld('x', 'Depuis le bord gauche', m.x)}${fld('w', 'Largeur', m.w)}${fld('h', 'Hauteur', m.h)}</div>
      <label class="obsd">Dépasse du mur de <input type="number" inputmode="decimal" min="0" step="${unitStep()}" value="${unum(m.d).replace(/\s/g, '').replace(',', '.')}"><span class="uu">${UNIT}</span></label>
      ${def[3] ? `<p class="obshint">${escH(def[3])}</p>` : ''}
      <button type="button" class="link danger obsdel">Retirer</button></div>`;
  }).join('');
  wrap.innerHTML = `<p class="clab">Obstacles sur ce mur</p>
    ${list || '<p class="small muted">Un radiateur, une prise, un tuyau, une plinthe ? Marquez-le : le meuble en tiendra compte au lieu de buter dessus.</p>'}
    <div class="obsadd">${OBS.map(([k, nom]) => `<button type="button" class="btn ghost sm obsnew${S.obsDraw && S.obsKind === k ? ' on' : ''}" data-kind="${k}">${S.obsDraw && S.obsKind === k ? 'Entourez-le sur la photo' : '+ ' + nom}</button>`).join('')}</div>`;
  card.appendChild(wrap);
  wrap.querySelectorAll('.obsnew').forEach((b) => { b.onclick = () => {
    const k = b.dataset.kind;
    if (S.obsDraw && S.obsKind === k) { S.obsDraw = false; S.obsKind = null; }
    else { S.sel = i; S.obsDraw = true; S.obsKind = k; S.drawing = false; $('.zphoto').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    renderZones(); drawCotes();
  }; });
  wrap.querySelectorAll('.obsrow').forEach((row) => {
    const j = +row.dataset.j;
    row.querySelector('.obskind').onchange = (e) => { z.obs[j].kind = e.target.value; z.obs[j].d = obsDef(e.target.value)[2]; renderZones(); drawCotes(); };
    row.querySelector('.obsd input').oninput = (e) => { z.obs[j].d = toMM(e.target.value); };
    // une cote saisie replace le rectangle dans la zone : x et largeur le long du mur, y et hauteur depuis le sol
    const ins = [...row.querySelectorAll('.obsgrid input')];
    const put = () => {
      const g = {}; ins.forEach((x) => { g[x.dataset.k] = Math.max(0, toMM(x.value) || 0); });
      z.obs[j].mm = { x: g.x, y: g.y, w: Math.max(5, g.w), h: Math.max(5, g.h) }; z.obs[j].est = false;
      // sur place, sans tout redessiner : passer d'un champ à l'autre ne doit pas fermer le clavier
      row.classList.remove('est'); const e = row.querySelector('.obsest'); if (e) e.remove();
      obsMM(z, z.obs[j]); drawCotes();
    };
    ins.forEach((x) => { x.oninput = put; });
    row.querySelector('.obsdel').onclick = () => { z.obs.splice(j, 1); renderZones(); drawCotes(); };
  });
}
function angLabel(v) { $('#angVal').textContent = Math.abs(v) < 2 ? 'de face' : `${Math.abs(Math.round(v))}° vers la ${v > 0 ? 'droite' : 'gauche'}`; }
$('#angIn').addEventListener('input', (e) => {
  const z = S.zones[S.sel]; if (!z || !z.rect) return;
  let v = +e.target.value; if (Math.abs(v) < 3) v = 0;              // un cran a « de face » : c'est le cas le plus courant
  z.ang = v; rectToQ(z); zBox(z); zoneAuto(z); syncZoneInputs(S.sel); angLabel(v); drawCotes();
});
const zonesOk = () => S.zones.length > 0 && S.zones.every((z) => pos(z.A) && pos(z.B) && pos(z.C));
/* La plus petite zone ou un meuble a un sens — la meme que celle du moteur. Une zone de 4,5 cm de haut,
   c'est presque toujours une unite oubliee : on le dit ici, avec l'unite en cours, plutot que de laisser
   le calcul echouer deux ecrans plus loin. */
const ZONE_MIN = { A: 300, B: 200, C: 120 };
function zoneTooSmall() {
  for (let i = 0; i < S.zones.length; i++) {
    const z = S.zones[i];
    const bad = [['A', 'largeur'], ['B', 'hauteur'], ['C', 'profondeur']].find(([k]) => pos(z[k]) < ZONE_MIN[k]);
    if (!bad) continue;
    const [k, what] = bad, v = pos(z[k]);
    const hint = UNIT === 'mm' && v * 10 >= ZONE_MIN[k] ? ` Les cotes sont en millimètres : ${unum(v)} mm, c’est ${String(v / 10).replace('.', ',')} cm.` : '';
    return `Zone ${i + 1} : ${dim(v)} de ${what}, c’est trop petit pour un meuble (${dim(ZONE_MIN[k])} minimum).${hint}`;
  }
  return '';
}

/* ================= profile options ================= */
function optButtons(el, list, getOn, onPick, imgOf) {
  el.innerHTML = '';
  list.forEach(([id, name, hint, icon]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'opt' + (imgOf ? ' withimg' : ''); b.innerHTML = (imgOf ? `<img class="oprev" alt="" src="${imgOf(id)}" loading="lazy">` : icon ? `<i class="oi">${ICON(icon, 30)}</i>` : '') + '<b></b><span></span>';
    b.querySelector('b').textContent = name; b.querySelector('span').textContent = hint; b.setAttribute('aria-pressed', String(getOn(id)));
    b.onclick = () => { onPick(id); optButtons(el, list, getOn, onPick, imgOf); }; el.appendChild(b);
  });
}
function chipButtons(el, list, set) {
  el.innerHTML = '';
  list.forEach((name) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = name; b.setAttribute('aria-pressed', String(set.has(name)));
    b.onclick = () => { set.has(name) ? set.delete(name) : set.add(name); b.setAttribute('aria-pressed', String(set.has(name))); }; el.appendChild(b);
  });
}
/* Les formes du type choisi. La premiere est deja prise : on peut passer a l'etape suivante sans rien
   toucher et obtenir un meuble sense. */
function renderShapes() {
  const box = $('#shapes'); if (!box) return;
  const list = shapesOf(S.project);
  // un nouveau projet part de la premiere forme, contenu compris : rien a toucher pour un meuble sense
  if (!S.shape || !list.some((x) => x.id === S.shape)) applyShape(list[0].id, true);
  const pente = (curItems().pente) || 'gauche';
  box.innerHTML = list.map((sh) => `<button type="button" class="shp" data-id="${sh.id}" aria-pressed="${sh.id === S.shape}">
    ${shapeSVG(sh, pente)}<b>${escH(sh.nom)}</b><span>${escH(sh.hint)}</span></button>`).join('');
  box.querySelectorAll('.shp').forEach((b) => { b.onclick = () => { applyShape(b.dataset.id); renderShapes(); renderItems(); tap(10); }; });
  // sous un escalier, il faut aussi savoir de quel cote il descend
  const cur = list.find((x) => x.id === S.shape), sl = $('#slopeSeg');
  sl.innerHTML = cur && cur.steps ? `<div class="slope" role="group" aria-label="De quel côté l'escalier descend"><span class="ulab">L’escalier descend</span>
    <div class="slopebtns"><button type="button" data-p="gauche" aria-pressed="${pente === 'gauche'}"><svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path d="M1 15V12h5V8h5V4h5V1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>vers la gauche</button>
    <button type="button" data-p="droite" aria-pressed="${pente === 'droite'}">vers la droite<svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path d="M21 15V12h-5V8h-5V4h-5V1H1" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button></div></div>` : '';
  sl.querySelectorAll('button').forEach((b) => { b.onclick = () => { curItems().pente = b.dataset.p; renderShapes(); renderItems(); tap(8); }; });
}
/* Appliquer une forme : elle pose sa structure, et ses zones remplacent celles qu'on n'a pas encore
   touchees. Ce qu'on a choisi de ranger reste tel quel — changer de forme ne coche ni ne decoche rien.
   Une zone deja ajustee a la main n'est jamais ecrasee en silence. */
function applyShape(id, quiet) {
  const sh = shapesOf(S.project).find((x) => x.id === id); if (!sh) return;
  S.shape = id;
  const it = curItems(), keepPente = it.pente;
  Object.assign(it, sh.struct || {});
  if (sh.steps && keepPente && keepPente !== 'aucune') it.pente = keepPente;
  if (S.zonesTouched && S.zones.length) { if (!quiet) toast('Forme choisie · vos zones dessinées sont gardées'); return; }
  S.zones = zonesFromShape(sh); S.sel = 0; S.fromShape = id;
}
// Les zones d'une forme, posees sur la photo a l'echelle les unes des autres, le pied au sol.
function zonesFromShape(sh) {
  const cv = $('#cv1'), CW = (cv && cv.width) || 1000, CH = (cv && cv.height) || 700;
  const W = Math.max(...sh.zones.map((z) => z.x + z.A)), H = Math.max(...sh.zones.map((z) => z.D + z.B));
  const k = Math.min(.82 * CW / W, .74 * CH / H), floor = .9, x0 = (1 - W * k / CW) / 2;
  const photo = S.photo && !S.example;
  return sh.zones.map((z) => {
    const w = z.A * k / CW, h = z.B * k / CH, x = x0 + z.x * k / CW, y = floor - (z.D + z.B) * k / CH;
    // sans photo, les cotes de la forme sont les cotes du meuble ; avec une photo, ce sont des reperes,
    // et une seule vraie mesure suffit a recaler le reste
    const extra = photo ? { est: { A: z.A, B: z.B, C: z.C } } : { A: z.A, B: z.B, C: z.C, man: { A: true, B: true, C: true } };
    const zz = rectZone(clamp(x, 0, 1 - w), clamp(y, 0, 1 - h), w, h, { D: z.D, ...extra });
    return zz;
  });
}
function renderOptions() {
  optButtons($('#projects'), PROJECTS, (id) => S.project === id, (id) => {
    const changed = S.project !== id; S.project = id;
    if (changed || !S.shape || !shapesOf(id).some((x) => x.id === S.shape)) applyShape(shapesOf(id)[0].id, true);
    renderItems(); renderShapes();
    // le type choisi, la suite logique est sa forme : on l'amene sous les yeux plutot que de la laisser sous la ligne de flottaison
    if (changed) setTimeout(() => { const sb = $('#shapeBox'); if (sb) sb.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120);
  }, (id) => `previews/${id}.jpg`);
  renderShapes();
  optButtons($('#ambiances'), ENG.AMBIANCES, (id) => S.ambiance === id, (id) => { S.ambiance = id; });
  optButtons($('#fabs'), FABS, (id) => S.fab === id, (id) => { S.fab = id; });
  optButtons($('#levels'), LEVELS, (id) => S.level === id, (id) => { S.level = id; });
  chipButtons($('#tools'), TOOLS, S.tools);
  chipButtons($('#shops'), SHOPS, S.shops);
  renderBudgetPick();
  renderItems();
}

/* ================= photo ================= */
function photoDataOf(img) {
  try { const W = Math.min(900, img.naturalWidth), H = Math.round(W * img.naturalHeight / img.naturalWidth); const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(img, 0, 0, W, H); return c.toDataURL('image/jpeg', .72); } catch { return null; }
}
function setPhoto(img, example, after) {
  S.photo = img; S.example = example; S.photoData = null;
  const go = () => { if (!example) S.photoData = photoDataOf(img); drawPhoto($('#cv0')); if (S.step === 1) drawCotes(); if (after) after(); };
  if (img.complete && img.naturalWidth) go(); else img.onload = go;
  $('#photoBadge').textContent = example ? 'Sans photo' : 'Votre photo';
  document.querySelector('.photo.hero').classList.toggle('isEmpty', !!example);
  $('#photoLbl').lastChild.textContent = example ? 'Prendre une photo' : 'Changer de photo';
}
// The lens that took the photo: "focal length in 35 mm film" from the picture's EXIF data (wide, main or ultra-wide camera).
async function exifF35(file) {
  try {
    const dv = new DataView(await file.slice(0, 262144).arrayBuffer()); if (dv.getUint16(0) !== 0xFFD8) return 0;
    let o = 2; while (o + 4 < dv.byteLength) { const mk = dv.getUint16(o), len = dv.getUint16(o + 2); if (mk === 0xFFE1 && dv.getUint32(o + 4) === 0x45786966) { o += 10; break; } if ((mk & 0xFF00) !== 0xFF00) return 0; o += 2 + len; }
    if (o + 8 >= dv.byteLength) return 0; const le = dv.getUint16(o) === 0x4949, u16 = (p) => dv.getUint16(p, le), u32 = (p) => dv.getUint32(p, le);
    const find = (ifd, tag) => { const n = u16(ifd); for (let i = 0; i < n; i++) { const e = ifd + 2 + i * 12; if (e + 12 > dv.byteLength) return null; if (u16(e) === tag) return e; } return null; };
    const ex = find(o + u32(o + 4), 0x8769); if (!ex) return 0; const e = find(o + u32(ex + 8), 0xA405); return e ? u16(e + 8) : 0;
  } catch { return 0; }
}
$('#photoIn').addEventListener('change', (e) => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  S.f35 = 0; exifF35(f).then((v) => { S.f35 = v || 0; S.zones.forEach((zz) => { zz._pk = null; }); if (S.step === 1) drawCotes(); });
  const img = new Image(); img.src = URL.createObjectURL(f);
  S.zones = []; S.sel = 0; S.aiNotes = []; renderAiNotes(); setPhoto(img, false, () => aiPhoto()); renderZones();
  track('photo');
});

/* ================= navigation ================= */
const STEP_TITLES = ['Votre projet', 'Les cotes', 'Le contenu', 'Votre profil'];
/* Changer d'ecran sans couper : l'ecran qui part glisse et se floute, celui qui arrive le remplace, dans le
   sens de la marche — en avant vers la gauche, en arriere vers la droite. Les barres du haut et du bas
   restent en place. Safari et Chrome le font eux-memes (View Transitions) ; ailleurs, on change sec. */
function show(step) {
  if (S.full && step !== 4) setFull(false);   // la scene en plein ecran revient a sa place avant de changer d'ecran
  const from = S.step;
  // pas de glissement sous l'ecran d'attente : il couvre deja le changement, et les barres passeraient devant
  if (document.startViewTransition && !REDUCED() && from !== step && !document.hidden && !show.vt && $('#loading').hidden) {
    S.step = step;   // l'etat suit tout de suite ; seul le dessin attend la capture de l'ecran
    document.documentElement.classList.toggle('vt-back', step < from && from !== -1);
    try {
      show.vt = document.startViewTransition(() => showNow(S.step));   // le dernier ecran demande, si un autre a suivi
      // une transition refusee (ecran en arriere-plan, animation impossible) ne doit rien casser : l'ecran change quand meme
      show.vt.ready.catch(() => {}); show.vt.updateCallbackDone.catch(() => {});
      show.vt.finished.catch(() => {}).finally(() => { show.vt = null; document.documentElement.classList.remove('vt-back'); });
      return;
    } catch { show.vt = null; }
  }
  showNow(step);
}
function showNow(step) {
  const before = S.shown; S.shown = step;
  S.step = step; if (step >= 0) S.lastStep = step;
  if (step >= 1 && step <= 3) track(['', 'etape_cotes', 'etape_contenu', 'etape_profil'][step]);   // arriver à une étape, c'est avoir fini la précédente
  document.querySelectorAll('[data-step]').forEach((s) => { s.hidden = +s.dataset.step !== step; });
  // app chrome: at home the logo and the tab bar; inside a project a back arrow, the title of the screen, and the action bar
  const home = step === -1; document.body.classList.toggle('home', home);
  $('#homeBtn').hidden = home; $('#logo').hidden = !home; $('#appTitle').hidden = home; $('#saveBtn').hidden = home || step < 4; $('#saveBar').hidden = true;
  if (!home) { $('#appTitle b').textContent = step === 4 ? (S.projName || projectName()) : STEP_TITLES[step]; $('#appTitle span').textContent = step === 4 ? 'Vos 3 propositions' : `Étape ${step + 1} sur 4`; }
  if (home) renderHome();
  document.querySelectorAll('.steps button').forEach((b) => { const n = +b.dataset.go; b.className = n === step ? 'on' : (n < step ? 'done' : ''); });
  $('#backBtn').hidden = step === 0; $('#backBtn').removeAttribute('aria-label'); $('#barPrice').hidden = true;
  $('#nextBtn').textContent = step === 3 ? 'Voir mes 3 meubles' : (step === 4 ? 'Nouveau projet' : 'Continuer');
  $('#backBtn').textContent = 'Retour';
  if (step === 0) drawPhoto($('#cv0'));
  if (step === 1) {
    if (!S.zones.length) { const sh = shapesOf(S.project).find((x) => x.id === S.shape) || shapesOf(S.project)[0]; S.zones = zonesFromShape(sh); S.sel = 0; }
    setDrawing(false); renderZones(); requestAnimationFrame(drawCotes); }
  if (step === 2) renderItems();
  document.body.classList.toggle('cfg', step === 4); if (step !== 4) document.body.classList.remove('celledit', 'longpane');
  // on arrive sur les propositions (« Reprendre », un projet rouvert) : le meuble se monte aussi
  if (step === 4 && currentProp()) { if (before !== 4 && !E.revealNext) E.revealNext = .85; renderResult(); } else stopLoop();
  if (step !== 4) { S.selCell = null; $('#cellSheet').hidden = true; }
  updateBar();
  window.scrollTo({ top: 0 });
}
document.querySelectorAll('.steps button').forEach((b) => b.addEventListener('click', () => { const n = +b.dataset.go; if (n < 4 || S.result.some(Boolean)) show(n); }));
$('#backBtn').onclick = () => { if (S.step === 4 && currentProp()) { const i = PANES.findIndex((x) => x[0] === S.pane); if (i > 0) return goPane(PANES[i - 1][0], -1); } show(Math.max(0, S.step - 1)); };
$('#nextBtn').onclick = () => {
  if (S.step === 1 && !zonesOk()) {
    $('#zoneErr').textContent = S.zones.length ? 'Donnez au moins une mesure pour chaque zone (largeur, hauteur ou profondeur).' : 'Dessinez au moins une zone sur la photo.';
    $('#zoneErr').hidden = false; return;
  }
  const tiny = S.step === 1 ? zoneTooSmall() : '';
  if (tiny) { $('#zoneErr').textContent = tiny; $('#zoneErr').hidden = false; return; }
  $('#zoneErr').hidden = true;
  if (S.step < 3) return show(S.step + 1);
  if (S.step === 3) {
    /* L'attente devient le spectacle : le meuble calcule se dessine d'abord comme un plan d'architecte,
       trait par trait, cotes comprises — puis le plan s'efface et le meuble se monte en 3D. */
    const ld = $('#loading'), t0 = Date.now(); ld.hidden = false; void ld.offsetWidth; ld.classList.add('run');
    $('#ldPrice').textContent = S.budget ? `Prix ajustés à votre budget de ${eur(S.budget)}` : 'Calcul des prix et de la notice';
    setTimeout(() => {
      show(4); generate();
      const p = S.result[1] || S.result.find(Boolean), hold = p && !REDUCED() ? blueprint(p) : 0;
      // le plan se trace en entier, meme si le calcul a ete long : il reste a l'ecran au moins le temps du trace
      const wait = Math.max(hold, 1150 + hold - (Date.now() - t0));
      E.revealAt = performance.now() + wait + 520;          // le meuble attend en l'air que le plan s'efface et que la scene soit nette
      if (E.rv) { E.rv.t0 = E.revealAt; E.revealAt = 0; }
      if (p && !REDUCED()) { cancelAnimationFrame(priceAnim); priceAnim = 0; S.shownPrice = 0; S.priceTarget = null; S.priceAt = E.revealAt + 250; priceTo(linesFor(S.active).reduce((a, l) => a + priceOf(l), 0)); }
      setTimeout(() => { const pp = $('#pPrice'); if (pp && pp.offsetParent) { const r = pp.getBoundingClientRect(); burst(r.left + r.width * .3, r.top + r.height / 2); } }, wait + 1500);
      setTimeout(() => {
        ld.classList.add('out'); document.body.classList.add('arrive');          // la page des resultats arrive en cascade
        setTimeout(() => { ld.hidden = true; ld.classList.remove('run', 'out', 'bp'); $('#ldBlue').innerHTML = ''; }, 460);
        setTimeout(() => document.body.classList.remove('arrive'), 1800);
      }, wait);
    }, 40);
    return;
  }
  if (S.step === 4 && currentProp()) { const i = PANES.findIndex((x) => x[0] === S.pane); if (i < PANES.length - 1) return goPane(PANES[i + 1][0], 1); $('#saveBtn').click(); window.scrollTo({ top: 0 }); return; }
  startNew();
};
function newProject() {
  S.result = [null, null, null]; S.projId = null; S.projName = ''; $('#result').hidden = true; $('#errBox').hidden = true; S.pane = 'modele'; show(0);
}
// a brand-new project: nothing kept from the previous one (photo, zones, objects)
function startNew(type) {
  S.f35 = 0; S.adj = { x: 0, y: 0, s: 1 }; S.zones = []; S.sel = 0; S.zonesTouched = false; S.itemsBy = {}; S.shape = null; S.fromShape = null; S.customBy = {}; S.aiNotes = []; S.genZones = null; S.active = -1; S.custom = [null, null, null]; E.state = {}; E.framed = false;
  S.budget = 0; S.fit = [null, null, null]; S.bgUndo = null;
  if (type) S.project = type;
  renderAiNotes(); renderOptions(); setPhoto(examplePhoto(), true); newProject();
  track('nouveau_projet', type || '');
}
$('#newBtn').onclick = () => startNew();
$('#homeBtn').onclick = () => show(-1);
$('#homeNew').onclick = () => startNew();
$('#tabNew').onclick = () => { $('#sheet').hidden = true; document.body.classList.remove('insheet'); tabOn(false); startNew(); };
$('#tabHome').onclick = () => { $('#sheet').hidden = true; document.body.classList.remove('insheet'); tabOn(false); show(-1); };
$('#tabProj').onclick = () => $('#projBtn').click();
$('#homeAll').onclick = () => $('#projBtn').click();
$('#homeResume').onclick = () => show(S.lastStep === 4 && !currentProp() ? 3 : (S.lastStep || 0));
/* Home: the project in progress, the saved projects (with the picture of the furniture), and the six kinds of furniture */
/* L'accueil montre ce que fait l'appli au lieu de le dire : un meuble apres l'autre, et sur chacun ses
   cotes qui se tracent — la photo, les cotes, le meuble. Une image s'efface dans la suivante, avec un
   lent travelling, comme une vitrine. */
/* Les cotes suivent le meuble tel que la photo le montre : en perspective, la largeur court le long de
   l'arete du bas, la hauteur le long de l'arete de gauche — reperees a la main sur chaque image (repere
   640 × 400). Avant, elles etaient posees a plat autour du meuble et tombaient a cote. */
const HERO = [
  ['biblio', 'Bibliothèque', { w: [[195, 331], [446, 369]], wo: [0, 18], h: [[167, 23], [193, 333]], ho: [-22, 0], chip: 'br' }, 1600, 2100],
  ['tv', 'Meuble TV', { w: [[94, 298], [546, 372]], wo: [0, 22], h: [[82, 217], [104, 316]], ho: [-22, 0] }, 2000, 600],
  ['dressing', 'Dressing', { w: [[166, 333], [462, 382]], wo: [0, 15], h: [[145, 31], [166, 333]], ho: [-22, 0], chip: 'br' }, 1800, 2000],
  ['bureau', 'Bureau', { w: [[66, 298], [550, 384]], wo: [0, 13], h: [[36, 99], [66, 298]], ho: [-18, 0] }, 1600, 750],
  ['autre', 'Rangement', { w: [[61, 36], [568, 33]], wo: [0, -15], h: [[61, 37], [118, 345]], ho: [-26, 0], chip: 'low' }, 1200, 900],
];
let heroT = 0, heroK = 0;
// une cote d'architecte : lignes d'attache depuis le meuble, la ligne de cote, deux traits obliques aux
// bouts, et la valeur dans une pastille au milieu
function heroCote([a, b], [ox, oy], value, d0) {
  const f = (v) => v.toFixed(1), L = Math.hypot(ox, oy) || 1, ux = ox / L, uy = oy / L;
  const p1 = [a[0] + ox, a[1] + oy], p2 = [b[0] + ox, b[1] + oy];
  const ln = (x1, y1, x2, y2, cls, d) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${cls}" style="animation-delay:${d}ms"/>`;
  const txt = dim(value), tw = txt.length * 8.4 + 18, mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
  return [
    ln(a[0] + ux * 4, a[1] + uy * 4, p1[0] + ux * 6, p1[1] + uy * 6, 'hx', d0), ln(b[0] + ux * 4, b[1] + uy * 4, p2[0] + ux * 6, p2[1] + uy * 6, 'hx', d0),
    ln(...p1, ...p2, 'hc', d0 + 120),
    ln(p1[0] - 5, p1[1] + 5, p1[0] + 5, p1[1] - 5, 'ht', d0 + 120), ln(p2[0] - 5, p2[1] + 5, p2[0] + 5, p2[1] - 5, 'ht', d0 + 620),
    // deux groupes : la position en attribut, l'apparition en CSS — une animation CSS ecraserait la translation
    `<g transform="translate(${f(mx)} ${f(my)})"><g class="hp" style="animation-delay:${d0 + 640}ms"><rect x="${f(-tw / 2)}" y="-12" width="${f(tw)}" height="24" rx="12"/><text y="5">${escH(txt)}</text></g></g>`,
  ].join('');
}
function heroCotes(k) {
  const [, nom, g, w, h] = HERO[k];
  const svg = $('#heroCotes'); svg.innerHTML = heroCote(g.w, g.wo, w, 150) + heroCote(g.h, g.ho, h, 750);
  // le meme lent travelling que la photo, pour que les cotes restent collees au meuble pendant le zoom
  svg.classList.remove('on'); void svg.getBoundingClientRect(); svg.classList.add('on');
  const chip = $('#heroChip'); chip.textContent = nom; chip.dataset.pos = g.chip || ''; chip.classList.remove('in'); void chip.offsetWidth; chip.classList.add('in');
}
function heroCycle(start) {
  clearInterval(heroT);
  if (!$('#heroViz')) return;
  const imgs = [...document.querySelectorAll('#heroViz .heroshot')];
  heroK = 0; const first = imgs.find((i) => i.classList.contains('on'));
  if (first) { const src = `previews/${HERO[0][0]}.jpg`; if (!first.src.endsWith(src)) first.src = src; first.classList.remove('on'); void first.offsetWidth; first.classList.add('on'); }
  heroCotes(0);
  if (REDUCED() || !start) return;
  heroT = setInterval(() => {
    if (S.step !== -1 || document.hidden) return;        // ailleurs, la vitrine se repose
    heroK = (heroK + 1) % HERO.length;
    const on = imgs.find((i) => i.classList.contains('on')), next = imgs.find((i) => i !== on);
    const go = () => { next.classList.add('on'); on.classList.remove('on'); heroCotes(heroK); };
    next.src = `previews/${HERO[heroK][0]}.jpg`;
    if (next.decode) next.decode().then(go, go); else next.onload = go;
  }, 4200);
}
function renderHome() {
  heroCycle(true);
  const inProg = S.lastStep !== undefined && (S.lastStep > 0 || !S.example || !!currentProp());
  const r = $('#homeResume'); r.hidden = !inProg;
  if (inProg) { r.querySelector('b').textContent = 'Reprendre : ' + (S.projName || projectName()); r.querySelector('small').textContent = S.lastStep === 4 && currentProp() ? 'Vos 3 propositions sont prêtes' : `Étape ${Math.min(4, S.lastStep + 1)} sur 4 · ${STEP_TITLES[Math.min(3, S.lastStep)]}`; }
  const list = readStore(), box = $('#homeProj'); box.innerHTML = ''; $('#homeRecent').hidden = !list.length;
  list.slice(0, 8).forEach((pj) => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'pcard';
    const im = document.createElement('img'); im.alt = ''; im.loading = 'lazy'; im.src = pj.thumb || pj.photo || `previews/${pj.project || 'tv'}.jpg`;
    const b = document.createElement('b'); b.textContent = pj.name || 'Projet sans nom';
    const sm = document.createElement('small'); sm.textContent = `${(PROJECTS.find((x) => x[0] === pj.project) || [, 'Projet'])[1]} · ${new Date(pj.savedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`;
    c.append(im, b, sm); c.onclick = () => loadProject(pj); box.appendChild(c);
  });
  const tb = $('#homeTypes');
  if (!tb.children.length) PROJECTS.forEach(([id, nom, sub]) => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'tcard';
    const im = document.createElement('img'); im.alt = ''; im.loading = 'lazy'; im.src = `previews/${id}.jpg`;
    const b = document.createElement('b'); b.textContent = nom; const sm = document.createElement('small'); sm.textContent = sub;
    c.append(im, b, sm); c.onclick = () => startNew(id); tb.appendChild(c);
  });
}

/* ================= geometry (mm, origin = bottom-left-back of the module) ================= */
function zoneFor(m, mi) { const zs = S.genZones || S.zones; const k = (parseInt(m && m.zone, 10) || 0) - 1; return zs[k] || zs[mi] || null; }
function layoutModule(m, z) {
  z = z || DEFZ;
  const W = pos(m.largeur_mm, z.A, 1000), H = pos(m.hauteur_mm, z.B, 600), D = pos(m.profondeur_mm, z.C, 400);
  const t = 18, legs = clamp(num(m.pieds_mm), 0, H * .5), topT = m.sans_plateau ? 0 : clamp(pos(m.epaisseur_plateau_mm, 18), 12, 60);   // en kit, le dessus du caisson fait le dessus
  const caissons = m.fabrication === 'caissons', divT = caissons ? 2 * t : t;
  const cols = Array.isArray(m.colonnes) && m.colonnes.length ? m.colonnes : [{ largeur_mm: W, cases: [{ hauteur_mm: H, type: 'ouvert' }] }];
  const innerW = W - 2 * t - (cols.length - 1) * divT;
  const sumW = cols.reduce((s, c) => s + pos(c && c.largeur_mm, 1), 0);
  // sans plateau, le caisson garde son propre dessus : les cases s'arrêtent dessous
  const capT = m.sans_plateau && caissons ? t : 0, y0 = legs + t, y1 = H - topT - capT;
  const cells = [], dividers = [], shelves = [], boxes = [], vdivs = [];
  let x = t;
  cols.forEach((c, ci) => {
    const cw = innerW * pos(c && c.largeur_mm, 1) / sumW;
    if (!(c && c.vide)) boxes.push({ x0: x - t, x1: x + cw + t, ref: (c && c.ref) || '' });
    const cases = c && Array.isArray(c.cases) && c.cases.length ? c.cases : [{ hauteur_mm: 1, type: 'ouvert' }];
    const innerH = (y1 - y0) - (cases.length - 1) * t;
    const sumH = cases.reduce((s, k) => s + pos(k && k.hauteur_mm, 1), 0);
    let y = y0;
    cases.forEach((k, ri) => {
      const ch = innerH * pos(k && k.hauteur_mm, 1) / sumH;
      // a case can be divided in its width by one or two uprights: each compartment is then a case of its own
      const parts = Array.isArray(k && k.parts) && k.parts.length > 1 ? k.parts : null, np = parts ? parts.length : 1;
      const pw = (cw - (np - 1) * t) / np;
      let px = x;
      for (let pi = 0; pi < np; pi++) {
        const o = parts ? parts[pi] : k, type = TYPES.includes(o && o.type) ? o.type : 'ouvert';
        const bat = clamp(Math.round(num(o && o.battants)), 0, 2), hng = (o && o.charnieres) === 'droite' ? 'R' : (o && o.charnieres) === 'gauche' ? 'L' : '';
        cells.push({ x: px, y, w: pw, h: ch, type, contenu: (o && o.contenu) || '', rod: !!(o && o.tringle), inner: (o && o.inner) || null, bat, hng, key: `${ci}-${ri}-${pi}`, col: ci, ncols: cols.length });
        px += pw; if (pi < np - 1) { vdivs.push({ x: px, y, h: ch }); px += t; }
      }
      y += ch; if (ri < cases.length - 1) { shelves.push({ x, w: cw, y, ci, ri }); y += t; }
    });
    x += cw; if (ci < cols.length - 1) { dividers.push(x); x += divT; }
  });
  const details = (Array.isArray(m.details) ? m.details : []).filter((d) => d && d.type).map((d) => {
    if (d.type === 'passe_cable') return { type: d.type, face: d.face === 'plateau' ? 'plateau' : 'arriere', x: clamp(num(d.x_mm, W / 2), 40, W - 40), y: d.face === 'plateau' ? clamp(num(d.y_mm, 60), 40, D - 40) : clamp(num(d.y_mm, y0 + 80), y0 + 40, y1 - 40), dia: clamp(pos(d.diametre_mm, 60), 30, 100) };
    if (d.type === 'aeration') return { type: d.type, x: clamp(num(d.x_mm, W / 4), 60, W - 60), y: clamp(num(d.y_mm, (y0 + y1) / 2), y0 + 30, y1 - 30), w: clamp(pos(d.largeur_mm, 200), 60, W * .6), h: clamp(pos(d.hauteur_mm, 60), 20, 200) };
    if (d.type === 'fixation_murale') return { type: d.type };
    return null;
  }).filter(Boolean);
  return { W, H, D, t, divT, legs, topT, topD: num(m.profondeur_plateau_mm) || D + 12, capT, y0, y1, cells, dividers, shelves, vdivs, caissons, boxes, details, raised: num(z.D) > 0 };
}
function legXs(L) { const n = Math.max(2, Math.round(L.W / 800) + 1); return Array.from({ length: n }, (_, k) => 20 + (L.W - 90) * k / (n - 1)); }
/* Sliding doors hang from one rail that runs the length of the furniture: three bays do not get three pairs
   of doors, they get one set of doors in front of the lot. So the cases set to "coulissante" that sit side by
   side in the same band are gathered into one run, and the run is divided into leaves of a buildable width.
   Grooved panels are different: the groove is cut in one case's own top and bottom, so they stay bay by bay. */
function slidingRuns(cells) {
  const by = new Map();
  cells.forEach((c) => { const k = `${Math.round(c.y)}|${Math.round(c.h)}`; if (!by.has(k)) by.set(k, []); by.get(k).push(c); });
  const runs = [];
  by.forEach((list) => {
    list.sort((a, b) => a.x - b.x);
    let cur = [list[0]];
    for (let i = 1; i < list.length; i++) {
      const prev = cur[cur.length - 1];
      if (list[i].x - (prev.x + prev.w) <= 60) cur.push(list[i]);   // nothing but an upright between them
      else { runs.push(cur); cur = [list[i]]; }
    }
    runs.push(cur);
  });
  return runs;
}
function runLeaves(run) {
  const gap = 3, ov = 30, first = run[0], last = run[run.length - 1];
  const x0 = first.x + gap, x1 = last.x + last.w - gap, span = x1 - x0;
  const n = clamp(Math.ceil(span / 1000), 2, 4);          // a leaf past 1 m is too heavy and too wide to handle
  const pw = (span + ov * (n - 1)) / n, step = pw - ov, out = [];
  for (let i = 0; i < n; i++) out.push({ kind: 'coulissant', c: first, x: x0 + i * step, y: first.y + gap, w: pw, h: first.h - 2 * gap, k: 0, lane: i % 2, th: 18, step, leaves: n });
  return out;
}
function frontsOf(L, mi) {
  const out = [], gap = 3, slid = [];
  L.cells.forEach((c) => {
    if (c.type === 'ouvert') return;
    const fx = c.x + gap, fy = c.y + gap, fw = c.w - 2 * gap, fh = c.h - 2 * gap;
    if (c.type === 'porte') {
      const two = c.bat ? c.bat === 2 : fw > 650;   // chosen by hand when the case says so, otherwise two leaves past 650 mm
      if (two) { out.push({ kind: 'porte', c, side: 'L', x: fx, y: fy, w: fw / 2 - 1, h: fh, k: 0 }); out.push({ kind: 'porte', c, side: 'R', x: fx + fw / 2 + 1, y: fy, w: fw / 2 - 1, h: fh, k: 1 }); }
      else out.push({ kind: 'porte', c, side: c.hng || ((c.col < c.ncols / 2 || c.ncols === 1) ? 'L' : 'R'), x: fx, y: fy, w: fw, h: fh, k: 0 });
    } else if (c.type === 'coulissant') {
      slid.push(c);                                        // gathered below, with its neighbours on the same rail
    } else if (c.type === 'rainure') {
      // two panels that pass each other: each covers a bit more than half, so nothing shows through the joint
      const ov = clamp(fw * .06, 20, 45), pw = (fw + ov) / 2, step = pw - ov;
      out.push({ kind: 'rainure', c, x: fx, y: fy, w: pw, h: fh, k: 0, lane: 0, th: 8, step, leaves: 2 });
      out.push({ kind: 'rainure', c, x: fx + fw - pw, y: fy, w: pw, h: fh, k: 0, lane: 1, th: 8, step, leaves: 2 });
    } else if (c.type === 'caisse') {
      const cw = Math.min(fw - 20, 520), ch = Math.max(60, Math.min(fh - 10, 260)), cd = Math.max(150, Math.min(L.D - 40, 340));
      out.push({ kind: 'caisse', c, x: fx + (fw - cw) / 2, y: fy, w: cw, h: ch, d: cd, k: 0 });
    } else out.push({ kind: c.type, c, x: fx, y: fy, w: fw, h: fh, k: 0 });
  });
  slidingRuns(slid).forEach((run) => out.push(...runLeaves(run)));
  out.forEach((f) => { f.key = `${S.active}:${mi}:${f.c.key}:${f.k}`; });
  return out;
}
function frontsCount(p) { return (p.modules || []).reduce((n, m, mi) => n + frontsOf(layoutModule(m, zoneFor(m, mi)), mi).length, 0); }
function getSt(key) { return E.state[key] || (E.state[key] = { t: 0, target: 0 }); }
/* Handle drilling points on a front, in module coordinates (z = front face) */
function handleHoles(f, h, D) {
  if (['none', 'gorge', 'cut', 'recess'].includes(h.shape)) return [];
  const face = f.kind === 'caisse' ? D - 14 : D + 18;
  const vert = f.kind === 'porte';
  const cx = vert ? (f.side === 'L' ? f.x + f.w - 40 : f.x + 40) : f.x + f.w / 2;
  const cy = vert ? f.y + f.h / 2 : (f.kind === 'caisse' ? f.y + f.h - 50 : f.y + f.h * .62);
  if (!h.ent) return [[cx, cy, face]];
  return vert ? [[cx, cy - h.ent / 2, face], [cx, cy + h.ent / 2, face]] : [[cx - h.ent / 2, cy, face], [cx + h.ent / 2, cy, face]];
}

/* ================= what to store (step 1) ================= */
const ENG = window.SnugEngine;
function projectName() { return (PROJECTS.find((p) => p[0] === S.project) || [, 'Meuble'])[1]; }
function curItems() {
  if (!S.itemsBy[S.project]) { const d = ENG.defaults(S.project); ENG.itemsOf(S.project).forEach((i) => { if (i.kind !== 'choice' && i.kind !== 'number') d[i.id] = 0; }); S.itemsBy[S.project] = d; }
  return S.itemsBy[S.project];
}
function curCustom() { return S.customBy[S.project] || (S.customBy[S.project] = []); }
function robotWanted() { return !!num(curItems().robot); }
function renderItems() {
  const box = $('#itemList'), opts = $('#itemOpts'); box.innerHTML = ''; opts.innerHTML = '';
  const it = curItems(), w = Math.max(0, ...S.zones.map((z) => pos(z.A)));
  $('#itemsEyebrow').textContent = projectName() + (w ? ` · ${(w / 1000).toFixed(2).replace('.', ',')} m` : '');
  ENG.itemsOf(S.project).forEach((d) => {
    if (d.kind === 'flag') {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'switchrow'; b.setAttribute('role', 'switch');
      b.innerHTML = '<span><b></b><small></small></span><i aria-hidden="true"></i>';
      b.querySelector('b').textContent = d.id === 'robot' ? 'Robot aspirateur' : d.nom; b.querySelector('small').textContent = d.id === 'robot' ? 'Garder 12 cm sous le meuble' : '';
      const upd = () => b.setAttribute('aria-checked', String(!!num(it[d.id]))); upd();
      b.onclick = () => { it[d.id] = num(it[d.id]) ? 0 : 1; upd(); }; opts.appendChild(b); return;
    }
    if (d.kind === 'choice') {
      const wrap = document.createElement('div'); wrap.className = 'col tight';
      const l = document.createElement('p'); l.className = 'sublbl'; l.textContent = d.nom; const row = document.createElement('div'); row.className = 'seg'; row.setAttribute('role', 'group');
      d.options.forEach(([id, name]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', String(it[d.id] === id)); b.onclick = () => { it[d.id] = id; renderItems(); }; row.appendChild(b); });
      wrap.append(l, row); opts.appendChild(wrap); return;
    }
    if (d.kind === 'number') {
      if (d.when && !d.when(it)) return;
      const row = document.createElement('div'); row.className = 'card'; const id = 'opt_' + d.id;
      row.innerHTML = `<div class="cote"><span class="k">↘</span><label for="${id}"></label><span class="u"><input id="${id}" type="number" inputmode="numeric" min="0"><span class="muted small">mm</span></span></div>`;
      row.querySelector('label').textContent = d.nom; const inp = row.querySelector('input'); inp.value = it[d.id]; inp.oninput = () => { it[d.id] = inp.value; };
      opts.appendChild(row); return;
    }
    const max = d.max || (d.kind === 'top' ? 1 : 20);
    const tile = document.createElement('div'); tile.className = 'tile';
    tile.innerHTML = `<button type="button" class="add">${ICON(ITEM_ICONS[d.id] || ITEM_ICONS.etageres, 34)}<b></b></button><span class="cnt"></span><button type="button" class="minus">−</button>`;
    const add = tile.querySelector('.add'), minus = tile.querySelector('.minus'), cnt = tile.querySelector('.cnt');
    tile.querySelector('b').textContent = d.nom; add.title = d.hint || ''; minus.setAttribute('aria-label', `Retirer : ${d.nom}`);
    const upd = () => { const v = clamp(num(it[d.id]), 0, max); it[d.id] = v; tile.classList.toggle('on', v > 0); cnt.textContent = max === 1 ? '✓' : '×' + v;
      add.setAttribute('aria-label', `${d.nom}${d.hint ? ', ' + d.hint : ''} : ${v} ${max === 1 ? (v ? 'oui' : 'non') : ''}`.trim()); };
    // un objet ajoute fait un petit bond, et son compteur saute : on sent que c'est pris en compte
    const pop = () => { tile.classList.remove('pop'); void tile.offsetWidth; tile.classList.add('pop'); };
    add.onclick = () => { const v = num(it[d.id]); it[d.id] = max === 1 ? (v ? 0 : 1) : Math.min(max, v + 1); upd(); pop(); };
    minus.onclick = () => { it[d.id] = Math.max(0, num(it[d.id]) - 1); upd(); };
    const zoneH = Math.max(0, ...S.zones.map((z) => pos(z.B))), need = d.hMin || d.h;
    const tooTall = zoneH > 0 && need && need > zoneH - 120;
    if (tooTall) { tile.classList.add('warn'); tile.insertAdjacentHTML('beforeend', '<span class="wtag">Trop haut</span>'); add.title = `Il faut environ ${dim(need)} de haut ; votre zone fait ${zoneH} mm.`; }
    const add0 = add.onclick; add.onclick = () => { add0(); if (tooTall && num(it[d.id]) > 0) toast(`${d.nom} : il faut environ ${dim(need)} de haut, votre zone fait ${zoneH.toLocaleString('fr-FR')} mm.`); };
    upd(); box.appendChild(tile);
  });
  // objects added by hand
  curCustom().forEach((c, ci) => {
    const tile = document.createElement('div'); tile.className = 'tile on custom';
    tile.innerHTML = `<button type="button" class="add">${ICON('M8 14h32v24H8z M8 22h32 M20 18h8', 34)}<b></b><small></small></button><span class="cnt"></span><button type="button" class="minus">−</button>`;
    tile.querySelector('b').textContent = c.nom; tile.querySelector('small').textContent = `${Math.round(c.h / 10)} × ${Math.round(c.w / 10)} cm`;
    const cnt = tile.querySelector('.cnt'); const upd = () => { cnt.textContent = '×' + c.n; };
    tile.querySelector('.add').onclick = () => { c.n = Math.min(20, c.n + 1); upd(); };
    tile.querySelector('.minus').setAttribute('aria-label', `Retirer : ${c.nom}`);
    tile.querySelector('.minus').onclick = () => { c.n -= 1; if (c.n <= 0) { curCustom().splice(ci, 1); renderItems(); } else upd(); };
    upd(); box.appendChild(tile);
  });
  const addTile = document.createElement('div'); addTile.className = 'tile addnew';
  addTile.innerHTML = `<button type="button" class="add">${ICON('M24 12v24 M12 24h24', 30)}<b>Autre objet</b></button>`;
  addTile.querySelector('.add').onclick = () => { $('#customForm').hidden = false; $('#cNom').focus(); };
  box.appendChild(addTile);
  opts.hidden = !opts.children.length;
}

/* ================= optional AI helper (Google Gemini free tier, through api/assist) =================
   It only prepares what the rules engine computes: project type, objects, zone. Without a key the app works as before. */
const SPARK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
async function aiCall(body) {
  let res; try { res = await fetch('api/assist', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); } catch { throw { code: 'offline' }; }
  let d = null; try { d = await res.json(); } catch { throw { code: 'upstream_error' }; }
  if (!res.ok || !d || d.code) throw { code: (d && d.code) || 'upstream_error', detail: d && d.detail }; return d;
}
const aiCopy = (code) => code === 'rate_limited' ? 'L’IA gratuite est très sollicitée en ce moment. Réessayez dans une minute, ou continuez sans elle.'
  : code === 'offline' ? 'Pas de connexion : continuez sans l’IA.' : 'L’IA n’a pas pu répondre. Continuez sans elle, ou réessayez.';
function aiCatalogue(only) {
  const o = {}; PROJECTS.forEach(([id]) => { if (only && id !== only) return; o[id] = ENG.itemsOf(id).map((d) => ({ id: d.id, nom: d.nom, kind: d.kind || '', max: d.max || 1, options: d.options ? d.options.map((x) => x[0]) : undefined })); });
  return o;
}
async function aiPing() {
  try { const d = await aiCall({ task: 'ping' }); S.ai = !!d.ok; } catch { S.ai = false; }
  $('#aiText').hidden = !S.ai;
}
function aiCard(el, html) { el.hidden = false; el.innerHTML = html; }
/* La photo ne part chez Google (Gemini) qu'avec l'accord de la personne. Le choix est gardé ; il se change
   dans la page Confidentialité. Refuser n'enlève rien : on trace et on mesure soi-même, comme avant. */
const AI_PHOTO = 'snug.ia.photo';
function aiConsent() { try { return localStorage.getItem(AI_PHOTO) || ''; } catch { return ''; } }
async function aiPhoto(once) {
  const el = $('#aiPhoto'); if (!S.ai || S.example || !S.photoData) { el.hidden = true; return; }
  const c = aiConsent();
  if (c !== '1' && !once) {
    if (c === '0') {
      aiCard(el, `<div class="rowb aioff"><span class="muted small">${SPARK} Analyse par l’IA désactivée.</span><button type="button" class="btn ghost sm" id="aiOnce">Analyser cette photo</button></div>`);
      $('#aiOnce').onclick = () => aiPhoto(true); return;
    }
    aiCard(el, `<div class="aihead">${SPARK}<b>Analyser la photo avec l’IA ?</b></div>
      <p class="small">Elle repère le meuble à faire, son emplacement et les prises du mur. Pour ça, la photo est envoyée à Google (Gemini), qui l’analyse sans s’en servir pour entraîner ses modèles. COTEO ne la garde pas : elle reste sur votre téléphone.</p>
      <div class="rowb"><a class="small muted" href="legal.html#confidentialite">En savoir plus</a><span class="aibtns"><button type="button" class="btn ghost sm" id="aiNo">Non merci</button><button type="button" class="btn primary sm" id="aiYes">Analyser</button></span></div>`);
    $('#aiYes').onclick = () => { try { localStorage.setItem(AI_PHOTO, '1'); } catch {} aiPhoto(); };
    $('#aiNo').onclick = () => { try { localStorage.setItem(AI_PHOTO, '0'); } catch {} aiPhoto(); };
    return;
  }
  track('ia_analyse');
  aiCard(el, `<div class="aihead">${SPARK}<b>Analyse de la photo…</b></div><div class="shimmer"></div>`);
  const shot = S.photo;
  try {
    const d = await aiCall({ task: 'photo', image: S.photoData.split(',')[1], catalogue: aiCatalogue() });
    if (S.photo !== shot) return;
    const r = d.result || {}, proj = PROJECTS.find((x) => x[0] === r.projet);
    const objs = Object.entries(r.objets || {}).filter(([k, v]) => proj && ENG.itemsOf(proj[0]).some((i) => i.id === k && !i.kind) && +v > 0);
    const z = r.zone || {}, zoneOk = [z.x, z.y, z.w, z.h].every((v) => Number.isFinite(+v)) && +z.w > .05 && +z.h > .05;
    const notes = (Array.isArray(r.remarques) ? r.remarques : []).slice(0, 3).map(String);
    /* Les prises, interrupteurs, radiateurs vus sur le mur : l'IA les place à peu près, en fractions de la
       photo. Ils deviennent des obstacles de la zone, marqués « à mesurer » : c'est l'utilisateur qui donne
       la hauteur, la position et la taille au mètre, et le meuble se fait en conséquence. */
    const KIND = { prise: 'prise', interrupteur: 'prise', radiateur: 'radiateur', tuyau: 'tuyau', plinthe: 'plinthe', appui: 'appui', autre: 'autre' };
    const obsAI = !zoneOk ? [] : (Array.isArray(r.obstacles) ? r.obstacles : []).slice(0, 8).map((o) => {
      const k = KIND[String(o && o.type || '').toLowerCase()] || null, f = (v) => +v;
      if (!k || ![o.x, o.y, o.w, o.h].every((v) => Number.isFinite(f(v)))) return null;
      const s0 = (f(o.x) - +z.x) / +z.w, s1 = (f(o.x) + f(o.w) - +z.x) / +z.w, t0 = (f(o.y) - +z.y) / +z.h, t1 = (f(o.y) + f(o.h) - +z.y) / +z.h;
      if (s1 <= 0 || s0 >= 1 || t1 <= 0 || t0 >= 1) return null;          // hors de la zone du meuble : il ne le gêne pas
      const c = (v) => clamp(v, 0, 1);
      return { kind: k, label: String(o.type).toLowerCase(), s0: c(s0), s1: Math.max(c(s1), c(s0) + .01), t0: c(t0), t1: Math.max(c(t1), c(t0) + .01), d: obsDef(k)[2], est: true };
    }).filter(Boolean);
    const lines = [];
    if (proj) lines.push(`<li>Projet : <b>${proj[1]}</b></li>`);
    if (objs.length) lines.push(`<li>À ranger : ${objs.map(([k, v]) => { const it = ENG.itemsOf(proj[0]).find((i) => i.id === k); return (+v > 1 ? v + ' × ' : '') + it.nom.toLowerCase(); }).join(', ')}</li>`);
    if (zoneOk) lines.push('<li>Emplacement du meuble tracé sur la photo</li>');
    if (obsAI.length) {
      const cnt = {}; obsAI.forEach((o) => { cnt[o.label] = (cnt[o.label] || 0) + 1; });
      const pl = (w, n) => (n > 1 ? ({ tuyau: 'tuyaux' }[w] || w + 's') : w);
      lines.push(`<li>Sur le mur : ${Object.entries(cnt).map(([w, n]) => `${n} ${pl(w, n)}${w === 'appui' ? ' de fenêtre' : ''}`).join(', ')}. <b>Vous préciserez ${obsAI.length > 1 ? 'leurs' : 'ses'} cotes</b> (hauteur, position, taille) à l’étape suivante.</li>`);
    }
    notes.forEach((n) => lines.push(`<li class="muted">${unmark(n).replace(/[<>&]/g, '')}</li>`));
    if (!lines.length) { aiCard(el, `<div class="aihead">${SPARK}<b>Rien de particulier repéré</b></div>`); return; }
    aiCard(el, `<div class="aihead">${SPARK}<b>Ce que l’IA voit sur la photo</b></div><ul class="ailist">${lines.join('')}</ul><div class="rowb"><span class="muted small">Tout reste modifiable ensuite.</span><button type="button" class="btn primary sm" id="aiApply">Utiliser ces infos</button></div>`);
    $('#aiApply').onclick = () => {
      track('ia_utilisee');
      if (proj) S.project = proj[0];
      const it = curItems(); objs.forEach(([k, v]) => { const def = ENG.itemsOf(S.project).find((i) => i.id === k); it[k] = Math.min(def.max || 1, Math.round(+v)); });
      if (zoneOk) { const c = (v) => clamp(+v, 0, 1); const zz = rectZone(c(z.x), c(z.y), Math.min(c(z.w), 1 - c(z.x)), Math.min(c(z.h), 1 - c(z.y)), { est: r.estimation_mm || null }); zz.obs = obsAI.map(({ label, ...o }) => o); S.zones = [zz]; S.sel = 0; S.zonesTouched = true; }
      /* La forme du nouveau type se pose sans écraser la zone que l'IA vient de tracer : avant, changer de
         type remplaçait la zone (et ses obstacles) par celles de la forme par défaut. */
      if (!S.shape || !shapesOf(S.project).some((x) => x.id === S.shape)) applyShape(shapesOf(S.project)[0].id, true);
      S.aiNotes = notes; renderAiNotes(); renderOptions();
      aiCard(el, `<div class="aihead">${SPARK}<b>Suggestions appliquées</b></div><p class="muted small">Il reste à mesurer : les valeurs grisées sont des estimations${obsAI.length ? ', comme la place des obstacles repérés' : ''}.</p>`);
      toast('Suggestions de l’IA appliquées');
    };
  } catch (e) { if (S.photo === shot) aiCard(el, `<div class="aihead">${SPARK}<b>Analyse indisponible</b></div><p class="muted small">${aiCopy(e && e.code)}</p>${e && e.detail ? `<p class="mono muted small">${String(e.detail).replace(/[<>&]/g, '')}</p>` : ''}`); }
}
function renderAiNotes() {
  const el = $('#aiNotes'); const n = S.aiNotes || [];
  el.hidden = !n.length; el.innerHTML = n.length ? `${SPARK}<span>${n.map((x) => x.replace(/[<>&]/g, '')).join(' · ')}</span>` : '';
}
async function aiText() {
  const txt = $('#aiIn').value.trim(), out = $('#aiOut'), btn = $('#aiGo'); if (!txt) { $('#aiIn').focus(); return; }
  btn.disabled = true; btn.textContent = 'Lecture…'; out.hidden = false; out.className = 'small muted'; out.textContent = 'L’IA lit votre demande…';
  const proj = S.project;
  try {
    const d = await aiCall({ task: 'text', project: proj, text: txt, items: aiCatalogue(proj)[proj], current: curItems() });
    if (S.project !== proj) return;
    const r = d.result || {}, it = curItems(), changed = [];
    Object.entries(r.items || {}).forEach(([k, v]) => {
      const def = ENG.itemsOf(proj).find((i) => i.id === k); if (!def) return;
      if (def.kind === 'choice') { if (def.options.some((o) => o[0] === v)) it[k] = v; }
      else if (def.kind === 'number') { if (+v > 0) it[k] = Math.round(+v); }
      else { const n = clamp(Math.round(+v || 0), 0, def.kind === 'flag' ? 1 : (def.max || 1)); if (n !== num(it[k])) changed.push(def.nom); it[k] = n; }
    });
    renderItems();
    out.className = 'small soft'; out.textContent = [r.resume || (changed.length ? 'Mis à jour : ' + changed.join(', ') + '.' : 'Rien à changer.'), r.non_compris ? 'Pas pris en compte : ' + r.non_compris : ''].filter(Boolean).join(' ');
  } catch (e) { out.className = 'small warn'; out.textContent = aiCopy(e && e.code); }
  btn.disabled = false; btn.textContent = 'Comprendre';
}
$('#aiGo').onclick = aiText;

/* Saying it out loud instead of typing it on a phone. The dictation is the browser's own (Web Speech API):
   no key of ours, nothing uploaded by us, and offered only where the browser actually has it. */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
function setupVoice() {
  const b = $('#aiMic'); if (!b) return;
  if (!SR) { b.hidden = true; return; }   // a browser without dictation simply keeps the keyboard
  b.hidden = false;
  b.onclick = () => {
    if (rec) { rec.stop(); return; }
    const ta = $('#aiIn'), out = $('#aiOut'), before = ta.value.trim();
    const r = new SR(); rec = r; r.lang = 'fr-FR'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    const stop = () => { rec = null; b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); b.querySelector('span').textContent = 'Dicter'; };
    r.onresult = (e) => {
      let txt = ''; for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript;
      ta.value = (before ? before + ' ' : '') + txt.trim();
    };
    r.onerror = (e) => {
      out.hidden = false; out.className = 'small warn';
      out.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Micro refusé. Autorisez le micro pour ce site dans les réglages de votre navigateur.'
        : e.error === 'no-speech' ? 'Je n’ai rien entendu. Réessayez en parlant plus près du téléphone.'
        : e.error === 'network' ? 'La dictée a besoin d’une connexion.' : 'La dictée n’a pas fonctionné sur ce téléphone. Vous pouvez écrire votre demande.';
    };
    r.onend = () => {
      const now = ta.value.trim(); stop();
      if (now && now !== before) aiText();                              // heard something: understand it at once
      else if ((out.textContent || '').startsWith('Parlez')) out.hidden = true;
    };
    try {
      r.start();
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); b.querySelector('span').textContent = 'J’écoute…';
      out.hidden = false; out.className = 'small muted'; out.textContent = 'Parlez : dites ce que vous voulez ranger, et à peu près combien.';
    } catch { stop(); }
  };
}
setupVoice();
document.querySelectorAll('#cType button').forEach((b) => { b.onclick = () => document.querySelectorAll('#cType button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
$('#cCancel').onclick = () => { $('#customForm').hidden = true; };
$('#cAdd').onclick = () => {
  const nom = $('#cNom').value.trim(), h = num($('#cH').value) * 10, w = num($('#cW').value) * 10;
  const type = (document.querySelector('#cType button[aria-pressed="true"]') || {}).dataset?.t || 'ouvert';
  if (!nom || h < 50 || w < 80) { $('#cErr').hidden = false; return; }
  $('#cErr').hidden = true; curCustom().push({ nom, h, w, type, n: 1 });
  ['#cNom', '#cH', '#cW'].forEach((q) => { $(q).value = ''; }); $('#customForm').hidden = true; renderItems();
};

/* ================= photorealistic render (Cloudflare Workers AI free allowance, through api/render) ================= */
S.real = {}; S.realOn = false; S.render = false;
async function renderPing() {
  try { const r = await fetch('api/render', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"task":"ping"}' }); const d = await r.json(); S.render = !!d.ok; S.renderBy = d.provider || null; } catch { S.render = false; }
  updateRealBtn();
}
function realKey() { return [S.active, JSON.stringify(S.custom[S.active] || {}), S.photo ? S.photo.src.slice(-48) : '', JSON.stringify(S.genZones || [])].join('|'); }
function updateRealBtn() {
  const b = $('#realBtn'); b.hidden = !(S.view === 'photo' && currentProp() && !S.example); // always offered on a real photo: if the service is not set up, tapping says how
  const has = !!S.real[realKey()], on = S.realOn && has;
  b.querySelector('span').textContent = on ? 'Aperçu' : 'Réaliste'; b.setAttribute('aria-pressed', String(on));
  const img = $('#realImg'); img.hidden = !(S.view === 'photo' && on); $('#cv3').hidden = !img.hidden ? true : false; if (on) img.src = S.real[realKey()];
}
function shrinkTo(src, max) {
  const w0 = src.naturalWidth || src.width, h0 = src.naturalHeight || src.height, k = Math.min(1, max / Math.max(w0, h0));
  const c = document.createElement('canvas'); c.width = Math.round(w0 * k); c.height = Math.round(h0 * k); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .88).split(',')[1];
}
// le meuble seul, cadre serre, pour le rendu realiste et la couverture du PDF ; avec des passes, il recoit
// les ombres douces du rendu progressif au lieu des ombres dures de la vue qui bouge
function productShot(W = 496, H = 372, max = 504, passes = 0) {
  init3D(); if (!E.ok) return null;
  const keep = { ...E.orbit, target: E.orbit.target.clone() }, user = E.userView, rv = E.rv, sw = E.sweep;
  E.revealNext = 0; build3D(); E.rv = null; E.sweep = null; document.body.classList.remove('revealing');
  const pr = E.r.getPixelRatio(); E.r.setPixelRatio(1);   // la taille demandee, pas le double : la memoire d'un telephone a ses limites
  E.r.setSize(W, H, false); E.cam.aspect = W / H; E.cam.updateProjectionMatrix(); frame({ W, H, band: { t: H * .05, b: H * .05, s: W * .04 }, still: true });
  const ob = E.orbit, sp = Math.sin(ob.phi);
  E.cam.position.set(ob.target.x + ob.r * sp * Math.sin(ob.theta), ob.target.y + ob.r * Math.cos(ob.phi), ob.target.z + ob.r * sp * Math.cos(ob.theta));
  E.cam.lookAt(ob.target); E.cam.updateMatrixWorld();
  if (passes && E.acc) { const f = E.fast; E.fast = false; E.dirty = true; for (let i = 0; i < passes; i++) renderFrame(); E.fast = f; } else E.r.render(E.scene, E.cam);
  const out = shrinkTo($('#cv3d'), max);
  Object.assign(E.orbit, keep); E.userView = user; E.r.setPixelRatio(pr); if (rv || sw) build3D(); resize3D(); E.dirty = true;
  return out;
}
const PROJ_EN = { tv: 'a low TV cabinet', dressing: 'a wardrobe', biblio: 'a bookcase', escalier: 'an under-stairs storage unit', bureau: 'a desk with drawers', autre: 'a storage unit' };
$('#realClose').onclick = () => { $('#realWait').hidden = true; };
// revoir le montage : pour le plaisir, ou pour le montrer a quelqu'un
$('#replayBtn').onclick = () => { if (S.view !== '3d' || !E.inited || !currentProp()) return; tap(10); E.sweep = null; E.revealNext = 1; build3D(); E.dirty = true; };
$('#manBtn').onclick = () => { S.manikin = !S.manikin; try { localStorage.setItem('snug.manikin', S.manikin ? '1' : ''); } catch {} updateManBtn(); if (S.view === '3d' && E.inited) { build3D(); if (!E.userView) frame(); E.dirty = true; } else refreshView(); };
function updateManBtn() { const b = $('#manBtn'); b.setAttribute('aria-pressed', String(!!S.manikin)); b.hidden = S.view !== '3d'; syncDock(); }
// un dock sans bouton (la photo d'un meuble sans porte) ne laisse pas une pastille de verre vide
function syncDock() { const d = $('#dock3d'); if (d) d.hidden = ![...d.children].some((b) => !b.hidden); }
try { S.manikin = !!localStorage.getItem('snug.manikin'); } catch {}
$('#adjReset').onclick = adjReset;
async function makeReal() {
  const key = realKey();
  if (S.real[key]) { S.realOn = !S.realOn; updateRealBtn(); return; }
  const wait = $('#realWait'), btn = $('#realBtn'); if (!wait.hidden) return;
  const SETUP = 'Le rendu réaliste efface l’ancien meuble et intègre le nouveau dans votre photo. Il lui faut un service d’images gratuit : Cloudflare, 2 clés à ajouter dans Vercel (étapes dans le README du projet).';
  const msg = (t) => { wait.hidden = false; $('#realShim').hidden = true; $('#realClose').hidden = false; $('#realMsg').textContent = t; };
  if (!S.render) return msg(SETUP);
  wait.hidden = false; $('#realShim').hidden = false; $('#realClose').hidden = true; $('#realMsg').textContent = 'Création du rendu réaliste… environ 20 secondes';
  try {
    const product = productShot(); drawPhotoView(true);
    if (!product || !S.photo) throw { code: 'upstream_error' };
    const Ls = currentProp().modules.map((m, mi) => layoutModule(m, zoneFor(m, mi)));
    const W = Ls.reduce((a, L) => a + L.W, 0), Hm = Math.max(...Ls.map((L) => L.H));
    const asp = S.photo.naturalHeight / S.photo.naturalWidth, ow = asp <= 1 ? 1024 : Math.round(1024 / asp), oh = asp <= 1 ? Math.round(1024 * asp) : 1024;
    const res = await fetch('api/render', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
      images: [shrinkTo(S.photo, 504), shrinkTo($('#cv3'), 504), product], width: ow, height: oh,
      hint: `${PROJ_EN[S.project] || 'a storage unit'} about ${R0(W)} mm wide and ${R0(Hm)} mm high` }) });
    const d = await res.json().catch(() => null);
    if (!d || !d.ok) throw { code: (d && d.code) || 'upstream_error', detail: d && d.detail };
    S.real[key] = `data:${d.mime || 'image/png'};base64,` + d.image; S.realOn = true; wait.hidden = true; updateRealBtn();
  } catch (e) {
    msg(e && e.code === 'not_included' ? 'L’offre gratuite de Google ne comprend pas la retouche d’image pour votre clé. ' + SETUP : (e && e.code === 'rate_limited' ? 'Le quota gratuit est atteint pour le moment. Réessayez plus tard.' : 'Le rendu réaliste n’a pas pu être créé. Réessayez dans un moment.'));
  }
  btn.blur();
}
$('#realBtn').onclick = makeReal;

/* ================= PDF : le dossier de fabrication =================
   Le document qu'on imprime, ou qu'on garde sur le telephone a l'atelier. Une couverture qui dit ce qu'on
   construit et combien ca coute ; le plan cote ; la liste de courses a cocher, par enseigne ; les pieces et
   la quincaillerie ; les plans de decoupe a l'echelle ; puis la notice, deux etapes par page. La police est
   celle de l'appli (Geist, embarquee : l'euro, les guillemets, le « × » s'impriment tels quels), les
   couleurs celles de la marque, et les plans sont traces en vectoriel : nets a toutes les tailles. */
let PDFLIB = null, PDFFONT, PDFMARK;
function loadPdfLib() {
  if (window.jspdf) return Promise.resolve(window.jspdf);
  return PDFLIB || (PDFLIB = new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'vendor/jspdf.2.5.1.umd.min.js'; /* servi par COTEO : pas de requête vers un CDN */ sc.onload = () => res(window.jspdf); sc.onerror = () => { PDFLIB = null; rej(new Error('pdf')); }; document.head.appendChild(sc); }));
}
// les polices du PDF : Geist en trois graisses et Geist Mono pour les chiffres, reduites aux caracteres du francais
const PDF_FACES = [['G', 'normal', 'Geist-Regular'], ['G', 'bold', 'Geist-SemiBold'], ['GB', 'normal', 'Geist-Bold'], ['GM', 'normal', 'GeistMono-SemiBold'], ['GR', 'normal', 'GeistMono-Regular']];
async function loadPdfFonts() {
  if (PDFFONT !== undefined) return PDFFONT;
  try {
    const bufs = await Promise.all(PDF_FACES.map(([, , f]) => fetch(`fonts/${f}.ttf`).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); })));
    PDFFONT = bufs.map((b, i) => { const u = new Uint8Array(b); let s = ''; for (let k = 0; k < u.length; k += 0x8000) s += String.fromCharCode.apply(null, u.subarray(k, k + 0x8000)); return [PDF_FACES[i], btoa(s)]; });
  } catch { PDFFONT = null; }
  return PDFFONT;
}
// le logo, couleur petrole, en image nette
function loadPdfMark() {
  if (PDFMARK !== undefined) return Promise.resolve(PDFMARK);
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => { try { const W = 1468, H = Math.round(W * (im.naturalHeight || 130) / (im.naturalWidth || 734)), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
      g.drawImage(im, 0, 0, W, H); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#11363E'; g.fillRect(0, 0, W, H); PDFMARK = { data: c.toDataURL('image/png'), w: W, h: H }; } catch { PDFMARK = null; } res(PDFMARK); };
    im.onerror = () => { PDFMARK = null; res(null); };
    im.src = 'brand/coteo-wordmark.svg';
  });
}
// sans les polices embarquees (hors ligne la premiere fois), les polices du PDF ne connaissent que le Latin-1
const pdfTxt = (t) => String(t ?? '').replace(/[\u202F\u2009\u00A0]/g, ' ').replace(/≈/g, 'env.').replace(/[→↗]/g, '->').replace(/←/g, '<-').replace(/[’‘]/g, "'").replace(/[“”]/g, '"')
  .replace(/€/g, 'EUR').replace(/œ/g, 'oe').replace(/Œ/g, 'OE').replace(/…/g, '...').replace(/[–—]/g, '-').replace(/Å/g, 'A').replace(/å/g, 'a').replace(/[^\x00-\xFF]/g, '');
async function makePdf(kind) {
  const p = currentProp(), cu = S.custom[S.active]; if (!p || !cu || makePdf.busy) return;
  makePdf.busy = true; toast('Préparation du dossier PDF…');
  try { await buildPdf(kind, p, cu); track('pdf', kind); }
  catch (e) { console.warn(e); toast('Le PDF n’a pas pu être créé. Réessayez.'); }
  finally { makePdf.busy = false; }
}
async function buildPdf(kind, p, cu) {
  let lib; try { lib = await loadPdfLib(); } catch { toast('Connexion nécessaire pour créer le PDF.'); return; }
  const [fonts, mark] = await Promise.all([loadPdfFonts(), loadPdfMark()]);
  const doc = new lib.jsPDF({ unit: 'mm', format: 'a4', compress: true });
  if (fonts) fonts.forEach(([[fam, st, f], b64]) => { doc.addFileToVFS(f + '.ttf', b64); doc.addFont(f + '.ttf', fam, st); });
  const FT = fonts ? { r: ['G', 'normal'], b: ['G', 'bold'], h: ['GB', 'normal'], m: ['GM', 'normal'], mr: ['GR', 'normal'] }
    : { r: ['helvetica', 'normal'], b: ['helvetica', 'bold'], h: ['helvetica', 'bold'], m: ['courier', 'bold'], mr: ['courier', 'normal'] };
  const T = fonts ? (t) => String(t ?? '').replace(/[\u202F\u2009]/g, '\u00A0') : pdfTxt;   // Geist n'a pas l'espace fine : l'insecable la remplace
  const PW = 210, PH = 297, M = 16, CW = PW - 2 * M, TOP = 26, BOT = PH - 20;
  const C = { ink: [21, 23, 26], pet: [17, 54, 62], teal: [44, 100, 102], mute: [104, 112, 118], faint: [150, 156, 160], line: [222, 226, 226], soft: [245, 243, 239],
    paper: [251, 250, 247], acc: [250, 72, 0], accSoft: [255, 238, 229], petSoft: [233, 241, 240], good: [31, 122, 77], bad: [179, 38, 30], white: [255, 255, 255] };
  const MMPT = .3528;
  const font = (k, size, col) => { doc.setFont(...FT[k]); doc.setFontSize(size); doc.setTextColor(...(col || C.ink)); };
  const LH = (size, f = 1.38) => size * MMPT * f;
  const wrap = (t, w) => doc.splitTextToSize(T(t), w);
  const tx = (t, x, y, o) => doc.text(Array.isArray(t) ? t : T(t), x, y, o);
  const W = (t) => doc.getTextWidth(T(t));
  const fill = (c) => doc.setFillColor(...c), stroke = (c, w) => { doc.setDrawColor(...c); if (w) doc.setLineWidth(w); };
  const spaced = (t, x, y, sp, o) => { doc.setCharSpace(sp); tx(t, x, y, o); doc.setCharSpace(0); };
  const hair = (yy, x0 = M, x1 = PW - M, c = C.line) => { stroke(c, .2); doc.line(x0, yy, x1, yy); };
  const N = noticeFor(p, cu), lines = linesFor(S.active), total = lines.reduce((a, l) => a + priceOf(l), 0);
  const Ls = p.modules.map((m, mi) => layoutModule(m, zoneFor(m, mi)));
  const wTot = Ls.reduce((a, L) => a + L.W, 0), hMax = Math.max(...Ls.map((L) => L.H)), dMax = Math.max(...Ls.map((L) => L.D));
  const diff = ['Facile', 'Moyen', 'Avancé'][clamp(Math.round(+p.difficulte || 2), 1, 3) - 1];
  const title = S.projName || projectName(), today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const hwKeys = Object.keys(N.hw).filter((c) => N.hw[c]).sort();
  let y = TOP, curSec = ''; const secs = [], pageSec = {};
  const newPage = (sec) => { doc.addPage(); y = TOP; if (sec) curSec = sec; pageSec[doc.getNumberOfPages()] = curSec; };
  const need = (h, sec) => { if (y + h > BOT) { newPage(sec); return true; } return false; };
  // un titre de partie : son numero, son nom, une phrase qui dit a quoi elle sert
  const section = (num, name, sub) => {
    // une partie commence en haut d'une page, sauf si la precedente laisse presque toute la sienne vide :
    // une page blanche a 90 % pour trois outils, c'est du papier jete
    const pg = doc.getNumberOfPages();
    if (pg > 1 && secs.length && y < TOP + 70) { y += 8; hair(y - 4); pageSec[pg] = `${pageSec[pg]} · ${name}`; curSec = name; }
    else newPage(name);
    secs.push({ num, name, page: doc.getNumberOfPages() });
    font('m', 8.5, C.acc); spaced(num, M, y + 3, .4);
    font('h', 21, C.pet); tx(name, M, y + 13); y += 17;
    if (sub) { font('r', 9.5, C.mute); const L = wrap(sub, CW * .82); tx(L, M, y + 3.2); y += L.length * LH(9.5) + 2; }
    y += 5;
  };
  // une pastille de repere : le code d'une piece (petrole) ou la lettre d'une quincaillerie (noir et orange, comme la notice)
  const codeChip = (c, x, yy, hw) => {
    font('m', 7.6, hw ? C.acc : C.white); const w = Math.max(5.4, W(c) + 2.6);
    if (hw) { fill([14, 15, 17]); doc.circle(x + 2.7, yy, 2.7, 'F'); stroke(C.acc, .3); doc.circle(x + 2.7, yy, 2.7, 'S'); tx(c, x + 2.7, yy + 1, { align: 'center' }); return 5.4; }
    fill(C.pet); doc.roundedRect(x, yy - 2.5, w, 5, 1.1, 1.1, 'F'); tx(c, x + w / 2, yy + 1, { align: 'center' }); return w;
  };

  /* ---------- couverture ---------- */
  const coverAt = {};
  if (kind !== 'list') {
    pageSec[1] = '';
    if (mark) doc.addImage(mark.data, 'PNG', M, 15, 36, 36 * mark.h / mark.w); else { font('h', 14, C.pet); tx('COTEO', M, 21); }
    font('mr', 7.5, C.mute); spaced('DOSSIER DE FABRICATION', PW - M, 19.5, .5, { align: 'right' });
    y = 36;
    font('h', 30, C.pet); const tl = wrap(title, CW); tx(tl, M, y + 9); y += tl.length * LH(30, 1.12) + 4;
    font('r', 11, C.mute); tx(`Version ${p.nom} · ${today}`, M, y + 3); y += 9;
    // la place que prendra la suite de la page (chiffres, resume, encadre, sommaire) : l'image prend le reste,
    // pour que le sommaire ne descende jamais sur le pied de page
    font('r', 10.5); const resL = p.resume ? wrap(p.resume, CW) : []; font('r', 9); const attL = p.attention ? wrap(unmark(p.attention), CW - 30) : [];
    const nSec = kind === 'all' ? 4 + (cutPlans(p, cu, N).length ? 1 : 0) : 2 + (cutPlans(p, cu, N).length ? 1 : 0);
    const after = 6 + 30 + (resL.length ? resL.length * LH(10.5) + 3 : 0) + (attL.length ? attL.length * LH(9) + 11 : 0) + 8 + nSec * 7.6 + 8;
    const ih = clamp(BOT - y - after, 56, CW * 820 / 1400), iw = Math.min(CW, ih * 1400 / 820);
    // le meuble, rendu par l'appli avec ses ombres douces
    let shot = null; try { shot = productShot(1400, 820, 1400, 24); } catch {}
    fill([247, 246, 243]); doc.rect(M, y, CW, ih, 'F');
    if (shot) doc.addImage('data:image/jpeg;base64,' + shot, 'JPEG', M + (CW - iw) / 2, y, iw, ih);
    y += ih + 6;
    // quatre chiffres qui resument le projet
    const B = S.budget, over = B && total > B + .01;
    const tiles = [
      ['DIMENSIONS', unum(wTot) + ' × ' + unum(hMax) + ' × ' + unum(dMax), `${UNIT} · largeur × hauteur × profondeur`],
      ['PRIX ESTIMÉ', '≈ ' + eur(total), B ? (over ? `${eur(Math.ceil(total - B))} au-dessus du budget de ${eur(B)}` : `dans le budget de ${eur(B)}`) : 'à vérifier en magasin'],
      ['MONTAGE', p.duree || '—', `difficulté : ${diff.toLowerCase()}`],
      ['À MONTER', `${N.parts.length} pièce${N.parts.length > 1 ? 's' : ''}`, `${hwKeys.length} repère${hwKeys.length > 1 ? 's' : ''} de quincaillerie`]];
    const tw = (CW - 9) / 4;
    tiles.forEach(([k, v, sub], i) => {
      const x = M + i * (tw + 3);
      fill(i === 1 ? C.petSoft : C.soft); doc.roundedRect(x, y, tw, 24, 2.4, 2.4, 'F');
      font('mr', 6.3, C.mute); spaced(k, x + 3.5, y + 5.6, .35);
      // la valeur tient sur sa ligne : la taille baisse un peu plutot que de couper « une demi-journée » en deux
      let fsz = i === 0 ? 9.6 : 12; font(i === 0 ? 'm' : 'b', fsz, i === 1 && over ? C.bad : C.pet);
      while (fsz > 8 && W(v) > tw - 7) { fsz -= .4; doc.setFontSize(fsz); }
      tx(wrap(v, tw - 7)[0], x + 3.5, y + 12.2);
      font('r', 7, C.mute); tx(wrap(sub, tw - 7).slice(0, 2), x + 3.5, y + 17.2);
    });
    y += 30;
    if (p.resume) { font('r', 10.5, C.ink); const L = wrap(p.resume, CW); tx(L, M, y + 3.5); y += L.length * LH(10.5) + 3; }
    if (p.attention) {
      font('r', 9, C.ink); const L = wrap(unmark(p.attention), CW - 30), h = L.length * LH(9) + 7;
      fill(C.accSoft); doc.roundedRect(M, y, CW, h, 2, 2, 'F'); fill(C.acc); doc.rect(M, y, 1.2, h, 'F');
      font('b', 9, C.acc); tx('À savoir', M + 5, y + 5); font('r', 9, C.ink); tx(L, M + 24, y + 5); y += h + 4;
    }
    coverAt.y = y;   // le sommaire vient ici, une fois les pages connues
  }

  /* ---------- 01 · plan cote ---------- */
  if (kind === 'all') {
    section('01', 'Plan coté', `Vue de face, cotes en ${UNIT === 'cm' ? 'centimètres' : 'millimètres'}. Sous le dessin, la largeur de chaque colonne ; à gauche, la hauteur de chaque niveau ; à l’extérieur, les cotes hors tout.`);
    const E2 = elevationPrims(p);
    if (E2) {
      const [vx, vy, vw, vh] = E2.vb, maxH = 128, s = Math.min(CW / vw, maxH / vh), ox = M + (CW - vw * s) / 2 - vx * s, oy = y - vy * s;
      const X = (v) => ox + v * s, Y = (v) => oy + v * s;
      const STY = { body: [C.pet, .42], board: [C.pet, .16], face: [[178, 188, 190], .14], thin: [[168, 176, 178], .14], open: [[126, 166, 168], .14], dim: [C.acc, .2] };
      E2.prims.forEach((o) => {
        if (o.k === 'r') { const [c, w] = STY[o.c] || [C.pet, .2]; stroke(c, w); if (o.c === 'board') { fill([234, 240, 240]); doc.rect(X(o.x), Y(o.y), o.w * s, o.h * s, 'FD'); } else doc.rect(X(o.x), Y(o.y), o.w * s, o.h * s, 'S'); }
        else if (o.k === 'l') { const [c, w] = STY[o.c] || [C.pet, .2]; stroke(c, w); doc.line(X(o.x1), Y(o.y1), X(o.x2), Y(o.y2)); }
      });
      const fs = Math.max(5.2, 30 * s / MMPT * .92);
      font('m', fs, C.acc);
      E2.prims.filter((o) => o.k === 't').forEach((o) => { const w = W(o.t); if (o.rot) tx(o.t, X(o.x), Y(o.y) + w / 2, { angle: 90 }); else tx(o.t, X(o.x) - w / 2, Y(o.y)); });
      y += vh * s + 6;
    }
    // la fiche technique, sur deux colonnes de lignes
    const rows = specRows(p, cu); const half = Math.ceil(rows.length / 2), cw2 = (CW - 8) / 2;
    need(half * 7.4 + 12);
    font('b', 11, C.pet); tx('Fiche technique', M, y + 4); y += 8;
    const y0 = y;
    rows.forEach(([k, v], i) => {
      const col = i < half ? 0 : 1, x = M + col * (cw2 + 8), yy = y0 + (i % half) * 7.4;
      font('r', 8.5, C.mute); tx(k, x, yy + 4.6); font('b', 8.8, C.ink); tx(wrap(String(v), cw2 - 34)[0], x + cw2, yy + 4.6, { align: 'right' }); hair(yy + 7, x, x + cw2);
    });
    y = y0 + half * 7.4 + 5;
    const det = Ls.flatMap((L) => L.details).map((x) => x.type === 'passe_cable' ? `passe-câble Ø ${x.dia} mm (${x.face === 'plateau' ? 'plateau' : 'dos'})` : x.type === 'aeration' ? 'aération à l’arrière' : 'fixation anti-basculement');
    if (det.length) { font('r', 8.5, C.mute); const L = wrap('Prévu sur le meuble : ' + [...new Set(det)].join(', ') + '.', CW); need(L.length * LH(8.5) + 2); tx(L, M, y + 3); y += L.length * LH(8.5) + 2; }
  }

  /* ---------- 02 · liste de courses ---------- */
  if (kind !== 'notice') {
    if (kind === 'list') {
      pageSec[1] = 'Liste de courses'; y = 16;
      if (mark) doc.addImage(mark.data, 'PNG', M, y, 28, 28 * mark.h / mark.w);
      font('mr', 7.5, C.mute); spaced('LISTE DE COURSES', PW - M, y + 4, .5, { align: 'right' });
      y += 12; font('h', 22, C.pet); tx(title, M, y + 7); y += 11;
      font('r', 10, C.mute); tx(`Version ${p.nom} · ${dimx(wTot, hMax, dMax)} · ${today}`, M, y + 3); y += 10;
    } else section('02', 'Liste de courses', 'Cochez au fur et à mesure. Chaque article s’ouvre chez son enseigne d’un simple appui. Prix relevés aujourd’hui, à vérifier en magasin : ils changent.');
    const groups = []; lines.forEach((l) => { const k = l.enseigne || 'Autres'; let g = groups.find((x) => x.k === k); if (!g) groups.push(g = { k, ls: [] }); g.ls.push(l); });
    const band = (g, cont) => {
      fill(C.petSoft); doc.roundedRect(M, y, CW, 8.5, 1.6, 1.6, 'F');
      font('b', 9.5, C.pet); tx(g.k + (cont ? ' (suite)' : ''), M + 3.5, y + 5.7);
      font('m', 9, C.pet); tx(eur(g.ls.reduce((a, l) => a + priceOf(l), 0)), PW - M - 3.5, y + 5.7, { align: 'right' }); y += 10.5;
    };
    groups.forEach((g) => {
      need(22); band(g);
      g.ls.forEach((l) => {
        font('b', 9.4); const art = wrap(l.article, CW - 62); font('r', 7.8); const det = l.detail ? wrap(l.detail, CW - 62) : [];
        const h = Math.max(10, art.length * LH(9.4, 1.3) + det.length * LH(7.8, 1.3) + 4.5);
        if (need(h + 2)) band(g, true);
        stroke(C.faint, .25); doc.roundedRect(M + 1, y + 1.6, 3.6, 3.6, .6, .6, 'S');
        font('m', 8.8, C.ink); tx(`${l.qte} ×`, M + 8, y + 4.6);
        font('b', 9.4, C.ink); tx(art, M + 20, y + 4.6);
        if (det.length) { font('r', 7.8, C.mute); tx(det, M + 20, y + 4.6 + art.length * LH(9.4, 1.3)); }
        font('m', 9.4, C.ink); tx(eur(priceOf(l)), PW - M, y + 4.6, { align: 'right' });
        const url = linkOf(l);
        if (url) { const dest = linkShop(l); font('r', 7.4, C.acc); tx(dest !== (l.enseigne || 'le vendeur') ? `Chez ${dest} →` : 'Ouvrir →', PW - M, y + 9, { align: 'right' }); doc.link(M + 20, y, CW - 20, h, { url }); }
        y += h; hair(y - .8);
      });
      y += 3;
    });
    need(26);
    fill(C.pet); doc.roundedRect(M, y, CW, 15, 2.4, 2.4, 'F');
    font('b', 11, C.white); tx('Total estimé', M + 5, y + 9.4);
    font('h', 17, C.white); tx('≈ ' + eur(total), PW - M - 5, y + 10, { align: 'right' }); y += 19;
    const B = S.budget;
    if (B) { const over = total > B + .01; font('b', 9, over ? C.bad : C.good); tx(over ? `${eur(Math.ceil(total - B))} au-dessus de votre budget de ${eur(B)}.` : `Dans votre budget de ${eur(B)} : il reste ${eur(Math.floor(B - total))}.`, M, y + 2); y += 6; }
  }

  /* ---------- 03 · pieces et quincaillerie ---------- */
  if (kind !== 'list') {
    section(kind === 'all' ? '03' : '01', 'Pièces et quincaillerie', 'Chaque pièce porte son repère : notez-le au crayon au dos de la pièce dès la découpe. Les lettres renvoient à la quincaillerie, triée dans des petits bols.');
    const head = (a, b, c) => { font('mr', 6.8, C.mute); spaced(a, M, y + 3, .3); spaced(b, M + 16, y + 3, .3); spaced(c, PW - M, y + 3, .3, { align: 'right' }); y += 5; hair(y, M, PW - M, C.pet); y += 1; };
    head('REPÈRE', 'PIÈCE', 'DIMENSIONS');
    N.parts.forEach((x, i) => {
      if (need(7.2)) head('REPÈRE', 'PIÈCE', 'DIMENSIONS');
      if (i % 2) { fill(C.paper); doc.rect(M, y, CW, 7.2, 'F'); }
      codeChip(x.code, M + 1, y + 3.6);
      font('r', 9, C.ink); const nm = wrap(x.nom, CW - 80)[0]; tx(nm, M + 16, y + 4.8);
      // les arêtes à plaquer, juste derrière le nom : c'est en triant les pièces qu'on prépare le fer
      if (x.chant) { const nw = W(nm); font('r', 7.6, C.mute); const ct = `· chant${x.chant.mm.length > 1 ? 's' : ''} ${x.chant.lab}`; if (M + 16 + nw + 2 + W(ct) < PW - M - 42) tx(ct, M + 16 + nw + 2, y + 4.8); }
      font('mr', 8.6, C.ink); tx(x.dims, PW - M - 1, y + 4.8, { align: 'right' });
      y += 7.2;
    });
    y += 8;
    if (hwKeys.length) {
      need(24); font('b', 12, C.pet); tx('Quincaillerie', M, y + 4); y += 8;
      hwKeys.forEach((c, i) => {
        need(7.4); if (i % 2) { fill(C.paper); doc.rect(M, y, CW, 7.4, 'F'); }
        codeChip(c, M + 1, y + 3.7, true);
        font('r', 9, C.ink); tx(wrap(hwName(c, cu), CW - 50)[0], M + 16, y + 4.9);
        font('m', 9, C.ink); tx(`× ${N.hw[c]}`, PW - M - 1, y + 4.9, { align: 'right' }); y += 7.4;
      });
      y += 8;
    }
    if (N.tools.length) {
      need(20); font('b', 12, C.pet); tx('Outils', M, y + 4); y += 8;
      font('r', 8.6, C.ink); let x = M;
      N.tools.forEach((t) => { const w = W(t) + 7; if (x + w > PW - M) { x = M; y += 8; need(8); } stroke(C.line, .3); fill(C.white); doc.roundedRect(x, y, w, 6, 3, 3, 'FD'); font('r', 8.6, C.ink); tx(t, x + 3.5, y + 4.1); x += w + 2.5; });
      y += 10;
    }

    /* ---------- 04 · plans de decoupe ---------- */
    const plans = cutPlans(p, cu, N);
    if (plans.length) {
      const anyCh = N.parts.some((x) => x.chant && x.chant.key !== 'pdt');
      section(kind === 'all' ? '04' : '02', 'Plans de découpe', `À l’échelle, un dessin par panneau à acheter : la feuille à tendre au comptoir de découpe, ou à garder sous les yeux à la scie. Trait de scie compté à ${KERF} mm ; en orange, les pièces tournées, fil du bois en travers.${anyCh ? ' Trait bleu-vert le long d’un bord : arête à plaquer d’un chant.' : ''}`);
      plans.forEach((g) => {
        const SH = g.sheet, real = g.boards.filter((b) => !b.over), s = CW / SH.L, bh = SH.l * s;
        need(14 + bh + 14);
        font('b', 11, C.pet); tx(`${real.length} × ${SH.nom}`, M, y + 4); font('r', 8.4, C.mute); tx(`${g.what} · ${dimx(SH.L, SH.l)} par panneau`, M, y + 9); y += 13;
        g.boards.forEach((b, i) => {
          if (b.over) { font('r', 9, C.bad); const L = wrap(`${b.pieces[0].code} · ${b.pieces[0].nom} fait ${dimx(b.pieces[0].L, b.pieces[0].l)} : trop grand pour ce panneau. Faites-le en deux morceaux, ou prenez un panneau plus grand.`, CW); need(L.length * LH(9) + 3); tx(L, M, y + 3.5); y += L.length * LH(9) + 3; return; }
          font('b', 9); const legend = wrap(b.pieces.map((x) => `${x.code} ${x.nom} ${dimx(x.L, x.l)}${x.rot ? ' (tournée)' : ''}`).join('   ·   '), CW);
          need(6 + bh + 3 + legend.length * LH(7.6) + 6);
          const used = b.pieces.reduce((a, x) => a + x.w * x.h, 0) / (SH.L * SH.l);
          font('mr', 7.4, C.mute); tx(`PANNEAU ${i + 1} / ${real.length}`, M, y + 3); tx(`${Math.round(used * 100)} % utilisé`, PW - M, y + 3, { align: 'right' }); y += 5;
          // le panneau : la chute en gris clair, les pieces en blanc, chacune avec son repere et ses cotes si elles y tiennent
          fill([238, 236, 231]); stroke(C.pet, .35); doc.rect(M, y, CW, bh, 'FD');
          b.pieces.forEach((pc) => {
            const x = M + pc.x * s, yy = y + pc.y * s, w = pc.w * s, h = pc.h * s;
            fill(pc.rot ? C.accSoft : C.white); stroke(pc.rot ? C.acc : C.pet, .25); doc.rect(x + .25, yy + .25, Math.max(0, w - .5), Math.max(0, h - .5), 'FD');
            const segs = chantSegs(pc, x + .25, yy + .25, w - .5, h - .5, 1.6);
            if (segs.length) { stroke(C.teal, .55); segs.forEach(([x1, y1, x2, y2]) => doc.line(x1, y1, x2, y2)); }
            const along = Math.max(w, h), across = Math.min(w, h), vert = h > w * 1.15, cx = x + w / 2, cy = yy + h / 2;
            const dims = `${unum(pc.rot ? pc.l : pc.L)} × ${unum(pc.rot ? pc.L : pc.l)}`;
            font('m', 8.5); const cwid = W(pc.code); font('r', 6.6); const dwid = W(dims);
            const two = across > 9.5 && along > Math.max(cwid, dwid) + 3, one = across > 4.6 && along > cwid + 2;
            if (!one) return;
            const put = (t, k, size, col, off) => { font(k, size, col); const tw = W(t); if (vert) tx(t, cx + off + size * MMPT * .35, cy + tw / 2, { angle: 90 }); else tx(t, cx - tw / 2, cy + off + size * MMPT * .35); };
            put(pc.code, 'm', 8.5, pc.rot ? C.acc : C.pet, two ? -1.6 : 0);
            if (two) put(dims, 'r', 6.6, C.mute, 2.6);
          });
          y += bh + 3;
          font('r', 7.6, C.mute); tx(legend, M, y + 2.6); y += legend.length * LH(7.6) + 6;
        });
        y += 2;
      });
    }

    /* ---------- 05 · notice ---------- */
    section(kind === 'all' ? '05' : plans.length ? '03' : '02', 'Notice de montage', `${N.steps.length} étapes, dans l’ordre. Les pièces qui arrivent à chaque étape sont en orange sur le dessin ; la loupe montre où va la première vis.`);
    S.notice = N;   // le dessin de chaque etape lit la notice courante
    const keep = S.nstep, IW = 98, IH = IW * 660 / 900, RX = M + IW + 6, RW = PW - M - RX;
    N.steps.forEach((st, i) => {
      // ce qu'il faut sous la main, a droite du dessin (sur toute la largeur quand l'etape n'a pas de dessin)
      const pic = !!st.mod, rx = pic ? RX : M, rw = pic ? RW : CW, side = [];
      if (st.news.length) side.push(['Pièces', st.news.map((c) => { const q = N.parts.find((x) => x.code === c); return [c, q ? q.nom : '']; }), 'p']);
      if (st.hw.length) side.push(['Quincaillerie', st.hw.map(([c, q]) => [c, `${q} × ${hwName(c, cu)}`]), 'h']);
      if (st.tools.length) side.push(['Outils', st.tools.map((t) => ['', t]), 't']);
      font('r', 8); let sideH = 0; const sideL = side.map(([k, items, t]) => { const rows = items.map(([c, n]) => ({ c, L: wrap(n, rw - (c ? 9 : 0)) })); const h = 6 + rows.reduce((a, r) => a + Math.max(5.6, r.L.length * LH(8, 1.25) + 1.6), 0); sideH += h + 2; return { k, rows, t, h }; });
      font('r', 9.4); const steps = st.text.map((t) => wrap(t, CW - 8));
      const textH = steps.reduce((a, L) => a + L.length * LH(9.4, 1.35) + 1.6, 0) + st.links.length * 5.5;
      const bodyH = Math.max(pic ? IH : 0, sideH), H = 12 + bodyH + 4 + textH + 8;
      // une etape ne se coupe pas : si elle ne tient pas dans la fin de la page, elle part a la suivante
      if (y + Math.min(H, BOT - TOP) > BOT) newPage('Notice de montage');
      // le titre de l'etape
      fill(C.pet); doc.circle(M + 4, y + 4, 4, 'F'); font('m', 9, C.white); tx(String(i + 1), M + 4, y + 5.3, { align: 'center' });
      font('b', 12.5, C.pet); tx(wrap(st.title, CW - 40)[0], M + 11, y + 5.4);
      font('mr', 7.2, C.mute); tx(`ÉTAPE ${i + 1} / ${N.steps.length}`, PW - M, y + 5.2, { align: 'right' });
      y += 11;
      const y0 = y;
      if (pic) try { S.nstep = i; renderStep(); const im = $('#stepCv').toDataURL('image/jpeg', .88); stroke(C.line, .25); doc.rect(M, y, IW, IH, 'S'); doc.addImage(im, 'JPEG', M + .2, y + .2, IW - .4, IH - .4); } catch {}
      let yy = y0;
      sideL.forEach(({ k, rows, t }) => {
        font('mr', 6.8, C.mute); spaced(k.toUpperCase(), rx, yy + 3, .3); yy += 5.5;
        rows.forEach((r) => {
          let x = rx; if (r.c) { codeChip(r.c, rx, yy + 1.8, t === 'h'); x = rx + 9; }
          font('r', 8, C.ink); tx(r.L, x, yy + 3); yy += Math.max(5.6, r.L.length * LH(8, 1.25) + 1.6);
        });
        yy += 2;
      });
      y = y0 + bodyH + 4;
      steps.forEach((L, k) => {
        need(L.length * LH(9.4, 1.35) + 2);
        font('m', 9.4, C.acc); tx(`${k + 1}`, M + 1, y + 3.5);
        font('r', 9.4, C.ink); tx(L, M + 7, y + 3.5, { lineHeightFactor: 1.35 }); y += L.length * LH(9.4, 1.35) + 1.6;
      });
      st.links.forEach((l) => { need(6); font('b', 8.8, C.acc); tx(l.label + ' →', M + 7, y + 3.8); doc.link(M + 7, y, W(l.label) + 6, 5, { url: refLink(l) }); y += 5.5; });
      y += 4; if (i < N.steps.length - 1 && y < BOT - 30) { hair(y, M, PW - M); y += 6; }
    });
    S.nstep = keep; if (S.pane === 'notice') renderNotice();
  }

  /* ---------- le sommaire, les en-tetes et les pieds de page ---------- */
  const pages = doc.getNumberOfPages();
  if (coverAt.y && secs.length) {
    doc.setPage(1); let yy = clamp(BOT - 4 - secs.length * 7.6 - 8, coverAt.y + 2, BOT - 4 - secs.length * 7.6 - 8);
    font('mr', 7, C.mute); spaced('SOMMAIRE', M, yy + 3, .4); yy += 6; hair(yy, M, PW - M, C.pet);
    secs.forEach((sc) => {
      font('m', 8.5, C.acc); tx(sc.num, M, yy + 5.2); font('b', 10, C.ink); tx(sc.name, M + 10, yy + 5.2);
      font('m', 9, C.mute); tx(`p. ${sc.page}`, PW - M, yy + 5.2, { align: 'right' });
      doc.link(M, yy, CW, 7.6, { pageNumber: sc.page }); yy += 7.6; hair(yy);
    });
  }
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    if (i > 1 || kind === 'list') {
      if (i > 1) {
        if (mark) doc.addImage(mark.data, 'PNG', M, 10.2, 17, 17 * mark.h / mark.w); else { font('h', 8, C.pet); tx('COTEO', M, 13.5); }
        font('mr', 6.8, C.mute); spaced((pageSec[i] || '').toUpperCase(), PW - M, 13.4, .35, { align: 'right' }); hair(17, M, PW - M);
      }
    }
    hair(PH - 13, M, PW - M);
    font('r', 7, C.mute); tx(`${title} · version ${p.nom} · ${today}`, M, PH - 8.6);
    font('mr', 7, C.mute); tx(`${i} / ${pages}`, PW - M, PH - 8.6, { align: 'right' });
  }
  doc.setProperties({ title: `${title} — dossier de fabrication`, subject: `Version ${p.nom}`, creator: 'COTEO', author: 'COTEO' });
  const name = `COTEO ${title} ${p.nom} - ${kind === 'list' ? 'liste de courses' : kind === 'notice' ? 'notice' : 'dossier'}.pdf`.replace(/[\/\\:]/g, '-');
  const blob = doc.output('blob'), file = new File([blob], name, { type: 'application/pdf' });
  // on a phone, the share sheet offers "Save to Files"; elsewhere the file is downloaded
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  toast('PDF enregistré');
}
$('#pdfList').onclick = () => makePdf('list');
$('#pdfNotice').onclick = () => makePdf('notice');
$('#pdfAll').onclick = () => makePdf('all');
// Result screen: the 3D view scrolls away with the page; a small button in the sticky bar brings it back.
$('#to3d').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });


/* ================= editing a case of the 3D model: type, hanging rail, shelf, merge, move ================= */
const CELL_TYPES = [['ouvert', 'Ouvert', 'M8 10h32v28H8z'], ['porte', 'Porte', 'M10 6h28v36H10z M32 22v4'], ['tiroir', 'Tiroir', 'M6 14h36v20H6z M18 24h12'],
  ['caisse', 'Caisse', 'M6 16h36v22H6z M6 24h36 M6 31h36'], ['abattant', 'Abattant', 'M8 12h32v24H8z M8 36l-4 6 M40 36l4 6 M18 30h12'],
  // two leaves passing each other: on rails for a dressing, in grooves for a sideboard
  ['coulissant', 'Coulissante', 'M5 8h18v32H5z M25 8h18v32H25z M16 24h5 M27 24h5 M5 6h38 M5 42h38'],
  ['rainure', 'À rainures', 'M6 13h36v22H6z M6 11h36 M6 37h36 M20 13v22 M28 13v22 M17 24h2 M30 24h2']];
function cellCtx(ref) {
  const p = currentProp(); if (!p || !ref) return null;
  const m = p.modules[ref.mi]; const col = m && m.colonnes && m.colonnes[ref.ci]; const k = col && col.cases && col.cases[ref.ri];
  if (!k) return null;
  const pi = ref.pi || 0, parts = Array.isArray(k.parts) && k.parts.length > 1 ? k.parts : null;
  const o = parts ? (parts[pi] || parts[0]) : k; // the compartment the user touched: the case itself, or one of its parts
  const L = layoutModule(m, zoneFor(m, ref.mi)); const c = L.cells.find((x) => x.key === `${ref.ci}-${ref.ri}-${pi}`) || L.cells.find((x) => x.key.startsWith(`${ref.ci}-${ref.ri}-`));
  const own = L.cells.filter((x) => x.col === ref.ci);
  const colW = own.length ? Math.max(...own.map((x) => x.x + x.w)) - Math.min(...own.map((x) => x.x)) : c.w;
  return c ? { p, m, col, k, o, parts, np: parts ? parts.length : 1, colW, L, c } : null;
}
// does this case sit right next to another one already on a rail, in the same band?
const joinsRail = (L, c) => L.cells.some((o) => o !== c && o.type === 'coulissant' && Math.round(o.y) === Math.round(c.y) && Math.round(o.h) === Math.round(c.h)
  && (Math.abs(o.x + o.w - c.x) <= 60 || Math.abs(c.x + c.w - o.x) <= 60));
function cellRules(L, c) {
  // comparees au millimetre affiche : une case de 319,6 mm s'affiche 320 et ne doit pas etre refusee a 320
  const w = Math.round(c.w), h = Math.round(c.h), D = Math.round(L.D), mm = (v) => dim(v);
  const mini = (v) => `${dim(v)} minimum`, maxi = (v) => `${dim(v)} maximum`;
  return {
    ouvert: '', porte: h < 150 || w < 150 ? `Case trop petite pour une porte (${mm(w)} × ${mm(h)}, il faut ${mini(150)}).` : '',
    tiroir: h < 80 ? `Case trop basse pour un tiroir : ${mm(h)}, il faut ${mini(80)}.` : h > 450 ? `Case trop haute pour un tiroir : ${mm(h)}, ${maxi(450)}. Ajoutez d’abord une étagère.` : w > 1000 ? `Case trop large pour un tiroir : ${mm(w)}, ${maxi(1000)}.` : '',
    caisse: h < 140 ? `Case trop basse pour une caisse : ${mm(h)}, il faut ${mini(140)}.` : D < 250 ? `Meuble pas assez profond pour une caisse : ${mm(D)}, il faut ${dim(250)}.` : '',
    abattant: h < 180 ? `Case trop basse pour un abattant : ${mm(h)}, il faut ${mini(180)}.` : h > 800 ? `Case trop haute pour un abattant : ${mm(h)}, ${maxi(800)}.` : '',
    tringle: h < 900 ? `Il faut au moins ${dim(900)} de haut pour une penderie : cette case fait ${mm(h)}. Fusionnez-la avec la case du dessus ou du dessous.` : D < 480 ? `Il faut au moins ${dim(480)} de profondeur pour une penderie : le meuble fait ${mm(D)}.` : '',
    shelfIn: h < 420 ? `Case trop basse pour une étagère intérieure : ${mm(h)}, il en faut ${dim(420)}.` : '',
    drawerIn: h < 320 ? `Case trop basse pour un tiroir caché : ${mm(h)}, il en faut ${dim(320)}.` : D < 320 ? `Meuble pas assez profond pour un tiroir caché : ${mm(D)}, il en faut ${dim(320)}.` : '',
    coulissant: (w < 700 && !joinsRail(L, c)) ? `Case trop étroite pour des portes coulissantes à elle seule : ${mm(w)}, il en faut ${dim(700)}. Mettez aussi la case voisine en coulissante : elles partageront alors un seul rail, et les portes couvriront les deux.` : h < 300 ? `Case trop basse pour des portes coulissantes : ${mm(h)}.` : '',
    rainure: w < 400 ? `Case trop étroite pour des panneaux à rainures : ${mm(w)}, il en faut ${dim(400)}.` : h > 900 ? `Case trop haute pour des panneaux coulissants de 8 mm : ${mm(h)}, ${maxi(900)} — ils gondoleraient dans la rainure.` : D < 200 ? `Meuble pas assez profond pour deux rainures : ${mm(D)}, il en faut 200.` : '',
    split: h < 2 * 120 + 18 ? `Case trop basse pour être coupée en deux : ${mm(h)}.` : '',
    bat2: w < 500 ? `Case trop étroite pour deux battants : ${mm(w)}, il en faut ${dim(500)} (soit ${dim(250)} par battant).` : '',
    bat1: w > 1000 ? `Case trop large pour un seul battant : ${mm(w)}, ${maxi(1000)} — au-delà, la porte gondole et pèse trop sur les charnières. Coupez d’abord la colonne en deux.` : '',
  };
}
function openCell(ref) {
  if (S.full) setFull(false);
  const first = !S.selCell; S.selCell = ref; S.cellMsg = ''; document.body.classList.add('celledit'); window.scrollTo({ top: 0 });
  setEditMode(false, true); renderCell(); resize3D();
  if (E.inited) { build3D(); if (first && E.orbit && !E.userView) { E.rBack = E.orbit.r; E.rTo = E.orbit.r * 1.28; } } // step back a little: an open door or drawer must stay in the picture
}
// "Modifier" mode: frames every case and explains that a case can be touched. Shown once automatically.
function setEditMode(on, quiet) { // kept for the first-visit coaching: the dots do the explaining now
  S.showCells = false; if (on) { (S.coached || (S.coached = {})).edit = 1; coach('edit', 8000); } else coachOff();
  $('#spots').classList.toggle('call', !!on);
}
/* Une seule bulle de conseil sur la 3D, qui dit ce qu'on fait dans le mode en cours, puis s'efface au premier
   geste : l'ancienne bande « Touchez un crayon… » restait en bas, mangeait la place des boutons, et se
   superposait aux cotes et a la bulle de mesure pendant qu'on tirait une fleche. */
const COACH = {
  // deux lignes courtes : le conseil ne doit pas cacher le haut d'un meuble haut et étroit
  edit: ['Touchez un crayon pour changer une case', 'porte, tiroir, étagère… · 1 doigt tourne, 2 zooment', ''],
  size: ['Tirez une flèche pour changer une cote', 'la case voisine suit · les flèches du bord changent tout', ''],
};
function coach(mode, ms) {
  const tip = $('#editTip'), t = COACH[mode]; if (!tip || !t) return;
  tip.querySelector('b').textContent = t[0]; tip.querySelector('span').textContent = t[1]; tip.querySelector('small').textContent = t[2]; tip.querySelector('small').hidden = !t[2];
  tip.hidden = false; clearTimeout(S.editT); S.editT = setTimeout(coachOff, ms || 6000);
}
function coachOff() { const tip = $('#editTip'); if (tip) tip.hidden = true; clearTimeout(S.editT); $('#spots').classList.remove('call'); }
function closeCell() { if (!S.selCell) return; S.selCell = null; setTimeout(() => placeSpots(true), 0); $('#cellSheet').hidden = true; document.body.classList.remove('celledit'); resize3D(); if (E.inited) { build3D(); if (E.rBack) { E.rTo = E.rBack; E.rBack = null; } } updateBar(); }
/* One leaf or two. Left to itself the app splits a door past 650 mm, which is the sane default but not
   always the wanted one: a 700 mm cupboard with a single door is perfectly normal. With one leaf, the side
   it opens from matters too, so it is chosen right here rather than guessed from the column's position. */
function doorSection(X, rules, c) {
  const two = X.o.battants ? X.o.battants === 2 : c.w - 6 > 650;
  const side = X.o.charnieres === 'droite' ? 'R' : X.o.charnieres === 'gauche' ? 'L' : ((c.col < c.ncols / 2 || c.ncols === 1) ? 'L' : 'R');
  const leaf = Math.round((c.w - 6) / (two ? 2 : 1));
  const seg = (op, lab, on, no) => `<button type="button" class="cseg${on ? ' on' : ''}${no ? ' no' : ''}" data-op="${op}" aria-pressed="${on}">${lab}</button>`;
  return `<p class="clab">Porte · ${two ? 2 : 1} battant${two ? 's' : ''} de ${dim(leaf)}</p>
    <div class="csegs" role="group" aria-label="Nombre de battants">${seg('bat:1', 'Porte simple', !two, !!rules.bat1)}${seg('bat:2', 'Porte double', two, !!rules.bat2)}</div>
    ${two ? '' : `<div class="csegs" role="group" aria-label="Côté des charnières">${seg('hng:L', 'Charnières à gauche', side === 'L')}${seg('hng:R', 'Charnières à droite', side === 'R')}</div>`}`;
}
/* Small pictures for the actions, so a glance is enough: a frame and the cut or the arrow that applies to it. */
const COPS = {
  split:     ['M8 8h32v32H8z M8 24h32', 'Couper en 2'],
  splitH:    ['M8 8h32v32H8z M24 8v32', 'Diviser'],
  mergeH:    ['M8 10h32v28H8z M14 18l6 6-6 6 M34 18l-6 6 6 6', 'Réunir'],
  mergeUp:   ['M8 26h32v14H8z M24 20V6 M18 12l6-6 6 6', 'Fusionner ↑'],
  mergeDown: ['M8 8h32v14H8z M24 28v14 M18 36l6 6 6-6', 'Fusionner ↓'],
  colSplit:  ['M10 6h28v36H10z M24 6v36', 'Couper'],
  colMerge:  ['M6 6h36v36H6z M14 18l6 6-6 6 M34 18l-6 6 6 6', 'Réunir'],
  left:      ['M8 6h14v36H8z M26 6h14v36H26z M30 18l-6 6 6 6 M18 30l6-6-6-6', 'Échanger ←'],
  right:     ['M8 6h14v36H8z M26 6h14v36H26z M18 18l6 6-6 6 M30 30l-6-6 6-6', 'Échanger →'],
  tringle:   ['M8 12h32 M14 12v8 M34 12v8 M18 20h12v22H18z', 'Penderie'],
};
/* Two tabs, in the order the decision is actually made: what the case is — its shape and what goes inside it —
   and then how it is closed. Cutting a case and putting a rail in it are the same thought; a door is the next
   one. They used to be three tabs, with the façade first, which asked for the last decision first. */
const CELL_TABS = [['amenagement', 'Aménagement'], ['facade', 'Façade']];
/* Un avis, pas une interdiction. Une facade coulissante se paie — un rail, deux vantaux qui se recouvrent —
   et elle ne decouvre jamais que la moitie de l'ouverture a la fois. Elle vaut le coup quand on ne peut pas
   ouvrir une porte devant le meuble, ou quand la travee est large. Sur une case isolee et peu large, elle
   n'apporte rien : autant le dire, et proposer l'echange en un geste. */
function cellAdvice(X, L, c) {
  const t = X.o.type;
  if (t !== 'coulissant' && t !== 'rainure') return null;
  if (t === 'coulissant') {
    const run = slidingRuns(L.cells.filter((x) => x.type === 'coulissant')).find((r) => r.includes(c));
    const span = run ? run[run.length - 1].x + run[run.length - 1].w - run[0].x : c.w;
    const kit = (HW.R || {}).pp || 39;
    if (span < 1200) return {
      text: `Sur ${dim(span)} de large, une coulissante ne découvre que la moitié à la fois, et le rail coûte ${eur(kit)} à lui seul. Une porte à battant ouvre toute la case et revient moins cher. La coulissante se justifie quand on ne peut pas ouvrir une porte devant le meuble, ou sur une travée large.`,
      op: 'type:porte', fix: 'Mettre une porte à battant' };
    return null;
  }
  // panneaux a rainures : c'est un parti pris de buffet, pose sur une bande basse et large
  if (c.h > c.w) return {
    text: `Des panneaux à rainures sur une case plus haute que large, c'est deux panneaux étroits qui se croisent : on n'ouvre jamais qu'un demi-passage. Ils sont faits pour une bande basse et large, comme sur un buffet.`,
    op: 'type:porte', fix: 'Mettre une porte à battant' };
  if (c.w < 900) return {
    text: `Sur ${dim(c.w)} de large, les deux panneaux font ${dim(c.w / 2)} chacun et se recouvrent : on n'ouvre jamais que ${dim(c.w / 2)} à la fois. En dessous de ${dim(900)}, une porte à battant découvre toute la case, coûte moins cher et se pose plus vite.`,
    op: 'type:porte', fix: 'Mettre une porte à battant' };
  return null;
}
function renderCell() {
  const X = cellCtx(S.selCell), el = $('#cellSheet'); if (!X) { el.hidden = true; return; }
  const { col, L, c } = X, rules = cellRules(L, c), n = col.cases.length;
  const where = n === 1 ? 'seule case' : X.k === col.cases[0] ? 'en bas' : X.k === col.cases[n - 1] ? 'en haut' : `case ${S.selCell.ri + 1} sur ${n}`;
  const ri = S.selCell.ri, ci = S.selCell.ci, nc = X.m.colonnes.length, inn = X.o.inner || {};
  if (!CELL_TABS.some(([id]) => id === S.cellTab)) S.cellTab = 'amenagement';
  const tab = S.cellTab;
  const tile = (op, ok, label, pressed) => { const [d, lab] = COPS[op] || ['', op];
    return `<button type="button" data-op="${op}" class="${ok ? '' : 'no'}"${pressed === undefined ? '' : ` aria-pressed="${pressed}"`}>${ICON(d, 24)}<span>${label || lab}</span></button>`; };
  const row = (op, val, minus, plus) => `<div class="chrow"><button type="button" class="cbtn${minus ? '' : ' no'}" data-op="${op}-" aria-label="Moins">−</button><b class="chval">${val}</b><button type="button" class="cbtn${plus ? '' : ' no'}" data-op="${op}+" aria-label="Plus">+</button></div>`;

  const facade = `<div class="ctypes" role="group" aria-label="Façade">${CELL_TYPES.map(([id, nom, ic]) => `<button type="button" data-op="type:${id}" aria-pressed="${X.o.type === id}" class="${rules[id] ? 'no' : ''}">${ICON(ic, 26)}<span>${nom}</span></button>`).join('')}</div>
    ${X.o.type === 'porte' ? doorSection(X, rules, c) : ''}
    ${(() => { const a = cellAdvice(X, L, c); return a ? `<div class="cadvice"><p>${a.text}</p><button type="button" class="btn ghost sm" data-op="${a.op}">${a.fix}</button></div>` : ''; })()}
    ${X.o.type === 'ouvert' ? '<p class="small muted">Case ouverte : rien à fermer. Choisissez une façade ci-dessus pour régler la porte, le tiroir ou l’abattant.</p>' : ''}`;

  const amenagement = `<p class="clab">Hauteur de la case</p>
    <div class="chrow"><button type="button" class="cbtn${n > 1 ? '' : ' no'}" data-op="shorter" aria-label="Baisser de 2 cm">−</button><b class="chval">${dim(c.h)}</b><button type="button" class="cbtn${n > 1 ? '' : ' no'}" data-op="taller" aria-label="Monter de 2 cm">+</button></div>
    <p class="clab">Couper cette case · ${dim(c.w)} de large</p>
    <div class="ctiles">${tile('split', !rules.split)}${tile('splitH', c.w >= 320 && X.np < 3)}${tile('mergeH', X.np > 1)}</div>
    <p class="clab">Réunir avec la case voisine</p>
    <div class="ctiles two">${tile('mergeUp', ri < n - 1)}${tile('mergeDown', ri > 0)}</div>
    <p class="clab">Colonne ${ci + 1} sur ${nc} · ${dim(X.colW)} de large</p>
    <div class="ctiles">${tile('colSplit', X.colW >= 380)}${tile('colMerge', nc > 1)}${tile('left', ci > 0)}${tile('right', ci < nc - 1)}</div>
    <p class="chsep">Dans la case${X.o.type === 'ouvert' ? '' : ' · derrière la façade'}</p>
    <div class="ctiles"><button type="button" data-op="tringle" class="wide${!rules.tringle || X.o.tringle ? '' : ' no'}" aria-pressed="${!!X.o.tringle}">${ICON(COPS.tringle[0], 24)}<span>Penderie · tringle pour les cintres</span></button></div>
    <p class="clab">Étagères</p>
    ${row('shelfIn', `${inn.shelves || 0} étagère${(inn.shelves || 0) > 1 ? 's' : ''}`, (inn.shelves || 0) > 0, !rules.shelfIn)}
    <p class="clab">Tiroirs cachés</p>
    ${row('drawerIn', `${inn.drawers || 0} tiroir${(inn.drawers || 0) > 1 ? 's' : ''}`, (inn.drawers || 0) > 0, !rules.drawerIn)}
    <p class="small muted">Un tiroir caché reste invisible : il se trouve derrière la façade, comme dans un dressing. Pour changer une hauteur ou une largeur sans compter, fermez cette feuille et tirez la séparation directement sur le meuble : la case voisine suit, et les cotes hors tout ne bougent pas.</p>`;

  el.innerHTML = `<div class="cgrab" id="cellGrab" role="button" tabindex="0" aria-label="Agrandir ou réduire la feuille"></div>
    <div class="cbody">
      <div class="chead"><div><b>Colonne ${ci + 1} · ${where}${X.np > 1 ? ` · partie ${(S.selCell.pi || 0) + 1} sur ${X.np}` : ''}</b><p class="mono muted small">${dimx(c.w, c.h)}${X.o.contenu ? ' · ' + String(X.o.contenu).replace(/[<>&]/g, '') : ''}</p></div><button type="button" class="btn primary sm" id="cellClose">Terminé</button></div>
      <div class="ctabs" role="tablist">${CELL_TABS.map(([id, nom]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${tab === id}">${nom}</button>`).join('')}</div>
      <p class="cmsg${S.cellMsg ? '' : ' empty'}" aria-live="polite">${S.cellMsg || ''}</p>
      ${tab === 'facade' ? facade : amenagement}
    </div>`;
  el.hidden = false;
  $('#cellClose').onclick = closeCell;
  el.querySelectorAll('[data-tab]').forEach((b) => { b.onclick = () => { S.cellTab = b.dataset.tab; S.cellMsg = ''; renderCell(); }; });
  el.querySelectorAll('[data-op]').forEach((b) => { b.onclick = () => cellOp(b.dataset.op); });
  sheetGrab($('#cellGrab'));
  resize3D();
}
/* Two heights, like a map app: enough to see the furniture, or enough to see every setting. Drag or tap. */
function sheetGrab(g) {
  if (!g) return;
  let y0 = null;
  const set = (full) => { tap(8); $('#cellSheet').classList.toggle('full', full); S.cellFull = full; resize3D(); };
  g.addEventListener('pointerdown', (e) => { y0 = e.clientY; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointerup', (e) => {
    if (y0 === null) return; const d = e.clientY - y0; y0 = null;
    set(d < -30 ? true : d > 30 ? false : !$('#cellSheet').classList.contains('full'));
  });
  g.addEventListener('pointercancel', () => { y0 = null; });
  g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(!$('#cellSheet').classList.contains('full')); } });
  if (S.cellFull) $('#cellSheet').classList.add('full');
}
/* The plan stores heights and widths as proportions. Before changing one by a number of millimetres, the column
   (or the row of columns) is rewritten with its real sizes, so the step the user asks for is the step they get. */
function realHeights(X) { X.col.cases.forEach((k, i) => { const c = X.L.cells.find((x) => x.key === `${S.selCell.ci}-${i}-0`); if (c) k.hauteur_mm = R1(c.h); }); }
function realWidths(X, L) { X.m.colonnes.forEach((c, i) => { const cells = L.cells.filter((x) => x.col === i && x.key.endsWith('-0')); const w = cells.length ? Math.max(...L.cells.filter((x) => x.col === i).map((x) => x.x + x.w)) - Math.min(...L.cells.filter((x) => x.col === i).map((x) => x.x)) : 0; if (w) c.largeur_mm = R1(w); }); }
function cellOp(op) {
  const X = cellCtx(S.selCell); if (!X) return; const { col, k, o, parts, np, L, c } = X, rules = cellRules(L, c), ref = S.selCell, cs = col.cases, T = 18;
  const say = (m) => { S.cellMsg = m; renderCell(); };
  const n0 = cs.length, nc0 = X.m.colonnes.length;
  let after = '';   // un mot a dire une fois l'operation faite (une facade qui a du changer, par exemple)
  // le nom de ce qui bloque, pour le dire en clair
  const tooLow = (k2, h) => { const l = caseLim(k2); return h < l.hMin - .5 ? `${dim(l.hMin)} minimum pour ${l.hMinWhy || 'une case'}` : ''; };
  if (op === 'mergeUp' && ref.ri >= n0 - 1) return say('Cette case est déjà tout en haut de sa colonne.');
  if (op === 'mergeDown' && ref.ri <= 0) return say('Cette case est déjà tout en bas de sa colonne.');
  if (op === 'left' && ref.ci <= 0) return say('Cette colonne est déjà la première à gauche.');
  if (op === 'right' && ref.ci >= nc0 - 1) return say('Cette colonne est déjà la dernière à droite.');
  if (op.startsWith('bat:') || op.startsWith('hng:')) {
    if (o.type !== 'porte') return say('Cette case n’a pas de porte : choisissez d’abord « Porte » comme façade.');
    if (op === 'bat:2') { if (rules.bat2) return say(rules.bat2); o.battants = 2; delete o.charnieres; }
    if (op === 'bat:1') { if (rules.bat1) return say(rules.bat1); o.battants = 1; }
    if (op === 'hng:L' || op === 'hng:R') { o.battants = 1; o.charnieres = op === 'hng:L' ? 'gauche' : 'droite'; }
  }
  if (op.startsWith('shelfIn') || op.startsWith('drawerIn')) {
    const key = op.startsWith('shelfIn') ? 'shelves' : 'drawers', plus = op.endsWith('+'), max = key === 'shelves' ? 5 : 4;
    const inn = o.inner || (o.inner = { shelves: 0, drawers: 0 }), cur = clamp(Math.round(num(inn[key])), 0, max);
    if (plus && rules[key === 'shelves' ? 'shelfIn' : 'drawerIn']) return say(rules[key === 'shelves' ? 'shelfIn' : 'drawerIn']);
    if (plus && cur >= max) return say(`Pas plus de ${max} ${key === 'shelves' ? 'étagères' : 'tiroirs cachés'} dans une case.`);
    if (!plus && cur <= 0) return say(`Il n’y a pas de ${key === 'shelves' ? 'étagère' : 'tiroir caché'} à retirer.`);
    inn[key] = cur + (plus ? 1 : -1);
    if (plus && key === 'drawers' && innerPieces({ ...c, inner: inn }, L).filter((q) => q.kind === 'drawer').length < inn[key]) { inn[key] = cur; return say('Plus de place pour un tiroir de plus dans cette case.'); }
    if (!inn.shelves && !inn.drawers) delete o.inner;
  } else if (op.startsWith('type:')) { const t = op.slice(5); if (rules[t]) return say(rules[t]); o.type = t; if (t !== 'ouvert' && o.contenu === 'rangement') o.contenu = ''; }
  else if (op === 'tringle') { if (!o.tringle && rules.tringle) return say(rules.tringle); o.tringle = !o.tringle; if (o.tringle && !o.contenu) o.contenu = 'penderie'; }
  else if (op === 'split') {
    if (rules.split) return say(rules.split);
    realHeights(X);
    const h = (num(k.hauteur_mm) - T) / 2; const copy = { ...k, hauteur_mm: h, tringle: false }; if (k.parts) copy.parts = k.parts.map((x) => ({ ...x }));
    const why = tooLow(copy, h); if (why) return say(`Case trop basse pour être coupée en deux : chaque moitié ferait ${dim(h)}, ${why}.`);
    cs.splice(ref.ri, 1, copy, { hauteur_mm: h, type: 'ouvert', contenu: '' });
  }
  else if (op === 'mergeUp' || op === 'mergeDown') {
    const j = op === 'mergeUp' ? ref.ri + 1 : ref.ri - 1, o = cs[j]; if (!o) return;
    realHeights(X);
    const merged = { ...k, hauteur_mm: num(k.hauteur_mm) + num(cs[j].hauteur_mm) + T, tringle: !!(k.tringle || o.tringle) };
    /* Reunies, deux cases peuvent depasser ce que leur facade supporte : deux tiroirs empiles ne font pas
       un tiroir de 50 cm. La facade passe alors en porte, et on le dit. */
    const l = caseLim(merged);
    if (merged.hauteur_mm > l.hMax + .5) {
      const fix = (q) => { if (['tiroir', 'abattant', 'rainure'].includes(q.type)) { q.type = 'porte'; delete q.battants; delete q.charnieres; if (q.contenu === 'tiroir') q.contenu = ''; } };
      (merged.parts || [merged]).forEach(fix);
      after = `La case réunie fait ${dim(merged.hauteur_mm)} : trop haute pour ${l.hMaxWhy || 'cette façade'} (${dim(l.hMax)} au plus), elle passe en porte.`;
    }
    cs.splice(Math.min(ref.ri, j), 2, merged); ref.ri = Math.min(ref.ri, j);
  }
  else if (op === 'left' || op === 'right') { const cols = X.m.colonnes, j = op === 'left' ? ref.ci - 1 : ref.ci + 1; [cols[ref.ci], cols[j]] = [cols[j], cols[ref.ci]]; ref.ci = j; }
  else if (op === 'taller' || op === 'shorter') {
    // move the shelf that separates this case from the one above (or below, for the top case) by 20 mm
    const d = (op === 'taller' ? 1 : -1) * 20, up = ref.ri < n0 - 1, j = up ? ref.ri + 1 : ref.ri - 1;
    if (j < 0 || j >= n0) return say('Cette colonne n’a qu’une case : ajoutez d’abord une étagère.');
    realHeights(X); const mine = num(cs[ref.ri].hauteur_mm), other = num(cs[j].hauteur_mm);
    const lm = caseLim(cs[ref.ri]), lo2 = caseLim(cs[j]);
    if (mine + d < Math.min(mine, Math.max(80, lm.hMin))) return say(`Cette case ne peut pas être plus basse : ${dim(Math.max(80, lm.hMin))} minimum${lm.hMinWhy ? ' pour ' + lm.hMinWhy : ''}.`);
    if (mine + d > Math.max(mine, lm.hMax)) return say(`Cette case ne peut pas être plus haute : ${dim(lm.hMax)} au plus pour ${lm.hMaxWhy}.`);
    if (other - d < Math.min(other, Math.max(80, lo2.hMin))) return say(`La case ${up ? 'du dessus' : 'du dessous'} ne peut pas être plus basse : ${dim(Math.max(80, lo2.hMin))} minimum${lo2.hMinWhy ? ' pour ' + lo2.hMinWhy : ''}.`);
    if (other - d > Math.max(other, lo2.hMax)) return say(`La case ${up ? 'du dessus' : 'du dessous'} ne peut pas être plus haute : ${dim(lo2.hMax)} au plus pour ${lo2.hMaxWhy}.`);
    cs[ref.ri].hauteur_mm = mine + d; cs[j].hauteur_mm = other - d;
  } else if (op === 'splitH') {
    if (np >= 3) return say('Une case se divise en deux ou trois, pas plus.');
    if (c.w < 320) return say(`Case trop étroite pour être divisée : ${dim(c.w)}, il en faut ${dim(320)}.`);
    const list = parts ? parts.slice() : [{ type: k.type, contenu: k.contenu, tringle: !!k.tringle }];
    list.splice(ref.pi + 1 || 1, 0, { type: 'ouvert', contenu: '' });
    // la largeur de toute la case, partagee en un compartiment de plus : chacun doit garder sa facade
    const full = L.cells.filter((x) => x.key.startsWith(`${ref.ci}-${ref.ri}-`)).reduce((a, x) => a + x.w, 0) + (np - 1) * T;
    const pw = (full - (list.length - 1) * T) / list.length;
    const bad = list.find((q) => caseLim(q).wMin > pw + .5);
    if (bad) { const l = caseLim(bad); return say(`Une fois divisée, chaque compartiment ferait ${dim(pw)} de large : ${dim(l.wMin)} minimum pour ${l.wMinWhy}.`); }
    k.parts = list; delete k.tringle;
  } else if (op === 'mergeH') {
    if (!parts) return say('Cette case n’est pas divisée.');
    const keep = parts[ref.pi] || parts[0];
    k.type = keep.type; k.contenu = keep.contenu; k.tringle = !!keep.tringle; delete k.parts; ref.pi = 0;
    // un compartiment de tiroir rendu a toute la largeur peut depasser ce qu'un tiroir supporte
    const full = L.cells.filter((x) => x.key.startsWith(`${ref.ci}-${ref.ri}-`)).reduce((a, x) => a + x.w, 0) + (np - 1) * T;
    const lk = caseLim(k);
    if (full > lk.wMax + .5) { after = `Réunie, la case fait ${dim(full)} de large : trop large pour ${lk.wMaxWhy} (${dim(lk.wMax)} au plus), elle passe en porte.`; k.type = 'porte'; k.battants = 2; if (k.contenu === 'tiroir') k.contenu = ''; }
  } else if (op === 'colSplit') {
    const cols = X.m.colonnes; realWidths(X, L);
    const w = num(cols[ref.ci].largeur_mm), half = (w - L.divT) / 2;
    if (half < 180) return say(`Colonne trop étroite pour être coupée en deux : ${dim(X.colW)}, il en faut ${dim(380)}.`);
    const badC = cs.map((q) => caseLim(q)).find((l) => l.wMin > half + .5);
    if (badC) return say(`Coupée en deux, la colonne ferait ${dim(half)} de large : ${dim(badC.wMin)} minimum pour ${badC.wMinWhy}. Changez d’abord cette façade.`);
    const H = cs.reduce((a, k) => a + num(k.hauteur_mm), 0) + (cs.length - 1) * T;
    cols[ref.ci].largeur_mm = half;
    cols.splice(ref.ci + 1, 0, { largeur_mm: half, cases: [{ hauteur_mm: H, type: 'ouvert', contenu: '' }] });
    ref.ri = 0;
  } else if (op === 'colMerge') {
    const cols = X.m.colonnes; if (cols.length < 2) return say('Il n’y a qu’une seule colonne.');
    realWidths(X, L);
    const j = ref.ci < cols.length - 1 ? ref.ci + 1 : ref.ci - 1;
    const wM = num(cols[ref.ci].largeur_mm) + num(cols[j].largeur_mm) + L.divT;
    const badM = cs.map((q) => caseLim(q)).find((l) => l.wMax < wM - .5);
    if (badM) return say(`Réunie, la colonne ferait ${dim(wM)} de large : ${dim(badM.wMax)} au plus pour ${badM.wMaxWhy}. Divisez d’abord cette case.`);
    cols[ref.ci].largeur_mm = wM;
    cols.splice(j, 1); if (j < ref.ci) ref.ci = j; ref.ri = clamp(ref.ri, 0, cols[ref.ci].cases.length - 1);
  }
  X.p.edited = true; E.state = {}; S.cellMsg = after; tap(12);
  [0, 1].forEach((kk) => { getSt(`${S.active}:${ref.mi}:${ref.ci}-${ref.ri}-${ref.pi || 0}:${kk}`).target = 1; }); // the case just changed opens, so the new door or drawer is seen working
  try { localStorage.setItem('snug.edited', '1'); } catch {}
  refreshAll(); if (E.inited) build3D(); renderCell(); renderTabs();
  renderWarn(X.p);
}

/* The warnings of a proposal. When the user asked for ready-made cabinets and none fits, the first card says which
   measure blocks and offers to set the zone to the nearest values that would work, then designs again. */
/* Why this piece does not resize smoothly: it is assembled from cabinets the shop sells in a few sizes only.
   Said here in words, before anyone touches the handles, because the steps are otherwise baffling. */
function renderSteps(p, Ls) {
  const el = $('#pSteps'); el.hidden = true; el.innerHTML = '';
  if (!p || !Ls.some((L) => L.caissons)) return;
  const m = (p.modules || []).find((x) => x.fabrication === 'caissons' && caisSys(x)); if (!m) return;
  const sys = caisSys(m), legs = num(m.pieds_mm), topT = topOf(m);
  const heights = [...new Set(sys.sizes.map((x) => x[1]))].sort((a, b) => a - b);
  const h = nearest(heights, Math.round(num(m.hauteur_mm) - legs - topT));
  const widths = [...new Set(sys.sizes.filter((x) => x[1] === h).map((x) => x[0]))].sort((a, b) => a - b);
  el.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.5"/></svg>
    <span>Ce meuble est monté avec des caissons <b>${escH(sysShort(sys))}</b> déjà fabriqués. ${escH(sysShort(sys))} n’existe qu’en <b>${cmList(widths)}</b> de large : en 3D, les flèches ne glissent donc pas au millimètre, elles sautent d’une taille vendue à la suivante. Pour une cote libre, prenez la proposition en panneaux découpés.</span>`;
  el.hidden = false;
}
/* The front elevation of the piece, dimensioned — the drawing the whole app is named after. Built from the
   same plan the 3D is built from, so it can never disagree with it: the outline and the boards as hairlines,
   then a chain of dimensions under each column and beside each shelf, figures in the mono of the brand.
   Everything is laid out in millimetres and scaled once, so a 3 m wardrobe and a 60 cm cabinet read alike. */
/* Le plan dans l'ecran d'attente : le meme dessin cote que la fiche, trace en blanc sur bleu de
   tirage, chaque trait l'un apres l'autre, du bas vers le haut. Rend la duree du trace, en ms. */
function blueprint(p) {
  const box = $('#ldBlue'); if (!box) return 0;
  box.innerHTML = elevationSVG(p); const svg = box.querySelector('svg'); if (!svg) return 0;
  const els = [...svg.querySelectorAll('rect, line')], n = els.length, span = 900;
  els.forEach((el, i) => { el.style.animationDelay = `${Math.round(i / Math.max(1, n - 1) * span)}ms`; });
  svg.querySelectorAll('text').forEach((el, i) => { el.style.animationDelay = `${span + 120 + i * 25}ms`; });
  $('#loading').classList.add('bp');
  return 1350;
}
/* L'elevation cotee, decrite une fois en traits, rectangles et chiffres : l'appli la dessine en SVG, le PDF
   la retrace en vectoriel avec les memes primitives — le meme plan, au trait pres, a l'ecran et sur papier. */
function elevationPrims(p) {
  const mods = (p.modules || []).map((m, mi) => ({ m, L: layoutModule(m, zoneFor(m, mi)) }));
  if (!mods.length) return null;
  const GAP = 60;                                            // the gap drawn between two modules
  const totW = mods.reduce((a, o) => a + o.L.W, 0) + GAP * (mods.length - 1);
  const totH = Math.max(...mods.map((o) => o.L.H));
  // un meuble haut et etroit se dessine a la meme echelle de chiffres qu'un meuble large : la plus grande
  // des deux cotes fait 1000 unites, au lieu de la largeur seule (le dessin d'une colonne faisait 3 ecrans)
  const U = 1000 / Math.max(totW, totH);
  const MR = 26, MT = 22;                                     // the left and bottom margins follow the dimension chains
  const X = (mm) => mm * U, Y = (mm) => (totH - mm) * U;     // y counted from the floor up
  const out = [];
  const line = (x1, y1, x2, y2, c) => out.push({ k: 'l', x1, y1, x2, y2, c });
  const rect = (x, y, w, h, c) => out.push({ k: 'r', x, y, w: Math.max(0, w), h: Math.max(0, h), c });
  const txt = (x, y, t, c, rot) => out.push({ k: 't', x, y, t: String(t), c, rot: !!rot });
  const mm = (v) => unum(v);   // les chiffres du dessin suivent l'unité choisie ; l'unité est rappelée sous le dessin
  const dimH = (x1, x2, y, label) => { line(x1, y, x2, y, 'dim'); line(x1, y - 9, x1, y + 9, 'dim'); line(x2, y - 9, x2, y + 9, 'dim'); txt((x1 + x2) / 2, y - 12, label, 'fig mid'); };
  const dimV = (y1, y2, x, label) => { line(x, y1, x, y2, 'dim'); line(x - 9, y1, x + 9, y1, 'dim'); line(x - 9, y2, x + 9, y2, 'dim'); txt(x - 14, (y1 + y2) / 2, label, 'fig end', true); };
  let ox = 0; const hl = [];
  mods.forEach(({ L }) => {
    const x0 = X(ox);
    rect(x0, Y(L.H), X(L.W), (L.H - L.legs) * U, 'body');                  // the carcass, outline only
    if (L.legs > 0) legXs(L).forEach((lx) => rect(x0 + X(lx), Y(L.legs), X(50), L.legs * U, 'board'));
    L.dividers.forEach((dx) => rect(x0 + X(dx), Y(L.y1), X(L.divT), (L.y1 - L.y0) * U, 'board'));
    L.shelves.forEach((sh) => rect(x0 + X(sh.x), Y(sh.y + L.t), X(sh.w), L.t * U, 'board'));
    L.vdivs.forEach((v) => rect(x0 + X(v.x), Y(v.y + v.h), X(L.t), v.h * U, 'board'));
    if (L.topT) rect(x0, Y(L.y1 + L.topT), X(L.W), L.topT * U, 'board');               // the top
    if (L.capT) rect(x0, Y(L.y1 + L.capT), X(L.W), L.capT * U, 'board');               // ou le dessus des caissons en kit
    // a façade is marked the way a drawing marks it: a door by its opening diagonal, a drawer by its pull
    L.cells.forEach((c) => {
      const cx = x0 + X(c.x), cy = Y(c.y + c.h), cw = X(c.w), ch = c.h * U;
      if (c.type === 'porte') { rect(cx + 2, cy + 2, cw - 4, ch - 4, 'face'); line(cx + 2, cy + ch - 2, cx + cw - 2, cy + ch / 2, 'open'); line(cx + 2, cy + 2, cx + cw - 2, cy + ch / 2, 'open'); }
      else if (c.type === 'tiroir' || c.type === 'caisse') { rect(cx + 2, cy + 2, cw - 4, ch - 4, 'face'); line(cx + cw * .38, cy + ch * .5, cx + cw * .62, cy + ch * .5, 'thin'); }
      else if (c.type === 'abattant') { rect(cx + 2, cy + 2, cw - 4, ch - 4, 'face'); line(cx + 2, cy + 2, cx + cw / 2, cy + ch - 2, 'open'); line(cx + cw - 2, cy + 2, cx + cw / 2, cy + ch - 2, 'open'); }
      else if (c.type === 'coulissant' || c.type === 'rainure') { rect(cx + 2, cy + 2, cw - 4, ch - 4, 'face'); line(cx + cw * .2, cy + ch * .5, cx + cw * .8, cy + ch * .5, 'open'); line(cx + cw * .72, cy + ch * .42, cx + cw * .8, cy + ch * .5, 'open'); line(cx + cw * .72, cy + ch * .58, cx + cw * .8, cy + ch * .5, 'open'); }
      if (c.rod) line(cx + 8, cy + ch * .12, cx + cw - 8, cy + ch * .12, 'thin');
    });
    // the width of each column, under the drawing (placed below, once every module is known)
    const edges = [0, ...L.dividers.map((d) => d + L.divT / 2), L.W];
    if (edges.length - 1 <= 9) for (let i = 0; i < edges.length - 1; i++) hl.push({ a: x0 + X(edges[i]), b: x0 + X(edges[i + 1]), t: mm(edges[i + 1] - edges[i]) });
    ox += L.W + GAP;
  });
  // une seule colonne : sa cote est la cote hors tout, on ne l'ecrit pas deux fois
  if (hl.length === 1) hl.length = 0;
  /* Les cotes ne se chevauchent jamais : une valeur plus large que sa colonne (ou que son niveau) passe sur
     une deuxieme rangee, puis une troisieme, et les cotes hors tout s'eloignent d'autant. Les chiffres
     restent aussi a distance des pieds et du sol, au lieu de s'y coller. */
  const CH = 19, tw = (t) => String(t).length * CH + 14;     // the width of a figure, in drawing units
  const rowsOf = (list) => { const end = []; let n = 1;
    list.forEach((d) => { const c = (d.a + d.b) / 2, w = tw(d.t); let r = end.findIndex((e) => c - w / 2 > e + 10); if (r < 0) r = end.length < 3 ? end.length : end.indexOf(Math.min(...end)); end[r] = c + w / 2; d.r = r; d.c = c; n = Math.max(n, r + 1); });
    return n; };
  const yC = Y(0) + 48, nH = hl.length ? rowsOf(hl) : 0;
  hl.forEach((d) => {
    line(d.a, yC, d.b, yC, 'dim'); line(d.a, yC - 9, d.a, yC + 9, 'dim'); line(d.b, yC - 9, d.b, yC + 9, 'dim');
    txt(d.c, d.r ? yC + 6 + 30 * d.r : yC - 12, d.t, 'fig mid');
  });
  // the height of each shelf level of the first column, beside the drawing, then the two overall sizes
  const L0 = mods[0].L;
  const lv = [0, ...L0.cells.filter((c) => c.key.startsWith('0-')).map((c) => c.y + c.h)].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
  const vl = lv.length <= 11 ? lv.slice(0, -1).map((v, i) => ({ a: -Y(v), b: -Y(lv[i + 1]), t: mm(lv[i + 1] - v) })) : [];
  const xL = -40, nV = vl.length ? rowsOf(vl) : 1;
  vl.forEach((d) => {
    const y1 = -d.a, y2 = -d.b;
    line(xL, y1, xL, y2, 'dim'); line(xL - 9, y1, xL + 9, y1, 'dim'); line(xL - 9, y2, xL + 9, y2, 'dim');
    txt(xL - 14 - 34 * d.r, (y1 + y2) / 2, d.t, 'fig end', true);
  });
  const xO = xL - 52 - 34 * (nV - 1), yT = (hl.length ? yC + 52 + 30 * (nH - 1) : Y(0) + 48);
  dimV(Y(0), Y(totH), xO, mm(totH));
  // la largeur hors tout est la somme des modules : l'intervalle dessine entre deux modules n'existe pas
  const sameZone = mods.every((o) => String(o.m.zone || 1) === String(mods[0].m.zone || 1));
  if (sameZone || mods.length === 1) dimH(0, X(totW), yT, mm(totW - GAP * (mods.length - 1)));
  const ML = -xO + 44, MB = yT - Y(0) + 24;
  return { prims: out, vb: [-ML, -MT, X(totW) + ML + MR, totH * U + MT + MB], totW: totW - GAP * (mods.length - 1), totH };
}
function elevationSVG(p) {
  const E2 = elevationPrims(p); if (!E2) return '';
  const f = (v) => v.toFixed(1), cls = (c) => (c ? ` class="${c}"` : '');
  const body = E2.prims.map((o) => o.k === 'l' ? `<line x1="${f(o.x1)}" y1="${f(o.y1)}" x2="${f(o.x2)}" y2="${f(o.y2)}"${cls(o.c)}/>`
    : o.k === 'r' ? `<rect x="${f(o.x)}" y="${f(o.y)}" width="${f(o.w)}" height="${f(o.h)}"${cls(o.c)}/>`
    : `<text x="${f(o.x)}" y="${f(o.y)}"${cls(o.c)}${o.rot ? ` transform="rotate(-90 ${f(o.x)} ${f(o.y)})"` : ''}>${escH(o.t)}</text>`).join('');
  return `<svg class="elev" viewBox="${E2.vb.map(f).join(' ')}" role="img" aria-label="Élévation cotée : ${dimx(E2.totW, E2.totH)}">${body}</svg>`;
}
/* The plan read as a product sheet: one row per fact, label left, value right, hairline between. It replaces
   a paragraph of prose that said less and could not be scanned. */
function renderSpecs(p, cu) {
  const rows = specRows(p, cu);
  $('#pSpecs').innerHTML = rows.map(([k, v]) => `<div class="specrow"><span>${escH(k)}</span><b>${escH(String(v))}</b></div>`).join('');
}
// la fiche, en lignes « libelle, valeur » : l'appli l'affiche, le PDF l'imprime
function specRows(p, cu) {
  if (!p || !cu || !cu.structure) return [];
  const Ls = p.modules.map((m, mi) => layoutModule(m, zoneFor(m, mi)));
  const wTot = Ls.reduce((a, L) => a + L.W, 0), hMax = Math.max(...Ls.map((L) => L.H)), dMax = Math.max(...Ls.map((L) => L.D));
  const N = S.notice || noticeFor(p, cu);
  const hw = Object.keys(N.hw || {}).filter((k) => N.hw[k]).length;
  const shops = [...new Set(linesFor(S.active).map((l) => l.enseigne).filter(Boolean))].join(', ');
  const fin = (id) => finById(id).nom;
  const rows = [
    ['Cotes hors tout', dimx(wTot, hMax, dMax)],
    ['Fabrication', p.modules.every((m) => m.sans_plateau || m.plateau_kit) ? 'Meubles en kit du commerce, sans découpe' : Ls.some((L) => L.caissons) ? 'Caissons du commerce' : 'Panneaux découpés aux cotes'],
    ['Structure', fin(cu.structure)],
    ['Façades', N.parts.some((x) => x.role === 'facade') ? fin(cu.facades) : '—'],
    ['Plateau', !N.parts.some((x) => x.role === 'plateau') ? 'Dessus des caissons' : N.parts.some((x) => x.kit) ? `${fin(cu.plateau)}, vendu à sa longueur` : fin(cu.plateau)],
    ['Poignées', `${handleById(cu.poignee).nom}, ${hfinById(cu.hfin).nom.toLowerCase()}`],
    ['Pieds', feetById(cu.pieds).nom],
    ['Pièces à monter', `${N.parts.length}`],
    ['Quincaillerie', `${hw} repère${hw > 1 ? 's' : ''}`],
    ['Montage', [p.duree, ['Facile', 'Moyen', 'Avancé'][clamp(Math.round(+p.difficulte || 2), 1, 3) - 1]].filter(Boolean).join(' · ')],
    ['Enseignes', shops || '—'],
  ];
  return rows;
}
/* Un meuble agrandi aux fleches au-dela de sa zone : la bulle le disait pendant le geste, puis plus rien.
   La remarque reste sur la proposition tant que c'est vrai, pour qu'on ne commande pas 4 m de meuble pour
   un mur de 3,50 m. */
function overflowNotes(p) {
  const by = new Map();
  (p.modules || []).forEach((m, mi) => {
    const z = zoneFor(m, mi); if (!z) return; const L = layoutModule(m, z), k = (parseInt(m.zone, 10) || mi + 1);
    const g = by.get(k) || { z, w: 0, h: 0 }; g.w += L.W; g.h = Math.max(g.h, L.H); by.set(k, g);
  });
  const out = [];
  by.forEach(({ z, w, h }, k) => {
    const ow = pos(z.A) ? w - pos(z.A) : 0, oh = pos(z.B) ? h - pos(z.B) : 0, nz = by.size > 1 ? ` ${k}` : '';
    if (ow > 5) out.push(`Le meuble dépasse la zone${nz} de ${dim(ow)} en largeur : vérifiez qu’il passe avant d’acheter.`);
    if (oh > 5) out.push(`Le meuble dépasse la zone${nz} de ${dim(oh)} en hauteur : vérifiez qu’il passe avant d’acheter.`);
  });
  return out;
}
function renderWarn(p) {
  const el = $('#pWarn'); el.innerHTML = '';
  const over = overflowNotes(p);
  el.hidden = !p.attention && !over.length;
  over.forEach((t) => { const d = document.createElement('div'); d.className = 'overwarn'; d.textContent = t; el.appendChild(d); });
  if (!p.attention) return;
  const fix = Array.isArray(p.caissonFix) ? p.caissonFix : [];
  const rest = fix.length ? fix.reduce((t, f) => t.replace(f.text, ''), p.attention).replace(/\s+/g, ' ').trim() : p.attention;
  fix.forEach((f) => {
    const card = document.createElement('div'); card.className = 'fixcard';
    const need = [f.C && ['C', 'profondeur', f.C], f.B && ['B', 'hauteur', f.B], f.A && ['A', 'largeur', f.A]].filter(Boolean);
    card.innerHTML = `<b>Pas de caisson tout fait dans la zone ${f.zone}</b><p>Le plus proche de vos cotes : <b>${escH(f.nom)}</b>. Il faudrait ${need.map(([k, l, v]) => `${l} <b>${dim(v)}</b> (${k})`).join(' et ')}. En attendant, cette partie est prévue en panneaux découpés.</p>
      <div class="rowb"><button type="button" class="btn primary sm fixApply">Reprendre avec ces cotes</button><button type="button" class="btn ghost sm fixEdit">Revoir mes cotes</button></div>`;
    card.querySelector('.fixApply').onclick = () => { const z = S.zones[f.zone - 1]; if (!z) return; const m = zMan(z); if (f.A) { z.A = f.A; m.A = true; } if (f.B) { z.B = f.B; m.B = true; } if (f.C) { z.C = f.C; m.C = true; } toast('Cotes ajustées pour un caisson tout fait'); generate(); };
    card.querySelector('.fixEdit').onclick = () => { show(1); S.sel = f.zone - 1; renderZones(); drawCotes(); };
    el.appendChild(card);
  });
  if (rest) { const t = document.createElement('div'); t.textContent = 'Attention : ' + unmark(rest); el.appendChild(t); }
}

/* ================= design: the rules engine computes the three proposals on the phone ================= */
function initCustom(i) {
  const f = (S.result[i] && S.result[i].finitions) || {}; const ok = (list, id, d) => list.some((x) => x.id === id) ? id : d;
  S.custom[i] = { structure: ok(FIN, f.structure, 'pin'), facades: ok(FIN, f.facades, 'chene'), plateau: ok(FIN, f.plateau, 'chene'),
    poignee: ok(HANDLES, f.poignee, 'barre_fine'), hfin: ok(HFIN, f.finition_poignee, 'noir'), pieds: ok(FEET, f.pieds, 'carre_bois') };
}
function abortAll() {}
function generate() {
  S.result = [null, null, null]; S.custom = [null, null, null]; S.active = -1; E.framed = false; E.state = {}; S.nstep = 0;
  S.genZones = zonesAroundObstacles(S.zones);
  $('#propTabs').innerHTML = ''; $('#errBox').hidden = true;
  try {
    S.result = ENG.design({ project: S.project, items: curItems(), custom: curCustom(), zones: S.genZones, fab: S.fab, level: S.level, tools: [...S.tools], shops: [...S.shops], ambiance: S.ambiance });
    applyObstacleResults(S.result, S.genZones);
    S.result.forEach((_, i) => initCustom(i));
    // un budget donne : chaque proposition s'y ajuste, et on ouvre la plus riche qui y tient
    S.fit = [null, null, null]; S.bgUndo = null;
    S.active = 1; if (S.budget) { fitAll(); S.active = pickBudgetActive(); }
    E.revealNext = 1; renderResult();
    track('resultat', S.fab);
  } catch (e) {
    if (window.COTEO_DEBUG && e.message !== 'no_zone') console.error('generate', e);
    /* On peut arriver ici sans passer par « Continuer » (les pastilles d'etapes en haut) : on dit alors
       quelle zone pose probleme, et on ramene aux cotes d'un geste. */
    const why = !zonesOk() ? 'Il manque une mesure à une zone (largeur, hauteur ou profondeur).' : zoneTooSmall();
    const box = $('#errBox'); box.innerHTML = '';
    const t = document.createElement('p'); t.textContent = why || 'Impossible de concevoir ce meuble avec ces cotes. Vérifiez la largeur, la hauteur et la profondeur de chaque zone.';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary sm'; b.textContent = 'Revoir mes cotes'; b.onclick = () => show(1);
    box.append(t, b);
    $('#result').hidden = true; box.hidden = false;
  }
}

/* Ce que les obstacles changent au plan rendu : le percage dans le dos la ou il y a une prise, et la
   raison de chaque decision, ecrite sur la proposition. Un meuble qui s'arrete au milieu d'un mur sans
   explication ressemble a une erreur. */
function applyObstacleResults(result, zones) {
  const notes = zones.flatMap((z) => z._obsNotes || []);
  (result || []).forEach((p) => {
    if (!p || !Array.isArray(p.modules)) return;
    p.modules.forEach((m, mi) => {
      const z = zones[(parseInt(m && m.zone, 10) || 0) - 1] || zones[mi];
      const holes = z && z._obsHoles; if (!holes || !holes.length) return;
      const W = pos(m.largeur_mm, 1000), off = num(z._off);
      m.details = (Array.isArray(m.details) ? m.details : []).concat(
        holes.map((h) => ({ ...h, x_mm: clamp(h.x_mm - off, 40, W - 40) }))
             .filter((h) => h.x_mm > 40 && h.x_mm < W - 40));
    });
    if (notes.length) p.attention = [p.attention, ...notes].filter(Boolean).join(' ');
  });
}
/* ================= contourner les obstacles =================
   Ce qui depasse du mur decide de ce qu'on peut y poser. Trois reponses, dans cet ordre :
   — ce qui ne depasse pas (une prise, une plinthe) ne change pas la forme du meuble : on perce ou on
     entaille, et la notice le dit ;
   — ce qui depasse mais reste bas, avec de la hauteur libre au-dessus, laisse passer le meuble par-dessus ;
   — sinon le meuble le contourne : la zone est coupee en morceaux libres, et chaque morceau assez large
     devient un module a lui seul.
   Rien n'est fait en douce : chaque decision revient en note sur la proposition. */
const OBS_FLAT = 40;          // en dessous, rien ne depasse assez pour gener un meuble
function zonesAroundObstacles(zones) {
  const out = [];
  zones.forEach((z0) => {
    const z = { ...z0 }, obs = Array.isArray(z.obs) ? z.obs : [];
    if (!obs.length) { out.push(z); return; }
    const A = pos(z.A) || 1000, B = pos(z.B) || 600, C = pos(z.C) || 400;
    const notes = [], holes = [];
    const deep = [], flat = [];
    obs.forEach((ob) => {
      const m = obsMM(z, ob);
      (m.d >= OBS_FLAT && m.d > C * .12 ? deep : flat).push({ ...m, kind: ob.kind });
    });
    flat.forEach((m) => {
      if (m.kind === 'plinthe') notes.push(`Plinthe de ${MM(m.h)} de haut sur ${MM(m.d)} d'épaisseur : une entaille dans le bas du dos et des côtés, pour que le meuble touche le mur.`);
      else if (m.kind === 'prise') { holes.push({ type: 'passe_cable', face: 'arriere', x_mm: Math.round(m.x + m.w / 2), y_mm: Math.round(m.y + m.h / 2), dia: 60 });
        notes.push(`Prise à ${MM(m.y)} du sol : un passe-câble est prévu dans le dos, en face.`); }
      else notes.push(`${obsDef(m.kind)[1]} à ${MM(m.x)} du bord gauche : il ne dépasse que de ${MM(m.d)}, le meuble passe devant.`);
    });
    if (!deep.length) { pushZone(out, z, notes, holes); return; }
    // passer au-dessus : il faut que tout ce qui depasse soit bas, et qu'il reste de la hauteur utile
    const top = Math.max(...deep.map((m) => m.y + m.h)), free = B - top - 20;
    const low = deep.every((m) => m.y < 60) && free >= 500;
    if (low) {
      z.D = Math.round(top + 20); z.B = Math.round(free); z._ghosts = deep.map((m) => ({ ...m })); z._off = 0;
      notes.push(`${deep.map((m) => obsDef(m.kind)[1].toLowerCase()).join(' et ')} jusqu'à ${MM(top)} : le meuble commence au-dessus, à ${MM(z.D)} du sol, et fait ${MM(z.B)} de haut.`);
      pushZone(out, z, notes, holes); return;
    }
    // sinon on contourne : les morceaux de mur restes libres
    let spans = [[0, A]];
    deep.forEach((m) => {
      const a = Math.max(0, m.x - 20), b = Math.min(A, m.x + m.w + 20);
      spans = spans.flatMap(([s0, s1]) => {
        if (b <= s0 || a >= s1) return [[s0, s1]];
        const r = []; if (a - s0 > 1) r.push([s0, a]); if (s1 - b > 1) r.push([b, s1]); return r;
      });
    });
    const MINSPAN = 320;    // en dessous, il n'y a plus de caisson utile a loger
    const keep = spans.filter(([a, b]) => b - a >= MINSPAN);
    const lost = spans.filter(([a, b]) => b - a < MINSPAN).reduce((t, [a, b]) => t + (b - a), 0);
    const what = deep.map((m) => obsDef(m.kind)[1].toLowerCase()).join(' et ');
    if (!keep.length) {
      notes.push(`${what} : il ne reste nulle part ${MM(MINSPAN)} de mur libre. Le meuble est dessiné sur toute la zone — déplacez l'obstacle, ou reprenez la zone à côté.`);
      pushZone(out, z, notes, holes); return;
    }
    notes.push(keep.length > 1
      ? `${what} au milieu : le meuble le contourne en ${keep.length} parties, de ${keep.map(([a, b]) => MM(b - a)).join(' et ')}.`
      : `${what} : le meuble s'arrête avant et occupe les ${MM(keep[0][1] - keep[0][0])} libres.`);
    if (lost > 100) notes.push(`${MM(lost)} de mur sont perdus à côté de l'obstacle : trop étroit pour un caisson.`);
    keep.forEach(([a, b], n) => {
      const part = { ...z, A: Math.round(b - a), _off: Math.round(a), _part: n + 1, _of: keep.length, obs: [],
        _ghosts: n === 0 ? deep.map((m) => ({ ...m })) : null };
      // la zone dessinee sur la photo est recoupee elle aussi, pour que le rendu tombe au bon endroit
      part.q = zq(z).length === 4 ? cutQuad(zq(z), a / A, b / A) : null;
      if (part.q) { part.x = Math.min(...part.q.map((p) => p[0])); part.y = Math.min(...part.q.map((p) => p[1]));
        part.w = Math.max(...part.q.map((p) => p[0])) - part.x; part.h = Math.max(...part.q.map((p) => p[1])) - part.y; }
      pushZone(out, part, n === 0 ? notes : [], n === 0 ? holes : []);
    });
  });
  return out;
}
// Un morceau du quadrilatere de la zone, entre deux fractions de sa largeur.
function cutQuad(q, f0, f1) {
  const lerp = (p, r, f) => [p[0] + (r[0] - p[0]) * f, p[1] + (r[1] - p[1]) * f];
  return [lerp(q[0], q[1], f0), lerp(q[0], q[1], f1), lerp(q[3], q[2], f1), lerp(q[3], q[2], f0)];
}
function pushZone(out, z, notes, holes) {
  if (notes && notes.length) z._obsNotes = notes;
  if (holes && holes.length) z._obsHoles = holes;
  out.push(z);
}
/* ================= notice: parts, hardware, steps (computed from the plan) ================= */
const mmTxt = (...v) => dimx(...v);
function noticeFor(p, cu) {
  const multi = p.modules.length > 1, hwTot = {}, tools = new Set(['Mètre ruban', 'Crayon', 'Équerre de menuisier', 'Visseuse', 'Embout PZ2']);
  const steps = [], partsAll = [], mods = [];
  const h = handleById(cu.poignee), feet = feetById(cu.pieds);
  const T_ = (...t) => t.forEach((x) => tools.add(x));
  p.modules.forEach((m, mi) => {
    const z = zoneFor(m, mi) || DEFZ, L = layoutModule(m, z), fr = frontsOf(L, mi), W = L.W, D = L.D, t = L.t;
    const pre = multi ? `${mi + 1}-` : ''; let n = 0; const parts = [];
    const P = (nom, dims, box, role, extra) => { const o = { code: pre + (++n), nom, dims, box, role, mod: mi, ...(extra || {}) }; parts.push(o); return o; };
    const hw = {}; const H = (c, q) => { if (!q) return; hw[c] = (hw[c] || 0) + q; hwTot[c] = (hwTot[c] || 0) + q; };
    const mod = { mi, L, parts, label: multi ? `Module ${mi + 1} · ` : '' };
    const legsOn = L.legs > 0 && !L.raised, hidden = legsOn && feet.hidden;
    const legBoxes = legsOn && !hidden ? legXs(L).flatMap((x) => [[x, 0, 40, 50, L.legs, 50], [x, 0, D - 90, 50, L.legs, 50]]) : [];
    const nLegs = legsOn ? legXs(L).length * 2 : 0;
    let fond = null, cg = null, cd = null; const divs = [], shel = [], cais = [], vdv = [];
    if (!L.caissons) {
      fond = P('Fond', mmTxt(W, D - 6, t), [0, L.legs, 6, W, t, D - 6], 'struct');
      cg = P('Côté gauche', mmTxt(L.y1 - L.y0, D - 6, t), [0, L.y0, 6, t, L.y1 - L.y0, D - 6], 'struct');
      cd = P('Côté droit', mmTxt(L.y1 - L.y0, D - 6, t), [W - t, L.y0, 6, t, L.y1 - L.y0, D - 6], 'struct');
      L.dividers.forEach((x, i) => divs.push(P(`Séparation ${i + 1}`, mmTxt(L.y1 - L.y0, D - 6, t), [x, L.y0, 6, L.divT, L.y1 - L.y0, D - 6], 'struct', { xpos: x })));
      L.shelves.forEach((s, i) => shel.push(P(`Étagère ${i + 1}`, mmTxt(s.w, D - 26, t), [s.x, s.y, 6, s.w, t, D - 26], 'struct', { s })));
      // uprights that divide a single case in its width
    } else {
      L.boxes.forEach((b, i) => cais.push(P(b.ref || `Caisson ${i + 1}`, mmTxt(b.x1 - b.x0, L.y1 + L.capT - L.legs, D - 6), [b.x0, L.legs, 6, b.x1 - b.x0, L.y1 + L.capT - L.legs, D - 6], 'caisson', { ref: b.ref })));
    }
    const dos = !L.caissons ? P('Dos, panneau 5 mm', mmTxt(W, L.y1 - L.legs, 5), [0, L.legs, 0, W, L.y1 - L.legs, 6], 'dos') : null;
    const plat = L.topT ? P('Plateau', mmTxt(W + 0, L.topD, L.topT), [0, L.H - L.topT, 0, W, L.topT, L.topD], 'plateau', { kit: num(m.plateau_kit) || 0 }) : null;
    const plinth = hidden ? P(feet.inset ? 'Socle en retrait' : 'Plinthe', mmTxt(W - 2 * feet.inset, L.legs, 18), [feet.inset, 0, D - 18 - feet.inset, W - 2 * feet.inset, L.legs, 18], 'plinthe') : null;
    const fronts = fr.map((f, i) => {
      const nom = { porte: 'Porte', tiroir: 'Façade de tiroir', abattant: 'Abattant', caisse: 'Caisse', coulissant: 'Porte coulissante', rainure: 'Panneau coulissant' }[f.kind];
      if (f.kind === 'caisse') return P(`${nom} ${i + 1}`, mmTxt(f.w, f.h, f.d), [f.x, f.y, D - f.d - 14, f.w, f.h, f.d], 'caisse', { f });
      const th = f.th || 18, z = f.kind === 'rainure' ? D - 14 - (1 - f.lane) * (th + 6) : f.kind === 'coulissant' ? D + 2 + f.lane * (th + 4) : D;
      return P(`${nom} ${i + 1}`, mmTxt(f.w, f.h, th), [f.x, f.y, z, f.w, f.h, th], 'facade', { f });
    });
    const dboxes = fr.filter((f) => f.kind === 'tiroir').map((f, i) => { const bd = Math.max(100, D - 70), bh = Math.max(40, Math.min(f.h - 30, 180)); return P(p.systeme ? `Tiroir ${i + 1} de la gamme, tout fait` : `Caisson de tiroir ${i + 1} (4 pièces)`, mmTxt(f.w - 40, bd, bh), [f.x + 20, f.y + 10, D - bd, f.w - 40, bh, bd], 'tiroirbox', { f }); });
    let shown = [];
    const st = (o) => { const news = (o.add || []).map((x) => x.code); const show = shown.concat(news); shown = show; steps.push({ mod, title: mod.label + o.title, show, news, explode: o.explode || null, extra: o.extra || [], markers: o.markers || [], hw: o.hw || [], tools: o.tools || [], text: o.text || [], links: o.links || [], view: o.view || 'front', all: !!o.all }); T_(...(o.tools || [])); };
    const legExtra = (isNew) => legBoxes.map((b) => ({ box: b, isNew }));
    // 1 — pieces
    const iVerif = steps.length;
    st({ title: 'Vérifier les pièces', all: true, text: [
      'Étalez les pièces sur un carton ou une couverture pour ne pas les rayer.',
      'Vérifiez chaque pièce avec l’onglet Pièces : chaque repère est noté au crayon au dos de la pièce.',
      'Triez la quincaillerie par lettre (onglet Quincaillerie) dans des petits bols.'], extra: legExtra(false) });
    if (!L.caissons) {
      if (legsOn) {
        const q = hidden ? nLegs : nLegs; H(hidden ? 'W' : 'I', q); H('B', q * 4);
        st({ title: hidden ? 'Poser les vérins sous le fond' : 'Visser les pieds sous le fond', add: [fond], view: 'below', explode: null, extra: legExtra(true),
          markers: legXs(L).flatMap((x) => [[x + 25, L.legs, 65], [x + 25, L.legs, D - 65]]).map((p_) => ({ p: p_, c: hidden ? 'W' : 'I' })),
          hw: [[hidden ? 'W' : 'I', q], ['B', q * 4]], tools: ['Visseuse', 'Foret bois 3 mm'],
          text: hidden ? [`Retournez le fond ${fond.code}, face visible contre le sol.`, `Vissez ${q} vérins W à 40 mm des bords, chacun avec 4 vis B. Ils porteront le meuble derrière la plinthe.`]
            : [`Retournez le fond ${fond.code}, face visible contre le sol.`, `Placez les ${q} pieds « ${feet.nom.toLowerCase()} » à 20 mm des bords : ${legXs(L).length} à l’avant, ${legXs(L).length} à l’arrière.`, 'Pré-percez à 3 mm, puis vissez chaque pied avec 4 vis B.'] });
      }
      const sideMk = [t / 2, W - t / 2].flatMap((x) => [50, D / 2, D - 56].map((zz) => ({ p: [x, L.legs, zz], c: 'A', d: [0, 1, 0] })));
      H('A', 6);
      st({ title: 'Fixer les côtés sur le fond', add: [cg, cd], explode: [0, 220, 0], view: 'below', markers: sideMk, hw: [['A', 6]], tools: ['Foret bois 3 mm', 'Serre-joints'], extra: legExtra(false),
        text: [`Remettez le fond ${fond.code} à l’endroit.`, `Pré-percez le fond à 3 mm, à 9 mm du bord gauche et du bord droit : 3 trous de chaque côté, à 50 mm de l’avant, au milieu et à 50 mm de l’arrière.`,
          `Posez le côté gauche ${cg.code} et le côté droit ${cd.code} sur le fond, chants arrière alignés. Maintenez-les avec un serre-joint.`, 'Vissez par-dessous avec 3 vis A par côté, puis contrôlez l’équerre.'] });
      if (divs.length) {
        H('A', divs.length * 3);
        st({ title: 'Fixer les séparations', add: divs, explode: [0, 220, 0], hw: [['A', divs.length * 3]], tools: ['Foret bois 3 mm'], extra: legExtra(false),
          view: 'below', markers: divs.flatMap((d) => [50, D / 2, D - 56].map((zz) => ({ p: [d.xpos + L.divT / 2, L.legs, zz], c: 'A', d: [0, 1, 0] }))),
          text: [`Tracez l’axe de chaque séparation sur le fond : ${divs.map((d) => `${d.code} à ${dim(d.xpos + L.divT / 2)} du bord gauche`).join(', ')}.`, 'Pré-percez 3 trous par séparation sur l’axe, à 50 mm de l’avant, au milieu et à 50 mm de l’arrière.', 'Posez chaque séparation et vissez par-dessous avec 3 vis A.'] });
      }
      if (shel.length) {
        H('A', shel.length * 4);
        st({ title: 'Poser les étagères', add: shel, explode: [0, 0, 260], hw: [['A', shel.length * 4]], tools: ['Foret bois 3 mm', 'Niveau à bulle'], extra: legExtra(false),
          markers: shel.flatMap((o) => [[o.s.x - t, 1], [o.s.x + o.s.w + t, -1]].flatMap(([x, sx]) => [50, D - 76].map((zz) => ({ p: [x, o.s.y + t / 2, zz], c: 'A', d: [sx, 0, 0] })))),
          text: [`Tracez la hauteur de chaque étagère sur les montants : ${shel.map((o) => `${o.code} à ${dim(o.s.y - L.y0)} au-dessus du fond`).join(', ')}.`, 'Pré-percez 2 trous de chaque côté, à 50 mm de l’avant et de l’arrière, au milieu de l’épaisseur de l’étagère.', 'Glissez chaque étagère et vissez avec 2 vis A de chaque côté.'] });
      }
      const nC = Math.ceil(2 * (W + L.y1 - L.legs) / 150) + divs.length * 4; H('C', nC);
      st({ title: 'Poser le dos', add: [dos], explode: [0, 0, -240], view: 'back', hw: [['C', nC]], tools: ['Marteau'], extra: legExtra(false),
        markers: [[30, L.legs + 30], [W / 2, L.legs + 30], [W - 30, L.legs + 30], [30, L.y1 - 30], [W / 2, L.y1 - 30], [W - 30, L.y1 - 30]].map(([x, y]) => ({ p: [x, y, 0], c: 'C', d: [0, 0, 1] })),
        text: ['Mesurez les deux diagonales du meuble : elles doivent être égales, sinon poussez un angle jusqu’à ce qu’elles le soient.', `Posez le dos ${dos.code} à l’arrière, bord à bord.`, `Clouez-le avec ${nC} pointes C, une tous les 15 cm sur le pourtour et sur chaque séparation.`] });
    } else {
      st({ title: 'Monter les caissons', add: cais, explode: [0, 0, 0], tools: ['Visseuse', 'Marteau'],
        text: cais.map((c) => `Montez le caisson ${c.code} « ${c.nom} » en suivant sa notice d’origine, sans fixer les façades.`).concat(['Gardez les vis et taquets fournis avec chaque caisson : ils ne sont pas comptés dans la quincaillerie ci-dessous.']),
        links: cais.filter((c) => c.ref).map((c) => ({ label: `Notice et fiche : ${c.ref}`, ref: c.ref, url: shopUrl(/ikea/i.test(c.ref) ? 'IKEA' : (/castorama/i.test(c.ref) ? 'Castorama' : 'Leroy Merlin'), c.ref) })) });
      if (cais.length > 1) {
        const q = (cais.length - 1) * 4; H('V', q);
        st({ title: 'Assembler les caissons entre eux', explode: null, hw: [['V', q]], tools: ['Perceuse', 'Foret bois 5 mm', 'Serre-joints'],
          markers: L.dividers.flatMap((x) => [[L.y0 + 60, 80], [L.y0 + 60, D - 80], [L.y1 - 60, 80], [L.y1 - 60, D - 80]].map(([y, zz]) => ({ p: [x + L.divT / 2, y, zz], c: 'V' }))),
          text: ['Alignez les caissons côte à côte, faces avant au même niveau. Serrez-les deux à deux avec des serre-joints.', 'Percez à 5 mm à travers les deux côtés accolés, à 60 mm des angles : 4 trous par jonction.', `Assemblez avec ${q} vis de jonction V.`] });
      }
      if (legsOn) {
        const q = nLegs; H(hidden ? 'W' : 'I', q); H('B', q * 4);
        st({ title: hidden ? 'Poser les vérins' : 'Poser les pieds', view: 'below', extra: legExtra(true), hw: [[hidden ? 'W' : 'I', q], ['B', q * 4]], tools: ['Foret bois 3 mm'],
          markers: legXs(L).flatMap((x) => [[x + 25, L.legs, 65], [x + 25, L.legs, D - 65]]).map((p_) => ({ p: p_, c: hidden ? 'W' : 'I' })),
          text: ['Couchez l’ensemble des caissons sur le dos, sur une couverture.', hidden ? `Vissez ${q} vérins W sous les caissons à 40 mm des bords, 4 vis B chacun.` : `Vissez ${q} pieds « ${feet.nom.toLowerCase()} » sous les caissons à 20 mm des bords, 4 vis B chacun.`, 'Relevez le meuble.'] });
      }
    }
    (L.vdivs || []).forEach((v, i) => vdv.push(P(`Séparation verticale ${i + 1}`, mmTxt(v.h, D - 26, t), [v.x, v.y, 6, t, v.h, D - 26], 'struct', { v })));
    const inns = [];
    /* Dans des caissons d'une gamme du commerce, tablettes et tiroirs intérieurs s'achètent dans la même
       gamme, à la largeur du caisson : rien à découper, et ils tombent sur les taquets prévus. */
    const kitIn = !!(p.systeme && L.caissons);
    L.cells.forEach((c) => innerPieces(c, L).forEach((o) => {
      if (o.kind === 'shelf') inns.push(P(kitIn ? `Tablette intérieure ${inns.length + 1} de la gamme` : `Étagère intérieure ${inns.length + 1}`, mmTxt(o.w, o.d, t), [o.x, o.y, o.z, o.w, t, o.d], 'struct', { o, bought: kitIn }));
      else inns.push(P(kitIn ? `Tiroir intérieur ${inns.length + 1} de la gamme, tout fait` : `Tiroir caché ${inns.length + 1} (5 pièces)`, mmTxt(o.w, o.d, o.h), [o.x, o.y, o.z, o.w, o.h, o.d], 'struct', { o, bought: kitIn }));
    }));
    if (inns.length && kitIn) {
      const sh = inns.filter((x) => x.o.kind === 'shelf'), dr = inns.filter((x) => x.o.kind === 'drawer');
      st({ title: 'Aménager l’intérieur', add: inns, explode: [0, 0, 300], tools: [], extra: legExtra(false),
        text: [sh.length ? `Tablettes ${p.systeme.nom} : ${sh.map((x) => `${x.code} à ${dim(x.o.y - L.y0)} au-dessus du fond`).join(', ')}. Posez-les sur leurs taquets, au trou le plus proche.` : '',
          dr.length ? `Tiroirs intérieurs ${p.systeme.nom} (${dr.map((x) => x.code).join(', ')}) : montez-les en suivant leur notice et clipsez-les sur leurs coulisses.` : '',
          'Ces éléments restent derrière la façade : vérifiez que la porte ferme sans frotter.'].filter(Boolean) });
    } else if (inns.length) {
      const nd = inns.filter((x) => /Tiroir/.test(x.nom)).length, ns = inns.length - nd;
      H('A', ns * 4 + nd * 8); if (nd) { H('G', nd); H('B', nd * 4); }
      st({ title: 'Aménager l’intérieur', add: inns, explode: [0, 0, 300], hw: [['A', ns * 4 + nd * 8]].concat(nd ? [['G', nd], ['B', nd * 4]] : []), tools: ['Foret bois 3 mm'], extra: legExtra(false),
        markers: inns.flatMap((x) => [[x.o.x + 6, 1], [x.o.x + x.o.w - 6, -1]].map(([xx, sx]) => ({ p: [xx, x.o.y + (x.o.kind === 'shelf' ? t / 2 : x.o.h / 2), x.o.z + x.o.d / 2], c: 'A', d: [sx, 0, 0] }))),
        text: [ns ? `Étagères intérieures : ${inns.filter((x) => x.o.kind === 'shelf').map((x) => `${x.code} à ${dim(x.o.y - L.y0)} au-dessus du fond`).join(', ')}. Vissez chacune avec 2 vis A de chaque côté.` : '',
          nd ? `Tiroirs cachés : ${inns.filter((x) => x.o.kind === 'drawer').map((x) => x.code).join(', ')}. Assemblez chaque caisson (fond, 2 côtés, arrière, façade) avec 2 vis A par angle, puis posez-le sur une paire de coulisses G vissées à ${R0(80)} mm du fond de la case.` : '',
          'Ces éléments restent derrière la façade : laissez 3 mm de jeu pour que la porte ferme sans frotter.'].filter(Boolean) });
    }
    if (vdv.length) { // an upright that divides one case in its width
      H('A', vdv.length * 4);
      st({ title: 'Poser les séparations verticales', add: vdv, explode: [0, 0, 260], hw: [['A', vdv.length * 4]], tools: ['Foret bois 3 mm'], extra: legExtra(false),
        markers: vdv.flatMap((o) => [[o.v.y + 20, 1], [o.v.y + o.v.h - 20, -1]].flatMap(([yy, sy]) => [60, D - 86].map((zz) => ({ p: [o.v.x + t / 2, yy, zz], c: 'A', d: [0, sy, 0] })))),
        text: [`Ces séparations divisent une case dans sa largeur : ${vdv.map((o) => `${o.code} à ${dim(o.v.x)} du bord gauche, sur ${dim(o.v.h)} de haut`).join(', ')}.`,
          'Pré-percez 2 trous en haut et 2 en bas de chaque séparation, à 60 mm de l’avant et de l’arrière.',
          `Vissez chacune avec 4 vis A${L.caissons ? ', dans le fond et sous l’étagère du caisson' : ', dans l’étagère du dessous et celle du dessus'}.`] });
    }
    const verts = L.caissons ? L.boxes.map((b) => b.x0 + t / 2).concat([W - t / 2]) : [t / 2, W - t / 2].concat(L.dividers.map((x) => x + L.divT / 2));
    if (plat) {
    const nE = verts.length * 2; H('E', nE); H('B', nE * 4);
    st({ title: 'Fixer le plateau', add: [plat], explode: [0, 240, 0], hw: [['E', nE], ['B', nE * 4]], tools: ['Foret bois 3 mm'], extra: legExtra(false),
      markers: verts.flatMap((x) => [80, D - 80].map((zz) => ({ p: [x, L.y1 - 15, zz], c: 'E' }))),
      text: [`Vissez 2 équerres E en haut de chaque montant, à 80 mm de l’avant et de l’arrière, avec 2 vis B dans le montant.`, `Posez le plateau ${plat.code} : il dépasse de ${R0(L.topD - D)} mm à l’avant et affleure à l’arrière. Centrez-le en largeur.`,
        `Vissez par-dessous à travers les équerres avec 2 vis B chacune${finById(cu.plateau).wood ? ', en utilisant les trous oblongs : le bois massif travaille' : ''}.`] });
    }
    if (plinth) {
      H('B', 4);
      st({ title: feet.inset ? 'Poser le socle en retrait' : 'Poser la plinthe', add: [plinth], explode: [0, 0, 200], hw: [['B', 4]],
        markers: [[feet.inset + 60, L.legs / 2], [W - feet.inset - 60, L.legs / 2]].map(([x, y]) => ({ p: [x, y, D - feet.inset], c: 'B', follow: 1 })),
        text: ['Réglez les vérins pour que le meuble soit de niveau.', `Fixez ${plinth.nom.toLowerCase()} ${plinth.code} ${feet.inset ? `à ${feet.inset} mm en retrait de l’avant` : 'au ras de l’avant'} avec des petites équerres et des vis B.`] });
    }
    const doors = fronts.filter((x) => x.f && x.f.kind === 'porte');
    if (doors.length) {
      const nD = doors.reduce((s, d) => s + (d.f.h > 900 ? 3 : 2), 0); H('D', nD);
      st({ title: 'Poser les portes', add: doors, explode: [0, 0, 240], hw: [['D', nD]], tools: ['Perceuse', 'Mèche Forstner 35 mm', 'Tournevis cruciforme'], extra: legExtra(false),
        markers: doors.flatMap((d) => { const f = d.f, x = f.side === 'L' ? f.x + 22 : f.x + f.w - 22; const ys = f.h > 900 ? [f.y + 100, f.y + f.h / 2, f.y + f.h - 100] : [f.y + 100, f.y + f.h - 100]; return ys.map((y) => ({ p: [x, y, D + 18], c: 'D', follow: 1 })); }),
        text: [`Sur chaque porte (${doors.map((d) => d.code).join(', ')}), percez ${doors[0].f.h > 900 ? '3' : '2'} logements Ø 35 mm à la mèche Forstner, profondeur 12 mm, centre à 22 mm du bord côté charnière, à 100 mm du haut et du bas.`,
          'Vissez les charnières D dans les logements, puis les embases sur le montant, alignées sur les charnières.', 'Clipsez les portes et réglez les vis des charnières pour un jeu régulier de 3 mm.'] });
    }
    const flaps = fronts.filter((x) => x.f && x.f.kind === 'abattant');
    if (flaps.length) {
      H('D', flaps.length * 2); H('F', flaps.length);
      st({ title: 'Poser les abattants', add: flaps, explode: [0, 0, 240], hw: [['D', flaps.length * 2], ['F', flaps.length]], tools: ['Perceuse', 'Mèche Forstner 35 mm'],
        markers: flaps.flatMap((d) => [[d.f.x + 100, d.f.y + 22], [d.f.x + d.f.w - 100, d.f.y + 22]].map(([x, y]) => ({ p: [x, y, D + 18], c: 'D', follow: 1 }))),
        text: ['Percez 2 logements Ø 35 mm sur le chant bas de chaque abattant, à 100 mm des bords.', 'Posez les charnières D, puis un compas F de chaque côté pour retenir l’abattant ouvert.'] });
    }
    const slid = fronts.filter((x) => x.f && x.f.kind === 'coulissant');
    if (slid.length) {
      const kits = new Set(slid.map((x) => x.f.c.key)).size; H('R', kits); H('B', kits * 12);
      st({ title: 'Poser les portes coulissantes', add: slid, explode: [0, 0, 160], hw: [['R', kits], ['B', kits * 12]], tools: ['Visseuse', 'Niveau à bulle', 'Mètre'],
        markers: slid.map((d) => ({ p: [d.f.x + d.f.w / 2, d.f.y + d.f.h, D + 20], c: 'R', follow: 0 })),
        text: [`Le rail court sur toute la largeur du meuble : ${slid.length} vantaux se partagent un seul rail haut et un seul rail bas.`,
          'Vissez le rail haut sous le dessus et le rail bas au ras de l’avant, bien d’aplomb l’un au-dessus de l’autre (vis B).',
          'Posez d’abord les vantaux de la voie arrière : engagez chacun dans la gorge haute, puis laissez-le retomber dans le rail bas.',
          'Posez ensuite ceux de la voie avant. Les vantaux se croisent, chacun dans sa voie.',
          'Réglez les galets pour que les recouvrements soient réguliers et que tout glisse sans forcer.'] });
    }
    const groov = fronts.filter((x) => x.f && x.f.kind === 'rainure');
    if (groov.length) {
      st({ title: 'Rainurer et glisser les panneaux', add: groov, explode: [0, 0, 120], tools: ['Défonceuse', 'Fraise à rainer 8 mm', 'Serre-joints'],
        markers: groov.filter((d) => d.f.lane === 0).map((d) => ({ p: [d.f.x + d.f.w / 2, d.f.y, D - 24], c: '', follow: 0 })),
        text: ['Tracez deux rainures de 8 mm à 14 et 28 mm du bord avant, sur le fond de la case et sous le dessus.',
          'Rainurez le fond sur 6 mm de profondeur, et le dessus sur 10 mm : ce jeu supplémentaire permet de soulever le panneau pour l’engager.',
          'Faites un essai sur une chute : le panneau doit coulisser sans jeu mais sans forcer.',
          'Engagez chaque panneau dans la rainure haute, soulevez, puis laissez-le redescendre dans la rainure basse.'] });
    }
    const drawers = fronts.filter((x) => x.f && x.f.kind === 'tiroir');
    if (drawers.length && p.systeme) {
      // les tiroirs de la gamme arrivent tout faits, coulisses comprises : rien à assembler soi-même
      st({ title: 'Monter et poser les tiroirs', add: dboxes.concat(drawers), explode: [0, 0, 280], tools: ['Tournevis cruciforme'], extra: legExtra(false),
        text: [`Montez les ${drawers.length} tiroir${drawers.length > 1 ? 's' : ''} ${p.systeme.nom} en suivant leur notice : caisson, coulisses et façade (${drawers.map((d) => d.code).join(', ')}).`,
          'Réglez les façades avec les vis de réglage pour un jeu régulier de 3 mm tout autour.'] });
    } else if (drawers.length) {
      H('G', drawers.length); H('A', drawers.length * 8); H('B', drawers.length * 4);
      st({ title: 'Monter et poser les tiroirs', add: dboxes.concat(drawers), explode: [0, 0, 280], hw: [['G', drawers.length], ['A', drawers.length * 8], ['B', drawers.length * 4]], tools: ['Foret bois 3 mm'], extra: legExtra(false),
        markers: drawers.flatMap((d) => [d.f.c.x + 2, d.f.c.x + d.f.c.w - 2].map((x) => ({ p: [x, d.f.c.y + 30, D / 2], c: 'G' }))),
        text: ['Assemblez chaque caisson de tiroir (2 côtés, arrière, fond) avec 2 vis A par angle.',
          `Vissez les coulisses G sur les montants, à 30 mm au-dessus du bas de chaque case, à 2 mm en retrait de l’avant (vis fournies).`,
          `Fixez la façade (${drawers.map((d) => d.code).join(', ')}) sur son caisson par l’intérieur avec 4 vis B, en laissant 3 mm de jeu tout autour.`] });
    }
    const crates = fronts.filter((x) => x.role === 'caisse');
    if (crates.length) {
      H('P', crates.length * 4);
      st({ title: 'Placer les caisses', add: crates, explode: [0, 0, 280], hw: [['P', crates.length * 4]], extra: legExtra(false),
        text: ['Collez 4 patins feutre P sous chaque caisse : elles glisseront sans rayer.', `Glissez les caisses ${crates.map((c) => c.code).join(', ')} dans leurs cases.`] });
    }
    if (fronts.length && h.shape !== 'none') {
      const holes = fronts.flatMap((x) => handleHoles(x.f, h, D));
      const dTxt = h.shape === 'gorge' ? ['Vissez le profil gorge sur le chant haut de chaque façade, avec les vis fournies.']
        : h.shape === 'cut' ? ['Faites usiner une prise de main de 110 × 26 mm sur le chant haut de chaque façade (service découpe), ou à la défonceuse avec une fraise demi-ronde.']
        : h.shape === 'recess' ? ['Percez un logement Ø 40 mm, profondeur 12 mm à la mèche Forstner, à 40 mm du bord côté ouverture. Collez la cuvette.']
        : [h.ent ? `Tracez les trous de chaque poignée avec un gabarit : entraxe ${h.ent} mm.` : 'Tracez le trou de chaque bouton.',
          'Portes : à 40 mm du bord côté ouverture, à mi-hauteur. Tiroirs : centré, aux deux tiers de la hauteur. Caisses : centré, à 50 mm du haut.',
          'Percez Ø 4,5 mm de part en part, sur une cale martyre pour ne pas éclater le bois, puis vissez chaque poignée (vis fournies).'];
      H('H', fronts.length);
      st({ title: 'Poser les poignées', hw: [['H', fronts.length]], tools: h.shape === 'cut' ? ['Défonceuse'] : ['Perceuse', 'Foret bois 4,5 mm', 'Gabarit de perçage'], extra: legExtra(false),
        markers: holes.map((p_) => ({ p: p_, c: 'H' })), text: dTxt });
    }
    const rods = L.cells.filter((c) => c.rod);
    if (rods.length) {
      H('T', rods.length); H('B', rods.length * 4);
      st({ title: 'Poser les tringles', hw: [['T', rods.length], ['B', rods.length * 4]], tools: ['Scie à métaux', 'Foret bois 3 mm'], extra: legExtra(false),
        markers: rods.flatMap((c) => [c.x + 6, c.x + c.w - 6].map((x) => ({ p: [x, c.y + c.h - 60, D / 2], c: 'T' }))),
        text: [`Recoupez chaque tringle T à la scie à métaux : ${rods.map((c) => dim(c.w - 4)).join(', ')}.`,
          `Vissez les supports sur les montants, à 60 mm sous le haut de la case et à ${dim(D / 2)} du fond, avec 2 vis B chacun.`, 'Posez la tringle dans ses supports, puis vérifiez le niveau.'] });
    }
    const pcs = L.details.filter((d) => d.type === 'passe_cable'), aer = L.details.filter((d) => d.type === 'aeration');
    if (pcs.length || aer.length) {
      H('J', pcs.length);
      st({ title: 'Passe-câbles et aérations', view: pcs.some((d) => d.face === 'arriere') || aer.length ? 'back' : 'front', hw: [['J', pcs.length]], tools: ['Perceuse', 'Scie cloche Ø 60 mm'].concat(aer.length ? ['Scie sauteuse'] : []), extra: legExtra(false),
        markers: pcs.map((d) => ({ p: d.face === 'plateau' ? [d.x, L.H, d.y] : [d.x, d.y, 0], c: 'J' })).concat(aer.map((d) => ({ p: [d.x, d.y, 0], c: '≡' }))),
        text: pcs.map((d) => d.face === 'plateau' ? `Plateau : percez Ø ${d.dia} mm à la scie cloche, centre à ${dim(d.x)} du bord gauche et ${dim(d.y)} du bord arrière. Emboîtez le passe-câble J.` : `Dos : percez Ø ${d.dia} mm à la scie cloche, centre à ${R0(d.x)} mm du bord gauche et ${R0(d.y)} mm du bas du meuble. Emboîtez le passe-câble J.`)
          .concat(aer.map((d) => `Aération : découpez des fentes sur ${dimx(d.w, d.h)} dans le dos, centrées à ${dim(d.x)} du bord gauche et ${dim(d.y)} du bas (perçages Ø 10 mm en ligne, ou scie sauteuse).`)) });
    }
    /* 2 — les chants, juste après la vérification : une bande se plaque pièce à plat, sur la table. Une fois
       le meuble monté, le fer ne passe plus dans les cases. L'étape s'écrit quand toutes les pièces du module
       existent, puis se range à sa place, derrière « Vérifier les pièces ». */
    parts.forEach((x) => { const c = chantOf(x, cu, p); if (c) x.chant = c; });
    const banded = parts.filter((x) => x.chant);
    if (banded.length) {
      const keys = [...new Set(banded.map((x) => x.chant.key))], panel = keys.filter((k) => k !== 'pdt');
      const groups = new Map(); banded.filter((x) => x.chant.key !== 'pdt').forEach((x) => { const g = groups.get(x.chant.lab) || []; g.push(x.code); groups.set(x.chant.lab, g); });
      const tops = banded.filter((x) => x.chant.key === 'pdt');
      const lab = { 'avant': 'chant avant', 'avant et 2 bouts': 'avant et 2 bouts', '4 côtés': 'les 4 côtés', '2 côtés': 'les 2 côtés' };
      const text = [
        panel.length ? `${panel.length > 1 ? `Le ${panel.map((k) => CHANTS[k].mat).join(' et le ')}, une fois coupés, montrent leur` : `Le ${CHANTS[panel[0]].mat}, une fois coupé, montre son`} âme d’aggloméré, brune : on la cache avec un chant thermocollant ${panel.map((k) => CHANTS[k].col).join(' ou ')} de 22 mm. Plaquez-le maintenant, pièces à plat : une fois le meuble monté, le fer ne passe plus.` : '',
        panel.length ? `À plaquer : ${[...groups].sort((a_, b_) => b_[1].length - a_[1].length).map(([l, codes]) => `${lab[l] || l} sur ${codeRuns(codes)}`).join(' ; ')}. Sur les plans de découpe, ces arêtes sont doublées d’un trait bleu-vert.` : '',
        'Coupez chaque bande 3 cm plus longue que l’arête et posez-la colle contre la tranche, en débord des deux côtés.',
        'Passez le fer à repasser sans vapeur, sur position coton, lentement et en appuyant. Lissez aussitôt avec un chiffon plié ou une cale en bois, le temps que la colle refroidisse.',
        'Une fois froid, coupez les débords au cutter, puis affleurez les bords avec un coupe-chant ou une cale à poncer grain 120 tenue en biais, sans toucher la face.',
        banded.some((x) => x.chant.lab === '4 côtés') ? 'Façades : plaquez d’abord le haut et le bas, puis les côtés. La jointure se voit alors du dessus, pas de face.' : '',
        tops.length ? `Plateau ${tops.map((x) => x.code).join(', ')} : le plan de travail stratifié a son avant déjà fini ; collez le chant de plan de travail sur les 2 bouts coupés, de la même façon.` : ''].filter(Boolean);
      const tl = ['Fer à repasser', 'Cutter', 'Cale à poncer grain 120']; T_(...tl);
      steps.splice(iVerif + 1, 0, { mod, title: mod.label + 'Plaquer les chants', show: [], news: banded.map((x) => x.code), explode: null, extra: legExtra(false), markers: [], hw: [], tools: tl, text, links: [], view: 'front', all: true });
    }
    mods.push(mod); partsAll.push(...parts);
    // une finition par matiere vraiment presente : pas de « façades » sur une bibliotheque ouverte, ni de structure sur des caissons du commerce
    const fins = new Map(); [['structure', 'structure'], ['plateau', 'plateau'], ['facades', 'façades']].forEach(([k, lab]) => { if (k === 'facades' && (p.systeme || !parts.some((x) => x.role === 'facade'))) return; if (k === 'structure' && L.caissons) return; if (k === 'plateau' && (!plat || plat.kit)) return; if (!fins.has(cu[k])) fins.set(cu[k], []); fins.get(cu[k]).push(lab); });
    st({ title: 'Finitions', tools: ['Ponceuse ou cale à poncer', 'Papier abrasif grain 180', 'Pinceau ou chiffon'], extra: legExtra(false),
      text: ['Poncez toutes les faces visibles au grain 180 dans le sens du fil, puis dépoussiérez.'].concat([...fins].map(([id, labs]) => { const f = finById(id); return f.id === 'blanc' ? `${labs.join(', ')} : mélaminé blanc déjà fini, essuyez simplement.` : f.wood ? `${labs.join(', ')} : appliquez l’huile ${f.id === 'pin' || f.id === 'bouleau' ? 'incolore' : 'teintée ' + f.nom.toLowerCase()} en 2 couches, 6 h de séchage entre les deux.` : `${labs.join(', ')} : sous-couche, puis 2 couches de peinture ${f.nom.toLowerCase()}, 4 h de séchage entre les deux.`; }))
        .concat([...new Set([...fins.keys()].map((id) => sheetKey(id)))].map((k) => ({
          // ce qu'on fait des tranches quand il n'y a pas de chant a plaquer : elles sont de la meme matiere que la face
          pin: 'Les chants du pin sont du bois massif : arrondissez-les d’un coup de cale à poncer et huilez-les avec les faces.',
          chene: 'Les chants du chêne sont du bois massif : arrondissez-les d’un coup de cale à poncer et huilez-les avec les faces.',
          bouleau: 'Les chants du contreplaqué montrent ses plis : c’est son style. Poncez-les et huilez-les avec les faces. Pour les cacher, un chant bouleau thermocollant se pose comme un chant mélaminé.',
          mdf: 'Les chants du MDF boivent la peinture : passez-y deux couches de sous-couche, poncées au grain 240, avant la peinture.' }[k])))
        .filter(Boolean) });
    H('K', 2);
    st({ title: 'Mettre en place et fixer au mur', view: 'back', hw: [['K', 2]], tools: ['Niveau à bulle', 'Perceuse', 'Foret adapté au mur 6 mm', 'Chevilles adaptées au mur'], extra: legExtra(false),
      markers: [[W * .2, L.y1 - 30, 0], [W * .8, L.y1 - 30, 0]].map((p_) => ({ p: p_, c: 'K' })),
      text: [L.raised ? `Tracez au mur la ligne du dessous du meuble à ${dim(num(z.D))} du sol, au niveau.` : `Placez le meuble et vérifiez le niveau${hidden ? ' : réglez les vérins' : ''}.`, 'Vissez 2 fixations anti-basculement K en haut du dos, à 20 % et 80 % de la largeur, puis fixez-les au mur avec des chevilles adaptées (placo, brique ou béton).',
        feet.hidden && robotWanted() ? 'Attention : avec des pieds cachés, le robot aspirateur ne passera plus sous le meuble.' : ''].filter(Boolean) });
  });
  // la derniere etape d'un meuble en plusieurs modules : elle n'avait pas de liens, et la notice comme le
  // PDF plantaient en l'affichant
  if (multi) steps.push({ mod: null, title: 'Assembler les modules', show: [], news: [], markers: [], hw: [], tools: [], extra: [], links: [], explode: null, view: 'front', all: true, text: ['Placez les modules à leur emplacement, dans l’ordre des zones dessinées sur la photo.', 'Contrôlez l’alignement des façades et des plateaux, puis serrez les fixations murales.'] });
  return { steps, parts: partsAll, mods, hw: hwTot, tools: [...tools] };
}

/* ================= results: list, tabs, customisation ================= */
function currentProp() { return S.active >= 0 ? S.result[S.active] : null; }
const eur = (n) => (Math.round((+n || 0) * 100) / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: (+n % 1) ? 2 : 0 });
function shopUrl(enseigne, q) {
  // Straight to the shop's own site: its search page, already filled with the article. (A real product page replaces
  // this link whenever api/products finds one.) Sizes like "250 x 60" are dropped: shop searches choke on them.
  const e = (enseigne || '').toLowerCase();
  // « 60 × 40 × 64 cm » s'ecrit « 60x40x64 » dans les noms d'articles IKEA : c'est ainsi que leur recherche le retrouve
  const words = String(q || '').replace(/\b(IKEA|Leroy Merlin|Castorama|But)\s+/gi, '').replace(/(\d)\s*[x×]\s*(?=\d)/g, '$1x').replace(/\s+/g, ' ').trim();
  const plain = encodeURIComponent(words.replace(/\b\d{2,}x\d{2,}(?:x\d{2,})?\s*(?:cm|mm)?(?=\s|$)/gi, ' ').replace(/\s+/g, ' ').trim() || words);
  if (e.includes('ikea')) return 'https://www.ikea.com/fr/fr/search/?q=' + encodeURIComponent(words.replace(/\s*cm\b/gi, ''));
  if (e.includes('leroy')) return 'https://www.leroymerlin.fr/search?q=' + plain;
  if (e.includes('casto')) return 'https://www.castorama.fr/search?term=' + plain;
  if (/^but\b/.test(e)) return 'https://www.but.fr/Common/Search/SearchProductsList?KeyWords=' + plain;
  return 'https://www.google.com/search?q=' + encodeURIComponent(`${enseigne || ''} ${words}`.trim());
}
function hwName(c, cu) { if (c === 'H') { const h = handleById(cu.poignee); return `Poignée ${h.nom}, ${hfinById(cu.hfin).nom.toLowerCase()}`; } if (c === 'I') return `Pied ${feetById(cu.pieds).nom.toLowerCase()}`; return (HW[c] || {}).nom || c; }
/* Materials bought by the sheet or by the board: estimated from the parts of the notice, so they follow the plan and the finishes */
const SHEETS = {
  pin: { nom: 'Panneau pin lamellé-collé 18 mm, 250 × 60 cm', rech: 'panneau pin lamellé collé 18 mm 250 x 60', L: 2500, l: 600, prix: 42.9 },
  chene: { nom: 'Panneau chêne lamellé-collé 18 mm, 250 × 60 cm', rech: 'panneau chêne lamellé collé 18 mm', L: 2500, l: 600, prix: 119 },
  noyer: { nom: 'Panneau plaqué noyer 19 mm, 250 × 122 cm', rech: 'panneau plaqué noyer 19 mm', L: 2500, l: 1220, prix: 169 },
  bouleau: { nom: 'Contreplaqué bouleau 18 mm, 250 × 125 cm', rech: 'contreplaqué bouleau 18 mm', L: 2500, l: 1250, prix: 89 },
  blanc: { nom: 'Panneau mélaminé blanc 18 mm, 250 × 122 cm', rech: 'panneau mélaminé blanc 18 mm 250 x 122', L: 2500, l: 1220, prix: 39 },
  mdf: { nom: 'Panneau MDF 19 mm à peindre, 250 × 122 cm', rech: 'panneau mdf 19 mm 250 x 122', L: 2500, l: 1220, prix: 45 },
  ply12: { nom: 'Contreplaqué peuplier 12 mm, 250 × 122 cm', rech: 'contreplaqué peuplier 12 mm', L: 2500, l: 1220, prix: 39 },
  ply5: { nom: 'Contreplaqué peuplier 5 mm, 250 × 122 cm', rech: 'contreplaqué peuplier 5 mm', L: 2500, l: 1220, prix: 19 },
};
const sheetKey = (finId) => ({ pin: 'pin', chene_clair: 'chene', chene: 'chene', chene_fume: 'chene', teck: 'noyer', noyer: 'noyer', bouleau: 'bouleau', blanc: 'blanc' }[finId] || 'mdf');
function boardFor(finId, th) {
  const k = sheetKey(finId);
  if (k === 'pin') return th <= 20 ? SHEETS.pin : { nom: 'Plan de travail pin massif 28 mm, 250 × 65 cm', rech: 'plan de travail pin massif 28 mm', L: 2500, l: 650, prix: 79 };
  if (k === 'chene') return th <= 28 ? { nom: 'Plan de travail chêne massif 26 mm, 250 × 65 cm', rech: 'plan de travail chêne massif 26 mm 250 x 65', L: 2500, l: 650, prix: 99 }
    : { nom: 'Plan de travail chêne lamellé 38 mm, 300 × 65 cm', rech: 'plan de travail chêne lamellé 38 mm 300 x 65', L: 3000, l: 650, prix: 329 };
  if (k === 'noyer') return { nom: 'Plan de travail noyer massif 38 mm, 300 × 65 cm', rech: 'plan de travail noyer massif', L: 3000, l: 650, prix: 389 };
  if (k === 'bouleau') return SHEETS.bouleau;
  if (k === 'blanc') return th <= 20 ? SHEETS.blanc : { nom: 'Plan de travail stratifié blanc 38 mm, 300 × 65 cm', rech: 'plan de travail stratifié blanc 38 mm', L: 3000, l: 650, prix: 69 };
  return th <= 20 ? SHEETS.mdf : { nom: 'Panneau MDF 30 mm à peindre, 250 × 122 cm', rech: 'panneau mdf 30 mm', L: 2500, l: 1220, prix: 79 };
}
const isSheet = (b) => Object.values(SHEETS).includes(b);
/* ================= les chants =================
   Un panneau d'aggloméré mélaminé ou plaqué, une fois coupé, montre son âme : des copeaux bruns, pas le
   blanc ni le noyer de la face. Il faut la cacher avec la bande assortie, un chant thermocollant posé au fer
   à repasser. Le bois massif (pin et chêne lamellé-collé), le MDF peint et le contreplaqué n'en ont pas
   besoin : leur tranche est de la même matière que la face, on la ponce, on l'huile ou on la peint avec. */
const CHANTS = {
  blanc: { nom: 'Chant thermocollant mélaminé blanc 22 mm, rouleau 5 m', rech: 'chant thermocollant blanc 22 mm', roll: 5000, prix: 5, mat: 'mélaminé blanc', col: 'blanc' },
  noyer: { nom: 'Chant thermocollant plaqué noyer 22 mm, rouleau 5 m', rech: 'chant thermocollant noyer 22 mm', roll: 5000, prix: 9, mat: 'plaqué noyer', col: 'noyer' },
  pdt: { nom: 'Chant de plan de travail stratifié blanc 45 mm, 3 m', rech: 'chant plan de travail blanc thermocollant', roll: 3000, prix: 9, mat: 'plan de travail stratifié', col: 'blanc' } };
const CHANT_OVER = 30;  // une bande se coupe 3 cm plus longue que l'arête : elle déborde des deux côtés, on l'affleure après
/* Les arêtes à plaquer d'une pièce, en longueurs et en côtés du panneau (L : le grand côté, l : le petit),
   pour les compter en mètres et les marquer sur le plan de découpe. Seules les arêtes qui se voient : l'avant
   d'un côté ou d'une étagère, les bouts du fond et du plateau qui affleurent sur les côtés, le tour d'une
   façade. L'arrière contre le mur, le dessus caché par le plateau, rien. */
function chantOf(part, cu, p) {
  const [, , , w, h, d] = part.box;
  const on = (e, other) => (e >= other ? 'L' : 'l');
  const mk = (key, edges, lab) => { const ch = CHANTS[key]; if (!ch) return null; const L = Math.min(2, edges.filter(([, s]) => s === 'L').length); return { key, mm: edges.map(([e]) => Math.round(e)), L, l: Math.min(2, edges.length - L), lab }; };
  if (part.role === 'struct') {
    if (part.bought || (part.o && part.o.kind === 'drawer')) return null;
    const k = sheetKey(cu.structure), e = Math.max(w, h);
    if (part.nom === 'Fond') return mk(k, [[e, on(e, d)], [d, on(d, e)], [d, on(d, e)]], 'avant et 2 bouts');
    return mk(k, [[e, on(e, d)]], 'avant');
  }
  if (part.role === 'facade') {
    if (p.systeme) return null;
    const k = sheetKey(cu.facades);
    if (part.f && part.f.kind === 'rainure') return mk(k, [[h, on(h, w)], [h, on(h, w)]], '2 côtés');
    return mk(k, [[w, on(w, h)], [w, on(w, h)], [h, on(h, w)], [h, on(h, w)]], '4 côtés');
  }
  if (part.role === 'plateau' && !part.kit) {
    const b = boardFor(cu.plateau, h);
    if (isSheet(b)) return mk(sheetKey(cu.plateau), [[w, on(w, d)], [d, on(d, w)], [d, on(d, w)]], 'avant et 2 bouts');
    if (/stratifié/.test(b.nom)) return mk('pdt', [[d, on(d, w)], [d, on(d, w)]], '2 bouts');
  }
  return null;
}
// Une suite de repères, resserrée : « 2 à 14, 16 » plutôt que treize numéros à la file. « 1-2 », « 1-3 »… gardent leur module.
function codeRuns(codes) {
  const out = []; let run = [];
  const split = (c) => { const m = /^(.*?)(\d+)$/.exec(c); return m ? [m[1], +m[2]] : [c, NaN]; };
  const flush = () => { if (!run.length) return; out.push(run.length > 2 ? `${run[0]} à ${run[run.length - 1]}` : run.join(', ')); run = []; };
  codes.forEach((c) => { const [pre, n] = split(c), last = run.length ? split(run[run.length - 1]) : null; if (last && last[0] === pre && last[1] + 1 === n) run.push(c); else { flush(); run.push(c); } });
  flush(); return out.join(', ');
}
// Les mètres de chant d'une notice, par bande à acheter, débords compris.
function chantTotals(N) {
  const by = new Map();
  N.parts.forEach((x) => { if (!x.chant) return; const g = by.get(x.chant.key) || { ch: CHANTS[x.chant.key], mm: 0, codes: [] }; g.mm += x.chant.mm.reduce((a, e) => a + e + CHANT_OVER, 0); g.codes.push(x.code); by.set(x.chant.key, g); });
  return [...by.values()];
}
const faceArea = (b) => { const d = [b[3], b[4], b[5]].sort((x, y) => y - x); return d[0] * d[1] / 1e6; };
function materialLines(p, cu, N, mg) {
  const out = [], by = (role) => N.parts.filter((x) => x.role === role);
  const fronts = by('facade');
  // Les façades d'une gamme du commerce s'achètent toutes faites, pas en panneau à découper.
  if (fronts.length && p.systeme) {
    const m2 = fronts.reduce((a, x) => a + faceArea(x.box), 0);
    out.push({ qte: fronts.length, article: `Façades ${p.systeme.nom} (portes et tiroirs)`, enseigne: p.systeme.shop, recherche: p.systeme.fq || `${p.systeme.nom.replace(/^(IKEA|Castorama|Leroy Merlin)\s+/, '')} porte`, detail: 'aux tailles des caissons, à recouper si besoin', prix: Math.max(fronts.length * 15, m2 * p.systeme.front) });
  }
  /* Le nombre de panneaux vient du calepinage, pas d'une surface majorée de 20 % : c'est le seul chiffre
     qui tienne à la caisse. Une estimation à la surface annonce deux panneaux là où les pièces, posées
     pour de vrai, en demandent trois — et on repart du magasin avec une pièce en moins. */
  cutPlans(p, cu, N).forEach((g) => {
    const q = Math.max(1, g.boards.filter((b) => !b.over).length);
    const m2 = g.pieces.reduce((a, x) => a + x.L * x.l / 1e6, 0);
    out.push({ qte: q, article: g.sheet.nom, enseigne: mg, recherche: g.sheet.rech, prix: q * g.sheet.prix,
      detail: `${g.what.toLowerCase()} · ${m2.toFixed(2).replace('.', ',')} m² de pièces, calepinées sur ${q} panneau${q > 1 ? 'x' : ''}` });
  });
  const tops = new Map();
  /* Un bureau en kit : un plateau vendu à sa longueur, posé tel quel. Pas de plan de travail à recouper. */
  by('plateau').filter((x) => x.kit).forEach((x) => { const [, , , , , d] = x.box, f = finById(cu.plateau), Lc = Math.round(x.kit / 10), Dc = Math.round(d / 10);
    out.push({ qte: 1, article: `Plateau de bureau ${f.wood ? 'aspect ' + f.nom.toLowerCase() : f.nom.toLowerCase()} ${Lc} × ${Dc} cm, prêt à poser`, enseigne: p.systeme ? p.systeme.shop : mg, recherche: `plateau bureau ${Lc}x${Dc}`, need: `${Lc} cm`, detail: 'longueur du commerce, sans découpe', prix: Math.round(x.kit * (f.wood ? .08 : .03)) }); });
  by('plateau').forEach((x) => { if (x.kit) return; const [, , , w, th, d] = x.box, b = boardFor(cu.plateau, th); if (isSheet(b)) return;
    const strips = Math.max(1, Math.floor(b.l / Math.max(1, d))), pieces = Math.ceil(w / b.L) * Math.max(1, Math.ceil(d / b.l));
    const g = tops.get(b.nom) || { b, n: 0, cuts: [] }; g.n += Math.ceil(pieces / strips); g.cuts.push(dimx(w, d)); tops.set(b.nom, g); });
  tops.forEach(({ b, ...g }) => out.push({ qte: g.n, article: b.nom, enseigne: mg, recherche: b.rech, detail: `plateau recoupé à ${g.cuts.join(', ')}`, prix: g.n * b.prix }));
  /* Le chant assorti : sans lui, chaque coupe d'un panneau mélaminé ou plaqué laisse voir l'aggloméré.
     Compté arête par arête, débords compris, et vendu au rouleau. */
  chantTotals(N).forEach((g) => { const q = Math.max(1, Math.ceil(g.mm / g.ch.roll));
    out.push({ qte: q, article: g.ch.nom, enseigne: mg, recherche: g.ch.rech, prix: q * g.ch.prix,
      detail: `${(g.mm / 1000).toFixed(1).replace('.', ',')} m d’arêtes à plaquer sur ${g.codes.length} pièce${g.codes.length > 1 ? 's' : ''}, au fer à repasser` }); });
  const crates = by('caisse').length;
  if (crates) out.push({ qte: crates, article: 'Caisse en bois de pin, type caisse à vin', enseigne: mg, recherche: 'caisse bois pin rangement', detail: 'si vous n’en avez pas déjà', prix: crates * 12 });
  const saw = S.tools.has('Scie circulaire') || S.tools.has('Scie sauteuse');
  const struct = by('struct').filter((x) => !x.bought), boxes = p.systeme ? [] : by('tiroirbox'), backs = by('dos');
  const inB = by('struct').filter((x) => x.bought), sysN = p.systeme ? p.systeme.nom.replace(/\s+caisson.*$/i, '') : '', sysQ = sysN.replace(/^(IKEA|Castorama|Leroy Merlin)\s+/, '');
  const inS = inB.filter((x) => x.o.kind === 'shelf').length, inD = inB.length - inS;
  if (inS) out.push({ qte: inS, article: `Tablette ${sysN}`, enseigne: p.systeme.shop, recherche: `${sysQ} tablette`, detail: 'aménagement intérieur, à la largeur des caissons', prix: inS * 10 });
  if (inD) out.push({ qte: inD, article: `Tiroir intérieur ${sysN}`, enseigne: p.systeme.shop, recherche: `${sysQ} tiroir intérieur`, detail: 'derrière les portes, coulisses comprises', prix: inD * 30 });
  // un tiroir de la gamme s'achète tout fait, avec ses coulisses, à la largeur du caisson
  if (p.systeme && by('tiroirbox').length) { const n = by('tiroirbox').length, nm = p.systeme.nom.replace(/^(IKEA|Castorama|Leroy Merlin)\s+/, '').replace(/\s+caisson.*$/i, '');
    out.push({ qte: n, article: `Tiroir ${p.systeme.nom.replace(/\s+caisson.*$/i, '')} complet, coulisses comprises`, enseigne: p.systeme.shop, recherche: `${nm} tiroir`, detail: 'à la largeur des caissons', prix: n * 25 }); }
  const cuts = struct.length + fronts.length * (p.systeme ? 0 : 1) + boxes.length * 4 + backs.length + by('plateau').filter((x) => !x.kit).length;
  if ((struct.length || (fronts.length && !p.systeme)) && (!saw || S.level === 'debutant')) out.push({ qte: 1, article: `Découpe des panneaux en magasin (≈ ${cuts} coupes)`, enseigne: mg, recherche: 'service découpe bois', detail: 'tarif indicatif, selon le magasin', prix: cuts });
  return out;
}
/* ================= les plans de découpe =================
   La liste des pièces ne suffit pas pour aller en magasin : il faut savoir comment elles tombent dans le
   panneau. Sans ça on en achète un de trop, ou bien la dernière pièce ne rentre plus. Le calepinage range
   les pièces en bandes dans le sens de la longueur du panneau, en comptant le trait de scie entre deux
   coupes, et rend un plan par panneau à acheter — celui qu'on montre au comptoir du service découpe. */
const KERF = 4;        // le trait d'une lame, en mm : il part en sciure à chaque coupe et il faut le compter
// La face d'une pièce, c'est ses deux plus grandes cotes ; la troisième est son épaisseur.
function facePiece(part, nom) {
  const [, , , w, h, d] = part.box, s = [w, h, d].slice().sort((a, b) => b - a);
  return { code: part.code, nom: nom || part.nom, L: Math.round(s[0]), l: Math.round(s[1]), th: Math.round(s[2]), ch: part.chant && part.chant.key !== 'pdt' ? { L: part.chant.L, l: part.chant.l } : null };
}
// Un caisson de tiroir, c'est cinq panneaux à découper, pas un bloc.
function drawerPanels(part) {
  const [, , , w, h, d] = part.box, t = 12, i = part.code;
  return [
    { code: i + 'a', nom: `${part.nom.replace(/ \(.*\)$/, '')} · fond`, L: Math.round(w), l: Math.round(d), th: t },
    { code: i + 'b', nom: `${part.nom.replace(/ \(.*\)$/, '')} · côté gauche`, L: Math.round(d), l: Math.round(h), th: t },
    { code: i + 'c', nom: `${part.nom.replace(/ \(.*\)$/, '')} · côté droit`, L: Math.round(d), l: Math.round(h), th: t },
    { code: i + 'd', nom: `${part.nom.replace(/ \(.*\)$/, '')} · avant`, L: Math.round(w), l: Math.round(h), th: t },
    { code: i + 'e', nom: `${part.nom.replace(/ \(.*\)$/, '')} · arrière`, L: Math.round(w), l: Math.round(h), th: t },
  ];
}
function nestPieces(list, SH) {
  const W = SH.L, H = SH.l, boards = [];
  // les pièces les plus larges d'abord : une grande pièce placée en dernier ne trouve plus de place
  const items = list.slice().sort((a, b) => (b.l - a.l) || (b.L - a.L));
  for (const it of items) {
    // Le fil du bois court dans la longueur du panneau : on ne tourne une pièce que si elle ne rentre pas
    // autrement, et le plan le signale, parce que le fil se verra en travers.
    const tries = [[it.L, it.l, false], [it.l, it.L, true]].filter(([a, b]) => a <= W && b <= H);
    if (!tries.length) { boards.push({ over: true, pieces: [{ ...it, x: 0, y: 0, w: it.L, h: it.l, rot: false, over: true }], shelves: [], used: 0 }); continue; }
    let done = false;
    for (const b of boards) {
      if (b.over) continue;
      for (const [w, h, rot] of tries) {                               // dans une bande déjà ouverte
        const sh = b.shelves.find((s) => s.h >= h && W - s.x - (s.x ? KERF : 0) >= w);
        if (sh) { const x = sh.x + (sh.x ? KERF : 0); b.pieces.push({ ...it, x, y: sh.y, w, h, rot }); sh.x = x + w; done = true; break; }
      }
      if (done) break;
      for (const [w, h, rot] of tries) {                               // sinon, une bande de plus
        const y = b.used + (b.used ? KERF : 0);
        if (y + h <= H) { b.shelves.push({ y, h, x: w }); b.used = y + h; b.pieces.push({ ...it, x: 0, y, w, h, rot }); done = true; break; }
      }
      if (done) break;
    }
    if (!done) {                                                        // sinon, un panneau de plus
      const [w, h, rot] = tries[0];
      boards.push({ shelves: [{ y: 0, h, x: w }], used: h, pieces: [{ ...it, x: 0, y: 0, w, h, rot }] });
    }
  }
  return boards;
}
/* Une piece plus grande que le panneau vendu — le fond d'un meuble de 2,80 m, le cote d'un bureau de
   64 cm de fond dans un pin de 60 cm de large — se compose de bandes collees chant contre chant. Avant,
   elle partait sur un panneau a part que la liste de courses ne comptait pas : on repartait du magasin
   avec une piece en moins. */
function fitPieces(list, SH) {
  return list.flatMap((it) => {
    if ((it.L <= SH.L && it.l <= SH.l) || (it.l <= SH.L && it.L <= SH.l)) return [it];
    const nL = Math.ceil(it.L / SH.L), nl = Math.ceil(it.l / SH.l), n = nL * nl, out = [];
    for (let a = 0; a < nL; a++) for (let b = 0; b < nl; b++) {
      const k = a * nl + b + 1;
      out.push({ ...it, code: `${it.code}.${k}`, nom: `${it.nom} (${k}/${n}, à coller)`, L: Math.ceil(it.L / nL), l: Math.ceil(it.l / nl), joint: true });
    }
    return out;
  });
}
function cutPlans(p, cu, N) {
  /* Toutes les pieces taillees dans le meme panneau sont calepinees ensemble : la structure et les facades
     d'un meme pin partagent leurs chutes. Separees, elles faisaient deux lignes « panneau pin » dans la
     liste de courses — et souvent un panneau de trop. */
  const by = (role) => N.parts.filter((x) => x.role === role), bucket = new Map();
  const grp = (sheet, what, pieces) => { if (!sheet || !pieces.length) return; const g = bucket.get(sheet.nom) || { sheet, whats: [], raw: [] }; g.whats.push(what); g.raw.push(...pieces); bucket.set(sheet.nom, g); };
  /* Un tiroir cache, c'est cinq panneaux, pas un bloc : sans ca, un dressing a neuf tiroirs caches
     annoncait neuf pieces a decouper la ou il en faut quarante-cinq. */
  const struct = by('struct').filter((x) => !x.bought), hidden = struct.filter((x) => x.o && x.o.kind === 'drawer');
  grp(SHEETS[sheetKey(cu.structure)], 'Structure', struct.filter((x) => !hidden.includes(x)).map((x) => facePiece(x)));
  if (hidden.length) grp(SHEETS.ply12, 'Tiroirs cachés', hidden.flatMap(drawerPanels));
  if (!p.systeme) grp(SHEETS[sheetKey(cu.facades)], 'Façades', by('facade').map((x) => facePiece(x)));
  grp(SHEETS.ply5, 'Dos', by('dos').map((x) => facePiece(x)));
  const boxes = p.systeme ? [] : by('tiroirbox'); if (boxes.length) grp(SHEETS.ply12, 'Caissons de tiroir', boxes.flatMap(drawerPanels));
  // un plateau de 18 mm se taille dans le meme panneau que la structure : il partage ses chutes
  by('plateau').forEach((x) => { if (x.kit) return; const b = boardFor(cu.plateau, x.box[4]); if (isSheet(b)) grp(b, 'Plateau', [facePiece(x)]); });
  return [...bucket.values()].map((g) => {
    const ps = fitPieces(g.raw, g.sheet), w = g.whats;
    const what = w.length > 1 ? `${w.slice(0, -1).join(', ')} et ${w[w.length - 1].toLowerCase()}` : w[0];
    return { sheet: g.sheet, what, boards: nestPieces(ps, g.sheet), pieces: ps };
  });
}
// Le plan d'un panneau : le panneau à l'échelle, les pièces dedans avec leur repère, les chutes en clair.
/* Les arêtes plaquées d'une pièce posée dans le panneau, en segments : un second trait, en retrait du bord,
   le long de chaque arête à plaquer. Ses grands côtés courent dans le sens de la longueur du panneau, sauf
   quand la pièce est tournée. Un chant sur un côté va en bas (ou à gauche), deux chants sur les deux. */
function chantSegs(pc, x, y, w, h, ins) {
  const ch = pc.ch; if (!ch || w <= 0 || h <= 0) return [];
  const k = Math.min(ins, w / 6, h / 6), hz = pc.rot ? ch.l : ch.L, vt = pc.rot ? ch.L : ch.l, out = [];
  if (hz >= 1) out.push([x + k, y + h - k, x + w - k, y + h - k]);
  if (hz >= 2) out.push([x + k, y + k, x + w - k, y + k]);
  if (vt >= 1) out.push([x + k, y + k, x + k, y + h - k]);
  if (vt >= 2) out.push([x + w - k, y + k, x + w - k, y + h - k]);
  return out;
}
function cutSVG(board, SH) {
  const W = SH.L, H = SH.l, U = 1000 / W, M = 2;
  const w = W * U, h = H * U, out = [];
  out.push(`<rect x="0" y="0" width="${w.toFixed(1)}" height="${h.toFixed(1)}" class="sheet"/>`);
  board.pieces.forEach((pc) => {
    const x = pc.x * U, y = pc.y * U, pw = pc.w * U, ph = pc.h * U;
    out.push(`<rect x="${(x + M).toFixed(1)}" y="${(y + M).toFixed(1)}" width="${Math.max(0, pw - 2 * M).toFixed(1)}" height="${Math.max(0, ph - 2 * M).toFixed(1)}" class="pc${pc.rot ? ' rot' : ''}"/>`);
    // les arêtes à plaquer d'un chant : un trait épais, comme sur une fiche de débit d'atelier
    chantSegs(pc, x + M, y + M, pw - 2 * M, ph - 2 * M, 12).forEach(([x1, y1, x2, y2]) => out.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="edge"/>`));
    /* Le repere et les cotes d'une piece restent dans la piece : ils courent le long de son grand cote (une
       piece haute et etroite les porte a la verticale), et ce qui n'y tient pas n'est pas ecrit, plutot que
       de deborder sur la voisine. */
    const cx = x + pw / 2, cy = y + ph / 2, along = Math.max(pw, ph), across = Math.min(pw, ph), vert = ph > pw * 1.15;
    const dims = `${unum(pc.rot ? pc.l : pc.L)} × ${unum(pc.rot ? pc.L : pc.l)}`;
    const codeW = pc.code.length * 16 + 8, codeS = pc.code.length * 10 + 6, dimW = dims.length * 10.4 + 8, t = [];
    if (across > 34 && along > codeW) {
      const two = across > 58 && along > dimW;
      t.push(`<text x="0" y="${two ? -2 : 9}" class="pcode">${escH(pc.code)}</text>`);
      if (two) t.push(`<text x="0" y="24" class="pdim">${escH(dims)}</text>`);
    } else if (across > 16 && along > codeS) t.push(`<text x="0" y="6" class="pcode sm">${escH(pc.code)}</text>`);
    if (t.length) out.push(`<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})${vert ? ' rotate(-90)' : ''}">${t.join('')}</g>`);
  });
  return `<svg class="cut" viewBox="-4 -4 ${(w + 8).toFixed(1)} ${(h + 8).toFixed(1)}" role="img" aria-label="Plan de découpe du panneau ${escH(SH.nom)}">${out.join('')}</svg>`;
}
function linesFor(i) {
  const p = S.result[i], cu = S.custom[i]; if (!p || !cu) return [];
  const mg = p.magasin || 'Leroy Merlin';
  const out = p.liste.filter((it) => !(p.edited && it.detail === 'caisson du commerce'))
    .map((it) => ({ qte: it.qte, article: it.article || '', enseigne: it.enseigne || '', recherche: it.recherche || it.article || '', detail: it.detail || '', prix: num(it.prix) }));
  if (p.edited) out.push(...caissonLines(p));
  const N = noticeFor(p, cu), h = handleById(cu.poignee), feet = feetById(cu.pieds);
  out.push(...materialLines(p, cu, N, mg));
  if (N.hw.H && h.prix > 0) out.push({ qte: N.hw.H, article: hwName('H', cu), enseigne: mg, recherche: `poignée meuble ${h.nom} ${hfinById(cu.hfin).nom}`, detail: 'votre choix, repère H', prix: N.hw.H * h.prix });
  /* Un pied de meuble, de la bonne hauteur : chercher « pied meuble fuseau bois » remontait aussi des pieds de
     table de 70 cm. La hauteur part a l'API (« need ») pour verifier la fiche, mais pas dans la recherche du
     site, qui renverrait trop peu de resultats. */
  const legH = Math.max(0, ...p.modules.map((m) => num(m.pieds_mm)));
  if (N.hw.I) out.push({ qte: N.hw.I, article: hwName('I', cu) + (legH && feet.id !== 'roulettes' ? `, ${dim(legH)} de haut` : ''), enseigne: mg, recherche: FEET_Q[feet.id] || `pied de meuble ${feet.nom}`,
    need: legH && feet.id !== 'roulettes' ? `${legH} mm` : '', detail: 'votre choix, repère I', prix: N.hw.I * feet.prix });
  if (feet.hidden && N.parts.some((x) => x.role === 'plinthe')) out.push({ qte: 1, article: 'Tablette bois 18 mm pour la plinthe', enseigne: mg, recherche: 'tablette bois 18 mm 250 x 20', detail: 'découpe en magasin', prix: 15 });
  // des coulisses de la longueur du tiroir : la profondeur du meuble moins le dos et un jeu, par pas de 50 mm
  const slide = clamp(Math.floor((Math.min(...p.modules.map((m) => num(m.profondeur_mm) || 400)) - 40) / 50) * 50, 250, 600);
  Object.keys(HW).forEach((c) => { const q = N.hw[c]; if (!q) return; const it = HW[c]; const packs = Math.ceil(q / it.pack);
    const g = c === 'G';
    out.push({ qte: packs, article: g ? `Coulisses de tiroir à billes ${slide} mm (paire)` : `${it.nom}, ${it.unit}`, enseigne: mg, recherche: it.rech, need: g ? `${slide} mm` : '', detail: `repère ${c} · ${q} nécessaire${q > 1 ? 's' : ''}`, prix: packs * it.pp }); });
  const allCais = p.modules.every((m) => m.fabrication === 'caissons');
  const used = new Map(); [['structure', 'structure'], ['plateau', 'plateau'], ['facades', 'façades']].forEach(([k, lab]) => {
    if (k === 'structure' && allCais) return; if (k === 'facades' && p.systeme) return; if (k === 'plateau' && !N.parts.some((x) => x.role === 'plateau' && !x.kit)) return; if (k === 'facades' && !N.parts.some((x) => x.role === 'facade')) return;
    const id = cu[k]; if (id === 'blanc') return; if (!used.has(id)) used.set(id, []); used.get(id).push(lab); });
  // le pin et le bouleau prennent la meme huile incolore : un seul pot, pas deux lignes identiques
  const pots = new Map();
  used.forEach((labs, id) => {
    const f = finById(id), clear = f.id === 'pin' || f.id === 'bouleau';
    const line = f.wood
      ? { qte: 1, article: `Huile ${clear ? 'incolore' : 'teintée ' + f.nom.toLowerCase()} pour bois, 0,5 L`, enseigne: mg, recherche: `huile bois ${clear ? 'incolore' : 'teintée ' + f.nom}`, detail: labs.join(', '), prix: 22 }
      : { qte: 1, article: `Peinture spéciale meuble ${f.nom.toLowerCase()}, 0,5 L`, enseigne: mg, recherche: `peinture meuble ${f.nom}`, detail: labs.join(', '), prix: 25 };
    const had = pots.get(line.article);
    if (had) had.detail += ', ' + line.detail; else { pots.set(line.article, line); out.push(line); }
  });
  return out;
}
// Pictogrammes des cotes : une ligne de cote horizontale, la même verticale, et un volume en perspective.
// Dessinés au trait, de la même famille que le dessin coté plus bas sur la page.
const ICO = (d) => `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const DIM_ICO = {
  w: ICO('<path d="M3 6v12M21 6v12M5 12h14"/><path d="M8 9l-3 3 3 3M16 9l3 3-3 3"/>'),
  h: ICO('<path d="M6 3h12M6 21h12M12 5v14"/><path d="M9 8l3-3 3 3M9 16l3 3 3-3"/>'),
  d: ICO('<path d="M4 8.5v9l8 3.5 8-3.5v-9L12 5z"/><path d="M4 8.5l8 3.5 8-3.5M12 12v9"/>'),
};
function renderTabs() {
  const tabs = $('#propTabs');
  if (!tabs.children.length) VARIANTS.forEach((v, i) => { const b = document.createElement('button'); b.type = 'button'; b.onclick = () => { if (S.result[i] && S.active !== i) { S.active = i; E.framed = false; S.nstep = 0; S.selCell = null; $('#cellSheet').hidden = true; E.revealNext = .6; renderResult(); } }; tabs.appendChild(b); });
  tabs.style.setProperty('--ti', Math.max(0, S.active));   // la pastille glisse sous la version choisie
  [...tabs.children].forEach((b, i) => {
    const ready = !!S.result[i]; b.disabled = !ready; b.setAttribute('aria-pressed', String(i === S.active));
    b.innerHTML = '<span></span><b></b>'; b.querySelector('span').textContent = VARIANTS[i].nom;
    const t = ready ? totalOf(i) : 0; b.querySelector('b').textContent = ready ? eur(t) : '—';
    const B = S.budget, over = !!(ready && B && t > B + .01); b.classList.toggle('over', over); b.classList.toggle('fit', !!(ready && B && !over));
    b.setAttribute('aria-label', `${VARIANTS[i].nom}, ${ready ? eur(t) : 'indisponible'}${ready && B ? (over ? ', au-dessus du budget' : ', dans le budget') : ''}`);
  });
}
/* Les cotes de la page : les trois tuiles et le dessin cote. A part, parce qu'on les rejoue pendant qu'on
   tire une fleche — une cote qui ne bouge qu'au relacher, c'est une cote qu'on ne voit pas changer. */
function renderDims(p) {
  const Ls = p.modules.map((m, mi) => layoutModule(m, zoneFor(m, mi)));
  const wTot = Ls.reduce((a, L) => a + L.W, 0), hMax = Math.max(...Ls.map((L) => L.H)), dMax = Math.max(...Ls.map((L) => L.D));
  $('#pDims').innerHTML = [['Largeur', wTot, DIM_ICO.w], ['Hauteur', hMax, DIM_ICO.h], ['Profondeur', dMax, DIM_ICO.d]]
    .map(([k, v, ico]) => `<div><span class="dlab">${k}${ico}</span><b>${unum(v)}<i>${UNIT}</i></b></div>`).join('');
  $('#pElev').innerHTML = elevationSVG(p);
  return { Ls, wTot, hMax, dMax };
}
/* Pendant le geste : les cotes de la page et le prix suivent le doigt. Le prix se recalcule pour de vrai
   (calepinage compris), mais pas plus de sept fois par seconde : au-dela, l'oeil ne voit pas la difference
   et le telephone, si. */
let liveT = 0, liveQ = 0;
function liveNumbers() {
  const now = performance.now();
  if (now - liveT < 140) { if (!liveQ) liveQ = setTimeout(() => { liveQ = 0; liveNumbers(); }, 150); return; }
  liveT = now;
  const p = currentProp(); if (!p) return;
  renderDims(p);
  try {
    const tot = linesFor(S.active).reduce((a, l) => a + priceOf(l), 0);
    cancelAnimationFrame(priceAnim); priceAnim = 0; S.shownPrice = tot; S.priceTarget = tot;
    $('#pPrice').textContent = '≈ ' + eur(tot); $('#pPrice2').textContent = '≈ ' + eur(tot);
    const bp = $('#barPrice b'); if (bp) bp.textContent = '≈ ' + eur(tot);
    const tb = $('#propTabs').children[S.active]; if (tb && tb.querySelector('b')) tb.querySelector('b').textContent = eur(tot);
    renderBudget(tot, true);
  } catch {}
}
/* La cote dessinee sur le meuble pendant qu'on tire : une ligne a l'echelle, avec ses deux traits de fin et
   la valeur au milieu, exactement comme sur un plan. C'est elle qu'on regarde pendant le geste — la page,
   elle, est en dessous. */
/* Placer des etiquettes sans qu'elles se chevauchent : chacune essaie d'abord sa place, puis des places
   de plus en plus loin autour, dans les directions qu'on lui donne, et garde la premiere qui est libre — ni
   sur une autre etiquette, ni sur un obstacle (un bouton, la bulle de mesure), ni hors du cadre. Faute de
   mieux, elle garde la place la moins encombree. Sert aux cotes de la 3D, de la photo et de la notice. */
function placeLabels(items, W, H, busy, opt) {
  const pad = (opt && opt.pad) ?? 4, m = (opt && opt.margin) ?? 6, rings = (opt && opt.rings) || 7;
  busy = (busy || []).slice();
  const over = (r) => busy.reduce((a, b) => a + Math.max(0, Math.min(r.x + r.w, b.x + b.w) + pad - Math.max(r.x, b.x)) * Math.max(0, Math.min(r.y + r.h, b.y + b.h) + pad - Math.max(r.y, b.y)), 0);
  const inside = (r) => r.x >= m && r.y >= m && r.x + r.w <= W - m && r.y + r.h <= H - m;
  return items.map((it) => {
    const dirs = it.dirs || [[0, -1], [0, 1], [1, 0], [-1, 0], [.7, -.7], [-.7, -.7], [.7, .7], [-.7, .7]];
    const stepX = it.stepX || it.w * .5 + pad, stepY = it.stepY || it.h + pad;
    let best = null;
    for (let k = 0; k <= rings && !(best && best.o === 0); k++) {
      for (const [dx, dy] of (k ? dirs : [[0, 0]])) {
        let x = it.x + dx * k * stepX, y = it.y + dy * k * stepY;
        x = clamp(x, m + it.w / 2, W - m - it.w / 2); y = clamp(y, m + it.h / 2, H - m - it.h / 2);
        const r = { x: x - it.w / 2, y: y - it.h / 2, w: it.w, h: it.h }, o = over(r) + (inside(r) ? 0 : 1e6);
        if (!best || o < best.o) best = { x, y, r, o };
        if (o === 0) break;
      }
    }
    busy.push(best.r);
    return { x: best.x, y: best.y, moved: Math.hypot(best.x - it.x, best.y - it.y) > 3 };
  });
}
// un rectangle d'element, dans le repere d'un autre (pour les obstacles poses sur la 3D)
const relRect = (el, ref) => { if (!el || el.hidden || !el.offsetParent) return null; const a = el.getBoundingClientRect(), b = ref.getBoundingClientRect(); return a.width ? { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height } : null; };
/* La cote dessinee sur le meuble pendant qu'on tire : une ligne a l'echelle, avec ses deux traits de fin et
   la valeur au milieu, exactement comme sur un plan. C'est elle qu'on regarde pendant le geste — la page,
   elle, est en dessous. Deux cotes voisines, une case trop courte, la poignee qu'on tient ou la bulle de
   mesure : la valeur s'ecarte alors de son trait, avec un fil qui l'y rattache, au lieu de s'y superposer. */
function liveCotes(segs) {
  const svg = $('#cotes3d'); if (!svg) return;
  if (!segs || !segs.length || !E.cam) { svg.innerHTML = ''; return; }
  const cv = $('#cv3d'), W = cv.clientWidth, H = cv.clientHeight;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const P = (G, x, y, z) => { const v = new THREE.Vector3(x, y, z); G.localToWorld(v); v.project(E.cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
  const lines = [], items = [], busy = [];
  segs.forEach((sg) => {
    const a = P(sg.G, ...sg.a), b = P(sg.G, ...sg.b);
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, nx = -uy * 7, ny = ux * 7;
    const cls = sg.hot ? 'cl hot' : 'cl';
    lines.push(`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" class="${cls}"/>`);
    [a, b].forEach((q) => lines.push(`<line x1="${(q[0] - nx).toFixed(1)}" y1="${(q[1] - ny).toFixed(1)}" x2="${(q[0] + nx).toFixed(1)}" y2="${(q[1] + ny).toFixed(1)}" class="${cls}"/>`));
    // les deux bouts de la cote sont pris : la valeur ne vient pas s'y poser
    [a, b].forEach((q) => busy.push({ x: q[0] - 8, y: q[1] - 8, w: 16, h: 16 }));
    const txt = dim(sg.v), w = txt.length * 7.4 + 18, h = 26, n = [-uy, ux];
    // d'abord de part et d'autre du trait, puis le long du trait
    items.push({ x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, w, h, txt, hot: sg.hot, stepX: h + 4, stepY: h + 4,
      dirs: [n, [-n[0], -n[1]], [ux * 2.2, uy * 2.2], [-ux * 2.2, -uy * 2.2], [n[0] + ux, n[1] + uy], [n[0] - ux, n[1] - uy], [-n[0] + ux, -n[1] + uy], [-n[0] - ux, -n[1] - uy]] });
  });
  const stage = $('#stage3d');
  [document.querySelector('#grips .grip.on'), $('#gripInfo')].forEach((el) => { const r = relRect(el, stage); if (r) busy.push(r); });
  const out = lines.slice(), pills = [];
  placeLabels(items, W, H, busy, { margin: 6, pad: 5 }).forEach((pos, i) => {
    const it = items[i];
    if (pos.moved) out.push(`<line x1="${it.x.toFixed(1)}" y1="${it.y.toFixed(1)}" x2="${pos.x.toFixed(1)}" y2="${pos.y.toFixed(1)}" class="cl lead${it.hot ? ' hot' : ''}"/>`);
    pills.push(`<g class="cpill${it.hot ? ' hot' : ''}" transform="translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})"><rect x="${(-it.w / 2).toFixed(1)}" y="-13" width="${it.w.toFixed(1)}" height="26" rx="13"/><text y="4.5">${escH(it.txt)}</text></g>`);
  });
  svg.innerHTML = out.join('') + pills.join('');
}
// le module tel qu'il est maintenant : pendant le glissement, la 3D est rebatie a chaque image
const freshMod = (o) => (E.mods || []).find((x) => x.mi === o.mi) || o;
function renderResult() {
  const p = currentProp(); renderTabs(); if (!p) return;
  $('#result').hidden = false; if (S.selCell && !cellCtx(S.selCell)) { S.selCell = null; $('#cellSheet').hidden = true; }
  const d = clamp(Math.round(+p.difficulte || 2), 1, 3); $('#pDiff').textContent = ['Facile', 'Moyen', 'Avancé'][d - 1]; $('#pDiff').className = 'pill d' + d;
  $('#pTime').textContent = p.duree || ''; $('#pResume').textContent = p.resume || '';
  const { Ls, wTot, hMax, dMax } = renderDims(p);
  $('#elevUnit').innerHTML = unitSeg();
  $('#elevCap').textContent = `Cotes en ${UNIT === 'cm' ? 'centimètres' : 'millimètres'}, hors tout. Les cotes sous le dessin sont la largeur de chaque colonne, celles à gauche la hauteur de chaque niveau.`;
  renderSpecs(p, S.custom[S.active] || {});
  $('#pShops').textContent = `${[...new Set(linesFor(S.active).map((l) => l.enseigne).filter(Boolean))].join(' + ')} · ${Ls.some((L) => L.caissons) ? 'caissons du commerce' : 'panneaux sur mesure'} · ${Ls.map((L) => dimx(L.W, L.H, L.D)).join(', ')}`;
  renderSteps(p, Ls);
  const det = Ls.flatMap((L) => L.details).map((x) => x.type === 'passe_cable' ? `passe-câble Ø ${x.dia} mm (${x.face === 'plateau' ? 'plateau' : 'dos'})` : x.type === 'aeration' ? 'aération à l’arrière' : 'fixation anti-basculement');
  $('#pDetails').hidden = !det.length; $('#pDetails').textContent = det.length ? 'Prévu sur le meuble : ' + [...new Set(det)].join(', ') + '.' : '';
  renderWarn(p);
  refreshAll();
  document.querySelectorAll('#panes .pane').forEach((x) => { x.hidden = x.dataset.pane !== S.pane; });
  renderCfgNav();
  renderView();
  // the coaching used to disarm itself before the 3D was even on screen, so it was almost never seen:
  // it now waits for the pencils to actually exist, and it comes back once per visit
  if (!S.tipShown && !S.tipWait && S.view === '3d') {
    S.tipWait = true;
    // le conseil attend que le meuble soit monte et pose : pendant le montage, il cacherait le spectacle
    const tip = () => { if (E.rv || E.sweep || !$('#loading').hidden) { setTimeout(tip, 700); return; } S.tipWait = false;
      if (!S.tipShown && !S.selCell && S.stageMode !== 'size' && SPOT.items.length && !document.body.classList.contains('celledit')) { S.tipShown = true; setEditMode(true); } };
    setTimeout(tip, 1200);
  }
}
const PANES = [['modele', 'Modèle'], ['matieres', 'Matières'], ['pieds', 'Pieds'], ['poignees', 'Poignées'], ['liste', 'Liste de courses'], ['notice', 'Notice']];
function renderCfgNav() {
  const nav = $('#cfgNav'); const cur = PANES.findIndex((x) => x[0] === S.pane);
  if (!nav.children.length) PANES.forEach(([id, label], i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i>${i + 1}</i><span></span>`; b.querySelector('span').textContent = label; b.onclick = () => goPane(id, i < PANES.findIndex((x) => x[0] === S.pane) ? -1 : 1); nav.appendChild(b); });
  [...nav.children].forEach((b, i) => { b.classList.toggle('done', i < cur); if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  const on = nav.children[cur]; if (on) nav.scrollTo({ left: on.offsetLeft - nav.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' });
  updateBar();
}
function updateBar() {
  if (S.step !== 4 || !currentProp()) return;
  const i = PANES.findIndex((x) => x[0] === S.pane);
  $('#backBtn').hidden = false; $('#backBtn').textContent = '←'; $('#backBtn').setAttribute('aria-label', i > 0 ? 'Retour : ' + PANES[i - 1][1] : 'Retour aux réglages');
  const bp = $('#barPrice'), pr = currentProp(); bp.hidden = false; bp.querySelector('b').textContent = $('#pPrice').textContent;   // pendant que le prix defile, il suit
  // sous le prix : la version et sa duree, ou, avec un budget, ce qu'il reste — visible depuis chaque volet
  const B = S.budget, t = S.priceTarget, over = !!(B && pr && t > B + .01);
  bp.querySelector('span').textContent = !pr ? '' : B && t != null ? (over ? `${eur(Math.ceil(t - B))} de trop` : `${eur(Math.floor(B - t))} de marge`) : `${pr.nom} · ${pr.duree || ''}`.replace(/ · $/, '');
  bp.classList.toggle('over', over);
  $('#nextBtn').textContent = i < PANES.length - 1 ? PANES[i + 1][1] + ' →' : 'Enregistrer';
}
function goPane(id, dir) {
  S.pane = id; if (id === 'liste' || id === 'notice') track(id);
  document.querySelectorAll('#panes .pane').forEach((p) => { const on = p.dataset.pane === id; p.hidden = !on; if (on) { p.classList.toggle('back', dir < 0); p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; } });
  renderCfgNav();
  if (id === 'notice') renderNotice();
  const long = id === 'liste' || id === 'notice'; document.body.classList.toggle('longpane', long); // lists and the notice need the whole screen: there the 3D view scrolls away
  window.scrollTo({ top: 0 });
}
(function () {
  const el = $('#panes'); let t0 = null;
  el.addEventListener('touchstart', (e) => { const t = e.touches[0]; t0 = { x: t.clientX, y: t.clientY }; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (!t0) return; const t = e.changedTouches[0], dx = t.clientX - t0.x, dy = t.clientY - t0.y; t0 = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.6 || e.target.closest('.tablewrap,.hgrid,.cfgnav')) return;
    const i = PANES.findIndex((x) => x[0] === S.pane), j = clamp(i + (dx < 0 ? 1 : -1), 0, PANES.length - 1); if (j !== i) goPane(PANES[j][0], dx < 0 ? 1 : -1);
  });
})();
function refreshAll() { S.notice = noticeFor(currentProp(), S.custom[S.active]); renderCustom(); renderList(); if (S.pane === 'notice') renderNotice(); }
/* No product photo for a line? The row looked broken rather than merely unillustrated. A plain drawing of
   what the article is keeps the list readable, and never pretends to be a photo of the real product. */
const THUMBS = [
  [/panneau|contreplaqu|m[ée]lamin|plan de travail|tablette|planche/i, 'M5 15h38v18H5z M17 15v18 M29 15v18'],
  [/caisson|meuble|[ée]l[ée]ment mural/i, 'M8 10h32v28H8z M8 24h32 M22 17h4 M22 31h4'],
  [/caisse/i, 'M6 16h36v22H6z M6 25h36 M18 16v22 M30 16v22'],
  [/vis |vis,|[ée]querre|taquet|cheville|goujon/i, 'M24 7v27 M18 41l6-7 6 7z M17 13h14 M17 19h14 M17 25h14'],
  [/charni[èe]re/i, 'M13 9h9v30h-9z M26 9h9v30h-9z M24 15v3 M24 24v3 M24 33v3'],
  [/coulisse|glissi[èe]re/i, 'M6 17h36v7H6z M6 29h36v7H6z M14 20.5h8 M26 32.5h8'],
  [/poign[ée]e|bouton/i, 'M9 24h30 M9 17v14 M39 17v14'],
  [/pied|v[ée]rin|socle|plinthe/i, 'M8 12h32 M24 12v24 M15 40h18'],
  [/peinture|huile|vernis|lasure/i, 'M13 8h22v11H13z M24 19v5 M17 24h14v16H17z'],
  [/d[ée]coupe|scie/i, 'M6 30h28l-4-6 4-6H6z M38 18l5 6-5 6'],
];
const thumbPath = (txt) => (THUMBS.find(([re]) => re.test(txt)) || [null, 'M9 9h30v30H9z M9 24h30'])[1];
function renderList() {
  const lines = linesFor(S.active); const tb = $('#pList'); tb.innerHTML = ''; let tot = 0;
  lines.forEach((it) => {
    tot += priceOf(it); const tr = document.createElement('tr');
    const a = document.createElement('td'); a.className = 'n'; a.textContent = (it.qte ?? '') + '×';
    const b = document.createElement('td'); b.textContent = it.article;
    const s = document.createElement('span'); s.className = 'sub'; s.textContent = [it.enseigne, it.detail].filter(Boolean).join(' · '); b.appendChild(s);
    const pr = productOf(it);
    const ph = document.createElement('span'); ph.className = 'pthumb ph'; ph.innerHTML = ICON(thumbPath(`${it.article} ${it.detail}`), 30);
    ph.hidden = !!(pr && pr.image); b.prepend(ph);   // the drawing steps aside for a real photo, and comes back if it fails to load
    if (pr && pr.image) { const im = document.createElement('img'); im.className = 'pthumb'; im.alt = ''; im.loading = 'lazy'; im.referrerPolicy = 'no-referrer';
      im.onerror = () => { im.remove(); ph.hidden = false; }; im.src = pr.image; b.prepend(im); }
    if (pr && pr.name) { const pn = document.createElement('span'); pn.className = 'sub pname';
      const shop = pr.shop ? SHOP_NAMES[pr.shop] || pr.shop : '';
      pn.textContent = [pr.name, pr.price ? `${eur(+pr.price)} pièce` : '', shop && !new RegExp(shop, 'i').test(it.enseigne || '') ? `moins cher chez ${shop}` : ''].filter(Boolean).join(' · ');
      b.appendChild(pn); }
    const l = document.createElement('a'); l.href = linkOf(it); l.target = '_blank'; l.rel = 'noopener'; l.textContent = pr && pr.url ? `Voir le produit chez ${linkShop(it)} ↗` : `Chercher chez ${it.enseigne || 'le vendeur'} ↗`; b.appendChild(l);
    const c = document.createElement('td'); c.className = 'n'; c.textContent = eur(priceOf(it)); if (pr && +pr.price > 0 && priceOf(it) !== num(it.prix)) c.title = 'Prix du magasin';
    tr.append(a, b, c); tb.appendChild(tr);
  });
  loadProducts(lines);
  const want = lines.filter((it) => /ikea|leroy|casto/i.test(it.enseigne || '') && !isService(it)), got = want.filter((it) => productOf(it)).length;
  const shops = [...new Set(want.filter((it) => !productOf(it)).map((it) => it.enseigne))].filter(Boolean);
  $('#pPhotos').textContent = !want.length ? ''
    : prodBusy && !got ? 'Recherche des photos et des fiches produits…'
    : got === want.length ? ''
    : !got ? `Pas de fiche produit pour le moment : chez ${shops.join(' et ')}, la lecture automatique n’a rien trouvé qui corresponde à ces lignes. Les dessins remplacent les photos, et chaque lien ouvre la recherche sur le site — jamais un autre produit.`
    : `${got} fiche${got > 1 ? 's' : ''} produit sur ${want.length} · pour les autres, rien ne correspondait assez chez ${shops.join(' et ')} : le lien ouvre la recherche plutôt qu’un article à côté.`;
  $('#pTotal').textContent = eur(tot); priceTo(tot); renderBudget(tot); updateBar();
}
/* Le prix ne saute pas, il defile : chaque modification fait tourner les chiffres jusqu'au nouveau total,
   comme sur les configurateurs ou le prix repond au doigt. A la premiere proposition, il part de zero et
   monte pendant que le meuble se monte. */
let priceAnim = 0;
function priceTo(tot) {
  const els = [$('#pPrice'), $('#pPrice2')];
  const set = (v) => { const t = '≈ ' + eur(v); els.forEach((e) => { if (e) e.textContent = t; }); const bp = $('#barPrice'); if (bp && !bp.hidden) bp.querySelector('b').textContent = t; };
  if (priceAnim && S.priceTarget === tot) return;          // deja en route vers ce total
  cancelAnimationFrame(priceAnim); priceAnim = 0;
  const from = S.shownPrice; S.shownPrice = tot; S.priceTarget = tot;
  if (from == null || REDUCED() || Math.abs(from - tot) < .5 || document.hidden) { set(tot); return; }
  const t0 = Math.max(performance.now(), S.priceAt || 0), D = Math.min(1100, 520 + Math.abs(tot - from) * .4); S.priceAt = 0;
  set(from);
  const tick = () => {
    const u = clamp((performance.now() - t0) / D, 0, 1), e = 1 - Math.pow(1 - u, 3);
    set(u < 1 ? Math.round(from + (tot - from) * e) : tot);
    if (u < 1) priceAnim = requestAnimationFrame(tick);
    else { priceAnim = 0; els.forEach((x) => { if (!x) return; x.classList.remove('tick'); void x.offsetWidth; x.classList.add('tick'); }); }
  };
  priceAnim = requestAnimationFrame(tick);
}
/* ================= budget maximum ================= */
/* Un budget, quand on en donne un, est une contrainte et non un filtre : on ne cache pas les propositions
   qui depassent, on les fait tenir. On rabote d'abord ce qui se voit le moins — la quincaillerie, puis un
   bois pour un bois moins cher, une couleur en dernier — et on dit en clair ce qui a change, avec de quoi
   le defaire. Ce qui depasse encore, on le dit aussi, avec des pistes chiffrees au centime pres : chacune
   est calculee pour de vrai, liste de courses et calepinage compris, jamais estimee. */
const BUDGETS = [300, 500, 800, 1200, 2000];
const totalOf = (i) => linesFor(i).reduce((a, l) => a + priceOf(l), 0);
// [choix, combien il se voit sur le meuble, la liste ou il est pris]
const LEVERS = [['poignee', 1, HANDLES], ['pieds', 1, FEET], ['structure', 2.2, FIN], ['plateau', 2.4, FIN], ['facades', 2.6, FIN]];
const LEVER_LAB = { poignee: 'Poignées', pieds: 'Pieds', structure: 'Caisson', plateau: 'Plateau', facades: 'Façades' };
const leverName = (k, id) => (k === 'poignee' ? handleById(id) : k === 'pieds' ? feetById(id) : finById(id)).nom;
// les remplaçants d'un choix, et ce que le changement se voit : la meme famille d'abord, une autre ensuite.
// Pour les panneaux, reprendre une finition deja presente sur le meuble se voit peu, et coute souvent moins :
// un seul pot de peinture, des pieces qui se partagent les memes panneaux.
function leverCands(k, cur, cu0) {
  if (k === 'poignee') {
    const same = { Barres: ['barre_fine', 'tbar'], Boutons: ['bouton_rond'], 'Coquilles et anneaux': ['coquille'], 'Intégrées': ['cuvette', 'prise_main'] }[handleById(cur).cat] || [];
    return [...same.map((id) => [id, .4]), ['bouton_rond', .8], ['prise_main', 1.2]];
  }
  if (k === 'pieds') {
    const f = feetById(cur), same = f.hidden ? ['socle', 'plinthe'] : f.mat === 'wood' ? ['carre_bois'] : ['metal_noir', 'roulettes'];
    return [...same.map((id) => [id, .4]), ['carre_bois', .8], ['socle', 1.1]];
  }
  const wood = !!finById(cur).wood, out = [];
  ['structure', 'facades', 'plateau'].forEach((o) => { if (o !== k && cu0 && cu0[o] !== cur) out.push([cu0[o], .9]); });
  ['pin', 'bouleau'].forEach((id) => out.push([id, wood ? 1 : 2]));
  out.push(['blanc', wood ? 2.4 : 1.6]);
  return out;
}
/* Les finitions les moins visibles qui font tenir la proposition i dans B. Chaque changement seul est
   chiffre ; les combinaisons sont rangees de la moins visible a la plus visible, et la premiere dont le
   vrai prix tient gagne (deux choix qui partagent un panneau ne s'additionnent pas tout a fait). Si rien
   ne tient, on garde ce qui s'en approche le plus, pour pouvoir le dire. */
const FITC = new Map();
function fitCustom(i, B) {
  const cu0 = { ...S.custom[i] }, t0 = totalOf(i);
  const key = `${i}|${B}|${JSON.stringify(cu0)}|${t0.toFixed(2)}`; if (FITC.has(key)) return FITC.get(key);
  const res = { t0, total: t0, to: cu0, changes: [], cost: 0, ok: t0 <= B + .01 };
  // chaque configuration n'est chiffree qu'une fois, et la recherche s'arrete a temps sur un gros meuble :
  // mieux vaut un ajustement un peu moins fin qu'un telephone fige
  const memo = new Map(), until = performance.now() + 900;
  const price = () => { const k = JSON.stringify(S.custom[i]); if (!memo.has(k)) memo.set(k, totalOf(i)); return memo.get(k); };
  const late = () => performance.now() > until;
  if (!res.ok) try {
    const opts = LEVERS.map(([k, w, list]) => {
      const seen = new Map();
      leverCands(k, cu0[k], cu0).forEach(([id, d]) => { if (id !== cu0[k] && list.some((x) => x.id === id) && !(seen.get(id) <= d)) seen.set(id, d); });
      const o = [{ id: cu0[k], save: 0, cost: 0 }];
      // meme un choix qui ne rapporte rien seul reste candidat : avec un autre, il peut partager un panneau
      seen.forEach((d, id) => { S.custom[i] = { ...cu0, [k]: id }; o.push({ id, save: t0 - price(), cost: w * d }); });
      return { k, o };
    });
    let combos = [{ pick: [], save: 0, cost: 0 }];
    opts.forEach(({ k, o }) => { combos = combos.flatMap((c) => o.map((x) => ({ pick: x.cost ? [...c.pick, [k, x.id]] : c.pick, save: c.save + x.save, cost: c.cost + x.cost }))); });
    const tryC = (c) => { S.custom[i] = { ...cu0 }; c.pick.forEach(([k, id]) => { S.custom[i][k] = id; }); return price(); };
    const costOf = (k, id) => { if (id === cu0[k]) return 0; const L = opts.find((x) => x.k === k), o = L && L.o.find((x) => x.id === id); return o ? o.cost : 2 * ((LEVERS.find((x) => x[0] === k) || [0, 1])[1]); };
    const toPick = (m) => Object.keys(m).filter((k) => m[k] !== cu0[k]).map((k) => [k, m[k]]);
    let hit = null;
    for (const c of combos.filter((c) => c.pick.length && c.save >= (t0 - B) * .7).sort((a, b) => a.cost - b.cost || b.save - a.save).slice(0, 60)) {
      const t = tryC(c); if (t <= B + .01) { hit = { c, t }; break; }
      if (late()) break;
    }
    if (!hit) {
      /* Tout ce qu'on peut raboter, puis on le corrige choix par choix : deux finitions qui se partagent un
         panneau ou un pot font mieux que la somme de leurs economies. Si ca tient, on rend un a un les choix
         les plus visibles, tant que ca tient encore. */
      const cur = {}; opts.forEach(({ k }) => { cur[k] = cu0[k]; });
      combos.reduce((a, c) => (c.save > a.save ? c : a), combos[0]).pick.forEach(([k, id]) => { cur[k] = id; });
      let t = tryC({ pick: toPick(cur) });
      for (let pass = 0; pass < 2 && !(pass && late()); pass++) {
        let better = false;
        opts.forEach(({ k, o }) => o.forEach((x) => { if (x.id === cur[k]) return; const tt = tryC({ pick: toPick({ ...cur, [k]: x.id }) }); if (tt < t - .01) { cur[k] = x.id; t = tt; better = true; } }));
        // et une seule finition pour tous les panneaux : un seul pot, des panneaux partages
        const PAN = ['structure', 'facades', 'plateau'], ids = new Set(opts.filter((x) => PAN.includes(x.k)).flatMap((x) => x.o.map((y) => y.id)));
        ids.forEach((id) => { if (PAN.every((k) => cur[k] === id)) return; const m = { ...cur }; PAN.forEach((k) => { m[k] = id; }); const tt = tryC({ pick: toPick(m) }); if (tt < t - .01) { Object.assign(cur, m); t = tt; better = true; } });
        if (!better) break;
      }
      hit = { c: { pick: toPick(cur) }, t, over: t > B + .01 };
    }
    // ce qui tient : on rend un a un les choix les plus visibles, tant que ca tient encore
    if (!hit.over) {
      const cur = { ...cu0 }; hit.c.pick.forEach(([k, id]) => { cur[k] = id; });
      toPick(cur).sort((a, b) => costOf(b[0], b[1]) - costOf(a[0], a[1])).forEach(([k]) => {
        const tt = tryC({ pick: toPick({ ...cur, [k]: cu0[k] }) }); if (tt <= B + .01) { cur[k] = cu0[k]; hit.t = tt; }
      });
      hit.c = { pick: toPick(cur) };
    }
    hit.c.cost = hit.c.pick.reduce((a, [k, id]) => a + costOf(k, id), 0);
    if (hit.t < t0 - .5) {
      res.total = hit.t; res.ok = hit.t <= B + .01; res.cost = hit.c.cost;
      res.to = { ...cu0 }; hit.c.pick.forEach(([k, id]) => { res.to[k] = id; });
      res.changes = hit.c.pick.map(([k, id]) => ({ k, from: cu0[k], to: id }));
    }
  } finally { S.custom[i] = cu0; }
  if (FITC.size > 80) FITC.clear(); FITC.set(key, res);
  return res;
}
// ce qui, de l'ajustement fait pour le budget, est encore sur le meuble (on a pu retoucher a la main depuis)
const inEffect = (i) => { const f = S.fit && S.fit[i], cu = S.custom[i]; return f && cu ? f.changes.filter((c) => cu[c.k] === c.to) : []; };
function applyFit(i, r) {
  const prev = inEffect(i), ch = r.changes.map((c) => { const o = prev.find((x) => x.k === c.k); return o ? { ...c, from: o.from } : c; });
  prev.forEach((o) => { if (!ch.some((c) => c.k === o.k)) ch.push(o); });
  S.custom[i] = { ...r.to }; S.fit[i] = { changes: ch, cost: ((S.fit[i] && S.fit[i].cost) || 0) + r.cost };
}
// toutes les propositions repartent de leurs finitions d'origine, puis s'ajustent au budget s'il y en a un
function fitAll() {
  [0, 1, 2].forEach((i) => {
    const cu = S.custom[i]; if (!S.result[i] || !cu) { S.fit[i] = null; return; }
    inEffect(i).forEach((c) => { cu[c.k] = c.from; }); S.fit[i] = null;
    if (!S.budget) return;
    const r = fitCustom(i, S.budget); if (r.ok && r.changes.length) applyFit(i, r);
  });
}
/* Laquelle ouvrir : la plus riche qui tient, mais une Optimale dont on a du retirer le chene vaut moins
   qu'une Equilibree intacte. Si aucune ne tient, la moins chere, et le bandeau dit de combien elle depasse. */
function pickBudgetActive() {
  const B = S.budget, all = [0, 1, 2].filter((i) => S.result[i]).map((i) => ({ i, t: totalOf(i), cost: S.fit[i] ? S.fit[i].cost : 0 }));
  if (!all.length) return -1;
  const fit = all.filter((x) => x.t <= B + .01);
  if (!fit.length) return all.reduce((a, x) => (x.t < a.t ? x : a)).i;
  return fit.reduce((a, x) => (x.i - .6 * x.cost > a.i - .6 * a.cost ? x : a)).i;
}
/* Les pistes qui touchent au meuble lui-meme : des niches ouvertes a la place des tiroirs, ou des portes.
   Rien n'est applique sans un geste ; le chiffre affiche est le vrai prix de la proposition modifiee. */
const DOORS = ['porte', 'abattant', 'coulissant', 'rainure'];
function planIdea(p, kind) {
  if (!p || !Array.isArray(p.modules)) return null;
  const q = JSON.parse(JSON.stringify(p)); let n = 0;
  q.modules.forEach((m) => (m.colonnes || []).forEach((c) => (c.cases || []).forEach((k) => {
    (Array.isArray(k.parts) && k.parts.length > 1 ? k.parts : [k]).forEach((o) => {
      if (kind === 'tiroir' && o.type === 'tiroir') { o.type = 'ouvert'; if (o.contenu === 'tiroir') o.contenu = ''; n++; }
      if (kind === 'porte' && DOORS.includes(o.type)) { o.type = 'ouvert'; delete o.battants; delete o.charnieres; n++; }
    });
    if (kind === 'tiroir' && k.inner && num(k.inner.drawers) > 0) { n += num(k.inner.drawers); k.inner.drawers = 0; if (!num(k.inner.shelves)) delete k.inner; }
  })));
  q.edited = true;
  return n ? { q, n } : null;
}
function ideaSave(i, q) {
  const p0 = S.result[i], base = JSON.parse(JSON.stringify(p0)); base.edited = true;
  try { S.result[i] = base; const a = totalOf(i); S.result[i] = q; return a - totalOf(i); } catch { return 0; } finally { S.result[i] = p0; }
}
const BG_PLUS = 'M24 11v26M11 24h26';
const bgW = (v) => `${Math.max(3, String(v || '').length) + .6}ch`;   // le champ a la largeur de son montant : le « € » le suit
function renderBudget(tot, light) {
  const box = $('#pBudget'), i = S.active, p = currentProp(); if (!box) return;
  if (!p || !S.custom[i]) { box.hidden = true; return; }
  box.hidden = false; const B = S.budget;
  if (!B && !S.bgEdit) {
    if (box.className === 'budget none' && box.querySelector('.bgadd')) return;   // deja la : on ne le recree pas sous le doigt
    box.className = 'budget none';
    box.innerHTML = `<button type="button" class="bgadd" data-bg="edit">${ICON(BG_PLUS, 16)}<span>Fixer un budget maximum</span></button>`;
    return;
  }
  if (tot == null) tot = totalOf(i);
  // pendant qu'on tape le montant, ou pendant un geste sur le meuble, on ne touche qu'aux chiffres
  if (document.activeElement && document.activeElement.id === 'bgIn') light = true;
  const over = B ? tot - B : 0, isOver = !!(B && over > .01), scale = Math.max(B, tot) || 1;
  const fill = B ? (isOver ? B / scale : tot / B) : 0;
  const state = !B ? ['', 'Saisissez un montant'] : isOver ? ['over', `dépasse de ${eur(Math.ceil(over))}`] : ['ok', `reste ${eur(Math.floor(B - tot))}`];
  const track = `<i class="bgfill" style="width:${(fill * 100).toFixed(2)}%"></i><i class="bgover" style="left:${(fill * 100).toFixed(2)}%;width:${isOver ? ((1 - fill) * 100).toFixed(2) : 0}%"></i>`;
  if (light && box.querySelector('.bgtrack')) {
    box.querySelector('.bgtrack').innerHTML = track; const st = box.querySelector('.bgstate'); st.className = 'bgstate ' + state[0]; st.textContent = state[1];
    box.classList.toggle('isover', isOver); return;
  }
  box.className = 'budget' + (isOver ? ' isover' : '');
  const out = [`<div class="bghead"><label class="bglab"><span>Budget max</span><span class="bgv"><input id="bgIn" type="number" inputmode="numeric" min="50" step="10" value="${B || ''}" placeholder="—" aria-label="Budget maximum en euros" style="width:${bgW(B)}"><i>€</i></span></label>`,
    `<span class="bgstate ${state[0]}">${escH(state[1])}</span><button type="button" class="bgx" data-bg="clear" aria-label="Retirer le budget">${ICON('M14 14l20 20M34 14L14 34', 14)}</button></div>`,
    `<div class="bgtrack" role="img" aria-label="${escH(B ? `${eur(tot)} sur un budget de ${eur(B)}` : 'Pas encore de budget')}">${track}</div>`];
  const eff = inEffect(i);
  if (eff.length) {
    let extra = 0; const cu = S.custom[i];
    try { S.custom[i] = { ...cu }; eff.forEach((c) => { S.custom[i][c.k] = c.from; }); extra = totalOf(i) - tot; } finally { S.custom[i] = cu; }
    out.push(`<div class="bgnote"><p class="bgk">${isOver ? 'Ajusté pour s’en rapprocher' : 'Ajusté pour tenir dans le budget'}</p><ul>${eff.map((c) => `<li><span>${LEVER_LAB[c.k]}</span><b>${escH(leverName(c.k, c.to))}</b><small>au lieu de ${escH(leverName(c.k, c.from).toLowerCase())}</small></li>`).join('')}</ul>`
      + `<button type="button" class="bglink" data-bg="undo">Rétablir l’original${extra > .5 ? ` · +${eur(Math.round(extra))}` : ''}</button></div>`);
  }
  if (S.bgUndo && S.bgUndo.i === i) out.push(`<p class="bgdone">${escH(S.bgUndo.msg)} <button type="button" class="bglink" data-bg="planundo">Annuler</button></p>`);
  if (isOver) {
    const ideas = [];
    const r = fitCustom(i, B);
    if (r.changes.length && r.total < tot - .5) ideas.push({ act: 'fin', lab: r.ok ? 'Des finitions plus simples' : 'Les finitions les plus simples', sub: r.changes.map((c) => LEVER_LAB[c.k].toLowerCase()).join(', '), save: tot - r.total });
    [['tiroir', (n) => n > 1 ? `Niches ouvertes au lieu des ${n} tiroirs` : 'Une niche ouverte au lieu du tiroir', 'plus de coulisses ni de façades'],
     ['porte', (n) => n > 1 ? `Niches ouvertes au lieu des ${n} portes` : 'Une niche ouverte au lieu de la porte', 'plus de charnières ni de façades']].forEach(([kind, lab, sub]) => {
      const x = planIdea(p, kind); if (!x) return; const save = ideaSave(i, x.q);
      if (save > 1) ideas.push({ act: 'plan:' + kind, lab: lab(x.n), sub, save });
    });
    ideas.sort((a, b) => b.save - a.save);
    [0, 1, 2].forEach((j) => { if (j === i || !S.result[j] || !S.custom[j]) return; const t = totalOf(j); if (t <= B + .01) ideas.push({ act: 'var:' + j, lab: `Passer à « ${VARIANTS[j].nom} »`, sub: 'elle tient dans le budget', price: t }); });
    out.push(ideas.length
      ? `<div class="bgideas"><p class="bgk">Pour gagner ${eur(Math.ceil(over))}</p>${ideas.map((x) => {
        const enough = x.price != null || x.save >= over - .01;
        return `<button type="button" class="bgidea${enough ? ' enough' : ''}" data-bg="${x.act}"><span><b>${escH(x.lab)}</b><small>${escH(x.sub)}${enough && x.price == null ? ' · suffit' : ''}</small></span><em>${x.price != null ? eur(x.price) : '−' + eur(Math.round(x.save))}</em></button>`;
      }).join('')}</div>`
      : `<p class="bgdone">Plus rien à raboter sans changer les dimensions. <button type="button" class="bglink" data-bg="cotes">Revoir les cotes</button></p>`);
  }
  box.innerHTML = out.join('');
}
function setBudget(v) {
  v = Math.round(num(v)); S.budget = v >= 50 ? Math.min(v, 1e6) : 0; S.bgEdit = false;
  const had = inEffect(S.active).length;
  fitAll(); renderBudgetPick(); refreshAll(); refreshView(); renderTabs();
  if (inEffect(S.active).length && !had) toast('Finitions ajustées pour tenir dans le budget');
}
function afterBudget() { refreshAll(); refreshView(); renderTabs(); }
$('#pBudget').addEventListener('click', (e) => {
  const b = e.target.closest('[data-bg]'); if (!b) return; const i = S.active, act = b.dataset.bg, p = currentProp(); if (!p) return;
  if (act === 'edit') { S.bgEdit = true; renderBudget(); const inp = $('#bgIn'); if (inp) inp.focus(); return; }
  if (act === 'clear') { setBudget(0); return; }
  if (act === 'undo') { inEffect(i).forEach((c) => { S.custom[i][c.k] = c.from; }); S.fit[i] = null; afterBudget(); return; }
  if (act === 'fin') { const r = fitCustom(i, S.budget); if (r.changes.length) { applyFit(i, r); afterBudget(); tap(10); } return; }
  if (act.startsWith('plan:')) {
    const kind = act.slice(5), x = planIdea(p, kind); if (!x) return;
    S.bgUndo = { i, p: JSON.parse(JSON.stringify(p)), msg: x.n > 1 ? `${x.n} ${kind === 'tiroir' ? 'tiroirs remplacés' : 'portes remplacées'} par des niches ouvertes.` : `${kind === 'tiroir' ? 'Le tiroir est remplacé' : 'La porte est remplacée'} par une niche ouverte.` };
    S.result[i] = x.q; E.state = {}; S.selCell = null; $('#cellSheet').hidden = true; tap(12);
    try { localStorage.setItem('snug.edited', '1'); } catch {}
    renderResult(); return;
  }
  if (act === 'planundo') { if (S.bgUndo && S.bgUndo.i === i) { S.result[i] = S.bgUndo.p; S.bgUndo = null; E.state = {}; S.selCell = null; $('#cellSheet').hidden = true; renderResult(); } return; }
  if (act.startsWith('var:')) { const tb = $('#propTabs').children[+act.slice(4)]; if (tb) tb.click(); return; }
  if (act === 'cotes') show(1);
});
$('#pBudget').addEventListener('change', (e) => { if (e.target.id === 'bgIn') setBudget(e.target.value); });
$('#pBudget').addEventListener('input', (e) => { if (e.target.id === 'bgIn') e.target.style.width = bgW(e.target.value); });
$('#pBudget').addEventListener('keydown', (e) => { if (e.target.id === 'bgIn' && e.key === 'Enter') e.target.blur(); });
$('#pBudget').addEventListener('focusout', (e) => { if (e.target.id === 'bgIn' && S.bgEdit && !S.budget) setTimeout(() => { if (S.bgEdit && !S.budget && document.activeElement?.id !== 'bgIn') { S.bgEdit = false; renderBudget(); } }, 0); });
/* A l'etape du profil : quelques montants ronds, et la case pour le sien. */
function renderBudgetPick() {
  const el = $('#budgets'); if (!el) return; el.innerHTML = '';
  [[0, 'Sans limite'], ...BUDGETS.map((v) => [v, eur(v)])].forEach(([v, lab]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = lab; b.dataset.v = v;
    b.onclick = () => { S.budget = v; $('#budgetVal').value = ''; syncBudgetPick(); }; el.appendChild(b);
  });
  const inp = $('#budgetVal'); if (document.activeElement !== inp) inp.value = S.budget && !BUDGETS.includes(S.budget) ? S.budget : '';
  syncBudgetPick();
}
function syncBudgetPick() {
  [...$('#budgets').children].forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === S.budget)));
  $('#budgetVal').closest('.bgother').classList.toggle('on', !!S.budget && !BUDGETS.includes(S.budget));
  $('#budgetHint').textContent = S.budget
    ? `Les trois propositions s’ajustent pour tenir dans ${eur(S.budget)} : finitions et quincaillerie d’abord. Ce qui dépasse encore, on vous le dit, avec de quoi gagner la différence.`
    : 'Sans limite, les trois propositions vont de la plus simple à la plus soignée.';
}
$('#budgetVal').addEventListener('input', (e) => { const v = Math.round(num(e.target.value)); S.budget = v >= 50 ? Math.min(v, 1e6) : 0; syncBudgetPick(); });

/* Real products for the list (photo, name, price, direct page), found by api/products and kept in this browser. */
/* v3 : les correspondances trouvees avant que l'API verifie l'article (v41 et avant prenaient le premier
   produit de la page) restaient dans le telephone pour toujours, et continuaient d'ouvrir un autre article.
   On repart d'une memoire propre, et une fiche trouvee se reverifie au bout d'une semaine. */
const PKEY = 'snug.products.v3'; try { localStorage.removeItem('snug.products.v2'); } catch {}
let PROD = {}; try { PROD = JSON.parse(localStorage.getItem(PKEY) || '{}') || {}; } catch { PROD = {}; }
const SHOP_NAMES = { ikea: 'IKEA', castorama: 'Castorama', 'leroy merlin': 'Leroy Merlin', 'brico depot': 'Brico Dépôt' };
const pkey = (it) => `${(it.enseigne || '').toLowerCase()}|${String(it.recherche || it.article).toLowerCase()}${it.need ? '|' + it.need : ''}`;
// la fiche d'un article, si elle vient d'une enseigne permise par le profil (on a pu en changer depuis)
const productOf = (it) => { const v = PROD[pkey(it)], f = v && v.found; return f && (!f.shop || shopsFor(it).includes(f.shop)) ? f : null; };
// le nom de l'enseigne ou mene vraiment le lien : celle de la fiche trouvee, sinon celle de la ligne
const linkShop = (it) => { const f = productOf(it); return (f && f.url && f.shop && (SHOP_NAMES[f.shop] || f.shop)) || it.enseigne || 'le vendeur'; };
/* The shown price is the shop's own as soon as we have it: estimates were only ever a stand-in. A figure far
   off the estimate means the search landed on the wrong article, so the estimate is kept rather than a wrong
   price — and the line says which it is. */
function priceOf(it) {
  const q = Math.max(1, Math.round(num(it.qte)) || 1), est = num(it.prix) / q, pr = productOf(it), real = pr && +pr.price > 0 ? +pr.price : 0;
  if (!real || !est) return num(it.prix);
  const r = real / est;
  return r >= .3 && r <= 3 ? Math.round(real * q * 100) / 100 : num(it.prix);
}
const linkOf = (it) => { const p = productOf(it); return p && p.url ? p.url : shopUrl(it.enseigne, it.recherche); };
// le lien « notice et fiche » d'un caisson ouvre la meme fiche que sa ligne dans la liste de courses
const refLink = (l) => { if (!l.ref) return l.url; const it = linesFor(S.active).find((x) => x.article === l.ref); return it ? linkOf(it) : l.url; };
let prodBusy = false;
/* A cabinet with a reference exists at one shop only; a panel, a screw or a hinge exists everywhere, so
   every readable shop is asked and the cheapest answer is kept. */
/* Ou chercher la fiche d'un article : chez IKEA pour un article IKEA ; sinon chez l'enseigne de la ligne, et
   chez l'autre seulement si le profil l'autorise (cochee, ou « mélange »). Brico Depot n'est plus interroge :
   son adresse de recherche n'a jamais ete verifiee, et un lien vers une enseigne qu'on n'a pas choisie, qui
   plus est sur un article devine, est exactement un « lien pas bon ». */
const SHOP_KEY = { 'Leroy Merlin': 'leroy merlin', Castorama: 'castorama' };
const shopsFor = (it) => {
  if (/ikea/i.test(it.enseigne || '')) return ['ikea'];
  const own = /leroy/i.test(it.enseigne || '') ? 'leroy merlin' : /casto/i.test(it.enseigne || '') ? 'castorama' : null;
  const mix = S.shops && S.shops.has('Autoriser le mélange');
  const ok = ['castorama', 'leroy merlin'].filter((k) => k === own || mix || [...(S.shops || [])].some((x) => SHOP_KEY[x] === k));
  return ok.length ? ok : ['castorama'];
};
const isService = (it) => /^service\b|d[ée]coupe des panneaux/i.test(`${it.recherche} ${it.article}`);
async function loadProducts(lines) {
  const fresh = (v) => v && Date.now() - v.at < (v.found ? 7 * 864e5 : 6e5);   // une fiche trouvee vaut une semaine, un echec dix minutes
  const want = lines.filter((it) => /ikea|leroy|casto/i.test(it.enseigne || '') && !isService(it) && !fresh(PROD[pkey(it)]));
  // apres un echec (service indisponible, pas de reseau), on attend avant de redemander : sinon chaque
  // affichage de la liste relancait la recherche, qui echouait et reaffichait la liste, une dizaine de fois
  // par seconde — la page clignotait, les boutons fuyaient sous le doigt, la batterie y passait
  if (!want.length || prodBusy || Date.now() < (S.prodRetry || 0)) return; prodBusy = true;
  try {
    const res = await fetch('api/products', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: want.map((it) => ({ k: pkey(it), shops: shopsFor(it), q: String(it.recherche || it.article).replace(/^(IKEA|Leroy Merlin|Castorama|Brico D[ée]p[ôo]t)\s+/i, ''), need: it.need || '' })) }) });
    if (!res.ok) { S.prodFail = true; S.prodRetry = Date.now() + 90000; return; } const d = await res.json(); S.prodRetry = 0; S.prodFail = !(d.results || []).some((r) => r.found);
    (d.results || []).forEach((r) => { PROD[r.k] = { found: r.found, at: Date.now() }; });
    try { localStorage.setItem(PKEY, JSON.stringify(PROD)); } catch {}
    if (S.step === 4 && currentProp()) { renderList(); renderTabs(); if (!$('#cartSheet').hidden) renderCart(); }
  } catch { S.prodFail = true; S.prodRetry = Date.now() + 90000; } finally { prodBusy = false; if (S.step === 4 && currentProp()) { renderList(); renderTabs(); } }
}

/* Express basket: COTEO walks through the articles shop by shop. One tap opens the product on the shop's site,
   you tap "Ajouter au panier" there and come back: the article is ticked and the next one is ready.
   Progress is kept in this browser, so it survives the phone reloading the app. */
const CKEY = 'snug.cart.v1'; let CART = {}; try { CART = JSON.parse(localStorage.getItem(CKEY) || '{}') || {}; } catch { CART = {}; }
const saveCart = () => { try { localStorage.setItem(CKEY, JSON.stringify(CART)); } catch {} };
const CART_URL = [[/ikea/i, 'https://www.ikea.com/fr/fr/shoppingcart/'], [/leroy/i, 'https://www.leroymerlin.fr/checkout/cart']];
const cartUrlOf = (sh) => (CART_URL.find(([re]) => re.test(sh)) || [])[1] || '';
const escH = (s) => String(s ?? '').replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
function cartKey() { return (S.projId || 'courant') + ':' + S.active; }
let cartPending = null, cartUndo = null;
function renderCart() {
  const raw = linesFor(S.active), shops = [...new Set(raw.map((l) => l.enseigne || 'Autre'))];
  const lines = shops.flatMap((sh) => raw.filter((l) => (l.enseigne || 'Autre') === sh));
  const done = CART[cartKey()] || (CART[cartKey()] = {});
  const n = lines.filter((l) => done[pkey(l)] === true).length, left = lines.filter((l) => !done[pkey(l)]).length;
  const cur = lines.find((l) => !done[pkey(l)]);
  const shopDone = (sh) => lines.filter((l) => (l.enseigne || 'Autre') === sh).every((l) => done[pkey(l)]);
  let card = '';
  if (cur) {
    const p = productOf(cur), sh = cur.enseigne || 'Autre', inShop = lines.filter((l) => (l.enseigne || 'Autre') === sh);
    card = `<div class="xcard">
      <p class="mono small xstep">${escH(sh)} · article ${inShop.indexOf(cur) + 1} / ${inShop.length}${shops.length > 1 ? ` · magasin ${shops.indexOf(sh) + 1} / ${shops.length}` : ''}</p>
      <div class="xrow">${p && p.image ? `<img src="${escH(p.image)}" alt="" referrerpolicy="no-referrer">` : '<i></i>'}<div class="ct"><b>${escH(cur.article)}</b>${p && p.name ? `<span>${escH(p.name)}</span>` : ''}<span>${eur(cur.prix)}${p && p.ref ? ' · réf. ' + escH(p.ref) : ''}</span></div></div>
      <div class="xqty"><span>Quantité à ajouter</span><b>${cur.qte}</b></div>
      <a class="btn primary xopen" id="xOpen" href="${escH(linkOf(cur))}" target="_blank" rel="noopener">${p && p.url ? 'Ouvrir le produit' : 'Chercher le produit'} chez ${escH(p && p.url ? linkShop(cur) : sh)} ↗</a>
      <p class="muted small">Sur le site, touchez « Ajouter au panier »${cur.qte > 1 ? ` avec la quantité ${cur.qte}` : ''}, puis revenez ici : COTEO coche l’article et prépare le suivant.</p>
      <div class="xsub"><button type="button" class="btn ghost sm" id="xDone">Déjà ajouté</button><button type="button" class="btn ghost sm" id="xSkip">Passer cet article</button></div>
      ${cartUndo ? `<p class="xundo">✓ ${escH(cartUndo.name)} coché <button type="button" id="xUndo">Annuler</button></p>` : ''}
    </div>`;
  }
  const el = $('#cartSheet');
  el.innerHTML = `<div class="in"><div class="rowb"><h1>Panier express</h1><button class="btn ghost sm" id="cartClose">Fermer</button></div>
    <div class="cartprog"><span style="width:${lines.length ? Math.round((lines.length - left) / lines.length * 100) : 0}%"></span></div><p class="mono small">${n} / ${lines.length} articles ajoutés${left ? '' : ' · terminé'}</p>
    ${card}
    ${!left && lines.length ? '<p class="cartdone">Tout est dans vos paniers : il ne reste qu’à les valider sur chaque site.</p>' : ''}
    ${shops.map((sh) => { const cu = cartUrlOf(sh), fin = shopDone(sh);
      return `<div class="cshoph"><h2 class="cshop">${escH(sh)}</h2>${fin && cu ? `<a class="btn primary sm" href="${cu}" target="_blank" rel="noopener">Valider mon panier ↗</a>` : ''}</div>` + lines.filter((l) => (l.enseigne || 'Autre') === sh).map((l) => { const k = pkey(l), p = productOf(l), st = done[k];
      return `<div class="citem${st === true ? ' ok' : st ? ' skip' : ''}${l === cur ? ' now' : ''}">${p && p.image ? `<img src="${escH(p.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<i></i>'}<div class="ct"><b>${l.qte} × ${escH(l.article)}</b><span>${st === 'skip' ? 'Passé · ' : ''}${eur(priceOf(l))}</span></div>
        <a class="btn ghost sm" href="${escH(linkOf(l))}" target="_blank" rel="noopener" data-k="${k}">Ouvrir</a><button type="button" class="ccheck" data-k="${escH(k)}" aria-pressed="${st === true}" aria-label="Ajouté au panier">✓</button></div>`; }).join(''); }).join('')}
    ${n || Object.keys(done).length ? '<button type="button" class="btn ghost sm" id="cartReset">Tout recommencer</button>' : ''}</div>`;
  el.hidden = false;
  const mark = (k, v) => { if (v) done[k] = v; else delete done[k]; saveCart(); };
  $('#cartClose').onclick = () => { el.hidden = true; cartPending = null; };
  el.querySelectorAll('.ccheck').forEach((b) => { b.onclick = () => { const k = b.dataset.k; cartUndo = null; mark(k, done[k] === true ? 0 : true); renderCart(); }; });
  el.querySelectorAll('.citem a').forEach((a) => { a.onclick = () => { cartPending = { k: a.dataset.k, at: Date.now(), name: '' }; }; });
  if (cur) {
    const k = pkey(cur);
    $('#xOpen').onclick = () => { cartPending = { k, at: Date.now(), name: cur.article }; };
    $('#xDone').onclick = () => { cartUndo = { k, name: cur.article }; mark(k, true); renderCart(); };
    $('#xSkip').onclick = () => { cartUndo = null; mark(k, 'skip'); renderCart(); };
  }
  if ($('#xUndo')) $('#xUndo').onclick = () => { mark(cartUndo.k, 0); cartUndo = null; renderCart(); };
  if ($('#cartReset')) $('#cartReset').onclick = () => { CART[cartKey()] = {}; cartUndo = null; saveCart(); renderCart(); };
  loadProducts(lines);
}
/* Back from the shop's site: the article that was opened counts as added (with "Annuler" in case it wasn't). */
function cartBack() {
  if (!cartPending || document.visibilityState !== 'visible' || $('#cartSheet').hidden) return;
  const { k, at, name } = cartPending; cartPending = null;
  if (Date.now() - at < 2500) return; // came straight back: nothing was added
  const done = CART[cartKey()] || (CART[cartKey()] = {});
  if (done[k] === true) return;
  done[k] = true; saveCart();
  const l = linesFor(S.active).find((x) => pkey(x) === k);
  cartUndo = { k, name: name || (l ? l.article : 'Article') };
  renderCart(); $('#cartSheet').scrollTop = 0;
}
document.addEventListener('visibilitychange', cartBack);
window.addEventListener('focus', cartBack);
window.addEventListener('pageshow', cartBack);
$('#cartBtn').onclick = () => { cartUndo = null; renderCart(); $('#cartSheet').scrollTop = 0; };
$('#copyBtn').onclick = async () => {
  const p = currentProp(); if (!p) return;
  const txt = `${projectName()} · ${p.nom}\n` + linesFor(S.active).map((it) => `${it.qte}× ${it.article} (${linkShop(it)}) ${eur(priceOf(it))}\n   ${linkOf(it)}`).join('\n');
  try { await navigator.clipboard.writeText(txt); $('#copyBtn').textContent = 'Copiée'; } catch { $('#copyBtn').textContent = 'Copie impossible'; }
  setTimeout(() => { $('#copyBtn').textContent = 'Copier'; }, 1800);
};
function hfinBg(f) {
  if (f.wood) return `url(${texURL(finById('chene'))}) center/cover`;
  if (f.metal > .5) return `linear-gradient(135deg, ${shade(f.c, 1.3)} 0%, ${f.c} 45%, ${shade(f.c, .6)} 100%)`;
  return f.c;
}
function fillSw(group, list, cur) {
  const box = document.querySelector(`.sw[data-group="${group}"]`); box.innerHTML = '';
  list.forEach((f) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'swb'; b.dataset.group = group; b.dataset.id = f.id; b.title = f.nom;
    b.setAttribute('aria-pressed', String(f.id === cur));
    const i = document.createElement('i'); if (group === 'hfin') i.style.background = hfinBg(f); else i.style.backgroundImage = `url(${texURL(f)})`;
    const s = document.createElement('span'); s.textContent = f.nom; b.append(i, s); box.appendChild(b);
  });
}
function handleSVG(h, c, bg) {
  const s = (inner) => `<svg viewBox="0 0 72 44" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="72" height="44" fill="${bg}"/>${inner}</svg>`;
  switch (h.shape) {
    case 'bar': { const L = Math.min(58, 18 + h.L / 7), r = Math.max(2, (h.r || 5) / 2.4); return s(`<rect x="${36 - L / 2}" y="${22 - r}" width="${L}" height="${2 * r}" rx="${r}" fill="${c}"/>`); }
    case 'flat': return s(`<rect x="13" y="19" width="46" height="6" rx="1.5" fill="${c}"/>`);
    case 'arc': return s(`<path d="M22 28 Q36 8 50 28" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`);
    case 'knob': return s(`<circle cx="36" cy="22" r="7.5" fill="${c}"/>`);
    case 'ball': return s(`<circle cx="36" cy="22" r="8" fill="${c}"/>`);
    default: return s(`<circle cx="36" cy="22" r="6" fill="${c}"/>`);
  }
}
function card(group, id, label, price, imgUrl, svg, pressed) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'hcard'; b.dataset.group = group; b.dataset.id = id; b.setAttribute('aria-pressed', String(pressed));
  const ph = document.createElement('span'); ph.className = 'ph';
  if (imgUrl) { const im = document.createElement('img'); im.alt = ''; im.src = imgUrl; ph.appendChild(im); } else ph.innerHTML = svg || '';
  const bb = document.createElement('b'); bb.textContent = label; const pr = document.createElement('span'); pr.className = 'pr'; pr.textContent = price;
  b.append(ph, bb, pr); return b;
}
function renderHandles() {
  const cu = S.custom[S.active]; const cats = ['Toutes', ...new Set(HANDLES.map((h) => h.cat))];
  const cb = $('#hcats'); cb.innerHTML = '';
  cats.forEach((c) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip sm cat'; b.dataset.group = 'hcat'; b.dataset.id = c; b.textContent = c; b.setAttribute('aria-pressed', String(S.hcat === c)); cb.appendChild(b); });
  const grid = $('#hgrid'); grid.innerHTML = ''; const hf = hfinById(cu.hfin), bg = finById(cu.facades).c;
  HANDLES.filter((h) => S.hcat === 'Toutes' || h.cat === S.hcat).forEach((h) => {
    grid.appendChild(card('handle', h.id, h.nom, h.prix ? `${h.prix} € / pièce` : 'Sans supplément', handleThumb(h, cu.hfin, cu.facades), handleSVG(h, hf.c, bg), h.id === cu.poignee));
  });
}
function renderFeet() {
  const cu = S.custom[S.active]; const grid = $('#fgrid'); grid.innerHTML = '';
  FEET.forEach((f) => grid.appendChild(card('feet', f.id, f.nom + (f.hidden ? ' (pieds cachés)' : ''), f.hidden ? 'Plinthe + vérins' : `${f.prix} € / pied`, feetThumb(f, cu.structure), '', f.id === cu.pieds)));
  const robot = robotWanted();
  $('#feetWarn').hidden = !(feetById(cu.pieds).hidden && robot);
  $('#feetWarn').textContent = 'Avec des pieds cachés, le robot aspirateur ne pourra plus passer sous le meuble.';
}
function renderCustom() {
  const cu = S.custom[S.active], p = currentProp(); if (!cu || !p) return;
  const n = frontsCount(p), floorMods = p.modules.some((m, mi) => { const L = layoutModule(m, zoneFor(m, mi)); return L.legs > 0 && !L.raised; });
  // en kit, pas de plateau : le dessus des caissons, de la couleur de la gamme. Rien à choisir.
  const grpTop = document.querySelector('.sw[data-group="plateau"]'); if (grpTop) grpTop.closest('.grp').hidden = p.modules.every((m) => m.sans_plateau);
  fillSw('structure', FIN, cu.structure); fillSw('plateau', FIN, cu.plateau); fillSw('facades', FIN, cu.facades); fillSw('hfin', HFIN, cu.hfin);
  $('#grpFeet').hidden = !floorMods; $('#noFeet').hidden = floorMods; if (floorMods) renderFeet();
  renderHandles();
  $('#lab-structure').textContent = '· ' + finById(cu.structure).nom; $('#lab-plateau').textContent = '· ' + finById(cu.plateau).nom;
  $('#lab-facades').textContent = '· ' + finById(cu.facades).nom; $('#lab-handle').textContent = `· ${handleById(cu.poignee).nom}, ${n} pièce${n > 1 ? 's' : ''}`;
  $('#lab-hfin').textContent = '· ' + hfinById(cu.hfin).nom; $('#lab-feet').textContent = '· ' + feetById(cu.pieds).nom;
}
$('#panes').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-group]'); const cu = S.custom[S.active]; if (!b || !cu) return;
  const grp = b.dataset.group, id = b.dataset.id;
  if (grp === 'hcat') { S.hcat = id; renderHandles(); return; }
  if (grp === 'handle') { cu.poignee = id; if (id === 'bouton_bois') cu.hfin = 'bois'; if (id === 'ceramique') cu.hfin = 'blanc'; }
  else if (grp === 'feet') cu.pieds = id;
  else cu[grp] = id;
  refreshAll(); refreshView();
});

/* ================= photo projection, with doors and drawers that open ================= */
function handle2D(g, h, hf, x, y, w, hh, orient, side, k) {
  if (h.shape === 'none') return;
  if (h.top) { if (h.shape === 'gorge') { g.fillStyle = hf.c; g.fillRect(x + w * .03, y + 1, w * .94, Math.max(2, 12 * k)); } else { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x + w / 2 - Math.min(110 * k, w * .4) / 2, y + 3, Math.min(110 * k, w * .4), Math.max(3, 24 * k)); } return; }
  const cx = orient === 'v' ? (side === 'L' ? x + w - Math.max(5, 40 * k) : x + Math.max(5, 40 * k)) : x + w / 2;
  const cy = orient === 'v' ? y + hh / 2 : (orient === 'c' ? y + Math.max(6, 50 * k) : y + hh * .38);
  g.fillStyle = h.shape === 'leather' ? '#7A4A2A' : hf.c;
  if (['bar', 'flat', 'arc', 'tbar', 'leather', 'drop', 'shell'].includes(h.shape)) {
    const len = Math.max(6, (h.L || 80) * k), th = Math.max(2, 9 * k);
    if (orient === 'v' && !['tbar', 'drop'].includes(h.shape)) g.fillRect(cx - th / 2, cy - len / 2, th, len); else g.fillRect(cx - len / 2, cy - th / 2, len, th);
  } else { g.beginPath(); g.arc(cx, cy, Math.max(2.5, 15 * k), 0, Math.PI * 2); g.fill(); }
}
function poly(g, pts) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); }
function drawProjection() {
  const cv = $('#cv3'); const g = drawPhoto(cv); const p = currentProp(), cu = S.custom[S.active]; if (!p || !cu) return;
  const h = handleById(cu.poignee), hf = hfinById(cu.hfin), feet = feetById(cu.pieds);
  const pat = (id) => g.createPattern(texCanvas(finById(id)), 'repeat');
  const pS = pat(cu.structure), pF = pat(cu.facades), pP = pat(cu.plateau), pC = pat('pin');
  const hits = [], keys = [];
  p.modules.forEach((m, mi) => {
    const z = zoneFor(m, mi) || DEFZ; const L = layoutModule(m, z);
    const zr = { x: z.x * cv.width, y: z.y * cv.height, w: z.w * cv.width, h: z.h * cv.height };
    const sx = zr.w / (pos(z.A) || L.W), sy = zr.h / (pos(z.B) || L.H), k = (sx + sy) / 2;
    const left = zr.x + (m.decalage_mm != null ? num(m.decalage_mm) * sx : (zr.w - L.W * sx) / 2), bottom = zr.y + zr.h;
    const R = (x, y, w, hh) => [left + x * sx, bottom - (y + hh) * sy, w * sx, hh * sy];
    const X = (x) => left + x * sx, Y = (y) => bottom - y * sy;
    g.save();
    g.fillStyle = 'rgba(28,22,18,.92)'; g.fillRect(...R(0, L.legs, L.W, L.y1 - L.legs));
    // back details visible inside open cells
    L.details.forEach((d) => {
      if (d.type === 'passe_cable' && d.face === 'arriere') { g.fillStyle = '#4A4038'; g.beginPath(); g.arc(X(d.x), Y(d.y), (d.dia / 2 + 6) * k, 0, Math.PI * 2); g.fill(); g.fillStyle = '#0B0908'; g.beginPath(); g.arc(X(d.x), Y(d.y), d.dia / 2 * k, 0, Math.PI * 2); g.fill(); }
      if (d.type === 'aeration') { g.fillStyle = '#0B0908'; const n = Math.max(2, Math.floor(d.w / 30)); for (let i = 0; i < n; i++) g.fillRect(X(d.x - d.w / 2 + 15 + i * 30) - 7 * k, Y(d.y + d.h / 2), 14 * k, d.h * sy); }
    });
    g.fillStyle = pS;
    // feet or plinth
    if (L.legs > 0 && !L.raised) {
      if (feet.hidden) { g.fillRect(...R(feet.inset, 0, L.W - 2 * feet.inset, L.legs)); if (feet.inset) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(...R(feet.inset, 0, L.W - 2 * feet.inset, L.legs)); } }
      else legXs(L).forEach((lx) => {
        const [x, y, w, hh] = R(lx, 0, 50, L.legs);
        const metal = feet.mat === 'laiton' ? '#B8913F' : feet.mat === 'noir' ? '#1F1F1F' : null; if (metal) g.fillStyle = metal; else g.fillStyle = pS;
        if (feet.shape === 'taper') { poly(g, [[x, y], [x + w, y], [x + w * .72, y + hh], [x + w * .28, y + hh]]); g.fill(); }
        else if (feet.shape === 'splay') { const o = lx < L.W / 2 ? -1 : 1; poly(g, [[x, y], [x + w, y], [x + w * .7 + o * w * .5, y + hh], [x + w * .3 + o * w * .5, y + hh]]); g.fill(); }
        else if (feet.shape === 'thin') g.fillRect(x + w * .3, y, w * .4, hh);
        else if (feet.shape === 'hairpin') { g.strokeStyle = '#1F1F1F'; g.lineWidth = Math.max(1.5, 7 * k); g.beginPath(); g.moveTo(x, y); g.lineTo(x + w / 2, y + hh); g.lineTo(x + w, y); g.stroke(); }
        else if (feet.shape === 'caster') { g.fillRect(x, y, w, Math.max(2, 6 * sy)); g.fillStyle = '#1F1F1F'; g.beginPath(); g.arc(x + w / 2, y + hh - Math.min(hh * .42, 32 * sy), Math.min(hh * .42, 32 * sy), 0, Math.PI * 2); g.fill(); }
        else g.fillRect(x, y, w, hh);
        g.fillStyle = pS;
      });
    }
    g.fillRect(...R(0, L.legs, L.W, L.t)); g.fillRect(...R(0, L.y0, L.t, L.y1 - L.y0)); g.fillRect(...R(L.W - L.t, L.y0, L.t, L.y1 - L.y0));
    L.dividers.forEach((x) => g.fillRect(...R(x, L.y0, L.divT, L.y1 - L.y0)));
    if (L.capT) g.fillRect(...R(0, L.y1, L.W, L.capT));   // le dessus des caissons en kit
    L.shelves.forEach((s) => g.fillRect(...R(s.x, s.y, s.w, L.t)));
    L.cells.forEach((c) => {
      if (c.rod) { const [rx, ry, rw] = R(c.x + 10, c.y + c.h - 60, c.w - 20, 0); g.fillStyle = '#B9BDC1'; g.fillRect(rx, ry - Math.max(2, 12 * k), rw, Math.max(2, 12 * k)); }
      if (c.type !== 'ouvert' || !c.contenu || c.rod) return; const [x, y, w, hh] = R(c.x, c.y, c.w, c.h);
      if (w > 50 && hh > 18) { g.fillStyle = 'rgba(255,255,255,.85)'; g.font = `600 ${clamp(hh / 5, 11, 16)}px "Geist", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(c.contenu).slice(0, Math.floor(w / 8)), x + w / 2, y + hh / 2); }
    });
    frontsOf(L, mi).forEach((f) => {
      const st = getSt(f.key), t = st.t; keys.push(f.key);
      const [x, y, w, hh] = R(f.x, f.y, f.w, f.h);
      if (t > .02 && f.c.contenu && f.kind !== 'caisse') { g.fillStyle = 'rgba(255,255,255,.8)'; g.font = `600 ${clamp(hh / 6, 10, 14)}px "Geist", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(f.c.contenu).slice(0, Math.floor(w / 8)), x + w / 2, y + hh / 2); }
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1;
      let bb = [x, y, x + w, y + hh];
      const a0 = g.globalAlpha; if (t > .03 && f.kind !== 'tiroir' && f.kind !== 'caisse') g.globalAlpha = a0 * Math.max(.25, 1 - .75 * t);
      if (f.kind === 'porte') {
        const a = t * 1.75, hx = f.side === 'L' ? x : x + w, dir = f.side === 'L' ? 1 : -1, fx = hx + dir * w * Math.cos(a), gr = hh * .12 * Math.sin(a);
        g.fillStyle = pF; poly(g, [[hx, y], [fx, y - gr], [fx, y + hh + gr], [hx, y + hh]]); g.fill(); g.stroke();
        if (t < .05) handle2D(g, h, hf, x, y, w, hh, 'v', f.side, k);
        bb = [Math.min(x, fx), y - gr, Math.max(x + w, fx), y + hh + gr];
      } else if (f.kind === 'coulissant' || f.kind === 'rainure') {
        const run = f.lane ? -(f.step || f.w) * t : 0, [sx] = R(f.x + run, f.y, f.w, f.h);
        g.fillStyle = pF; g.fillRect(sx, y, w, hh); g.strokeRect(sx, y, w, hh);
        g.fillStyle = 'rgba(15,12,10,.55)'; const lx = f.lane ? sx + Math.max(3, w * .05) : sx + w - Math.max(3, w * .05) - Math.max(2, w * .025);
        g.fillRect(lx, y + hh * .3, Math.max(2, w * .025), hh * .4);
        bb = [Math.min(x, sx), y, Math.max(x + w, sx + w), y + hh];
      } else if (f.kind === 'abattant') {
        const a = t * 1.45, top = y + hh - hh * Math.cos(a), gw = w * .08 * Math.sin(a);
        g.fillStyle = pF; poly(g, [[x, y + hh], [x + w, y + hh], [x + w + gw, Math.min(top, y + hh - 3)], [x - gw, Math.min(top, y + hh - 3)]]); g.fill(); g.stroke();
        if (t < .05) handle2D(g, h, hf, x, y, w, hh, 'h', 'C', k);
      } else {
        const sc = 1 + .1 * t, dy = hh * .2 * t, nw = w * sc, nh = hh * sc, nx = x - (nw - w) / 2, ny = y + dy;
        if (t > .02) {
          g.fillStyle = f.kind === 'caisse' ? pC : pS; poly(g, [[x + w * .03, y + hh * .1], [x + w * .97, y + hh * .1], [nx + nw * .97, ny + 2], [nx + nw * .03, ny + 2]]); g.fill();
          g.fillStyle = 'rgba(15,12,10,.75)'; poly(g, [[x + w * .1, y + hh * .14], [x + w * .9, y + hh * .14], [nx + nw * .9, ny + 3], [nx + nw * .1, ny + 3]]); g.fill();
        }
        g.fillStyle = f.kind === 'caisse' ? pC : pF; g.fillRect(nx, ny, nw, nh); g.strokeRect(nx, ny, nw, nh);
        handle2D(g, h, hf, nx, ny, nw, nh, f.kind === 'caisse' ? 'c' : 'h', 'C', k * sc);
        bb = [nx, y, nx + nw, ny + nh];
      }
      g.globalAlpha = a0;
      hits.push({ x0: bb[0], y0: bb[1], x1: bb[2], y1: bb[3], key: f.key });
    });
    const [tx, ty, tw, th] = R(-6, L.H - L.topT, L.W + 12, L.topT);
    if (L.topT) { g.fillStyle = pP; g.fillRect(tx, ty, tw, Math.max(3, th)); g.strokeStyle = 'rgba(0,0,0,.3)'; g.strokeRect(tx, ty, tw, Math.max(3, th)); }
    L.details.filter((d) => d.type === 'passe_cable' && d.face === 'plateau').forEach((d) => { g.fillStyle = '#111'; g.beginPath(); g.ellipse(X(d.x), ty + 1, d.dia / 2 * sx, Math.max(2, d.dia * .12 * sy), 0, 0, Math.PI * 2); g.fill(); });
    g.restore();
  });
  S.hits = hits; S.keys2d = keys;
}
/* The furniture can be pushed into place with a finger and resized with two: four corners placed by hand never
   give a perfect perspective, so the last word belongs to the eye. The correction is kept with the project. */
function adjApply() {
  const a = S.adj || (S.adj = { x: 0, y: 0, s: 1 });
  (PH.groups || []).forEach((g) => { g.G.position.copy(g.base).addScaledVector(g.ex, a.x).addScaledVector(g.ey, -a.y); g.G.scale.setScalar(a.s); });
}
let adjRaf = 0;
function adjDraw(fast) { // one redraw per screen frame: rebuilding the scene on every finger move crashes the phone
  if (adjRaf) return;
  adjRaf = requestAnimationFrame(() => { adjRaf = 0; adjApply(); PH.fast = !!fast; drawPhotoView(false); PH.fast = false; });
}
function adjReset() { S.adj = { x: 0, y: 0, s: 1 }; $('#adjReset').classList.remove('on'); adjDraw(false); }
function adjShow() { const a = S.adj || (S.adj = { x: 0, y: 0, s: 1 }); $('#adjReset').classList.toggle('on', !!(a.x || a.y || a.s !== 1)); }
(function () {
  const cv = $('#cv3'); let down = null, drag = null, pinch = null, pinchDone = false;
  const pts = new Map();
  const mmPerPx = () => { const z = (S.genZones || S.zones)[0] || DEFZ, r = cv.getBoundingClientRect(); return (pos(z.A) || 1000) / Math.max(60, (z.w || .6) * r.width); };
  cv.addEventListener('pointerdown', (e) => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s0: (S.adj || {}).s || 1 }; pinchDone = true; drag = null; return; }
    down = { x: e.clientX, y: e.clientY }; drag = { x: e.clientX, y: e.clientY, moved: false, a0: { ...(S.adj || { x: 0, y: 0, s: 1 }) } };
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY;
    const a = S.adj || (S.adj = { x: 0, y: 0, s: 1 });
    if (pinch && pts.size === 2) { const [u, v] = [...pts.values()]; a.s = clamp(pinch.s0 * (Math.hypot(u.x - v.x, u.y - v.y) / pinch.d), .35, 3); adjDraw(true); return; }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 7) return;
    drag.moved = true; down = null; const k = mmPerPx();
    a.x = drag.a0.x + dx * k; a.y = drag.a0.y + dy * k; adjDraw(true);
  });
  const end = (e) => {
    pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
    if (drag && drag.moved) { drag = null; adjShow(); adjDraw(false); return; }
    drag = null; if (pts.size === 0 && pinchDone) { pinchDone = false; adjShow(); adjDraw(false); }
  };
  cv.addEventListener('pointercancel', end);
  cv.addEventListener('pointerup', (e) => { end(e); });
  cv.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) { down = null; return; } down = null;
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * cv.width / r.width, y = (e.clientY - r.top) * cv.height / r.height;
    if (PH.ok && PH.scene) {
      const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(x / cv.width * 2 - 1, -(y / cv.height) * 2 + 1), PH.cam);
      const hit = ray.intersectObjects(PH.picks, false)[0], o = hit && hit.object.userData.owner;
      if (o) { const st = getSt(o.userData.key); st.target = st.target > .5 ? 0 : 1; updateOpenBtn(); anim2D(); }
      return;
    }
    for (let i = S.hits.length - 1; i >= 0; i--) { const hb = S.hits[i]; if (x >= hb.x0 && x <= hb.x1 && y >= hb.y0 && y <= hb.y1) { const st = getSt(hb.key); st.target = st.target > .5 ? 0 : 1; updateOpenBtn(); anim2D(); break; } }
  });
})();
function anim2D() {
  if (S.anim2d) return; S.anim2d = true;
  const step = () => {
    let moving = false;
    if (PH.ok && PH.scene) { moving = applyOpens(PH.opens, true); if (S.view === 'photo') drawPhotoView(false); }
    else { S.keys2d.forEach((k) => { const st = getSt(k), d = st.target - st.t; if (Math.abs(d) > .004) { st.t += d * .2; moving = true; } else st.t = st.target; }); if (S.view === 'photo') drawProjection(); }
    if (moving && S.view === 'photo') requestAnimationFrame(step); else S.anim2d = false;
  };
  requestAnimationFrame(step);
}

/* ================= 3D view ================= */
const E = { ok: typeof THREE !== 'undefined', inited: false, running: false, framed: false, state: {}, opens: [], picks: [], mats: {} };
function lin(hex) { return new THREE.Color(hex).convertSRGBToLinear(); }
function woodTex(id) { const t = new THREE.CanvasTexture(texCanvas(finById(id), 512)); t.anisotropy = 8; t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
/* The same drawing read as sheen instead of colour: dense late wood is harder and shinier than the soft
   wood between the rings. Without it every panel had one flat gloss over it, which is what plastic does. */
function sheenTex(id) {
  const t = new THREE.CanvasTexture(texCanvas(finById(id), 512)); t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function mat(id) {
  if (E.mats[id]) return E.mats[id]; let m;
  if (id.startsWith('h:')) { const hf = hfinById(id.slice(2)); m = hf.wood ? new THREE.MeshStandardMaterial({ map: woodTex('chene'), roughness: .65 }) : new THREE.MeshStandardMaterial({ color: lin(hf.c), metalness: hf.metal, roughness: hf.rough }); }
  else if (id === 'leather') m = new THREE.MeshStandardMaterial({ color: lin('#7A4A2A'), roughness: .75 });
  else if (id === 'dark') m = new THREE.MeshStandardMaterial({ color: 0x141110, roughness: .9 });
  else { const f = finById(id); m = f.wood ? new THREE.MeshStandardMaterial({ map: woodTex(f.id), roughnessMap: sheenTex(f.id), roughness: .62, envMapIntensity: .85, vertexColors: true }) : new THREE.MeshStandardMaterial({ color: lin(f.c), roughness: .45, envMapIntensity: .95, map: woodTex(f.id), roughnessMap: sheenTex(f.id), vertexColors: true }); if (!f.wood) m.color = new THREE.Color(0xffffff); }
  return (E.mats[id] = m);
}
const TILE = 640;
/* The grain runs along the length of each piece and starts at a different place on the board for each one.
   Worked out per vertex from the face normal, so a panel can be subdivided without breaking its wood. */
function uvBox(geo, w, h, d, seed) {
  const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
  const ox = (seed * .37) % 1, oy = (seed * .61) % 1;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(nor.getX(i)), ny = Math.abs(nor.getY(i));
    let u, v, U, V;
    if (nx > .5) { u = pos.getZ(i); v = pos.getY(i); U = d; V = h; }
    else if (ny > .5) { u = pos.getX(i); v = pos.getZ(i); U = w; V = d; }
    else { u = pos.getX(i); v = pos.getY(i); U = w; V = h; }
    if (V > U * 1.15) uv.setXY(i, v / (TILE * 2.2) + ox, u / TILE + oy);
    else uv.setXY(i, u / (TILE * 2.2) + ox, v / TILE + oy);
  }
  uv.needsUpdate = true;
}
/* The depth of the piece being built, so a panel knows how far inside the furniture each of its corners sits.
   Set once per module; every box, front, drawer and prop below it inherits it. */
let BX_D = 0;
function bx(w, h, d, m, x, y, z, parent) {
  const W = Math.max(w, 1), H = Math.max(h, 1), D2 = Math.max(d, 1);
  // enough vertices across a panel to carry a gradient: the contact shadows below are painted on the mesh itself
  const sg = (v) => clamp(Math.round(v / 70), 1, 8);
  const geo = new THREE.BoxGeometry(W, H, D2, sg(W), sg(H), sg(D2));
  uvBox(geo, W, H, D2, Math.abs(x * 13 + y * 7 + z * 3) % 97 / 97);
  // each panel comes from a different part of the board: a slight, fixed shift of tone per panel keeps them from looking cloned
  if (m.vertexColors) {
    const seed = Math.abs(Math.round(x * 7 + y * 3 + z * 11 + w)) % 1000, r = rng(seed), lum = .95 + r() * .1, warm = .99 + r() * .02;
    const pos = geo.attributes.position, nor = geo.attributes.normal, n = pos.count, col = new Float32Array(n * 3);
    /* Light baked into the wood itself, which is what the scene was missing: a room lights the front edge of a
       case and barely reaches its back, and a face turned towards the floor gets far less than one turned up.
       Without it every surface came out at the same brightness, and the furniture read as moulded plastic. */
    const R = 75;   // how far a contact shadow creeps out from a joint
    for (let i = 0; i < n; i++) {
      const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
      const depth = BX_D > 1 ? clamp((z + d / 2 + pz) / BX_D, 0, 1) : 1;
      let a = BX_D > 1 ? .5 + .5 * Math.pow(depth, .7) : 1;
      const nx = nor.getX(i), ny = nor.getY(i);
      if (ny < -.5) a *= .74; else if (ny > .5) a *= 1.05;
      /* Every edge of a panel butts against another one — except the one facing the room, which is why a
         piece of furniture has a dark seam in each inner angle and a bright line along its front edge. */
      let edge = 1e9;
      if (Math.abs(ny) > .5) edge = Math.min(W / 2 - Math.abs(px), D2 / 2 + pz);
      else if (Math.abs(nx) > .5) edge = Math.min(H / 2 - Math.abs(py), D2 / 2 + pz);
      if (edge < R) a *= .58 + .42 * Math.pow(Math.max(0, edge) / R, .6);
      const v = lum * a;
      col[i * 3] = v * warm; col[i * 3 + 1] = v; col[i * 3 + 2] = v / warm;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  const me = new THREE.Mesh(geo, m);
  me.position.set(x + w / 2, y + h / 2, z + d / 2); me.castShadow = true; me.receiveShadow = true; parent.add(me); return me;
}
function makeHandle(h, m, orient, fw) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner); const H90 = Math.PI / 2;
  const cyl = (r, len, seg) => new THREE.CylinderGeometry(r, r, len, seg || 24);
  const A = (geo, mm, x, y, z, rx, ry, rz) => { const me = new THREE.Mesh(geo, mm); me.position.set(x, y, z); me.rotation.set(rx || 0, ry || 0, rz || 0); me.castShadow = true; inner.add(me); return me; };
  switch (h.shape) {
    case 'bar': { const L = h.L, r = h.r || 5, so = L / 2 - Math.min(14, L * .12); A(cyl(r, L, h.seg), m, 0, 0, 24); A(new THREE.SphereGeometry(r, 16, 10), m, 0, L / 2, 24); A(new THREE.SphereGeometry(r, 16, 10), m, 0, -L / 2, 24); A(cyl(3.5, 24), m, 0, so, 12, H90); A(cyl(3.5, 24), m, 0, -so, 12, H90); break; }
    case 'flat': { const L = h.L; A(new THREE.BoxGeometry(9, L, 6), m, 0, 0, 22); A(cyl(3.5, 22), m, 0, L / 2 - 12, 11, H90); A(cyl(3.5, 22), m, 0, -(L / 2 - 12), 11, H90); break; }
    case 'arc': { const tor = new THREE.Mesh(new THREE.TorusGeometry(h.L / 2, 4, 12, 32, Math.PI), m); tor.rotation.z = -H90; tor.castShadow = true; const w = new THREE.Group(); w.rotation.y = -H90; w.add(tor); inner.add(w); break; }
    case 'tbar': A(cyl(4.5, 24), m, 0, 0, 12, H90); A(cyl(5, 60), m, 0, 0, 26, 0, 0, H90); A(new THREE.SphereGeometry(5, 12, 8), m, 30, 0, 26); A(new THREE.SphereGeometry(5, 12, 8), m, -30, 0, 26); break;
    case 'knob': A(cyl(6, 14), m, 0, 0, 7, H90); A(cyl(15, 8), m, 0, 0, 16, H90); A(new THREE.SphereGeometry(15, 24, 10, 0, Math.PI * 2, 0, H90 * .6), m, 0, 0, 20, H90); break;
    case 'knobsq': A(new THREE.BoxGeometry(12, 12, 10), m, 0, 0, 5); A(new THREE.BoxGeometry(26, 26, 10), m, 0, 0, 15); break;
    case 'mush': A(cyl(5, 16), m, 0, 0, 8, H90); A(new THREE.SphereGeometry(20, 24, 12, 0, Math.PI * 2, 0, H90), m, 0, 0, 16, H90); break;
    case 'ball': A(cyl(5, 10), m, 0, 0, 5, H90); A(new THREE.SphereGeometry(15, 24, 16), m, 0, 0, 22); break;
    case 'shell': { const me = A(new THREE.CylinderGeometry(17, 17, 70, 24, 1, false, -H90, Math.PI), m, 0, 0, 0); me.scale.z = .55; break; }
    case 'ring': A(cyl(7, 12), m, 0, 0, 6, H90); A(new THREE.TorusGeometry(17, 2.6, 10, 32), m, 0, -19, 13); break;
    case 'drop': A(cyl(5, 14), m, -30, 0, 7, H90); A(cyl(5, 14), m, 30, 0, 7, H90); A(new THREE.TorusGeometry(30, 3, 10, 24, Math.PI), m, 0, 0, 14, 0, 0, Math.PI); break;
    case 'leather': A(new THREE.BoxGeometry(24, 95, 4), mat('leather'), 0, -10, 2); A(new THREE.SphereGeometry(4, 12, 8), m, 0, 28, 5); break;
    case 'recess': A(cyl(20, 2.5), mat('dark'), 0, 0, .6, H90); A(new THREE.TorusGeometry(20, 2.2, 10, 32), m, 0, 0, 1); break;
    case 'gorge': A(new THREE.BoxGeometry(fw * .94, 14, 14), m, 0, 0, 6); break;
    case 'cut': A(new THREE.BoxGeometry(Math.min(110, fw * .4), 26, 2), mat('dark'), 0, 0, .6); break;
    default: break;
  }
  if (orient === 'h' && !['gorge', 'cut', 'drop', 'leather', 'tbar'].includes(h.shape)) inner.rotation.z = H90;
  return g;
}
/* Les matieres bois portent leur lumiere dans les couleurs de sommets : c'est ce qui donne au meuble son
   relief. Un pied, lui, n'est pas un panneau — il n'a pas ces couleurs, et la matiere telle quelle le rendait
   entierement noir. On lui donne donc la meme matiere sans cette lecture, mise en cache une fois pour toutes. */
function plainMat(m) {
  if (!m || !m.vertexColors) return m;
  E.plain = E.plain || new Map();
  if (!E.plain.has(m)) { const c = m.clone(); c.vertexColors = false; E.plain.set(m, c); }
  return E.plain.get(m);
}
function leg3D(G, f, L, mS, x, z, h) {
  const cx = x + 25, cz = z + 25, m = f.mat === 'wood' ? plainMat(mS) : mat('h:' + (f.mat === 'laiton' ? 'laiton' : 'noir'));
  const add = (geo, px, py, pz, rz, mm) => { const me = new THREE.Mesh(geo, mm || m); me.position.set(px, py, pz); me.rotation.set(0, 0, rz || 0); me.castShadow = true; G.add(me); return me; };
  // La platine de fixation des pieds metalliques, et le patin sous les pieds droits : deux details qui
  // manquaient et sans lesquels un pied ressemble a un baton plante dans le sol.
  const plate = (pw, pd, th) => add(new THREE.BoxGeometry(pw, th, pd), cx, h - th / 2, cz, 0, mat('h:noir'));
  switch (f.shape) {
    case 'taper': {                                    // fuseau : galbe et tres leger devers vers l'exterieur
      const o = cx < L.W / 2 ? -1 : 1;
      add(new THREE.CylinderGeometry(21, 12, h, 28), cx + o * h * .035, h / 2, cz, o * .06); break; }
    case 'splay': { const o = cx < L.W / 2 ? -1 : 1; add(new THREE.CylinderGeometry(20, 12, h * 1.04, 28), cx + o * h * .09, h / 2, cz, o * .18); plate(80, 56, 5); break; }
    case 'cyl': add(new THREE.CylinderGeometry(19, 21, h - 5, 32), cx, (h - 5) / 2, cz); plate(58, 58, 5); break;
    case 'thin': add(new THREE.BoxGeometry(19, h - 4, 19), cx, (h - 4) / 2, cz); plate(62, 62, 4); break;
    case 'hairpin': { const a = Math.atan2(25, h), len = h / Math.cos(a); add(new THREE.CylinderGeometry(4, 4, len, 12), cx - 12.5, h / 2, cz, a); add(new THREE.CylinderGeometry(4, 4, len, 12), cx + 12.5, h / 2, cz, -a); plate(62, 44, 5); break; }
    case 'caster': { const wr = Math.min(h * .42, 32); plate(52, 52, 6); add(new THREE.BoxGeometry(8, Math.max(1, h - 6 - wr), 30), cx, (h - 6 + wr) / 2, cz); const w = add(new THREE.CylinderGeometry(wr, wr, 18, 24), cx, wr, cz, Math.PI / 2, mat('dark')); w.rotation.set(0, 0, Math.PI / 2); break; }
    default: add(new THREE.BoxGeometry(45, h, 45), cx, h / 2, cz);
  }
}
function init3D() {
  if (E.inited || !E.ok) return;
  try {
    const cv = $('#cv3d');
    E.r = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
    E.r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    E.r.outputEncoding = THREE.sRGBEncoding; E.r.shadowMap.enabled = true; E.r.shadowMap.type = THREE.PCFSoftShadowMap;
    E.r.toneMapping = THREE.ACESFilmicToneMapping; E.r.toneMappingExposure = .84; E.r.physicallyCorrectLights = false;
    E.scene = new THREE.Scene(); E.cam = new THREE.PerspectiveCamera(35, 4 / 3, .05, 60);
    E.env = makeEnv(E.r); if (E.env) E.scene.environment = E.env;
    E.hemi = new THREE.HemisphereLight(0xfffaf2, 0x8a8178, .3); E.scene.add(E.hemi); E.scene.fog = new THREE.Fog(0xFBFAF9, 7.5, 16);
    const spot = new THREE.SpotLight(0xffe7c7, .35, 0, .6, .85, 1); spot.position.set(.4, 3.6, 3.4); spot.target.position.set(0, .3, 0); E.scene.add(spot, spot.target);
    const dl = new THREE.DirectionalLight(0xfff1e0, .95); dl.position.set(-2.2, 3.6, 2.6); dl.castShadow = true; dl.shadow.mapSize.set(2048, 2048); dl.shadow.radius = 5; dl.shadow.normalBias = .004;
    Object.assign(dl.shadow.camera, { left: -3.5, right: 3.5, top: 3, bottom: -1, near: .5, far: 12 }); dl.shadow.bias = -0.0008; E.scene.add(dl);
    E.key = dl; E.keyPos = dl.position.clone();
    // the light of the whole room, sampled one direction per frame while the view is still (see renderFrame)
    const sky = new THREE.DirectionalLight(0xf7f4ef, 0); sky.castShadow = true; sky.shadow.mapSize.set(1024, 1024); sky.shadow.bias = -0.0012; sky.shadow.normalBias = .006;
    Object.assign(sky.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: .5, far: 14 }); E.scene.add(sky, sky.target); E.sky = sky; E.acc = accInit(E.r);
    const tx = (c, rep) => { const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t; };
    /* A cyclorama, not a room: floor and wall are the same near-white and their seam is invisible, so the piece
       sits on paper with nothing but its own shadow under it — the way furniture is photographed for a product
       sheet. The painted wall, the textured floor and the skirting board all said "render of a room" instead. */
    E.floorMat = new THREE.MeshStandardMaterial({ color: 0xF8F7F5, roughness: .82, envMapIntensity: .30 });
    const bgTex = new THREE.CanvasTexture(bgCanvas()); bgTex.encoding = THREE.sRGBEncoding;
    E.wallMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, map: bgTex, roughness: .96, envMapIntensity: .46 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), E.floorMat); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; E.scene.add(floor);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), E.wallMat); wall.position.set(0, 2.5, 0); wall.receiveShadow = true; E.scene.add(wall);
    // a pool of light on the wall behind the furniture, the way a product is lit in a studio: it gives the picture depth
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(7, 4.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(haloCanvas()), transparent: true, opacity: .34, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
    halo.position.set(0, 1.5, .004); E.scene.add(halo);
    E.root = new THREE.Group(); E.root.scale.setScalar(.001); E.scene.add(E.root);
    E.orbit = { theta: .32, phi: 1.2, r: 4, target: new THREE.Vector3(0, .3, .2) }; E.ray = new THREE.Raycaster();
    /* One finger turns the furniture. Two fingers move it and zoom, around the point between them, so you can
       look closely at one drawer. While a finger is down the picture is drawn smaller and the shadows are kept
       as they are: what matters then is that it follows the hand. Full quality comes back on release. */
    const ptrs = new Map(); let down = null, pinch = 0, mid = null;
    const two = () => [...ptrs.values()];
    const dist = () => { const a = two(); return a.length < 2 ? 0 : (Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1); };
    const centre = () => { const a = two(); return a.length < 2 ? null : { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; };
    const panBy = (dx, dy) => { // move the point the camera looks at, in the plane of the screen
      const h = cv.clientHeight || 300, k = 2 * E.orbit.r * Math.tan(E.cam.fov * Math.PI / 360) / h;
      const right = new THREE.Vector3().setFromMatrixColumn(E.cam.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(E.cam.matrixWorld, 1);
      E.userView = true; E.orbit.target.addScaledVector(right, -dx * k).addScaledVector(up, dy * k);
      const ext = E.ext || { w: 2, h: 2 }; // never let the furniture be pushed out of sight
      E.orbit.target.x = clamp(E.orbit.target.x, -ext.w, ext.w); E.orbit.target.y = clamp(E.orbit.target.y, -.2, ext.h + .6); E.orbit.target.z = clamp(E.orbit.target.z, -1, 1.2);
    };
    const fast = E.setFast = (on) => { if (E.fast === on) return; E.fast = on; if (E.key) E.key.shadow.autoUpdate = !on; E.r.setPixelRatio(on ? 1 : Math.min(2, window.devicePixelRatio || 1)); E.dirty = true; };
    cv.addEventListener('pointerdown', (e) => {
      coachOff(); E.rTo = null; E.thTo = null; E.sweep = null; cv.setPointerCapture(e.pointerId);
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); fast(true);
      if (ptrs.size === 1) down = { x: e.clientX, y: e.clientY, moved: false };
      else { if (down) down.moved = true; pinch = dist(); mid = centre(); }
    });
    cv.addEventListener('pointermove', (e) => {
      const p = ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (ptrs.size === 2) {
        const d = dist(), c = centre();
        if (mid && c) panBy(c.x - mid.x, c.y - mid.y); // two fingers sliding together: move the view
        if (pinch && d) { const f = clamp(pinch / d, .5, 2), r0 = E.orbit.r; E.userView = true; E.orbit.r = clamp(r0 * f, .35, 14);
          if (c) { const h = cv.clientHeight || 300, cr = cv.getBoundingClientRect(); // zoom toward the point between the fingers
            panBy((c.x - cr.left - cr.width / 2) * (1 - E.orbit.r / r0), (c.y - cr.top - h / 2) * (1 - E.orbit.r / r0)); } }
        pinch = d; mid = c; return;
      }
      if (down) { if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) down.moved = true; if (down.moved) { E.orbit.theta -= dx * .008; E.orbit.phi = clamp(E.orbit.phi - dy * .006, .12, 1.56); } }
    });
    const up = (e) => {
      if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId);
      if (ptrs.size < 2) { pinch = 0; mid = null; }
      if (ptrs.size === 0) { fast(false); if (down && !down.moved && e.type === 'pointerup') pick(e); down = null; }
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); E.userView = true; E.rTo = null; E.thTo = null; E.orbit.r = clamp(E.orbit.r * (1 + e.deltaY * .0012), .35, 14); }, { passive: false });
    if (window.ResizeObserver) new ResizeObserver(resize3D).observe($('#stage3d'));
    E.inited = true;
  } catch (err) { E.ok = false; S.view = 'photo'; }
}
let STAGE_H = 340;
function stageSize() { // the 3D view takes the upper part of the screen and stays there while the settings scroll
  const sheet = $('#cellSheet'), editing = document.body.classList.contains('celledit') && sheet && !sheet.hidden;
  if (editing) {
    // the sheet's own height, worked out from its two detents rather than measured mid-animation
    const body = sheet.querySelector('.cbody'), grab = sheet.querySelector('.cgrab');
    const nat = (grab ? grab.offsetHeight : 0) + (body ? body.scrollHeight : 0) + 18;
    const h = clamp(nat, window.innerHeight * .34, window.innerHeight * (S.cellFull ? .68 : .52));
    const top = Math.max(0, $('#stage3d').getBoundingClientRect().top);   // the app's own header stays above
    STAGE_H = Math.round(clamp(window.innerHeight - h - top, 190, window.innerHeight));
  } else if (S.full) STAGE_H = Math.round(window.innerHeight);
  // la 3D prend la moitie de l'ecran : c'est elle qu'on regarde, les reglages defilent dessous
  else STAGE_H = Math.round(clamp(window.innerHeight * .5, 280, 560));
  document.documentElement.style.setProperty('--stageH', STAGE_H + 'px');
}
function resize3D() {
  stageSize(); if (!E.r) return; const w = $('#stage3d').clientWidth || 340, h = STAGE_H;
  E.r.setSize(w, h, false); $('#cv3d').style.height = h + 'px'; E.cam.aspect = w / h; E.cam.updateProjectionMatrix();
}
function pick(e) {
  const rc = $('#cv3d').getBoundingClientRect();
  const v = new THREE.Vector2(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
  E.ray.setFromCamera(v, E.cam);
  const hc = E.ray.intersectObjects(E.cellPicks || [], false)[0];
  const hit = E.ray.intersectObjects(E.picks, false)[0]; const o = hit && hit.object.userData.owner;
  if (o) { const st = getSt(o.userData.key); st.target = st.target > .5 ? 0 : 1; updateOpenBtn(); }
  if (hc) openCell(hc.object.userData.cell); else if (!o) closeCell();
}
const viewKeys = () => S.view === '3d' && E.inited ? E.opens.map((o) => o.userData.key) : S.keys2d;
function updateOpenBtn() { const ks = viewKeys(), b = $('#openAll'); b.hidden = !ks.length; const lab = ks.some((k) => getSt(k).target < .5) ? 'Tout ouvrir' : 'Tout fermer'; b.setAttribute('aria-label', lab); b.title = lab;
  const sp = b.querySelector('span'); if (sp) sp.textContent = lab === 'Tout ouvrir' ? 'Ouvrir' : 'Fermer'; syncDock(); b.classList.toggle('on', lab === 'Tout fermer'); }
$('#openAll').onclick = () => { const ks = viewKeys(); const open = ks.some((k) => getSt(k).target < .5); ks.forEach((k) => { getSt(k).target = open ? 1 : 0; }); updateOpenBtn(); if (S.view === 'photo') anim2D(); };
$('#recenter').onclick = () => { frame(); E.dirty = true; };
/* Plein ecran : la scene quitte la page pour couvrir tout l'ecran, puis y revient a sa place. On la deplace
   dans le document plutot que de la fixer sur place : son parent est en verre floute, et un element fixe
   dans du verre reste prisonnier de son cadre. */
function setFull(on) {
  on = !!on && S.view === '3d' && S.step === 4;
  if (on === !!S.full) return;
  const sw = document.querySelector('.stagewrap'); if (!sw) return;
  if (on) { if (S.selCell) closeCell(); S.fullPh = document.createComment('scene'); sw.before(S.fullPh); document.body.appendChild(sw); }
  else if (S.fullPh) { S.fullPh.replaceWith(sw); S.fullPh = null; }
  S.full = on; document.body.classList.toggle('stagefull', on);
  const b = $('#fullBtn'); b.setAttribute('aria-pressed', String(on)); b.querySelector('span').textContent = on ? 'Réduire' : 'Agrandir';
  b.setAttribute('aria-label', on ? 'Réduire la vue' : 'Agrandir la vue en plein écran');
  resize3D(); if (E.inited) { if (!E.userView) frame(); E.dirty = true; placeSpots(true); placeGrips(true); }
}
$('#fullBtn').onclick = () => { tap(8); setFull(!S.full); };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.full) setFull(false); });
let REG = null;
function register(obj, parts, data, key) {
  obj.userData = { ...data, key, ms: [] }; getSt(key); const R = REG || E; R.opens.push(obj);
  parts.forEach((p) => p && p.traverse((m) => { if (m.isMesh) { m.userData.owner = obj; R.picks.push(m); obj.userData.ms.push(m); } }));
}
/* An open door still stood between the eye and the inside of the case, whatever the angle. It now turns
   almost see-through as it opens, and stops casting a shadow while it is: you look straight through it and
   still see where it is. Each front gets its own copy of the material, so one door fading leaves the others
   alone; closing it puts the shared material back. */
function fadeFront(o, t) {
  const ms = o.userData.ms; if (!ms || !ms.length) return;
  const want = t < .03 ? 1 : Math.max(.2, 1 - .8 * Math.min(1, t));
  if (Math.abs((o.userData.op === undefined ? 1 : o.userData.op) - want) < .012) return;
  o.userData.op = want;
  const clear = want > .995;
  ms.forEach((m) => {
    if (!m.userData.srcMat) { m.userData.srcMat = m.material; m.userData.fadeMat = m.material.clone(); }
    if (clear) { m.material = m.userData.srcMat; m.castShadow = m.userData.shad !== false; }
    else {
      const fm = m.userData.fadeMat; fm.transparent = true; fm.opacity = want; fm.depthWrite = false;
      if (m.userData.shad === undefined) m.userData.shad = m.castShadow;
      m.material = fm; m.castShadow = false;
    }
  });
  E.dirty = true;
}
function applyOpens(list, step) {
  let moving = false;
  list.forEach((o) => {
    const st = getSt(o.userData.key), u = o.userData;
    if (step) { const dd = st.target - st.t; if (Math.abs(dd) > .003) { st.t += dd * .16; moving = true; } else st.t = st.target; }
    const t = st.t; if (u.kind === 'door') o.rotation.y = u.dir * t * 1.75; else if (u.kind === 'flap') o.rotation.x = t * 1.45;
    else if (u.kind === 'slidex') o.position.x = u.base + t * u.dist; else o.position.z = u.base + t * u.dist;
    fadeFront(o, t);
  });
  return moving;
}
function buildModule(G, L, mi, M, feet) {
  const t = L.t, W = L.W, H = L.H, D = L.D; BX_D = D;
  if (L.legs > 0 && !L.raised) {
    if (feet.hidden) { bx(W - 2 * feet.inset, L.legs, 18, M.mS, feet.inset, 0, D - 18 - feet.inset, G); bx(18, L.legs, D - 90, M.mS, feet.inset, 0, 40, G); bx(18, L.legs, D - 90, M.mS, W - feet.inset - 18, 0, 40, G); }
    else legXs(L).forEach((x) => [40, D - 90].forEach((z) => leg3D(G, feet, L, M.mS, x, z, L.legs)));
    const cm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(contactCanvas()), transparent: true, depthWrite: false, opacity: feet.hidden ? .9 : .65 });
    const cs = new THREE.Mesh(new THREE.PlaneGeometry(W + 260, D + 220), cm); cs.userData.own = true; cs.rotation.x = -Math.PI / 2; cs.position.set(W / 2, 1, D / 2); G.add(cs);
  }
  bx(W, t, D - 6, M.mS, 0, L.legs, 6, G);
  bx(t, L.y1 - L.y0, D - 6, M.mS, 0, L.y0, 6, G); bx(t, L.y1 - L.y0, D - 6, M.mS, W - t, L.y0, 6, G);
  bx(W, L.y1 - L.legs, 6, M.mS, 0, L.legs, 0, G);
  L.dividers.forEach((x) => bx(L.divT, L.y1 - L.y0, D - 6, M.mS, x, L.y0, 6, G));
  L.shelves.forEach((s) => bx(s.w, t, D - 26, M.mS, s.x, s.y, 6, G));
  if (L.topT) bx(W, L.topT, L.topD, M.mP, 0, H - L.topT, 0, G);
  if (L.capT) L.boxes.forEach((b) => bx(b.x1 - b.x0, L.capT, D - 6, M.mS, b.x0, H - L.capT, 6, G));   // le dessus de chaque caisson en kit
  L.cells.forEach((c) => addInner(G, c, L, M));
  frontsOf(L, mi).forEach((f) => addFront(G, f, L, M));
  addDetails(G, L); addProps(G, L);
  // contact shading inside every case: back panel and floor of the case
  const aoK = REG && REG !== E ? 'aoMatPh' : 'aoMat', aoM = E[aoK] || (E[aoK] = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(aoCanvas()), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  L.cells.forEach((c) => {
    const bk = new THREE.Mesh(new THREE.PlaneGeometry(c.w, c.h), aoM); bk.position.set(c.x + c.w / 2, c.y + c.h / 2, 6.6); G.add(bk);
    const bt = new THREE.Mesh(new THREE.PlaneGeometry(c.w, D - 10), aoM); bt.rotation.x = -Math.PI / 2; bt.position.set(c.x + c.w / 2, c.y + .8, (D + 6) / 2); G.add(bt);
  });
  // invisible touch targets, one per case, to open the edit menu
  (L.vdivs || []).forEach((v) => bx(L.t, v.h, D - 26, M.mS, v.x, v.y, 6, G));
  L.cells.forEach((c) => {
    const [ci, ri, pi] = c.key.split('-').map(Number);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(c.w, c.h), new THREE.MeshBasicMaterial()); pl.visible = false;
    pl.position.set(c.x + c.w / 2, c.y + c.h / 2, D + 24); pl.userData.cell = { mi, ci, ri, pi }; G.add(pl); E.cellPicks.push(pl);
    pl.userData.cw = c.w; pl.userData.ch = c.h;
    const sc = S.selCell;
    if (sc && sc.mi === mi && sc.ci === ci && sc.ri === ri && (sc.pi || 0) === pi) {
      const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(c.w + 6, c.h + 6, D + 30)), new THREE.LineBasicMaterial({ color: 0xB9782A, toneMapped: false }));
      box.position.set(c.x + c.w / 2, c.y + c.h / 2, (D + 30) / 2 + 2); G.add(box);
    }
  });
}
/* A plain 1.80 m figure, drawn to the millimetre: head at 1800, eyes at about 1650, hand at 750.
   Deliberately featureless and matte, so it gives the scale without competing with the furniture. */
function silhouette(root, x, depth) {
  const m = E.mats.manikin || (E.mats.manikin = new THREE.MeshStandardMaterial({ color: 0xA9A49C, roughness: .85, metalness: 0 }));
  const g = new THREE.Group(); g.position.set(x, 0, Math.max(240, depth * .5)); root.add(g);
  const part = (w, h, d, px, py, pz, geo) => { const me = new THREE.Mesh(geo || new THREE.BoxGeometry(w, h, d), m); me.position.set(px, py + h / 2, pz); me.castShadow = true; me.receiveShadow = true; g.add(me); return me; };
  [-105, 105].forEach((dx) => part(120, 900, 150, dx, 0, 0));          // legs, floor to 900
  part(380, 560, 200, 0, 880, 0);                                      // body, 880 to 1440
  [-245, 245].forEach((dx) => { const a = part(95, 560, 110, dx, 870, 0); a.rotation.z = dx > 0 ? .04 : -.04; }); // arms
  part(150, 130, 150, 0, 1430, 0);                                     // neck
  const head = new THREE.Mesh(new THREE.SphereGeometry(115, 20, 14), m); head.position.set(0, 1685, 0); head.scale.set(1, 1.15, 1.05); head.castShadow = true; g.add(head); // top at 1800
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(900, 700), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(contactCanvas()), transparent: true, depthWrite: false, opacity: .5 }));
  sh.userData.own = true; sh.rotation.x = -Math.PI / 2; sh.position.set(0, 1.5, 0); g.add(sh);
  return g;
}
function matsFor(cu) { return { mS: mat(cu.structure), mF: mat(cu.facades), mP: mat(cu.plateau), mH: mat('h:' + cu.hfin), crate: mat('pin'), h: handleById(cu.poignee) }; }
function addFront(G, f, L, M) {
  const D = L.D, ft = 18;
  if (f.kind === 'porte') {
    const piv = new THREE.Group(); piv.position.set(f.side === 'L' ? f.x : f.x + f.w, f.y, D); G.add(piv);
    const panel = bx(f.w, f.h, ft, M.mF, f.side === 'L' ? 0 : -f.w, 0, 0, piv);
    const hg = makeHandle(M.h, M.mH, 'v', f.w);
    if (M.h.top) hg.position.set(f.side === 'L' ? f.w / 2 : -f.w / 2, f.h - 14, ft); else hg.position.set(f.side === 'L' ? f.w - 40 : -(f.w - 40), f.h / 2, ft);
    piv.add(hg); register(piv, [panel, hg], { kind: 'door', dir: f.side === 'L' ? -1 : 1 }, f.key); return;
  }
  if (f.kind === 'coulissant' || f.kind === 'rainure') {
    const th = f.th || 18, groove = f.kind === 'rainure';
    // on rails the leaves hang in front of the carcass; in grooves they sit just inside it
    const z = groove ? D - 14 - (1 - f.lane) * (th + 6) : D + 2 + f.lane * (th + 4);
    const gr = new THREE.Group(); gr.position.set(f.x, f.y, z); G.add(gr);
    const panel = bx(f.w, f.h, th, M.mF, 0, 0, 0, gr);
    // a sliding leaf has no handle standing out, it would hit the other one: a recessed finger pull instead
    const lead = f.lane ? 26 : f.w - 26;
    const pull = new THREE.Mesh(new THREE.BoxGeometry(Math.max(14, th * 1.2), Math.min(f.h * .5, 150), 3), mat('dark'));
    pull.position.set(lead, f.h / 2, th); gr.add(pull);
    const step = f.step || (f.w - clamp(f.w * .06, 20, 45));
    register(gr, [panel, pull], { kind: 'slidex', dist: f.lane ? -step : 0, base: f.x }, f.key); return;
  }
  if (f.kind === 'abattant') {
    const piv = new THREE.Group(); piv.position.set(f.x, f.y, D); G.add(piv);
    const panel = bx(f.w, f.h, ft, M.mF, 0, 0, 0, piv);
    const hg = makeHandle(M.h, M.mH, 'h', f.w); hg.position.set(f.w / 2, M.h.top ? f.h - 14 : f.h - 40, ft); piv.add(hg);
    register(piv, [panel, hg], { kind: 'flap' }, f.key); return;
  }
  const gr = new THREE.Group(); G.add(gr);
  if (f.kind === 'tiroir') {
    gr.position.set(f.x, f.y, D);
    const panel = bx(f.w, f.h, ft, M.mF, 0, 0, 0, gr);
    const bd = Math.max(100, D - 70), bh = Math.max(40, Math.min(f.h - 30, 180));
    bx(f.w - 40, 12, bd, M.mS, 20, 10, -bd, gr); bx(12, bh, bd, M.mS, 20, 10, -bd, gr); bx(12, bh, bd, M.mS, f.w - 32, 10, -bd, gr); bx(f.w - 40, bh, 12, M.mS, 20, 10, -bd, gr);
    const hg = makeHandle(M.h, M.mH, 'h', f.w); hg.position.set(f.w / 2, M.h.top ? f.h - 14 : f.h * .62, ft); gr.add(hg);
    register(gr, [panel, hg], { kind: 'slide', dist: bd * .75, base: D }, f.key);
  } else {
    const cw = f.w, ch = f.h, cd = f.d, th = 12, base = D - cd - 14; gr.position.set(f.x, f.y, base);
    const front = bx(cw, ch, th, M.crate, 0, 0, cd - th, gr);
    bx(cw, th, cd, M.crate, 0, 0, 0, gr); bx(th, ch, cd, M.crate, 0, 0, 0, gr); bx(th, ch, cd, M.crate, cw - th, 0, 0, gr); bx(cw, ch, th, M.crate, 0, 0, 0, gr);
    let hg;
    if (['none', 'cut'].includes(M.h.shape)) { hg = new THREE.Mesh(new THREE.BoxGeometry(Math.min(90, cw * .3), 22, 2), mat('dark')); hg.position.set(cw / 2, ch - 34, cd + 1); }
    else { hg = makeHandle(M.h, M.mH, 'h', cw); hg.position.set(cw / 2, M.h.top ? ch - 14 : ch - 50, cd); }
    gr.add(hg);
    register(gr, [front, hg], { kind: 'slide', dist: cd * .7, base }, f.key);
  }
}
/* What goes in the cases, drawn simply so the plan reads at a glance: a box, an amp, speakers, records, books, crates.
   Dark matte objects, slightly inset, never touching the fronts (closed cases stay empty, you cannot see inside). */
function addProps(G, L) {
  const D = L.D, dark = mat('dark'), grey = E.mats.propGrey || (E.mats.propGrey = new THREE.MeshStandardMaterial({ color: 0x2b2d31, roughness: .55, metalness: .25 }));
  const paper = E.mats.propPaper || (E.mats.propPaper = new THREE.MeshStandardMaterial({ color: 0xcfc6b4, roughness: .9 }));
  const cloth = E.mats.propCloth || (E.mats.propCloth = new THREE.MeshStandardMaterial({ color: 0x5a5e66, roughness: .95 }));
  const box = (w, h, d, m, x, y, z) => { const me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); me.position.set(x + w / 2, y + h / 2, z + d / 2); me.castShadow = true; me.receiveShadow = true; G.add(me); return me; };
  L.cells.forEach((c) => {
    if (c.type !== 'ouvert' || c.rod) return;
    const k = String(c.contenu || '').toLowerCase(), cx = c.x + c.w / 2, zBack = Math.max(8, D - 20), seed = rng(Math.round(c.x + c.y * 7));
    if (/ampli|lecteur|console/.test(k)) { const w = Math.min(c.w - 40, k.includes('console') ? 300 : 430), h = Math.min(c.h - 30, k.includes('console') ? 60 : 110), d = Math.min(D - 60, 340); const b = box(w, h, d, grey, cx - w / 2, c.y + 2, zBack - d); const led = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * .7, 240), 4, 1), new THREE.MeshBasicMaterial({ color: 0x9ad7ff, toneMapped: false })); led.position.set(cx, c.y + h * .55, zBack + .6); G.add(led); }
    else if (/box|décodeur|decodeur/.test(k)) { const w = Math.min(c.w - 60, 240), h = Math.min(c.h - 40, 40), d = Math.min(D - 80, 200); box(w, h, d, grey, cx - w / 2, c.y + 2, zBack - d - 20); }
    else if (/enceinte/.test(k)) { const w = Math.min(c.w - 50, 180), h = Math.min(c.h - 30, 260), d = Math.min(D - 60, 200); box(w, h, d, cloth, cx - w / 2, c.y + 2, zBack - d); }
    else if (/vinyle/.test(k)) { const n = Math.max(6, Math.floor((c.w - 40) / 9)), x0 = c.x + 20, h = Math.min(c.h - 25, 312), d = Math.min(D - 50, 312); for (let i = 0; i < n; i++) { const t = 2 + seed() * 3, lean = seed() * 4; const m = box(t, h - lean, d, i % 3 ? paper : dark, x0 + i * ((c.w - 40) / n), c.y + 2, zBack - d); m.rotation.z = (seed() - .5) * .02; } }
    else if (/livre|poche|beaux/.test(k)) { let x = c.x + 14; const h0 = Math.min(c.h - 20, k.includes('poche') ? 180 : k.includes('beaux') ? 300 : 230), d = Math.min(D - 40, 200); const tones = [0x6b3f2a, 0x2f4858, 0x8c8a7a, 0xb04a3a, 0x3a3a3a, 0xd9c7a4]; let i = 0; while (x < c.x + c.w - 30 && i < 40) { const t = 14 + seed() * 22, h = h0 * (.75 + seed() * .25); const m = E.mats['bk' + (i % 6)] || (E.mats['bk' + (i % 6)] = new THREE.MeshStandardMaterial({ color: tones[i % 6], roughness: .8 })); box(t, h, d, m, x, c.y + 2, zBack - d); x += t + 1.5; i++; if (seed() < .12) x += 30; } }
    else if (/chaussure/.test(k)) { let x = c.x + 20; let i = 0; while (x + 90 < c.x + c.w - 10 && i < 8) { box(90, 60, Math.min(D - 60, 260), i % 2 ? dark : cloth, x, c.y + 2, zBack - Math.min(D - 60, 260)); x += 105; i++; } }
    else if (/pull|linge|vêtement|vetement/.test(k)) { let y = c.y + 2; for (let i = 0; i < 3 && y + 60 < c.y + c.h - 10; i++) { box(Math.min(c.w - 60, 320), 55, Math.min(D - 80, 280), i % 2 ? cloth : paper, cx - Math.min(c.w - 60, 320) / 2, y, zBack - Math.min(D - 80, 280)); y += 62; } }
    else if (/aspirateur/.test(k)) { box(60, Math.min(c.h - 60, 1100), 60, grey, cx - 30, c.y + 2, zBack - 140); box(240, 60, 240, grey, cx - 120, c.y + 2, zBack - 250); }
    else if (/valise/.test(k)) { box(Math.min(c.w - 60, 420), Math.min(c.h - 30, 260), Math.min(D - 60, 300), grey, cx - Math.min(c.w - 60, 420) / 2, c.y + 2, zBack - Math.min(D - 60, 300)); }
    else if (/vin|bouteille/.test(k)) { const n = Math.floor((c.w - 40) / 95); for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(38, 38, Math.min(D - 60, 300), 14), dark); b.rotation.x = Math.PI / 2; b.position.set(c.x + 60 + i * 95, c.y + 40, zBack - Math.min(D - 60, 300) / 2); G.add(b); } }
  });
  // the turntable on top, when asked
  if ((curItems().platine || 0) > 0 && !L.raised && L.W >= 900 && S.project === 'tv') {
    const x = L.W - 480 - 40, y = L.H, z = (L.D - 360) / 2;
    box(450, 60, 360, mat('chene'), x, y, z); const pl = new THREE.Mesh(new THREE.CylinderGeometry(150, 150, 8, 40), dark); pl.position.set(x + 200, y + 64, z + 180); G.add(pl);
    const arm = box(10, 8, 160, grey, x + 390, y + 70, z + 90); arm.rotation.y = .25;
  }
}
/* What goes inside a cupboard: hidden drawers at the bottom, shelves above, the rod on top. Drawers behind a
   full-height door are how a dressing is really built, so they are drawn inside, visible when the door opens. */
function innerPieces(c, L) {
  const inn = c.inner; if (!inn) return [];
  const nD = clamp(Math.round(num(inn.drawers)), 0, 4), nS = clamp(Math.round(num(inn.shelves)), 0, 5);
  if (!nD && !nS) return [];
  const t = L.t, D = L.D, out = [], x = c.x + 14, w = c.w - 28, d = Math.max(150, D - 90), z = 24;
  const avail = c.h - 24, part = nD && nS ? .58 : nD ? .94 : 0;
  const dh = nD ? clamp(Math.min(230, avail * part / nD) - 8, 85, 230) : 0;
  // jamais plus de tiroirs que la case n'en contient : au-dela, ils sortaient par le haut de la case
  const nFit = dh ? Math.min(nD, Math.floor((c.h - 10) / (dh + 10))) : 0;
  let y = c.y + 10;
  for (let i = 0; i < nFit; i++) { out.push({ kind: 'drawer', x, y, w, h: dh, d, z, n: i + 1 }); y += dh + 10; }
  const top = c.y + c.h - (c.rod ? 150 : 16), room = top - y;
  if (nS && room > (nS + 1) * 90) { const gap = room / (nS + 1); for (let i = 1; i <= nS; i++) out.push({ kind: 'shelf', x, y: y + gap * i, w, h: t, d: D - 40, z: 12, n: i }); }
  return out;
}
function addInner(G, c, L, M) {
  const th = 14;
  innerPieces(c, L).forEach((o) => {
    if (o.kind === 'shelf') { bx(o.w, o.h, o.d, M.mS, o.x, o.y, o.z, G); return; }
    bx(o.w, th, o.d, M.mS, o.x, o.y, o.z, G);                                  // bottom
    bx(th, o.h, o.d, M.mS, o.x, o.y, o.z, G); bx(th, o.h, o.d, M.mS, o.x + o.w - th, o.y, o.z, G); // sides
    bx(o.w, o.h, th, M.mS, o.x, o.y, o.z, G);                                   // back
    bx(o.w, o.h, 16, M.mF, o.x, o.y, o.z + o.d - 16, G);                        // front, inside the cupboard
  });
}
function addDetails(G, L) {
  L.cells.filter((c) => c.rod).forEach((c) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, c.w - 8, 16), mat('h:chrome')); rod.rotation.z = Math.PI / 2; rod.position.set(c.x + c.w / 2, c.y + c.h - 60, L.D / 2); rod.castShadow = true; G.add(rod);
    [c.x + 6, c.x + c.w - 6].forEach((x) => { const sup = new THREE.Mesh(new THREE.BoxGeometry(8, 34, 30), mat('h:chrome')); sup.position.set(x, c.y + c.h - 60, L.D / 2); G.add(sup); });
  });
  L.details.forEach((d) => {
    if (d.type === 'passe_cable') {
      const r = d.dia / 2, ring = new THREE.Mesh(new THREE.TorusGeometry(r + 2, 4, 10, 32), mat('h:noir')), hole = new THREE.Mesh(new THREE.CircleGeometry(r, 32), mat('dark'));
      if (d.face === 'plateau') { ring.rotation.x = Math.PI / 2; hole.rotation.x = -Math.PI / 2; ring.position.set(d.x, L.H + 1, d.y); hole.position.set(d.x, L.H + .6, d.y); }
      else { ring.position.set(d.x, d.y, 7); hole.position.set(d.x, d.y, 6.6); }
      G.add(ring, hole);
    } else if (d.type === 'aeration') {
      const n = Math.max(2, Math.floor(d.w / 30));
      for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(14, d.h, 1), mat('dark')); s.position.set(d.x - d.w / 2 + 15 + i * 30, d.y, 6.6); G.add(s); }
    } else if (d.type === 'fixation_murale') {
      [L.W * .2, L.W * .8].forEach((x) => { const b = new THREE.Mesh(new THREE.BoxGeometry(40, 40, 3), mat('h:inox')); b.position.set(x, L.y1 - 30, -1.5); G.add(b); });
    }
  });
}
function placeModules(p) {
  const img = S.photo, asp = img && img.naturalWidth ? img.naturalHeight / img.naturalWidth : .7;
  const mods = p.modules.map((m, mi) => { const z = zoneFor(m, mi) || DEFZ; return { m, mi, z, L: layoutModule(m, z) }; });
  const sc = mods.map((o) => ((o.z.w * 1000) / (pos(o.z.A) || o.L.W) + (o.z.h * 1000 * asp) / (pos(o.z.B) || o.L.H)) / 2);
  const s = sc.reduce((a, b) => a + b, 0) / sc.length || .4, minX = Math.min(...mods.map((o) => o.z.x * 1000));
  const placed = [];
  [...mods].sort((a, b) => a.z.x - b.z.x).forEach((o) => {
    let x = (o.z.x * 1000 - minX) / s; const y = num(o.z.D);
    for (let guard = 0, moved = true; moved && guard < 30; guard++) {
      moved = false;
      for (const q of placed) { if (x < q.x + q.L.W && x + o.L.W > q.x && y < q.y + q.L.H && y + o.L.H > q.y) { x = q.x + q.L.W; moved = true; } }
    }
    o.x = x; o.y = y; placed.push(o);
  });
  return mods;
}
/* L'apparition. A la premiere proposition, et a chaque changement de version, le meuble se monte sous les
   yeux : les panneaux descendent a leur place, du bas vers le haut, avec un leger rebond — comme les
   pages produit d'Apple montent un objet piece par piece. C'est le moment ou l'on comprend que ce meuble-la
   est fait a ses cotes. Rien ne bouge si le telephone demande de reduire les animations. */
const REDUCED = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeOutBack = (t) => { const c1 = 1.15, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function startReveal(k) {
  const items = [], rnd = rng(11);
  E.mods.forEach((md) => {
    const H = Math.max(300, md.L.H), drop = (380 + H * .6) * k;
    md.G.children.forEach((o) => {
      if (o.userData && o.userData.own) return;                     // l'ombre de contact reste posee au sol
      const y0 = o.position.y, rel = clamp(y0 / H, 0, 1.4);
      items.push({ o, y0, drop, delay: (rel * 760 + rnd() * 160) * k + md.mi * 130, dur: 560 + 420 * k });
      o.position.y = y0 + drop;
    });
  });
  if (!items.length) return;
  // un depart differe (sous l'ecran d'attente, ou un montage repris en cours) ; jamais une date passee :
  // un rendez-vous perime faisait finir le montage avant meme la premiere image
  const now = performance.now(), keep = E.revealAt && E.revealAt > now - 4000 ? E.revealAt : now;
  E.rv = { k, t0: keep, items }; E.revealAt = 0;
  document.body.classList.add('revealing');
}
function stepReveal() {
  const R = E.rv; if (!R) return false;
  const t = performance.now() - R.t0; let live = false;
  R.items.forEach((it) => { const u = clamp((t - it.delay) / it.dur, 0, 1); if (u < 1) live = true; it.o.position.y = it.y0 + it.drop * (1 - easeOutBack(u)); });
  if (!live) {
    E.rv = null; document.body.classList.remove('revealing'); E.dirty = true; placeSpots(true); placeGrips(true);
    // un lent tour de presentation, comme sur un plateau tournant, puis le meuble se pose et le rendu s'affine
    if (R.k >= 1 && !E.userView) E.sweep = { t0: performance.now(), th0: E.orbit.theta };
  }
  return true;
}
function build3D() {
  if (!E.inited) return; const p = currentProp(), cu = S.custom[S.active]; if (!p || !cu) return;
  // rebati en plein montage (un second rendu de la page) : le montage continue la ou il en etait
  const was = E.rv, reveal = E.revealNext || (was ? was.k : 0); E.revealNext = 0;
  if (was) { E.rv = null; E.revealAt = was.t0; document.body.classList.remove('revealing'); }
  // shared materials come from the cache and are kept; the see-through copy made for one front is its own
  while (E.root.children.length) { const c = E.root.children.pop(); c.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.userData && o.userData.fadeMat) o.userData.fadeMat.dispose(); }); }
  E.picks = []; E.opens = []; E.cellPicks = []; E.mods = []; REG = null;
  E.scene.background = lin('#FFFFFF');
  const M = matsFor(cu), feet = feetById(cu.pieds);
  let maxX = 0, maxY = 0, maxD = 0, tvMod = null;
  const mods3 = placeModules(p);
  /* L'obstacle lui-meme, en transparence : sans lui, un meuble qui s'arrete au milieu d'un mur ou qui
     commence a 85 cm du sol ressemble a une erreur. Avec lui, on voit tout de suite pourquoi. */
  mods3.forEach((o) => {
    const gh = o.z && o.z._ghosts; if (!gh || !gh.length) return;
    const off = num(o.z._off);
    gh.forEach((m) => {
      const geo = new THREE.BoxGeometry(Math.max(20, m.w), Math.max(20, m.h), Math.max(20, m.d));
      const g = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: lin('#C8BEB5'), roughness: .85, transparent: true, opacity: .55 }));
      g.position.set(o.x - off + m.x + m.w / 2, m.y + m.h / 2, 16 + m.d / 2);
      g.renderOrder = -1; E.root.add(g);
      // un trait sur les aretes : sans lui, un volume translucide sur fond blanc se devine a peine
      const ed = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: lin('#8D8275'), transparent: true, opacity: .8 }));
      ed.position.copy(g.position); E.root.add(ed);
    });
  });
  mods3.forEach((o) => {
    const L = o.L, G = new THREE.Group(); G.position.set(o.x, o.y, 16); E.root.add(G); E.mods.push({ mi: o.mi, G, L, m: o.m, z: o.z });
    maxX = Math.max(maxX, o.x + L.W); maxY = Math.max(maxY, o.y + L.H); maxD = Math.max(maxD, L.D);
    buildModule(G, L, o.mi, M, feet);
    if (!L.raised && (!tvMod || L.W > tvMod.L.W)) tvMod = { G, L };
  });
  if ((p.tv !== undefined ? p.tv : S.project === 'tv') && tvMod && tvMod.L.W >= 900) {
    const L = tvMod.L, tw = Math.min(1450, L.W * .7), th = tw * .5625, y0 = L.H + 70, cx = L.W * .5, cz = L.D * .45;
    const black = new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: .25, metalness: .2 }); black.userData = {};
    const screen = new THREE.MeshStandardMaterial({ color: 0x07090c, roughness: .22, metalness: .05, emissive: 0x040608, envMapIntensity: .3 });
    const tv = new THREE.Group(); tv.position.set(cx, y0, cz); tvMod.G.add(tv);
    const body = new THREE.Mesh(new THREE.BoxGeometry(tw, th, 28), black); body.position.set(0, th / 2, 0); body.castShadow = true; tv.add(body);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(tw - 14, th - 14), screen); scr.position.set(0, th / 2, 14.5); tv.add(scr);
    [-tw * .36, tw * .36].forEach((x) => { const f = new THREE.Mesh(new THREE.BoxGeometry(14, 70, 180), black); f.position.set(x, -35, 0); f.castShadow = true; tv.add(f); });
    maxY = Math.max(maxY, L.H + 70 + th);
  }
  if (S.manikin) silhouette(E.root, maxX + 420, maxD); // a 1.80 m figure beside the furniture: the only honest way to feel its size
  E.root.position.set((-maxX / 2 - (S.manikin ? 620 : 0)) * .001, 0, 0);
  const hAll = Math.max(maxY, S.manikin ? 1850 : 0); // the figure is taller than most furniture: the frame must hold both
  E.ctr = new THREE.Vector3(0, hAll / 2 * .001, maxD / 2 * .001);
  if (!E.userView) E.orbit.target.copy(E.ctr); // after a change, keep where the user was looking
  E.ext = { w: (maxX + (S.manikin ? 1400 : 0)) * .001, h: hAll * .001 }; E.dirty = true; E.envK = null;
  // la boite du meuble, dans le repere du groupe racine (en mm) : c'est elle que le cadrage fait tenir a l'ecran
  E.lbox = { x0: 0, x1: maxX + (S.manikin ? 980 : 0), y0: 0, y1: hAll, z0: 0, z1: maxD + 16 };
  updateOpenBtn(); buildSpots(); buildGrips();
  if (reveal && !REDUCED()) startReveal(reveal);
}
/* Le cadrage : le meuble remplit la bande libre entre les boutons du haut et ceux du bas, ni plus ni moins.
   On ne devine plus avec une marge forfaitaire : les huit coins de la boite du meuble sont projetes pour de
   vrai, a l'angle de depart et aux angles que prend la vue pendant le montage, et on recule juste assez pour
   qu'ils tiennent tous. */
function stageBand() {
  const st = $('#stage3d'), rc = st && st.getBoundingClientRect(); const band = { t: 14, b: 14, s: 14 };
  if (!rc || !rc.height) return band;
  const top = document.querySelector('.stagewrap .overlay.top'), dock = $('#dock3d');
  const t = top && top.offsetParent ? top.getBoundingClientRect() : null, d = dock && dock.offsetParent ? dock.getBoundingClientRect() : null;
  if (t && t.height) band.t = clamp(t.bottom - rc.top + 8, 14, rc.height * .3);
  if (d && d.height) band.b = clamp(rc.bottom - d.top + 8, 14, rc.height * .3);
  return band;
}
function fitRadius(W, H, band, thetas) {
  const lb = E.lbox; if (!lb || !E.root) return 4;
  const o = E.root.position, sc = .001, pts = [];
  for (const x of [lb.x0, lb.x1]) for (const y of [lb.y0, lb.y1]) for (const z of [lb.z0, lb.z1]) pts.push(new THREE.Vector3(o.x + x * sc, o.y + y * sc, o.z + z * sc));
  const cam = new THREE.PerspectiveCamera(E.cam.fov, W / H, E.cam.near, E.cam.far), tg = E.orbit.target, phi = E.orbit.phi, sp = Math.sin(phi), v = new THREE.Vector3();
  const fits = (r, th) => {
    cam.position.set(tg.x + r * sp * Math.sin(th), tg.y + r * Math.cos(phi), tg.z + r * sp * Math.cos(th)); cam.lookAt(tg); cam.updateMatrixWorld();
    return pts.every((p) => { v.copy(p).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; return v.z < 1 && x >= band.s && x <= W - band.s && y >= band.t && y <= H - band.b; });
  };
  let need = .5;
  thetas.forEach((th) => { let lo = .3, hi = 16; if (!fits(hi, th)) { need = Math.max(need, hi); return; } for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (fits(m, th)) hi = m; else lo = m; } need = Math.max(need, hi); });
  return need;
}
function frame(opt) {
  if (!E.ext) return; E.userView = false; E.orbit.theta = .32; E.orbit.phi = 1.2;
  if (E.ctr) E.orbit.target.copy(E.ctr);
  const W = (opt && opt.W) || $('#stage3d').clientWidth || 340, H = (opt && opt.H) || STAGE_H, band = (opt && opt.band) || stageBand();
  if (H - band.t - band.b < 60) { band.t = band.b = 10; }
  // l'angle de depart, celui ou la vue arrive, et le bout du balayage pendant le montage
  E.orbit.r = clamp(fitRadius(W, H, band, opt && opt.still ? [.32] : [.32, .04, -.1]), .6, 14);
}
/* Progressive render. While you turn the furniture, one quick frame. As soon as the view is still, the app keeps
   rendering it — each frame with the light coming from a slightly different place — and averages the frames:
   shadows turn soft, corners and the inside of the cases darken the way they do in a room, edges become smooth.
   That is how offline renderers get their "photo" look; here it settles in under a second, then rendering stops. */
function accInit(r) {
  try {
    const gl = r.getContext(), ok = r.capabilities.isWebGL2 ? (gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')) : (gl.getExtension('OES_texture_half_float') && gl.getExtension('EXT_color_buffer_half_float'));
    if (!ok) return null;
    const vs = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', mk = (fs, o) => new THREE.ShaderMaterial(Object.assign({ uniforms: { t: { value: null }, a: { value: 1 } }, vertexShader: vs, fragmentShader: 'uniform sampler2D t; uniform float a; varying vec2 v; void main(){ vec3 c = texture2D(t, v).rgb; ' + fs + ' }', depthTest: false, depthWrite: false }, o || {}));
    const A = { n: 0, max: 48, w: 0, h: 0, sc: new THREE.Scene(), cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1) };
    A.add = mk('gl_FragColor = vec4(pow(c, vec3(2.2)), a);', { transparent: true }); A.out = mk('vec3 g = pow(c, vec3(1. / 2.2)); g = mix(g, g * g * (3. - 2. * g), .16); float r = distance(v, vec2(.5)); g *= 1. - .26 * smoothstep(.42, .96, r); gl_FragColor = vec4(g, 1.);'); // gentle filmic contrast and a vignette: the two things that separate a render from a photograph
    A.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), A.add); A.quad.frustumCulled = false; A.sc.add(A.quad); return A;
  } catch { return null; }
}
const ACC = { sky: 1.15, env: .45 };
// still view: most of the ambient light comes from the sampled room light (which casts shadows) instead of the reflection map (which cannot)
function envScale(k) {
  if (E.envK === k) return; E.envK = k;
  Object.values(E.mats).concat([E.floorMat, E.wallMat]).forEach((m) => { if (!m || m.envMapIntensity === undefined) return; if (m.userData.env0 === undefined) m.userData.env0 = m.envMapIntensity; m.envMapIntensity = m.userData.env0 * (m.metalness > .5 ? 1 : k); });
}
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
function renderFrame() {
  const A = E.acc, r = E.r;
  if (!A) { r.render(E.scene, E.cam); return; }
  const w = r.domElement.width, h = r.domElement.height;
  if (A.w !== w || A.h !== h) {
    if (A.rtS) { A.rtS.dispose(); A.rtA.dispose(); }
    const o = { format: THREE.RGBAFormat, encoding: THREE.sRGBEncoding };
    A.rtS = r.capabilities.isWebGL2 ? new THREE.WebGLMultisampleRenderTarget(w, h, o) : new THREE.WebGLRenderTarget(w, h, o);
    A.rtA = new THREE.WebGLRenderTarget(w, h, { format: THREE.RGBAFormat, type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    A.w = w; A.h = h; E.dirty = true;
  }
  if (E.dirty) { A.n = 0; E.dirty = false; }
  if (E.fast || E.rv || E.sweep) { r.setRenderTarget(null); r.render(E.scene, E.cam); A.n = 0; return; } // a finger is moving, or the furniture is assembling: straight to the screen
  if (A.n >= A.max) return; // settled: nothing to draw, the phone rests
  const n = A.n, still = n > 0, tg = E.orbit.target;
  E.sky.target.position.copy(tg); E.sky.shadow.autoUpdate = still;
  if (still) {
    // key light: anywhere on a large softbox; room light: one direction of the half-space in front of the wall
    const u = halton(n, 2), v = halton(n, 3), a = 2 * Math.PI * u, rd = .38 * Math.sqrt(v);
    E.key.position.set(E.keyPos.x + Math.cos(a) * rd, E.keyPos.y + Math.sin(a) * rd * .5, E.keyPos.z + Math.sin(a) * rd);
    const u2 = halton(n, 5), v2 = halton(n, 7), az = Math.PI * (.04 + .92 * u2), el = Math.asin(.12 + .88 * Math.sqrt(v2));
    E.sky.position.set(tg.x + Math.cos(az) * Math.cos(el) * 6, tg.y + Math.sin(el) * 6, tg.z + Math.sin(az) * Math.cos(el) * 6);
    E.sky.intensity = ACC.sky; E.hemi.intensity = .08; if (E.aoMat) E.aoMat.opacity = .2; envScale(ACC.env);
    E.cam.setViewOffset(w, h, halton(n, 2) - .5, halton(n, 3) - .5, w, h);
  } else { E.key.position.copy(E.keyPos); E.sky.intensity = 0; E.hemi.intensity = .3; if (E.aoMat) E.aoMat.opacity = 1; envScale(1); }
  r.setRenderTarget(A.rtS); r.render(E.scene, E.cam); if (still) E.cam.clearViewOffset();
  const ac = r.autoClear; r.autoClear = false;
  A.quad.material = A.add; A.add.uniforms.t.value = A.rtS.texture; A.add.uniforms.a.value = 1 / (n + 1); r.setRenderTarget(A.rtA); r.render(A.sc, A.cam);
  A.quad.material = A.out; A.out.uniforms.t.value = A.rtA.texture; r.setRenderTarget(null); r.render(A.sc, A.cam);
  r.autoClear = ac; A.n++;
}
/* Touch dots: one per case, drawn in HTML over the 3D view. They say "this opens" at a glance, give a big enough
   target for a finger, and stay out of the render itself, which keeps the picture clean. */
const SPOT = { items: [], key: '' };
function buildSpots() {
  const box = $('#spots'); box.innerHTML = ''; SPOT.items = []; SPOT.key = '';
  if (!E.inited || S.view !== '3d') return;
  (E.cellPicks || []).forEach((pl) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'spot';
    b.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4.5l4.5 4.5L8 20.5H3.5V16z"/></svg>';
    const cell = pl.userData.cell; b.setAttribute('aria-label', `Modifier la case ${cell.ci + 1}`);
    b.onclick = (e) => { e.stopPropagation(); tap(10); setEditMode(false); openCell(cell); };
    box.appendChild(b); SPOT.items.push({ b, pl, cell });
  });
  placeSpots(true);
}
function placeSpots(force) {
  if (!SPOT.items.length || !E.cam) return;
  const cv = $('#cv3d'), W = cv.clientWidth, H = cv.clientHeight;
  const key = E.camKey + '|' + W + '|' + H + '|' + (S.selCell ? S.selCell.ci + '-' + S.selCell.ri + '-' + (S.selCell.pi || 0) : '');
  if (!force && key === SPOT.key) return; SPOT.key = key;
  const v = new THREE.Vector3(), n = new THREE.Vector3(), d = new THREE.Vector3(), vis = [];
  SPOT.items.forEach(({ b, pl, cell }) => {
    pl.getWorldPosition(v); n.set(0, 0, 1).applyQuaternion(pl.getWorldQuaternion(new THREE.Quaternion()));
    d.copy(E.cam.position).sub(v).normalize();
    const facing = n.dot(d);
    const p = v.clone().project(E.cam);
    const x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H;
    const on = facing > .2 && p.z < 1 && x > 6 && x < W - 6 && y > 6 && y < H - 6;
    b.style.display = on ? '' : 'none';
    if (!on) return;
    b.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) translate(-50%, -50%)`;
    b.style.opacity = String(clamp(.5 + facing * .6, .62, 1));
    const sel = S.selCell && S.selCell.mi === cell.mi && S.selCell.ci === cell.ci && S.selCell.ri === cell.ri && (S.selCell.pi || 0) === (cell.pi || 0);
    b.classList.toggle('on', !!sel);
    // la taille de la case a l'ecran : ses quatre coins projetes
    const gp = pl.geometry.parameters || { width: 1, height: 1 }, gw = gp.width / 2, gh = gp.height / 2;
    const cs = [[-gw, -gh], [gw, -gh], [gw, gh], [-gw, gh]].map(([a, c]) => { const q = pl.localToWorld(new THREE.Vector3(a, c, 0)).project(E.cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; });
    const sw = Math.max(...cs.map((c) => c[0])) - Math.min(...cs.map((c) => c[0])), sh = Math.max(...cs.map((c) => c[1])) - Math.min(...cs.map((c) => c[1]));
    vis.push({ el: b, x, y, size: Math.min(sw, sh), sel: !!sel, prio: (sel ? 1e9 : 0) + sw * sh });
  });
  spotSizes(vis);
}
/* Un crayon a la taille de sa case : plein sur une grande case, petit sur une case moyenne, simple point sur
   une case minuscule a l'ecran (meuble haut et etroit, ou vu de loin). Deux reperes ne se chevauchent
   jamais : le plus petit des deux se fait plus petit encore, et disparait s'il n'y a vraiment pas la place.
   Avant, des crayons de 30 px s'empilaient sur des cases de 40 px et cachaient le meuble. */
function spotSizes(list) {
  const R = [15, 11, 6], kept = [];
  // une seule taille pour tout le meuble, celle de la case mediane : des crayons de tailles melangees
  // font desordre. Seul un repere coince entre deux autres se fait plus petit.
  const sz = list.map((o) => o.size).sort((a, b) => a - b), med = sz.length ? sz[Math.floor(sz.length / 2)] : 99;
  const base = med >= 70 ? 0 : med >= 38 ? 1 : 2;
  list.sort((a, b) => b.prio - a.prio).forEach((o) => {
    let k = o.sel ? Math.min(base, 1) : Math.max(base, o.size >= 30 ? 0 : 2);
    const clash = (kk) => kept.some((q) => Math.hypot(q.x - o.x, q.y - o.y) < R[kk] + R[q.k] + 3);
    while (k < 2 && clash(k)) k++;
    if (clash(k)) { o.el.style.display = 'none'; return; }
    o.k = k; o.el.classList.toggle('crowd', k === 1); o.el.classList.toggle('mini', k === 2); kept.push(o);
  });
}
/* Des reperes qui ne se marchent pas dessus : quand le meuble est petit a l'ecran (loin, ou a cote de la
   silhouette), deux crayons ou deux poignees finissaient l'un sur l'autre. Les plus importants (la case
   choisie, les grandes cases) gardent leur place ; un voisin trop proche se fait plus petit, et s'il est
   encore dessus, il s'efface — la case reste accessible d'un appui sur le meuble, ou en zoomant. */
function declutter(list, full, small) {
  const kept = [];
  list.sort((a, b) => b.prio - a.prio).forEach((o) => {
    const dmin = kept.reduce((m, k) => Math.min(m, Math.hypot(k.x - o.x, k.y - o.y)), Infinity);
    o.el.classList.toggle('crowd', dmin < full && dmin >= small);
    if (dmin < small) { o.el.style.display = 'none'; return; }
    kept.push(o);
  });
}
/* ---- ready-made cabinets: the same catalogue the engine used, so a pulled handle can only land on
   sizes that really exist in the shop, and the shopping list is rewritten to match ---- */
const CT = 18;
const topOf = (m) => (m.sans_plateau ? 0 : num(m.epaisseur_plateau_mm) || CT);   // en kit, pas de plateau : le dessus du caisson
const caisRef = (sys, w, h) => `${sys.nom}${/caisson/i.test(sys.nom) ? '' : ' caisson'} ${Math.round(w / 10)} x ${Math.round(sys.depth / 10)} x ${Math.round(h / 10)} cm`;
function caisSys(m) {
  const refs = (m.colonnes || []).map((c) => (c && c.ref) || '').filter(Boolean); if (!refs.length) return null;
  return ((ENG && ENG.SYSTEMS) || []).find((s) => refs.some((r) => r.indexOf(s.nom) === 0)) || null;
}
const nearest = (list, v) => list.reduce((b, x) => Math.abs(x - v) < Math.abs(b - v) ? x : b, list[0]);
function caisState(o) {
  const m = o.m, sys = caisSys(m); if (!sys) return null;
  const legs = num(m.pieds_mm), topT = topOf(m);
  const heights = [...new Set(sys.sizes.map((x) => x[1]))].sort((a, b) => a - b);
  const h = nearest(heights, Math.round(num(m.hauteur_mm) - legs - topT));
  const widthsAt = (hh) => [...new Set(sys.sizes.filter((x) => x[1] === hh).map((x) => x[0]))].sort((a, b) => a - b);
  const ws = (o.L.boxes || []).map((b) => nearest(widthsAt(h), Math.round(b.x1 - b.x0)));
  return { sys, legs, topT, h, heights, widthsAt, widths: widthsAt(h), ws: ws.length ? ws : [widthsAt(h)[0]] };
}
// the closest total a whole number of ready-made cabinets can reach, with as few of them as possible
function caisFit(widths, target, nmax) {
  let best = null;
  const walk = (i, n, sum, use) => {
    if (n) { const d = Math.abs(sum - target); if (!best || d < best.d - .5 || (Math.abs(d - best.d) < .5 && n < best.n)) best = { d, sum, n, use: use.slice() }; }
    if (i >= widths.length || n >= nmax || sum > target + widths[widths.length - 1]) return;
    walk(i + 1, n, sum, use);
    use.push(widths[i]); walk(i, n + 1, sum + widths[i], use); use.pop();
  };
  walk(0, 0, 0, []);
  return best || { sum: widths[0], n: 1, use: [widths[0]] };
}
function caisWrite(m, g, ws, h, src) {
  const base = (src || []).filter((c) => c && !c.vide);
  const model = base.length ? base : [{ cases: [{ hauteur_mm: 1, type: 'ouvert' }] }];
  m.colonnes = ws.map((w, i) => {
    const c = JSON.parse(JSON.stringify(model[Math.min(i, model.length - 1)]));
    c.largeur_mm = w - 2 * CT; c.ref = caisRef(g.sys, w, h); return c;
  });
  m.largeur_mm = ws.reduce((a, w) => a + w, 0);
  m.hauteur_mm = g.legs + h + g.topT;
}
const caisTxt = (ws) => { const c = new Map(); ws.forEach((w) => c.set(w, (c.get(w) || 0) + 1));
  return [...c].map(([w, n]) => `${n} caisson${n > 1 ? 's' : ''} de ${Math.round(w / 10)} cm`).join(' + '); };
const sysShort = (sys) => sys.nom.replace(/^(IKEA|Castorama|Leroy Merlin)\s+/, '');
const cmList = (v) => { const l = v.map((x) => Math.round(x / 10)); return l.length < 2 ? `${l[0]} cm` : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] + ' cm'; };
// every size a whole number of these cabinets can reach: the notches the handle can land on
function caisSteps(g, axis) {
  if (axis === 'h') return g.heights.map((h) => g.legs + h + g.topT).sort((a, b) => a - b);
  const out = new Set();
  const walk = (i, n, sum) => {
    if (n) out.add(sum);
    if (i >= g.widths.length || n >= 10 || sum > 4200) return;
    walk(i + 1, n, sum); walk(i, n + 1, sum + g.widths[i]);
  };
  walk(0, 0, 0);
  return [...out].filter((v) => v >= 400 && v <= 4000).sort((a, b) => a - b);
}
/* The shopping lines for the cabinets are recomputed from the plan once it has been edited: the list the
   engine wrote no longer matches a piece that has been pulled wider or had a column added. */
function caissonLines(p) {
  const g = new Map();
  (p.modules || []).forEach((m, mi) => {
    if (m.fabrication !== 'caissons') return;
    const sys = caisSys(m); if (!sys) return;
    const L = layoutModule(m, zoneFor(m, mi));
    const h = Math.round(num(m.hauteur_mm) - num(m.pieds_mm) - topOf(m));
    // regroupes par article : deux caissons de 400 et 401 mm sont le meme « 40 cm » en magasin, une seule ligne
    (L.boxes || []).forEach((b) => { const w = Math.round(b.x1 - b.x0), k = caisRef(sys, w, h);
      const e = g.get(k) || { sys, w, h, n: 0, prix: 0 }; e.n++; e.prix += Math.round(sys.k[0] + w * h * sys.k[1]); g.set(k, e); });
  });
  return [...g.entries()].map(([art, e]) => { const d = Math.round(e.sys.depth / 10), w = Math.round(e.w / 10), h = Math.round(e.h / 10);
    return { qte: e.n, article: art, enseigne: e.sys.shop, detail: 'caisson du commerce',
      recherche: `${e.sys.q || e.sys.nom.replace(/^(IKEA|Castorama|Leroy Merlin)\s+/, '')} ${w}x${d}x${h}`,
      prix: e.prix }; });
}

/* Handles to pull the furniture wider or taller, on every proposal. On a piece made of cut panels the size
   follows the finger to the nearest 10 mm; on one made of ready-made cabinets it clicks onto the sizes the
   shop really sells, and the shopping list is rewritten to those cabinets.
   While pulling, the app says how far it now goes past the zone that was drawn on the photo. */
const GRIP = { items: [], key: '' };
function buildGrips() {
  if (GRIP.dragging) { placeGrips(true); return; } // never rebuild the handle under the finger: the drag would stop dead
  const box = $('#grips'); box.innerHTML = ''; GRIP.items = []; GRIP.key = ''; $('#gripInfo').hidden = true;
  if (!E.inited || S.view !== '3d' || S.selCell) return;
  (E.mods || []).forEach((o) => {
    const cais = o.m.fabrication === 'caissons';
    if (cais && !caisSys(o.m)) return;                                   // no catalogue to snap to: better no handle than a wrong list
    const knee = (o.m.colonnes || []).some((c) => c && c.vide);           // a desk's knee hole sets the width
    /* Le contour aussi est une cote : ses fleches vivent dans le mode Cotes. Sur un meuble a cinq modules,
       elles faisaient dix reperes sombres par-dessus les crayons. En mode Cases, on ne voit que les crayons. */
    (S.stageMode === 'size' ? [['w', 'Élargir ou rétrécir'], ['h', 'Monter ou baisser le dessus']] : []).forEach(([axis, label]) => {
      if (axis === 'w' && cais && knee) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'grip grip-' + axis; b.setAttribute('aria-label', label);
      b.innerHTML = axis === 'w' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M7 8l-4 4 4 4M17 8l4 4-4 4"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M8 7l4-4 4 4M8 17l4 4 4-4"/></svg>';
      gripDrag(b, o, axis); box.appendChild(b); GRIP.items.push({ b, o, axis });
    });
    (S.stageMode === 'size' ? innerGrips(o.L) : []).forEach((g) => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'grip sep sep-' + g.kind;
      b.setAttribute('aria-label', g.kind === 'row' ? 'Monter ou baisser cette séparation' : 'Déplacer cette séparation à gauche ou à droite');
      b.innerHTML = g.kind === 'row'
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8l4-4 4 4M8 16l4 4 4-4"/></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>';
      sepDrag(b, o, g); box.appendChild(b); GRIP.items.push({ b, o, axis: g.kind === 'row' ? 'h' : 'w', sep: g });
    });
  });
  placeGrips(true);
}
/* Deux intentions se disputaient les memes pixels : la pastille crayon dit « change cette case », la
   poignee dit « deplace cette separation ». Mises ensemble sur un meuble a dix cases, ca faisait vingt-trois
   reperes sur la photo et plus rien de visable. Elles vivent donc chacune dans son mode, et le selecteur en
   haut a droite dit lequel est en cours. Les deux fleches du contour, elles, restent dans les deux : elles
   sont posees en dehors du meuble et ne genent personne. */
function setStageMode(m) {
  S.stageMode = m === 'size' ? 'size' : 'edit';
  document.querySelectorAll('#modeSeg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === S.stageMode)));
  document.body.classList.toggle('sizing', S.stageMode === 'size');
  // le premier passage dans chaque mode dit ce qu'on y fait ; ensuite, plus rien ne gene la vue
  if (!S.coached) S.coached = {};
  if (!S.coached[S.stageMode] && S.view === '3d') { S.coached[S.stageMode] = 1; coach(S.stageMode, 5500); } else coachOff();
  if (S.stageMode === 'size' && S.selCell) closeCell();
  buildGrips(); placeSpots(true); tap(8);
}
document.querySelectorAll('#modeSeg button').forEach((b) => b.addEventListener('click', () => setStageMode(b.dataset.mode)));
/* La barre d'etapes ne devient du verre qu'une fois collee en haut de l'ecran : tant qu'elle est dans le
   flux, il n'y a rien derriere elle a flouter, et du verre sur du blanc n'est que du blanc. */
(function () {
  const nav = document.querySelector('.navbar'); if (!nav) return;
  let raf = 0;
  const check = () => { raf = 0; const st = parseFloat(getComputedStyle(nav).top) || 0;
    nav.classList.toggle('stuck', nav.getBoundingClientRect().top <= st + 1); };
  const queue = () => { if (!raf) raf = requestAnimationFrame(check); };
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
  check();
})();
/* ================= tirer les separations a la main =================
   Les boutons « + » et « - » de la feuille restent, pour regler au millimetre. Mais la facon naturelle de
   dire « cette case plus haute » est de pousser la separation. Une poignee est donc posee sur chaque
   separation interieure : celle qui separe deux cases d'une colonne monte et descend, celle qui separe
   deux colonnes va a gauche et a droite.
   La regle qui empeche de tout casser : ce qu'une case gagne, sa voisine le perd, et personne ne descend
   sous une taille utile. Les cotes hors tout du meuble ne bougent pas, les autres cases non plus, et le
   plan reecrit garde les tailles reelles de toutes les cases — sinon les proportions derivent a chaque
   glissement. */
const MIN_CASE = 120, MIN_COL = 200, PANEL_MAX = 2480;
function innerGrips(L) {
  const out = [];
  /* Dans un caisson du commerce, la largeur vient du catalogue et ne se discute pas — mais l'etagere, elle,
     se deplace pour de vrai, de trou en trou. Donc pas de poignee entre deux caissons, et des poignees
     d'etagere qui s'arretent sur le pas des percages. */
  const pitch = L.caissons ? 32 : 10;
  /* Decalees vers le bord, pas au milieu : les pastilles crayon sont centrees sur leur case, et deux
     reperes superposes au meme endroit, c'est un repere qu'on ne peut plus viser. */
  (L.shelves || []).forEach((s) => { if (s.ci !== undefined) out.push({ kind: 'row', ci: s.ci, ri: s.ri, pitch, x: s.x + Math.min(s.w * .24, 80), y: s.y + L.t / 2 }); });
  if (L.caissons) return out;
  const by = new Map();
  L.cells.forEach((c) => {
    const g = by.get(c.col) || { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity };
    g.x0 = Math.min(g.x0, c.x); g.x1 = Math.max(g.x1, c.x + c.w);
    g.y0 = Math.min(g.y0, c.y); g.y1 = Math.max(g.y1, c.y + c.h); by.set(c.col, g);
  });
  const cols = [...by.keys()].sort((a, b) => a - b);
  for (let i = 0; i < cols.length - 1; i++) {
    const a = by.get(cols[i]), b = by.get(cols[i + 1]);
    const yl = Math.max(a.y0, b.y0), yh = Math.min(a.y1, b.y1);
    out.push({ kind: 'col', ci: cols[i], x: (a.x1 + b.x0) / 2, y: yh - Math.min((yh - yl) * .22, 110) });
  }
  return out;
}
// Les tailles reelles, lues sur la mise en page : le plan, lui, ne garde que des proportions.
const realRowHeights = (m, L, ci) => (m.colonnes[ci].cases || []).map((k, ri) => {
  const c = L.cells.find((x) => x.key === `${ci}-${ri}-0`); return c ? c.h : pos(k && k.hauteur_mm, 1);
});
const realColWidths = (m, L) => (m.colonnes || []).map((c, ci) => {
  const cells = L.cells.filter((x) => x.col === ci);
  return cells.length ? Math.max(...cells.map((x) => x.x + x.w)) - Math.min(...cells.map((x) => x.x)) : pos(c && c.largeur_mm, 1);
});
/* Ce que chaque case accepte, en hauteur et en largeur : les memes seuils que la feuille de la case
   (cellRules). Les fleches, les separations et les fusions s'arretent la, au lieu de fabriquer une case que
   l'appli refuserait si on la demandait a la main — un tiroir de 54 cm, une porte de 12 cm. */
function caseLim(k) {
  const out = { hMin: MIN_CASE, hMax: Infinity, wMin: 100, wMax: Infinity, why: '' };
  const parts = k && Array.isArray(k.parts) && k.parts.length > 1 ? k.parts : [k || {}];
  const up = (key, v, why) => { if (key.endsWith('Min') ? v > out[key] : v < out[key]) { out[key] = v; if (why) out[key + 'Why'] = why; } };
  parts.forEach((o) => {
    const t = o && o.type;
    if (t === 'tiroir') { up('hMax', 450, 'un tiroir'); up('wMax', 1000, 'un tiroir'); }
    if (t === 'caisse') up('hMin', 140, 'une caisse');
    if (t === 'porte') { up('hMin', 150, 'une porte'); up('wMin', num(o.battants) === 2 ? 500 : 150, 'une porte'); if (num(o.battants) === 1) up('wMax', 1000, 'une porte à un battant'); }
    if (t === 'abattant') { up('hMin', 180, 'un abattant'); up('hMax', 800, 'un abattant'); }
    if (t === 'rainure') { up('wMin', 400, 'des panneaux à rainures'); up('hMax', 900, 'des panneaux à rainures'); }
    if (t === 'coulissant') up('hMin', 300, 'des portes coulissantes');
    if (o && o.tringle) up('hMin', 900, 'une penderie');
  });
  if (k && k.tringle) up('hMin', 900, 'une penderie');
  if (k && k.inner) { if (num(k.inner.drawers)) up('hMin', 320, 'des tiroirs cachés'); if (num(k.inner.shelves)) up('hMin', 420, 'une étagère intérieure'); }
  const np = parts.length;   // une case divisee : chaque compartiment a ses limites, la colonne les additionne
  if (np > 1) { out.wMin = out.wMin * np + (np - 1) * 18; out.wMax = out.wMax * np + (np - 1) * 18; }
  return out;
}
// les bornes de chaque case d'une colonne (hauteur), ou de chaque colonne (largeur) ; une case deja hors
// de ses bornes garde sa taille, elle ne bloque pas tout le reste
const rowLims = (m, ci, hs) => (m.colonnes[ci].cases || []).map((k, j) => { const l = caseLim(k); return { lo: Math.min(l.hMin, hs[j]), hi: Math.max(l.hMax, hs[j]), l }; });
const colLims = (m, ws) => (m.colonnes || []).map((c, j) => {
  let lo = MIN_COL, hi = Infinity;
  if (c && !c.vide) (c.cases || []).forEach((k) => { const l = caseLim(k); lo = Math.max(lo, l.wMin); hi = Math.min(hi, l.wMax); });
  return { lo: Math.min(lo, ws[j]), hi: Math.max(hi, ws[j]) };
});
/* Retrecir le meuble comme le ferait un menuisier : les tiroirs et les petites cases gardent leur taille,
   ce sont les grandes qui rendent la place. Agrandir profite a tout le monde en proportion — sauf a ce qui
   a une taille maxi : un tiroir s'arrete a 45 cm, et c'est la niche ou la porte voisine qui prend le reste.
   Toujours calcule depuis les tailles du debut du geste, pour qu'un aller-retour du doigt rende le meuble
   tel qu'il etait. */
function fitSizes(hs, d, lims) {
  const lo = lims.map((x) => x.lo), hi = lims.map((x) => x.hi);
  if (d < 0) {
    const ex = hs.map((h, j) => Math.max(0, h - lo[j])), E = ex.reduce((a, x) => a + x, 0);
    const r = E ? Math.min(1, -d / E) : 0;
    return hs.map((h, j) => h - ex[j] * r);
  }
  const out = hs.slice(); let left = d;
  for (let it = 0; it < 12 && left > .01; it++) {
    const act = out.map((h, j) => (hi[j] - h > .01 ? j : -1)).filter((j) => j >= 0);
    if (!act.length) break;
    const W = act.reduce((a, j) => a + out[j], 0) || 1; let used = 0;
    act.forEach((j) => { const add = Math.min(hi[j] - out[j], left * out[j] / W); out[j] += add; used += add; });
    left -= used;
  }
  if (left > .01) { const W = out.reduce((a, h) => a + h, 0) || 1; return out.map((h) => h + left * h / W); }
  return out;
}
const shrinkRoom = (hs, l) => hs.reduce((a, h, j) => a + Math.max(0, h - l[j].lo), 0);
const growRoom = (hs, l) => hs.reduce((a, h, j) => a + Math.max(0, l[j].hi - h), 0);
function gripSizes(o, axis) {
  return axis === 'w' ? realColWidths(o.m, o.L)
    : (o.m.colonnes || []).map((c, ci) => (c && !c.vide ? realRowHeights(o.m, o.L, ci) : null));
}
function gripLims(o, axis, sz) {
  return axis === 'w' ? colLims(o.m, sz) : sz.map((hs, ci) => (hs ? rowLims(o.m, ci, hs) : null));
}
// Jusqu'ou on peut retrecir, et jusqu'ou agrandir : la colonne la plus chargee dit stop.
function gripFloor(axis, sz, lims, v0) {
  const room = axis === 'w' ? shrinkRoom(sz, lims) : Math.min(Infinity, ...sz.map((hs, ci) => (hs ? shrinkRoom(hs, lims[ci]) : Infinity)));
  return isFinite(room) ? Math.ceil((v0 - room) / 10) * 10 : 0;
}
function gripCeil(axis, sz, lims, v0) {
  const room = axis === 'w' ? growRoom(sz, lims) : Math.min(Infinity, ...sz.map((hs, ci) => (hs ? growRoom(hs, lims[ci]) : Infinity)));
  return isFinite(room) ? Math.floor((v0 + room) / 10) * 10 : Infinity;
}
function gripFit(m, axis, sz, lims, d) {
  if (axis === 'w') { const nw = fitSizes(sz, d, lims); (m.colonnes || []).forEach((c, j) => { if (c && nw[j] > 0) c.largeur_mm = R1(nw[j]); }); return; }
  (m.colonnes || []).forEach((c, ci) => {
    if (!sz[ci]) return; const nh = fitSizes(sz[ci], d, lims[ci]);
    (c.cases || []).forEach((k, j) => { if (k && nh[j] > 0) k.hauteur_mm = R1(nh[j]); });
  });
}
/* Le deplacement d'une separation, sans l'ecran : deux voisines, une somme qui ne bouge pas, et chacune
   tenue dans ses bornes. Rend la taille de la premiere et dit si une butee a joue. */
function sepTarget(sz, i, lims, d, pitch) {
  const both = sz[i] + sz[i + 1];
  const loA = Math.max(lims[i].lo, both - lims[i + 1].hi), hiA = Math.min(lims[i].hi, both - lims[i + 1].lo);
  const raw = sz[i] + d;
  let a = Math.round(raw / pitch) * pitch;
  if (Math.abs(a - both / 2) < Math.max(14, pitch)) a = Math.round(both / 2 / pitch) * pitch;   // le cran de l'egalite
  if (pitch > 10) {
    /* Une etagere de caisson se pose dans un trou, pas entre deux : la valeur bornee doit elle aussi
       retomber sur le pas des percages, sinon la butee laisse l'etagere dans le vide. */
    const ca = Math.ceil(loA / pitch) * pitch, fa = Math.floor(hiA / pitch) * pitch;
    a = ca > fa ? sz[i] : clamp(a, ca, fa);
  } else a = clamp(a, loA, hiA);
  return { a, b: both - a, stop: raw < loA - 5 ? 'lo' : raw > hiA + 5 ? 'hi' : '' };
}
function gripPoint(o, axis) { const L = o.L; return new THREE.Vector3(axis === 'w' ? L.W + 90 : L.W / 2, axis === 'w' ? L.H / 2 : L.H + 90, L.D); }
function placeGrips(force) {
  if (!GRIP.items.length || !E.cam) return;
  const cv = $('#cv3d'), W = cv.clientWidth, H = cv.clientHeight, key = E.camKey + '|' + W + '|' + H;
  if (!force && key === GRIP.key) return; GRIP.key = key;
  const vis = [];
  GRIP.items.forEach(({ b, o, axis, sep }) => {
    const cur = sep ? ((E.mods || []).find((x) => x.mi === o.mi) || o) : o;   // le module a pu etre rebati pendant le glissement
    const v = sep ? new THREE.Vector3(sep.x, sep.y, cur.L.D + 6) : gripPoint(o, axis); (sep ? cur.G : o.G).localToWorld(v); v.project(E.cam);
    const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, on = v.z < 1 && x > -20 && x < W + 20 && y > -20 && y < H + 20;
    b.style.display = on ? '' : 'none';
    if (on) { const X = clamp(x, 16, W - 16), Y = clamp(y, 16, H - 16); b.style.transform = `translate3d(${Math.round(X)}px, ${Math.round(Y)}px, 0) translate(-50%, -50%)`; vis.push({ el: b, x: X, y: Y, prio: sep ? (b.classList.contains('on') ? 1e9 : 1) : 1e8 }); }
  });
  // les fleches du contour d'abord, puis les separations ; celle qu'on tire ne disparait jamais
  declutter(vis, 40, 28);
}
function gripRail(st, axis) {
  const box = $('#grail'); box.innerHTML = ''; st.ticks = [];
  if (!st.g) return;
  const cv = $('#cv3d'), W = cv.clientWidth, H = cv.clientHeight;
  const deg = Math.atan2(st.uy, st.ux) * 180 / Math.PI;
  caisSteps(st.g, axis).forEach((v) => {
    const k = (v - st.v0) / 100 * st.pxPer100;
    const x = st.gx + k * st.ux, y = st.gy + k * st.uy;
    if (x < 10 || x > W - 10 || y < 10 || y > H - 10) return;
    const d = document.createElement('i'); d.className = 'gtick';
    d.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) translate(-50%, -50%) rotate(${deg.toFixed(1)}deg)`;
    box.appendChild(d); st.ticks.push({ d, v });
  });
}
function gripRailOn(st, v) {
  if (st.lit !== v) { if (st.lit !== undefined) tap(9); st.lit = v; }   // one tap per notch passed, like a ratchet
  (st.ticks || []).forEach((t) => t.d.classList.toggle('on', Math.abs(t.v - v) < 1));
}

function gripDrag(b, o, axis) {
  let st = null;
  const mmOf = () => (axis === 'w' ? num(o.m.largeur_mm) || o.L.W : num(o.m.hauteur_mm) || o.L.H);
  b.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); b.setPointerCapture(e.pointerId);
    const cv = $('#cv3d'), rc = cv.getBoundingClientRect(), L = o.L;
    const p0 = new THREE.Vector3(0, 0, L.D), p1 = new THREE.Vector3(axis === 'w' ? 100 : 0, axis === 'w' ? 0 : 100, L.D);
    o.G.localToWorld(p0).project(E.cam); o.G.localToWorld(p1).project(E.cam);
    const ax = (p1.x - p0.x) / 2 * rc.width, ay = -(p1.y - p0.y) / 2 * rc.height, len = Math.hypot(ax, ay) || 1;
    const gb = b.getBoundingClientRect();
    st = { x: e.clientX, y: e.clientY, v0: mmOf(), ux: ax / len, uy: ay / len, pxPer100: len,
      gx: gb.left + gb.width / 2 - rc.left, gy: gb.top + gb.height / 2 - rc.top }; GRIP.dragging = true;
    if (o.m.fabrication === 'caissons') { st.g = caisState(o); st.cols = JSON.parse(JSON.stringify(o.m.colonnes || [])); }
    else { st.sz = gripSizes(o, axis); st.lims = gripLims(o, axis, st.sz); st.lo = gripFloor(axis, st.sz, st.lims, st.v0); st.hi = gripCeil(axis, st.sz, st.lims, st.v0); }
    gripRail(st, axis); gripRailOn(st, st.v0);
    if (E.setFast) E.setFast(true);
    b.classList.add('on');
    /* Les deux cotes hors tout, dessinees sur le meuble : la largeur au sol devant lui, la hauteur sur son
       flanc. Celle qu'on tire est en orange, l'autre reste la pour donner l'echelle. */
    GRIP.live = () => {
      const f = freshMod(o), L = f.L, D = L.D, first = f.mi === 0;
      const hx = first ? -120 : 60, hz = first ? D : D + 60;
      return [{ G: f.G, a: [0, 0, D + 150], b: [L.W, 0, D + 150], v: L.W, hot: axis === 'w' },
              { G: f.G, a: [hx, 0, hz], b: [hx, L.H, hz], v: L.H, hot: axis === 'h' }];
    };
    gripStart();
  });
  b.addEventListener('pointermove', (e) => {
    if (!st) return;
    const d = ((e.clientX - st.x) * st.ux + (e.clientY - st.y) * st.uy) / st.pxPer100 * 100;
    // un module en panneaux s'arrete a la longueur d'un panneau : au-dela, son fond et son dos n'existent pas d'une piece
    const lim = axis === 'w' ? [400, st.g ? 4000 : Math.max(PANEL_MAX, st.v0)] : [250, 2600];
    const want = clamp(st.v0 + d, Math.max(lim[0], st.lo || 0), Math.min(lim[1], st.hi || Infinity));
    let v, note = '';
    if (st.g) {                                            // ready-made cabinets: only sizes that exist in the shop
      const g = st.g, short = sysShort(g.sys);
      if (axis === 'w') {
        const fit = caisFit(g.widths, want, 10);
        caisWrite(o.m, g, fit.use, g.h, st.cols); v = fit.sum;
        note = `${caisTxt(fit.use)} · ${short} se vend en ${cmList(g.widths)} de large, d’où les crans`;
      } else {
        const h = nearest(g.heights, want - g.legs - g.topT), wa = g.widthsAt(h);
        const ws = g.ws.map((w) => nearest(wa, w));
        caisWrite(o.m, g, ws, h, st.cols); v = g.legs + h + g.topT;
        note = `${caisTxt(ws)} · ${short} se vend en ${cmList(g.heights)} de haut, d’où les crans`;
      }
      gripRailOn(st, v);
    } else {
      v = Math.round(want / 10) * 10;
      if (axis === 'w') o.m.largeur_mm = v; else o.m.hauteur_mm = v;
      gripFit(o.m, axis, st.sz, st.lims, v - st.v0);
      if (st.lo && st.v0 + d < st.lo - 5) note = axis === 'h'
        ? 'Butée : une colonne n’a plus de case à réduire. Pour descendre encore, retirez une case en mode Cases.'
        : 'Butée : chaque colonne est à sa largeur mini. Pour aller plus étroit, retirez une colonne en mode Cases.';
      else if (axis === 'w' && st.v0 + d > PANEL_MAX + 5 && (!isFinite(st.hi) || st.hi >= PANEL_MAX)) note = `Butée : un module en panneaux s’arrête à ${dim(PANEL_MAX)}, la longueur d’un panneau. Pour aller plus large, dessinez une deuxième zone à côté.`;
      else if (isFinite(st.hi) && st.v0 + d > st.hi + 5 && st.v0 + d <= lim[1]) note = axis === 'h'
        ? 'Butée : une colonne n’a que des cases qui ne grandissent plus (un tiroir, c’est 45 cm au plus). Ajoutez-y une case en mode Cases pour monter encore.'
        : 'Butée : une colonne n’a que des tiroirs ou des portes à un battant, qui s’arrêtent à 1 m de large. Coupez-la en deux en mode Cases pour aller plus large.';
    }
    gripInfo(o, axis, v, note); gripDraw(); liveNumbers();
  });
  const end = () => {
    if (!st) return; st = null; GRIP.dragging = false; b.classList.remove('on'); $('#grail').innerHTML = ''; gripStop();
    if (E.setFast) E.setFast(false);
    const p = currentProp(); if (p) p.edited = true;
    refreshAll(); build3D(); renderTabs(); renderWarn(p); E.dirty = true; placeGrips(true);
    setTimeout(() => { $('#gripInfo').hidden = true; }, 2600);
  };
  b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
}
/* Le glissement d'une separation. Tout se joue sur deux voisines : l'une prend ce que l'autre laisse, et
   la somme ne bouge pas. En dessous d'une taille utile, la separation s'arrete net plutot que d'ecraser une
   case. Un cran a l'egalite, parce que c'est la position qu'on cherche neuf fois sur dix. */
function sepDrag(b, o, g) {
  let st = null;
  const axisY = g.kind === 'row';
  b.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); e.preventDefault(); b.setPointerCapture(e.pointerId);
    const cv = $('#cv3d'), rc = cv.getBoundingClientRect(), L = o.L;
    // la direction de l'axe du meuble, vue a l'ecran : 100 mm le long de cet axe font tant de pixels
    const p0 = new THREE.Vector3(g.x, g.y, L.D), p1 = new THREE.Vector3(g.x + (axisY ? 0 : 100), g.y + (axisY ? 100 : 0), L.D);
    o.G.localToWorld(p0).project(E.cam); o.G.localToWorld(p1).project(E.cam);
    const ax = (p1.x - p0.x) / 2 * rc.width, ay = -(p1.y - p0.y) / 2 * rc.height, len = Math.hypot(ax, ay) || 1;
    const sizes = axisY ? realRowHeights(o.m, L, g.ci) : realColWidths(o.m, L);
    const i = axisY ? g.ri : g.ci;
    const lims = axisY ? rowLims(o.m, g.ci, sizes) : colLims(o.m, sizes);
    st = { x: e.clientX, y: e.clientY, ux: ax / len, uy: ay / len, pxPer100: len, sizes, i, lims, both: sizes[i] + sizes[i + 1], lit: null };
    GRIP.dragging = true; b.classList.add('on');
    if (E.setFast) E.setFast(true);
    sepInfo(st);
    /* Les deux voisines, cotees chacune sur leur bord : l'une grandit, l'autre retrecit, sous les yeux. */
    GRIP.live = () => {
      const f = freshMod(o), L = f.L, D = L.D + 8;
      if (axisY) return [g.ri, g.ri + 1].map((ri) => L.cells.find((x) => x.key === `${g.ci}-${ri}-0`)).filter(Boolean).map((c) => {
        const x = c.x + c.w - Math.min(c.w * .22, 70);
        return { G: f.G, a: [x, c.y, D], b: [x, c.y + c.h, D], v: c.h, hot: true };
      });
      return [g.ci, g.ci + 1].map((ci) => {
        const cs = L.cells.filter((x) => x.col === ci); if (!cs.length) return null;
        const x0 = Math.min(...cs.map((x) => x.x)), x1 = Math.max(...cs.map((x) => x.x + x.w));
        const y0 = Math.min(...cs.map((x) => x.y)), y1 = Math.max(...cs.map((x) => x.y + x.h)), y = y0 + Math.min((y1 - y0) * .16, 90);
        return { G: f.G, a: [x0, y, D], b: [x1, y, D], v: x1 - x0, hot: true };
      }).filter(Boolean);
    };
    gripStart();
  });
  b.addEventListener('pointermove', (e) => {
    if (!st) return;
    const d = ((e.clientX - st.x) * st.ux + (e.clientY - st.y) * st.uy) / st.pxPer100 * 100;
    const i = st.i;
    const r = sepTarget(st.sizes, i, st.lims, d, g.pitch || 10), a = r.a, b2 = Math.round(r.b);
    st.stop = r.stop;
    if (st.lit !== a) { tap(a === Math.round(st.both / 2) ? 14 : 7); st.lit = a; }
    const next = st.sizes.slice(); next[i] = a; next[i + 1] = b2;
    if (axisY) (o.m.colonnes[g.ci].cases || []).forEach((k, j) => { if (k) k.hauteur_mm = R1(next[j]); });
    else (o.m.colonnes || []).forEach((c, j) => { if (c) c.largeur_mm = R1(next[j]); });
    st.cur = [a, b2];
    sepInfo(st); gripDraw(); liveNumbers();
  });
  const end = () => {
    if (!st) return; st = null; GRIP.dragging = false; b.classList.remove('on'); gripStop();
    if (E.setFast) E.setFast(false);
    const p = currentProp(); if (p) p.edited = true;
    refreshAll(); build3D(); renderTabs(); renderWarn(p); E.dirty = true; buildGrips();
    setTimeout(() => { $('#gripInfo').hidden = true; }, 2600);
  };
  b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
  function sepInfo(state) {
    const el = $('#gripInfo'); const c = state.cur || [state.sizes[state.i], state.sizes[state.i + 1]];
    el.hidden = false; el.classList.remove('over');
    el.textContent = (axisY ? `Case du bas ${dim(c[0])} · case du haut ${dim(c[1])}`
      : `Colonne ${g.ci + 1} ${dim(c[0])} · colonne ${g.ci + 2} ${dim(c[1])}`) + (state.stop ? ' · butée' : '');
    if (state.stop) {
      // dire qui bloque : la case qui retrecit est a son minimum, ou celle qui grandit a son maximum
      const j = state.stop === 'lo' ? state.i : state.i + 1, l = state.lims[j].l;
      const why = axisY ? (l && (l.hMinWhy || l.hMaxWhy)) : '';
      if (why) { const sub = document.createElement('small'); sub.textContent = `Pas moins de ${dim(l.hMin)} pour ${why}${l.hMax < Infinity ? `, pas plus de ${dim(l.hMax)}` : ''}.`; el.appendChild(sub); }
    }
  }
}
let gripRaf = 0;
function gripDraw() { if (gripRaf) return; gripRaf = requestAnimationFrame(() => { gripRaf = 0; build3D(); E.dirty = true; placeGrips(true); if (GRIP.live) liveCotes(GRIP.live()); }); }
function gripStart() { coachOff(); document.body.classList.add('gripping'); if (GRIP.live) liveCotes(GRIP.live()); }
function gripStop() { GRIP.live = null; liveCotes(null); document.body.classList.remove('gripping'); clearTimeout(liveQ); liveQ = 0; liveT = 0; }
function gripInfo(o, axis, v, note) {
  const z = o.z || DEFZ, max = axis === 'w' ? pos(z.A) : pos(z.B), el = $('#gripInfo');
  const over = max ? Math.round(v - max) : 0, fm = (x) => Math.round(x).toLocaleString('fr-FR');
  el.hidden = false; el.classList.toggle('over', over > 0);
  el.innerHTML = '';
  const top = document.createElement('b');
  top.textContent = `${axis === 'w' ? 'Largeur' : 'Hauteur'} ${dim(v)}`
    + (max ? (over > 0 ? ` · dépasse la zone de ${dim(over)}` : ` · zone ${dim(max)}`) : '');
  el.appendChild(top);
  if (note) { const sub = document.createElement('small'); sub.textContent = note; el.appendChild(sub); }
}
function loop() {
  if (!E.running) return; requestAnimationFrame(loop);
  if (E.thTo !== undefined && E.thTo !== null) { const o = E.orbit; o.theta += (E.thTo - o.theta) * .12; if (Math.abs(E.thTo - o.theta) < .002) { o.theta = E.thTo; E.thTo = null; } }
  const moving = applyOpens(E.opens, true) | stepReveal();
  if (E.sweep) { const u = (performance.now() - E.sweep.t0) / 3600; if (u >= 1) { E.orbit.theta = E.sweep.th0; E.sweep = null; } else E.orbit.theta = E.sweep.th0 - .42 * Math.sin(Math.PI * u) * (1 - u * .15); }
  if (E.rTo) { const o = E.orbit; o.r += (E.rTo - o.r) * .16; if (Math.abs(E.rTo - o.r) < .004) { o.r = E.rTo; E.rTo = null; } }
  const ob = E.orbit, sp = Math.sin(ob.phi), key = [ob.theta, ob.phi, ob.r, ob.target.x, ob.target.y, ob.target.z].map((v) => v.toFixed(4)).join();
  if (moving || key !== E.camKey) { E.dirty = true; E.camKey = key; }
  E.cam.position.set(ob.target.x + ob.r * sp * Math.sin(ob.theta), ob.target.y + ob.r * Math.cos(ob.phi), ob.target.z + ob.r * sp * Math.cos(ob.theta));
  E.cam.lookAt(ob.target); renderFrame(); placeSpots(); placeGrips();
}
function startLoop() { if (!E.running && E.inited) { E.running = true; requestAnimationFrame(loop); } }
function stopLoop() { E.running = false; }
function renderView() {
  if (!E.ok) S.view = 'photo';
  $('#viewSeg').hidden = !E.ok;
  document.querySelectorAll('#viewSeg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === S.view)));
  if (S.view !== '3d') { setFull(false); coachOff(); }
  $('#stage3d').hidden = S.view !== '3d'; $('#stagePhoto').hidden = S.view !== 'photo';
  ['#recenter', '#replayBtn', '#fullBtn'].forEach((q) => { $(q).hidden = S.view !== '3d'; }); updateManBtn(); syncDock(); $('#adjHint').hidden = S.view !== 'photo'; if (S.view === 'photo') adjShow();
  if (S.view === '3d') {
    init3D(); if (!E.ok) return renderView();
    resize3D(); build3D();
    if (!E.framed) { frame(); E.framed = true; E.orbit.r *= 1.22; E.rTo = E.orbit.r / 1.22; E.orbit.theta -= .28; E.thTo = E.orbit.theta + .28; } // a short move in: the furniture settles into place
    startLoop();
  } else { stopLoop(); drawPhotoView(true); updateOpenBtn(); }
  updateRealBtn();
}
function refreshView() { if (S.view === '3d' && E.inited) build3D(); else { drawPhotoView(true); updateOpenBtn(); } updateRealBtn(); }
const PH = { scene: null, cam: null, opens: [], picks: [], ok: true };
function grainCanvas() {
  if (TEX._grain) return TEX._grain;
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), img = g.createImageData(N, N), d = img.data, r = rng(5);
  for (let i = 0; i < d.length; i += 4) { const v = 128 + (r() - .5) * 90; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  g.putImageData(img, 0, 0); TEX._grain = c; return c;
}
function photoLight() {
  // The light of the room, read in the photo around the zone itself: the wall just above the furniture tells
  // the colour and level of the light that will fall on it; the floor in front tells the bounce from below.
  try {
    const z = S.zones[0] || DEFZ, N = 48, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); g.drawImage(S.photo, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data;
    const avg = (x0, y0, x1, y1) => { let r = 0, gg = 0, b = 0, n = 0; for (let y = Math.max(0, y0); y < Math.min(N, y1); y++) for (let x = Math.max(0, x0); x < Math.min(N, x1); x++) { const i = (y * N + x) * 4; r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } return n ? [r / n / 255, gg / n / 255, b / n / 255] : [.6, .58, .55]; };
    const X0 = Math.round(z.x * N), X1 = Math.round((z.x + z.w) * N), Y0 = Math.round(z.y * N), Y1 = Math.round((z.y + z.h) * N);
    const wall = avg(X0, Y0 - 6, X1, Y0), floor = avg(X0, Y1, X1, Y1 + 6), all = avg(0, 0, N, N);
    const lum = (v) => .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
    const lw = lum(wall), la = lum(all), level = clamp(lw * .7 + la * .3, .08, 1);
    const mx = Math.max(wall[0], wall[1], wall[2], .01), tint = wall.map((v) => .35 + .65 * v / mx); // hue of the light, with its saturation softened
    return { wallLum: lw, warm: new THREE.Color(...tint), k: clamp(.25 + level * 1.1, .35, 1.2), sky: new THREE.Color(...tint.map((v) => v * (.6 + level * .4))), ground: new THREE.Color(...floor), level };
  } catch { return { wallLum: .6, warm: new THREE.Color(1, .95, .9), k: 1, sky: new THREE.Color(1, 1, 1), ground: new THREE.Color(.5, .45, .4), level: .6 }; }
}
function buildPhotoScene(Wp, Hp) {
  const p = currentProp(), cu = S.custom[S.active];
  if (PH.scene) disposeScene(PH.scene);
  const sc = new THREE.Scene(); if (T.env) sc.environment = T.env;
  // The camera of the photo, recovered from the first zone (focal length and position): every module is then
  // posed on its own rectangle of wall, so the furniture follows the perspective of the picture.
  const zs = p.modules.map((m, mi) => zoneFor(m, mi) || DEFZ), f = photoFocal(Wp, Hp);
  const cam = new THREE.PerspectiveCamera(2 * Math.atan(Hp / 2 / f) * 180 / Math.PI, Wp / Hp, 10, 80000); cam.position.set(0, 0, 0); cam.lookAt(0, 0, -1); cam.updateMatrixWorld();
  const est = photoLight();
  sc.add(new THREE.HemisphereLight(est.sky, est.ground, .55 * est.k));
  sc.userData.exp = clamp(.3 + est.level * .8, .4, .95); sc.userData.wall = est.wallLum; const dl = new THREE.DirectionalLight(est.warm, 1.0 * est.k); dl.castShadow = true; dl.shadow.mapSize.set(2048, 2048); dl.shadow.bias = -0.0006; sc.add(dl);
  const M = matsFor(cu), feet = feetById(cu.pieds);
  // in a real room there is no studio softbox: the reflection map is dimmed to the level of the photo, and tinted like it
  const roomEnv = clamp(.15 + est.level * .5, .15, .6);
  Object.values(E.mats).forEach((m) => { if (m.envMapIntensity === undefined) return; if (m.userData.env0 === undefined) m.userData.env0 = m.envMapIntensity; m.envMapIntensity = m.userData.env0 * (m.metalness > .5 ? .8 : roomEnv); });
  PH.envDirty = true;
  PH.opens = []; PH.picks = []; PH.groups = []; REG = PH;
  const V = (v, k) => new THREE.Vector3(v[0] * k, -v[1] * k, -v[2] * k); // camera axes of the photo (y down, z forward) → three.js
  let base = null;
  p.modules.forEach((m, mi) => {
    const z = zs[mi], L = layoutModule(m, z), P = zonePose(z, Wp, Hp, f), A = pos(z.A) || L.W, B = pos(z.B) || A * P.ratio;
    const ex = V(P.r1, 1), ey = V(P.r2, -1), ez = V(P.r3, -1);
    const G = new THREE.Group(); G.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ex, ey, ez));
    G.position.copy(V(P.o, A)).addScaledVector(ey, -B).addScaledVector(ex, (A - L.W) / 2); sc.add(G);
    PH.groups.push({ G, base: G.position.clone(), ex: ex.clone(), ey: ey.clone() }); // the hand correction is applied to the group, never by rebuilding the scene
    buildModule(G, L, mi, M, feet);
    if (!base || (base.L.raised && !L.raised)) base = { G, L };
  });
  REG = null;
  // shadow catchers: the floor under the furniture and the wall behind it, in the furniture's own frame
  const fg = new THREE.Group(); fg.position.copy(base.G.position); fg.quaternion.copy(base.G.quaternion); sc.add(fg);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000), new THREE.ShadowMaterial({ opacity: .55 })); fl.userData.own = true; fl.rotation.x = -Math.PI / 2; fl.position.set(0, base.L.raised ? -2000 : 0, 0); fl.receiveShadow = true; fg.add(fl);
  const wl = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000), new THREE.ShadowMaterial({ opacity: .22 })); wl.userData.own = true; wl.position.set(0, 0, -2); wl.receiveShadow = true; fg.add(wl);
  const b0 = PH.groups.find((g) => g.G === base.G) || PH.groups[0];
  if (b0) PH.groups.push({ G: fg, base: fg.position.clone(), ex: b0.ex, ey: b0.ey }); // the shadow catcher follows the furniture
  fg.updateMatrixWorld(true);
  const bl = base.L; dl.position.copy(fg.localToWorld(new THREE.Vector3(bl.W / 2 - 1700, bl.H + 2600, bl.D + 2200))); dl.target.position.copy(fg.localToWorld(new THREE.Vector3(bl.W / 2, 0, bl.D / 2))); sc.add(dl.target);
  Object.assign(dl.shadow.camera, { left: -4500, right: 4500, top: 4500, bottom: -4500, near: 100, far: 15000 }); dl.shadow.camera.updateProjectionMatrix();
  sc.userData.dl = dl; sc.userData.dlPos = dl.position.clone(); dl.shadow.autoUpdate = false;
  adjApply();
  PH.scene = sc; PH.cam = cam;
}
function drawPhotoView(rebuild) {
  const cv = $('#cv3'); const p = currentProp(); if (!p) return;
  const r = PH.ok && E.ok ? thumbR(10, 10) : null;
  if (!r) { PH.ok = false; drawProjection(); return; }
  try {
    const g = drawPhoto(cv), Wp = cv.width, Hp = cv.height;
    if (rebuild || !PH.scene) buildPhotoScene(Wp, Hp);
    applyOpens(PH.opens, false);
    const sc = PH.scene, dl = sc.userData.dl, pos0 = sc.userData.dlPos, N = PH.frames = PH.fast ? 1 : 6; // a few frames, the light moved a little each time: soft shadows in the photo too
    // while a finger is moving the furniture, draw at half size and keep the last shadow map: what matters then is that it follows the finger
    const Rw = PH.fast ? Math.round(Wp / 2) : Wp, Rh = PH.fast ? Math.round(Hp / 2) : Hp;
    const under = document.createElement('canvas'); under.width = Wp; under.height = Hp; const ug = under.getContext('2d');
    thumbR(Rw, Rh); r.setClearColor(0x000000, 0); r.toneMappingExposure = sc.userData.exp || .85;
    // exposure is calibrated once on a first frame: the furniture's lit faces are brought to the brightness of the wall
    // right behind it in the photo (a render that is brighter than its own background is what reads as "pasted on")
    if (sc.userData.calib === undefined && !PH.fast) {
      r.render(sc, PH.cam);
      const pc = document.createElement('canvas'); pc.width = 64; pc.height = 64; const pg = pc.getContext('2d'); pg.drawImage(T.cv, 0, 0, 64, 64); const pd = pg.getImageData(0, 0, 64, 64).data;
      let sum = 0, n = 0; for (let i = 0; i < pd.length; i += 4) if (pd[i + 3] > 200) { sum += .2126 * pd[i] + .7152 * pd[i + 1] + .0722 * pd[i + 2]; n++; }
      const furn = n ? sum / n / 255 : .6, want = clamp(sc.userData.wall * 1.05, .15, .9);
      sc.userData.calib = n > 50 ? clamp(want / Math.max(furn, .05), .4, 1.6) : 1;
      r.toneMappingExposure = (sc.userData.exp || .85) * sc.userData.calib;
    } else r.toneMappingExposure = (sc.userData.exp || .85) * (sc.userData.calib || 1);
    for (let i = 0; i < N; i++) {
      const a = 2 * Math.PI * halton(i, 2), rd = Math.sqrt(halton(i, 3)) * 900; dl.position.set(pos0.x + Math.cos(a) * rd, pos0.y + Math.sin(a) * rd * .4, pos0.z + Math.sin(a) * rd);
      dl.shadow.needsUpdate = !PH.fast; r.render(sc, PH.cam); ug.globalAlpha = 1 / (i + 1); ug.drawImage(T.cv, 0, 0, Wp, Hp);
    }
    r.toneMappingExposure = 1; if (PH.envDirty) { E.envK = null; PH.envDirty = false; }
    // a render is too clean next to a phone photo: a touch of blur and of grain makes it sit in the picture
    if (PH.fast) { g.drawImage(under, 0, 0); } else {
      g.save(); g.filter = 'blur(.6px)'; g.drawImage(under, 0, 0); g.restore();
      const gr = grainCanvas(); g.save(); g.globalAlpha = .07; g.globalCompositeOperation = 'overlay'; for (let y = 0; y < Hp; y += gr.height) for (let x = 0; x < Wp; x += gr.width) g.drawImage(gr, x, y); g.restore();
    }
    S.keys2d = PH.opens.map((o) => o.userData.key); S.hits = [];
  } catch (err) { PH.ok = false; drawProjection(); }
}
document.querySelectorAll('#viewSeg button').forEach((b) => b.addEventListener('click', () => { S.view = b.dataset.view; renderView(); }));

/* ================= offscreen renders: handle and feet thumbnails, notice illustrations ================= */
const T = { r: null, cv: null, env: null, failed: false, cache: {} };
function thumbR(w, h) {
  if (T.failed || !E.ok) return null;
  try {
    if (!T.r) { T.cv = document.createElement('canvas'); T.r = new THREE.WebGLRenderer({ canvas: T.cv, antialias: true, preserveDrawingBuffer: true, alpha: true }); T.r.outputEncoding = THREE.sRGBEncoding; T.r.shadowMap.enabled = true; T.r.toneMapping = THREE.ACESFilmicToneMapping; T.env = makeEnv(T.r); }
    T.r.setPixelRatio(1); T.r.setSize(w, h, false); return T.r;
  } catch { T.failed = true; return null; }
}
function disposeScene(sc) { sc.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.userData.own) o.material.dispose(); }); }
function photoScene(bg) {
  const sc = new THREE.Scene(); sc.background = lin(bg); if (T.env) sc.environment = T.env;
  sc.add(new THREE.HemisphereLight(0xffffff, 0x8a7a66, .3));
  const dl = new THREE.DirectionalLight(0xffffff, .85); dl.castShadow = true; dl.shadow.mapSize.set(1024, 1024); dl.shadow.bias = -0.0005; sc.add(dl); sc.userData.dl = dl; return sc;
}
function handleThumb(h, hfId, facId) {
  const key = `h|${h.id}|${hfId}|${facId}`; if (T.cache[key]) return T.cache[key];
  const r = thumbR(288, 176); if (!r) return null;
  const span = Math.max(h.L || 50, 70), PW = span * 2.1, PH = span * 1.28;
  const sc = photoScene('#EFEBE5'); const dl = sc.userData.dl; dl.position.set(span * .9, span * 1.6, span * 2.2); Object.assign(dl.shadow.camera, { left: -PW, right: PW, top: PW, bottom: -PW, near: 1, far: span * 8 }); dl.shadow.camera.updateProjectionMatrix();
  const pan = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 18), mat(facId)); pan.position.set(0, 0, -9); pan.receiveShadow = true; sc.add(pan);
  const hg = makeHandle(h, mat('h:' + hfId), 'h', PW); if (h.top) hg.position.set(0, PH / 2 - 14, 0); sc.add(hg);
  const cam = new THREE.PerspectiveCamera(28, 288 / 176, 1, span * 20); cam.position.set(span * .35, span * .45, span * 2.05); cam.lookAt(0, h.top ? PH * .2 : 0, 10);
  r.render(sc, cam); const url = T.cv.toDataURL('image/jpeg', .86); disposeScene(sc); T.cache[key] = url; return url;
}
function feetThumb(f, structId) {
  const key = `f|${f.id}|${structId}`; if (T.cache[key]) return T.cache[key];
  const r = thumbR(288, 176); if (!r) return null;
  /* Le meme fond blanc que la vue du meuble : on choisit un pied, pas une ambiance de piece. Le coin de
     caisson est cadre en entier, pied compris, avec de l'air autour — avant, il sortait du cadre. */
  const sc = photoScene('#FFFFFF'); const dl = sc.userData.dl; dl.position.set(420, 760, 620); Object.assign(dl.shadow.camera, { left: -700, right: 700, top: 700, bottom: -700, near: 10, far: 2600 }); dl.shadow.camera.updateProjectionMatrix();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ color: lin('#F6F5F2'), roughness: .88 })); floor.userData.own = true; floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
  const G = new THREE.Group(); sc.add(G); const L = { W: 460, D: 300, legs: 120 }; const mS = mat(structId);
  bx(L.W, 150, L.D, mS, 0, L.legs, 0, G);
  if (f.hidden) bx(L.W - 2 * f.inset, L.legs, 18, mS, f.inset, 0, L.D - 18 - f.inset, G);
  else [16, L.W - 66].forEach((x) => [36, L.D - 86].forEach((z) => leg3D(G, f, L, mS, x, z, L.legs)));
  const cam = new THREE.PerspectiveCamera(26, 288 / 176, 10, 5000); cam.position.set(-230, 250, 940); cam.lookAt(215, 112, 130);
  r.render(sc, cam); const url = T.cv.toDataURL('image/jpeg', .86); disposeScene(sc); T.cache[key] = url; return url;
}
function hwIcon(g, x, y, c) {
  g.save(); g.strokeStyle = '#15171A'; g.fillStyle = '#15171A'; g.lineWidth = 2;
  if ('ABCV'.includes(c)) { g.fillRect(x - 7, y - 10, 14, 4); g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x, y + 12); g.stroke(); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x - 3, y - 2 + i * 4); g.lineTo(x + 3, y + i * 4); g.stroke(); } }
  else if (c === 'D') { g.beginPath(); g.arc(x - 4, y, 6, 0, Math.PI * 2); g.stroke(); g.strokeRect(x + 2, y - 4, 10, 8); }
  else if (c === 'E') { g.beginPath(); g.moveTo(x - 8, y - 8); g.lineTo(x - 8, y + 8); g.lineTo(x + 8, y + 8); g.stroke(); }
  else if (c === 'G') { g.strokeRect(x - 12, y - 3, 24, 6); g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.stroke(); }
  else { g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.stroke(); }
  g.restore();
}
function renderStep() {
  const N = S.notice; const st = N && N.steps[S.nstep]; const cv = $('#stepCv'); const g = cv.getContext('2d'); const Wc = 900, Hc = 660;
  cv.width = Wc; cv.height = Hc; g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, Wc, Hc);
  if (!st) return;
  const mod = st.mod;
  if (!mod) { g.fillStyle = '#565D6A'; g.font = '600 20px "Geist", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('Assemblage final des modules', Wc / 2, Hc / 2); return; }
  const r = thumbR(Wc, Hc);
  if (!r) { g.fillStyle = '#565D6A'; g.font = '600 18px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('Illustration indisponible sur cet appareil', Wc / 2, Hc / 2); return; }
  // Drawn like a printed assembly leaflet: white paper, flat tones, bold ink outlines with hidden lines removed,
  // an axonometric view (no perspective) always framed on the whole drawing, cabinets shown open with what is inside.
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0xffffff);
  sc.add(new THREE.AmbientLight(0xffffff, .9)); const dl = new THREE.DirectionalLight(0xffffff, .3); dl.position.set(1.2, 2, 1.6); sc.add(dl);
  const box3 = new THREE.Box3(), news = new Set(st.news), show = new Set(st.all ? mod.parts.map((p) => p.code) : st.show), centers = [];
  const ML = mod.L, lw = Math.max(2.4, Math.hypot(ML.W, ML.H, ML.D) * .0026), unit = new THREE.BoxGeometry(1, 1, 1);
  const ink = [new THREE.MeshBasicMaterial({ color: 0x17191C }), new THREE.MeshBasicMaterial({ color: 0xA8430A })];
  const face = [new THREE.MeshLambertMaterial({ color: 0xF6F5F2 }), new THREE.MeshLambertMaterial({ color: 0xFFD3B4 })];
  const put = (m, sx, sy, sz, x, y, z) => { const me = new THREE.Mesh(unit, m); me.scale.set(sx, sy, sz); me.position.set(x, y, z); sc.add(me); return me; };
  const solid = (x, y, z, w, h, d, n) => {
    w = Math.max(w, 2); h = Math.max(h, 2); d = Math.max(d, 2);
    box3.expandByObject(put(face[n], w, h, d, x + w / 2, y + h / 2, z + d / 2));
    for (const yy of [y, y + h]) for (const zz of [z, z + d]) put(ink[n], w + lw, lw, lw, x + w / 2, yy, zz);
    for (const xx of [x, x + w]) for (const zz of [z, z + d]) put(ink[n], lw, h + lw, lw, xx, y + h / 2, zz);
    for (const xx of [x, x + w]) for (const yy of [y, y + h]) put(ink[n], lw, lw, d + lw, xx, yy, z + d / 2);
  };
  // a cabinet (open at the front) or a drawer box / crate (open at the top), made of its panels
  const hollow = (x, y, z, w, h, d, n, th, open) => {
    solid(x, y, z, th, h, d, n); solid(x + w - th, y, z, th, h, d, n); solid(x + th, y, z, w - 2 * th, th, d, n);
    if (open === 'front') { solid(x + th, y + h - th, z, w - 2 * th, th, d, n); solid(x + th, y + th, z, w - 2 * th, h - 2 * th, 5, n); }
    else { solid(x + th, y + th, z, w - 2 * th, h - th, th, n); solid(x + th, y + th, z + d - th, w - 2 * th, h - th, th, n); }
  };
  const addBox = (b, isNew, off, part) => {
    const n = isNew ? 1 : 0, x = b[0] + off[0], y = b[1] + off[1], z = b[2] + off[2], [, , , w, h, d] = b, role = part && part.role;
    if (role === 'caisson') {
      hollow(x, y, z, w, h, d, n, ML.t, 'front');
      ML.shelves.filter((s) => s.x >= b[0] - 2 && s.x + s.w <= b[0] + w + 2).forEach((s) => solid(s.x + off[0], s.y + off[1], z + 6, s.w, ML.t, d - 26, n));
    } else if (role === 'tiroirbox' || role === 'caisse') hollow(x, y, z, w, h, d, n, 12, 'top');
    else solid(x, y, z, w, h, d, n);
    return new THREE.Vector3(x + w / 2, y + h / 2, z + d / 2);
  };
  // "check the parts": everything spread apart, each part with its mark
  const mid = [ML.W / 2, ML.H / 2, ML.D / 2];
  const spread = (p) => { const b = p.box, c = [b[0] + b[3] / 2, b[1] + b[4] / 2], kx = (c[0] - mid[0]), ky = (c[1] - mid[1]);
    return p.role === 'plateau' ? [0, 300, 0] : p.role === 'dos' ? [0, 0, -340] : p.role === 'plinthe' ? [0, -140, 220] : p.role === 'facade' ? [kx * .3, ky * .35, 460] : p.role === 'caisse' ? [kx * .3, ky * .35, 420]
      : p.role === 'tiroirbox' ? [kx * .3, ky * .35, 200] : p.role === 'caisson' ? [kx * .4, 0, 0] : [kx * .5, ky * .55, 0]; };
  mod.parts.forEach((p) => {
    if (!show.has(p.code)) return; const isNew = news.has(p.code); const off = st.all ? spread(p) : isNew && st.explode ? st.explode : [0, 0, 0];
    const c = addBox(p.box, isNew, off, p); if (isNew || st.all) centers.push({ code: p.code, c, all: !!st.all, final: new THREE.Vector3(p.box[0] + p.box[3] / 2, p.box[1] + p.box[4] / 2, p.box[2] + p.box[5] / 2) });
  });
  st.extra.forEach((b) => addBox(b.box, b.isNew, st.all ? [0, -170, 0] : [0, 0, 0]));
  // hardware: a dark dot where to drill or fix; screws drawn on the axis of their hole, with a dashed guide
  const ex = st.explode || [0, 0, 0], labelAt = {}; let detail = null;
  const dot = new THREE.MeshBasicMaterial({ color: 0x15171A }), metal = new THREE.MeshLambertMaterial({ color: 0x8A8E95 }), hole = new THREE.MeshBasicMaterial({ color: 0x15171A });
  st.markers.forEach((mk) => {
    const f = mk.follow ? ex : [0, 0, 0], P = new THREE.Vector3(mk.p[0] + f[0], mk.p[1] + f[1], mk.p[2] + f[2]);
    if (!mk.d) { const s0 = new THREE.Mesh(new THREE.SphereGeometry(Math.max(7, lw * 2.4), 14, 10), dot); s0.position.copy(P); s0.userData.own = true; sc.add(s0); if (!labelAt[mk.c]) labelAt[mk.c] = P.clone(); return; }
    const d = new THREE.Vector3(...mk.d).normalize(), back = Math.max(0, -(ex[0] * d.x + ex[1] * d.y + ex[2] * d.z));
    const gap = 45 + back, len = mk.c === 'C' ? 20 : 38, tip = P.clone().addScaledVector(d, -gap), headP = tip.clone().addScaledVector(d, -len);
    const hm = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, 4, 12), hole); hm.position.copy(P); hm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); sc.add(hm);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.2, len, 10), metal); sh.position.copy(tip.clone().add(headP).multiplyScalar(.5)); sh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); sc.add(sh);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 3, 14), metal); hd.position.copy(headP); hd.quaternion.copy(sh.quaternion); sc.add(hd);
    const lg = new THREE.BufferGeometry().setFromPoints([tip, P]); const ln = new THREE.Line(lg, new THREE.LineDashedMaterial({ color: 0xE8590C, dashSize: 8, gapSize: 6 })); ln.computeLineDistances(); sc.add(ln);
    [hm, sh, hd, ln].forEach((o) => { o.userData.own = true; });
    if (!labelAt[mk.c]) labelAt[mk.c] = headP.clone();
    if (!detail) detail = { mid: P.clone().add(headP).multiplyScalar(.5), span: gap + len, d: d.clone() };
  });
  if (box3.isEmpty()) box3.set(new THREE.Vector3(0, 0, 0), new THREE.Vector3(mod.L.W, mod.L.H, mod.L.D));
  const size = box3.getSize(new THREE.Vector3()), ctr = box3.getCenter(new THREE.Vector3());
  const dir = st.view === 'back' ? new THREE.Vector3(-.62, .5, -1) : st.view === 'below' ? new THREE.Vector3(.62, -.7, .95) : new THREE.Vector3(.62, .52, 1);
  dir.normalize(); const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 10, 400000);
  cam.position.copy(ctr).addScaledVector(dir, 60000 + size.length()); cam.lookAt(ctr); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const cx of [box3.min.x, box3.max.x]) for (const cy of [box3.min.y, box3.max.y]) for (const cz of [box3.min.z, box3.max.z]) { const v = new THREE.Vector3(cx, cy, cz).applyMatrix4(cam.matrixWorldInverse); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
  // margins, room for the hardware box at the top, then the frame takes the shape of the picture
  const padX = (x1 - x0) * .07 + 40, padY = (y1 - y0) * .08 + 40; x0 -= padX; x1 += padX; y0 -= padY; y1 += padY + (st.hw.length ? (y1 - y0) * (.07 + .05 * st.hw.length) : 0);
  let hw_ = (x1 - x0) / 2, hh_ = (y1 - y0) / 2; const mx_ = (x0 + x1) / 2, my_ = (y0 + y1) / 2, asp = Wc / Hc;
  if (hw_ / hh_ < asp) hw_ = hh_ * asp; else hh_ = hw_ / asp;
  cam.left = mx_ - hw_; cam.right = mx_ + hw_; cam.top = my_ + hh_; cam.bottom = my_ - hh_;
  cam.updateProjectionMatrix();
  r.render(sc, cam); g.drawImage(T.cv, 0, 0, Wc, Hc);
  if (detail) { // zoomed inset on the first screw: it sits right on the axis of its hole
    const iw = 300, ih = 204, ix = Wc - iw - 12, iy = Hc - ih - 12, cam2 = new THREE.PerspectiveCamera(30, iw / ih, 5, 100000);
    const dd = Math.max(detail.span * 1.6, 220) / (2 * Math.tan(15 * Math.PI / 180));
    // look across the screw axis, with the panels see-through, so the screw and its hole are always visible
    const side = dir.clone().addScaledVector(detail.d, -dir.dot(detail.d)); if (side.lengthSq() < .01) side.set(1, .4, .6); side.normalize();
    cam2.position.copy(detail.mid).addScaledVector(side, dd); cam2.lookAt(detail.mid); cam2.updateMatrixWorld();
    sc.traverse((o) => { if (o.isMesh && o.material && o.material.isMeshLambertMaterial && o.material.color.getHex() !== 0x8A8E95) { o.material.transparent = true; o.material.opacity = .28; o.material.depthWrite = false; } });
    thumbR(iw, ih); r.render(sc, cam2);
    g.save(); g.fillStyle = '#FFFFFF'; g.strokeStyle = '#15171A'; g.lineWidth = 1.5; rr(g, ix, iy, iw, ih, 10); g.fill(); g.save(); g.clip(); g.drawImage(T.cv, ix, iy, iw, ih); g.restore(); rr(g, ix, iy, iw, ih, 10); g.stroke();
    g.fillStyle = '#15171A'; g.font = '700 12px "Geist", system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText('Détail', ix + 10, iy + 8); g.restore();
    const [mx, my] = (() => { const q = detail.mid.clone().project(cam); return [(q.x + 1) / 2 * Wc, (1 - q.y) / 2 * Hc]; })();
    g.save(); g.strokeStyle = 'rgba(21,23,26,.5)'; g.setLineDash([4, 4]); g.lineWidth = 1.2; g.beginPath(); g.arc(mx, my, 16, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(mx + 12, my + 12); g.lineTo(ix, iy + 20); g.stroke(); g.restore();
  }
  disposeScene(sc); face.concat(ink).forEach((m) => m.dispose());
  const proj = (v) => { const q = v.clone().project(cam); return [(q.x + 1) / 2 * Wc, (1 - q.y) / 2 * Hc]; };
  g.save(); g.strokeStyle = '#E8590C'; g.fillStyle = '#E8590C'; g.lineWidth = 2;
  if (st.explode && !st.all) centers.forEach((o) => { const a = proj(o.c), b = proj(o.final); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 20) { g.setLineDash([7, 6]); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.setLineDash([]); head(g, a[0], a[1], b[0], b[1], 11); } });
  g.restore();
  /* Les reperes des pieces, puis ceux de la quincaillerie, places pour ne jamais se chevaucher ni passer sous
     l'encadre de quincaillerie ou sous la loupe : sur une etape chargee, les etiquettes s'empilaient. */
  const obst = [];
  if (st.hw.length) obst.push({ x: 12, y: 12, w: 330, h: st.hw.length * 30 + 14 });
  if (detail) obst.push({ x: Wc - 312, y: Hc - 216, w: 300, h: 204 });
  g.font = '800 16px "Geist Mono", ui-monospace, monospace';
  const codes = centers.map((o) => { const [x, y] = proj(o.c); return { x, y, w: g.measureText(o.code).width + 16, h: 26, code: o.code }; });
  const codeAt = placeLabels(codes, Wc, Hc, obst, { margin: 8, pad: 4, rings: 6 });
  const tags = Object.entries(labelAt).map(([c, v]) => { const [x, y] = proj(v); return { x: x + 26, y: y - 26, w: 30, h: 30, ax: x, ay: y, c, stepX: 18, stepY: 18, dirs: [[1, -1], [-1, -1], [1, 1], [-1, 1], [0, -1], [1, 0], [0, 1], [-1, 0]] }; });
  const tagAt = placeLabels(tags, Wc, Hc, obst.concat(codes.map((o, i) => ({ x: codeAt[i].x - o.w / 2, y: codeAt[i].y - o.h / 2, w: o.w, h: o.h }))), { margin: 18, pad: 3, rings: 7 });
  tags.forEach((t, i) => { const q = tagAt[i]; g.strokeStyle = '#15171A'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(t.ax, t.ay); g.lineTo(q.x, q.y); g.stroke(); badge(g, q.x, q.y, t.c, 13); });
  codes.forEach((o, i) => {
    const q = codeAt[i];
    if (q.moved) { g.strokeStyle = '#15171A'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(o.x, o.y); g.lineTo(q.x, q.y); g.stroke(); g.beginPath(); g.arc(o.x, o.y, 3, 0, Math.PI * 2); g.fillStyle = '#15171A'; g.fill(); }
    g.font = '800 16px "Geist Mono", ui-monospace, monospace'; g.fillStyle = '#15171A'; rr(g, q.x - o.w / 2, q.y - 13, o.w, 26, 6); g.fill(); g.fillStyle = '#FFFFFF'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.code, q.x, q.y + 1);
  });
  if (st.hw.length) {
    const rowH = 30, bw = 330, bh = st.hw.length * rowH + 14; g.fillStyle = '#FFFFFF'; g.strokeStyle = '#15171A'; g.lineWidth = 1.5; rr(g, 12, 12, bw, bh, 8); g.fill(); g.stroke();
    st.hw.forEach(([c, q], i) => { const y = 12 + 7 + rowH * i + rowH / 2; hwIcon(g, 34, y, c); g.fillStyle = '#15171A'; g.font = '800 17px "Geist Mono", ui-monospace, monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(`${q} ×`, 58, y); badge(g, 124, y, c, 11); g.font = '600 12px "Geist", system-ui, sans-serif'; g.fillStyle = '#565D6A'; g.fillText(c === 'H' ? 'poignées' : c === 'I' ? 'pieds' : (HW[c] ? (HW[c].nom.length > 26 ? HW[c].nom.slice(0, 25).trim() + '…' : HW[c].nom) : ''), 142, y); });
  }
}
function tagsRow(label, items, cls) { const w = document.createElement('div'); w.className = 'tags'; const l = document.createElement('span'); l.className = 'subh'; l.textContent = label; l.style.width = '100%'; w.appendChild(l); items.forEach((t) => { const s = document.createElement('span'); s.className = 'tag ' + (cls || ''); s.textContent = t; w.appendChild(s); }); return w; }
/* L'onglet Découpe : un plan par panneau à acheter, avec les pièces dedans et ce qui reste.
   C'est la feuille qu'on tend au comptoir du service découpe, ou qu'on garde sous les yeux à la scie. */
function renderCut() {
  const box = $('#nCut'); box.innerHTML = '';
  const p = currentProp(), cu = S.custom[S.active], N = S.notice;
  if (!p || !cu || !N) return;
  const plans = cutPlans(p, cu, N);
  if (!plans.length) {
    box.innerHTML = '<p class="muted small">Ce meuble est monté avec des caissons tout faits : il n\u2019y a pas de panneau à découper.</p>';
    return;
  }
  const head = document.createElement('div'); head.className = 'urow cuthead';
  const anyCh = N.parts.some((x) => x.chant && x.chant.key !== 'pdt');
  head.innerHTML = `<p class="small muted" style="flex:1">Trait de scie compté à ${KERF} mm entre deux coupes. Les pièces tournées (en orange) ont le fil du bois en travers du panneau.${anyCh ? ' Trait bleu-vert le long d’un bord : arête à plaquer d’un chant.' : ''}</p>${unitSeg()}`;
  box.appendChild(head);
  plans.forEach((g) => {
    const SH = g.sheet;
    const sec = document.createElement('section'); sec.className = 'cutgrp';
    const nb = g.boards.length, over = g.boards.filter((b) => b.over).length;
    sec.innerHTML = `<p class="sublbl">${escH(g.what)}</p>
      <p class="cutbuy"><b>${nb - over} × ${escH(SH.nom)}</b><span class="muted"> · ${escH(dimx(SH.L, SH.l))} par panneau</span></p>`;
    g.boards.forEach((b, i) => {
      const fig = document.createElement('figure'); fig.className = 'cutfig';
      if (b.over) {
        fig.innerHTML = `<figcaption class="warnbox">${escH(b.pieces[0].nom)} (${escH(b.pieces[0].code)}) fait ${escH(dimx(b.pieces[0].L, b.pieces[0].l))} : trop grand pour ce panneau. Il faut le faire en deux morceaux, ou prendre un panneau plus grand.</figcaption>`;
      } else {
        const used = b.pieces.reduce((a, x) => a + x.w * x.h, 0) / (SH.L * SH.l);
        fig.innerHTML = `<p class="clab">Panneau ${i + 1} sur ${nb - over} · ${Math.round(used * 100)} % utilisé</p>${cutSVG(b, SH)}
          <figcaption>${b.pieces.map((x) => `<span class="cutleg${x.rot ? ' rot' : ''}"><b>${escH(x.code)}</b> ${escH(x.nom)} · ${escH(dimx(x.L, x.l))}${x.rot ? ' · tournée' : ''}</span>`).join('')}</figcaption>`;
      }
      sec.appendChild(fig);
    });
    box.appendChild(sec);
  });
}
function renderNotice() {
  const N = S.notice; if (!N) return; const cu = S.custom[S.active];
  document.querySelectorAll('#nTabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === S.ntab)));
  $('#nSteps').hidden = S.ntab !== 'steps'; $('#nCut').hidden = S.ntab !== 'cut'; $('#nParts').hidden = S.ntab !== 'parts'; $('#nHw').hidden = S.ntab !== 'hw'; $('#nTools').hidden = S.ntab !== 'tools';
  if (S.ntab === 'steps') {
    S.nstep = clamp(S.nstep, 0, N.steps.length - 1); const st = N.steps[S.nstep];
    $('#sTitle').textContent = st.title; $('#sCount').textContent = `Étape ${S.nstep + 1} sur ${N.steps.length}`;
    const tg = $('#sTags'); tg.innerHTML = '';
    if (st.news.length) tg.appendChild(tagsRow('Pièces', st.news.map((c) => { const p = N.parts.find((x) => x.code === c); return p ? `${c} · ${p.nom}` : c; }), 'code'));
    if (st.hw.length) tg.appendChild(tagsRow('Quincaillerie', st.hw.map(([c, q]) => `${q} × ${c} · ${hwName(c, cu)}`), 'hw'));
    if (st.tools.length) tg.appendChild(tagsRow('Outils', st.tools));
    const ol = $('#sInstr'); ol.innerHTML = ''; st.text.forEach((t) => { const li = document.createElement('li'); li.textContent = t; ol.appendChild(li); });
    const lk = $('#sLinks'); lk.innerHTML = ''; st.links.forEach((l) => { const a = document.createElement('a'); a.href = refLink(l); a.target = '_blank'; a.rel = 'noopener'; a.textContent = l.label + ' ↗'; lk.appendChild(a); lk.appendChild(document.createElement('br')); });
    $('#sPrev').disabled = S.nstep === 0; $('#sNext').disabled = S.nstep >= N.steps.length - 1;
    renderStep();
  } else if (S.ntab === 'cut') {
    renderCut();
  } else if (S.ntab === 'parts') {
    const tb = $('#partsBody'); tb.innerHTML = '';
    N.parts.forEach((p) => { const tr = document.createElement('tr'); const a = document.createElement('td'); a.className = 'code'; a.textContent = p.code; const b = document.createElement('td'); b.textContent = p.nom; if (p.chant) { const k = document.createElement('small'); k.className = 'chant'; k.textContent = `chant${p.chant.mm.length > 1 ? 's' : ''} : ${p.chant.lab}`; b.append(k); } const c = document.createElement('td'); c.className = 'n'; c.textContent = p.dims; tr.append(a, b, c); tb.appendChild(tr); });
  } else if (S.ntab === 'hw') {
    const tb = $('#hwBody'); tb.innerHTML = '';
    Object.keys(N.hw).sort().forEach((c) => { const tr = document.createElement('tr'); const a = document.createElement('td'); a.className = 'code'; a.textContent = c; const b = document.createElement('td'); b.textContent = hwName(c, cu); const q = document.createElement('td'); q.className = 'n'; q.textContent = N.hw[c]; tr.append(a, b, q); tb.appendChild(tr); });
  } else {
    const tb = $('#toolsBody'); tb.innerHTML = ''; N.tools.forEach((t) => { const s = document.createElement('span'); s.className = 'tag'; s.textContent = t; tb.appendChild(s); });
  }
}
document.querySelectorAll('#nTabs button').forEach((b) => b.addEventListener('click', () => { S.ntab = b.dataset.tab; renderNotice(); }));
$('#sPrev').onclick = () => { S.nstep--; renderNotice(); };
$('#sNext').onclick = () => { S.nstep++; renderNotice(); };

/* ================= saving projects (this browser) ================= */
function readStore() { try { const v = JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } }
function writeStore(list) { try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); return true; } catch { return false; } }
let toastT = null;
/* A short tap under the finger where the phone allows it. iOS Safari has no vibration API, so this is
   silent there; it costs nothing and every other phone gains the feel of a real control. */
const tap = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms || 8); } catch {} };
/* Une gerbe d'etincelles aux couleurs de la marque : quand les propositions arrivent, quand le projet est
   enregistre. Breve, et jamais si le telephone demande moins d'animations. */
function burst(x, y) {
  if (REDUCED()) return;
  const box = document.createElement('div'); box.className = 'burst'; box.style.left = x + 'px'; box.style.top = y + 'px';
  const cols = ['#FF7436', '#FA4800', '#7FD3CB', '#11363E', '#FFD3B4', '#FFFFFF'];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * .4, d = 46 + Math.random() * 70, s = document.createElement('i');
    s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px'); s.style.setProperty('--dy', (Math.sin(a) * d - 18).toFixed(1) + 'px');
    s.style.background = cols[i % cols.length]; s.style.animationDelay = (Math.random() * 90).toFixed(0) + 'ms';
    if (i % 3 === 0) s.className = 'long';
    box.appendChild(s);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 1200);
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600); }
function snapshot() {
  return { id: S.projId, name: S.projName, savedAt: Date.now(), step: S.step, project: S.project, fab: S.fab, itemsBy: S.itemsBy, customBy: S.customBy, ambiance: S.ambiance,
    zones: S.zones.map(({ _pp, _pk, _dh, ...zz }) => zz), f35: S.f35 || 0, adj: S.adj || null, level: S.level, tools: [...S.tools], shops: [...S.shops], example: S.example, photo: S.example ? null : (S.photoData || (S.photo && photoDataOf(S.photo))),
    result: S.result, custom: S.custom, active: S.active, genZones: S.genZones, view: S.view, budget: S.budget || 0, fit: S.fit };
}
function saveProject(name) {
  track('enregistrer');
  S.projName = name || `${projectName()} du ${new Date().toLocaleDateString('fr-FR')}`; if (!S.projId) S.projId = 'p' + Date.now().toString(36);
  const snap = snapshot(); snap.id = S.projId;
  try { // the picture of the furniture, for the project cards
    if (S.step === 4 && currentProp() && E.inited && S.view === '3d') { E.dirty = true; renderFrame(); const c = document.createElement('canvas'), src = $('#cv3d'); c.width = 360; c.height = Math.round(360 * src.height / src.width); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); snap.thumb = c.toDataURL('image/jpeg', .8); }
    else { const old = readStore().find((x) => x.id === S.projId); if (old && old.thumb) snap.thumb = old.thumb; }
  } catch {}
  const list = readStore().filter((x) => x.id !== S.projId); list.unshift(snap);
  if (writeStore(list)) { toast('Projet enregistré'); const sb = $('#saveBtn'); if (sb && sb.offsetParent) { const r = sb.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); } } else toast('Mémoire du navigateur pleine : supprimez un ancien projet.');
  if (S.step === 4) $('#appTitle b').textContent = S.projName;
}
$('#saveBtn').onclick = () => {
  if (S.projId) { saveProject(S.projName); return; }
  $('#saveName').value = `${projectName()} du ${new Date().toLocaleDateString('fr-FR')}`; $('#saveBar').hidden = false; $('#saveName').focus();
};
$('#saveOk').onclick = () => { saveProject($('#saveName').value.trim()); $('#saveBar').hidden = true; };
$('#saveCancel').onclick = () => { $('#saveBar').hidden = true; };
function loadProject(pj) {
  S.projId = pj.id; S.projName = pj.name || ''; S.project = pj.project || 'tv'; S.fab = pj.fab || 'mixte'; S.level = pj.level || 'bricoleur';
  S.f35 = pj.f35 || 0; S.adj = pj.adj || { x: 0, y: 0, s: 1 }; S.tools = new Set(pj.tools || []); S.shops = new Set(pj.shops || []); S.zones = Array.isArray(pj.zones) ? pj.zones : []; S.sel = 0; S.redraw = null;
  S.itemsBy = pj.itemsBy && typeof pj.itemsBy === 'object' ? pj.itemsBy : {}; S.customBy = pj.customBy && typeof pj.customBy === 'object' ? pj.customBy : {}; S.ambiance = pj.ambiance || 'bois';
  S.result = Array.isArray(pj.result) ? pj.result : [null, null, null]; S.custom = Array.isArray(pj.custom) ? pj.custom : [null, null, null];
  S.active = S.result[pj.active] ? pj.active : S.result.findIndex(Boolean); S.genZones = pj.genZones || null; S.view = pj.view || '3d';
  S.budget = Math.max(0, Math.round(num(pj.budget))) || 0; S.bgUndo = null;
  S.fit = [0, 1, 2].map((i) => { const f = Array.isArray(pj.fit) ? pj.fit[i] : null; return f && Array.isArray(f.changes) ? f : null; });
  S.custom = S.custom.map((c, i) => (S.result[i] && !c) ? (initCustom(i), S.custom[i]) : c);
  S.custom.forEach((c) => { if (c && !c.pieds) c.pieds = 'carre_bois'; });
  E.state = {}; E.framed = false; S.nstep = 0;
  $('#propTabs').innerHTML = ''; $('#errBox').hidden = true; $('#result').hidden = true;
  renderOptions();
  const img = pj.photo ? (() => { const i = new Image(); i.src = pj.photo; return i; })() : examplePhoto();
  setPhoto(img, !pj.photo, () => show(S.result.some(Boolean) ? 4 : clamp(num(pj.step), 0, 3)));
  $('#sheet').hidden = true; document.body.classList.remove('insheet'); tabOn(false); toast(`Projet « ${S.projName} » ouvert`);
}
function renderProjects() {
  const box = $('#projList'); box.innerHTML = ''; const list = readStore();
  if (!list.length) { const p = document.createElement('p'); p.className = 'muted'; p.textContent = 'Aucun projet enregistré pour l’instant. Une fois vos 3 propositions affichées, touchez le signet en haut à droite.'; box.appendChild(p); return; }
  list.forEach((pj) => {
    const c = document.createElement('div'); c.className = 'card proj';
    const im = document.createElement('img'); im.alt = ''; im.src = pj.thumb || pj.photo || `previews/${pj.project || 'tv'}.jpg`;
    const meta = document.createElement('div'); meta.className = 'meta'; const b = document.createElement('b'); b.textContent = pj.name || 'Projet sans nom';
    const s = document.createElement('span'); s.className = 'muted small'; s.textContent = `${(PROJECTS.find((x) => x[0] === pj.project) || [, 'Projet'])[1]} · ${new Date(pj.savedAt).toLocaleDateString('fr-FR')} · ${(pj.result || []).filter(Boolean).length} proposition(s)`; meta.append(b, s);
    const acts = document.createElement('div'); acts.className = 'acts';
    const o = document.createElement('button'); o.className = 'btn primary sm'; o.textContent = 'Ouvrir'; o.onclick = () => loadProject(pj);
    const d = document.createElement('button'); d.className = 'btn ghost sm'; d.textContent = 'Supprimer';
    d.onclick = () => { if (d.dataset.confirm) { writeStore(readStore().filter((x) => x.id !== pj.id)); if (S.projId === pj.id) { S.projId = null; S.projName = ''; } renderProjects(); } else { d.dataset.confirm = '1'; d.textContent = 'Confirmer'; } };
    acts.append(o, d); c.append(im, meta, acts); box.appendChild(c);
  });
}
const tabOn = (proj) => { $('#tabProj').toggleAttribute('aria-current', proj); if (proj) $('#tabProj').setAttribute('aria-current', 'page'); $('#tabHome').toggleAttribute('aria-current', !proj); if (!proj) $('#tabHome').setAttribute('aria-current', 'page'); };
$('#projBtn').onclick = () => { renderProjects(); $('#sheet').hidden = false; stopLoop(); document.body.classList.add('insheet'); tabOn(true); };
$('#sheetClose').onclick = () => { $('#sheet').hidden = true; document.body.classList.remove('insheet'); tabOn(false); if (S.step === -1) renderHome(); if (S.step === 4 && currentProp() && S.view === '3d') startLoop(); };

/* ================= avis et statistiques d'usage =================
   Deux choses seulement partent de l'appli vers l'équipe : un avis que la personne écrit elle-même, et un
   compteur d'étapes anonyme (où les gens arrivent, où ils s'arrêtent). Ni nom, ni photo, ni contenu de
   projet dans le compteur. Les deux passent par api/feedback, qui les range dans un tableur. Si le
   tableur n'est pas branché, ou s'il n'y a pas de réseau, tout attend sur le téléphone et repart plus tard. */
const STATS_OFF = 'snug.stats.off', ANON = 'snug.anon', SQ = 'snug.stats.q', FBQ = 'snug.fb.q';
const lsJ = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
const lsJset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const QS = new URLSearchParams(location.search);
const rid = () => { try { const b = new Uint8Array(8); crypto.getRandomValues(b); return [...b].map((x) => x.toString(16).padStart(2, '0')).join(''); } catch { return Math.random().toString(16).slice(2, 18); } };
// Mesure d'audience exemptée de consentement (CNIL) : finalité limitée au compteur, données anonymes,
// identifiant renouvelé au bout de 13 mois sans jamais être prolongé, refus possible à tout moment.
function statsOn() {
  try { if (localStorage.getItem(STATS_OFF) === '1') return false; } catch { return false; }
  if (navigator.globalPrivacyControl) return false;                                     // le signal « ne pas suivre » du navigateur vaut refus
  if (QS.has('shot') || (QS.has('debug') && !QS.has('stats'))) return false;             // les essais ne comptent pas
  if (/^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname) && !QS.has('stats')) return false;
  return true;
}
function anonId() {
  let a = lsJ(ANON, null);
  if (!a || !a.id || !(Date.now() - (a.at || 0) < 395 * 864e5)) { a = { id: rid(), at: Date.now() }; lsJset(ANON, a); }
  return a.id;
}
const SESSION = rid();
const devKind = () => (/iPhone|iPad|iPod/.test(navigator.userAgent) ? 'iphone' : /Android/.test(navigator.userAgent) ? 'android' : 'ordinateur');
// une étape de l'entonnoir ne compte qu'une fois par visite et par type de meuble ; un clic ou un PDF, à chaque fois
const ONCE = new Set(['ouverture', 'nouveau_projet', 'photo', 'ia_analyse', 'ia_utilisee', 'etape_cotes', 'etape_contenu', 'etape_profil', 'resultat', 'liste', 'notice']);
const seenEv = new Set();
let statQ = lsJ(SQ, []); if (!Array.isArray(statQ)) statQ = [];
function track(e, d) {
  if (!statsOn()) return;
  const key = e + '|' + (S.project || '');
  if (ONCE.has(e)) { if (seenEv.has(key)) return; seenEv.add(key); }
  statQ.push({ t: new Date().toISOString(), e, p: e === 'ouverture' || (S.step === -1 && e !== 'nouveau_projet') ? '' : S.project || '', d: d == null ? '' : String(d).slice(0, 60) });
  if (statQ.length > 300) statQ = statQ.slice(-300);
  lsJset(SQ, statQ);
  clearTimeout(track.tm); track.tm = setTimeout(flushStats, statQ.length >= 12 ? 0 : 15000);
}
async function flushStats() {
  if (flushStats.busy || !statQ.length || !statsOn()) return;
  const batch = statQ.slice(0, 60); flushStats.busy = true;
  try {
    const r = await fetch('api/feedback', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: 'etapes', anon: anonId(), session: SESSION, v: BUILD, dev: devKind(), events: batch }) });
    if (r.ok) { statQ = statQ.slice(batch.length); lsJset(SQ, statQ); }
  } catch {} finally { flushStats.busy = false; }
}
// Un avis attend sur le téléphone tant que le serveur n'a pas dit qu'il l'a rangé.
let fbQ = lsJ(FBQ, []); if (!Array.isArray(fbQ)) fbQ = [];
async function flushFeedback() {
  if (flushFeedback.busy || !fbQ.length) return 'vide';
  flushFeedback.busy = true; let out = 'attente';
  try {
    while (fbQ.length) {
      const r = await fetch('api/feedback', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind: 'avis', ...fbQ[0] }) });
      if (!r.ok) break;
      fbQ.shift(); lsJset(FBQ, fbQ); out = 'envoye';
    }
  } catch {} finally { flushFeedback.busy = false; }
  return fbQ.length ? 'attente' : out;
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { flushStats(); flushFeedback(); } });
setTimeout(() => { flushStats(); flushFeedback(); }, 4000);   // ce qui attendait depuis la dernière fois
// Les liens vers les enseignes : un clic sortant, compté par enseigne, sans l'article lui-même.
document.addEventListener('click', (ev) => {
  const a = ev.target.closest && ev.target.closest('a[href^="http"]'); if (!a) return;
  let h = ''; try { h = new URL(a.href).hostname.replace(/^www\./, ''); } catch { return; }
  if (/ikea|leroymerlin|castorama|bricodepot|bricomarche|manomano|but\.fr/.test(h)) track('clic_enseigne', h.split('.')[0]);
}, true);

/* L'état du projet joint à un avis : de quoi refaire le même meuble chez nous, sans la photo ni le nom. */
function feedbackContext() {
  const z = S.zones.map((x) => ({ A: x.A || '', B: x.B || '', C: x.C || '', D: x.D || '', obstacles: (x.obs || []).length }));
  const ctx = { ecran: S.step === -1 ? 'accueil' : ['projet', 'cotes', 'contenu', 'profil', 'resultat'][S.step] || S.step, onglet: S.step === 4 ? S.pane : '',
    projet: S.step >= 0 ? S.project : '', zones: S.step >= 0 ? z : [], contenu: S.itemsBy[S.project] || {}, fabrication: S.fab, niveau: S.level, outils: [...(S.tools || [])], enseignes: [...(S.shops || [])],
    ambiance: S.ambiance, budget: S.budget || '', proposition: S.active >= 0 ? S.active + 1 : '', prix: (($('#pPrice') || {}).textContent || '').trim(), photo: S.example ? 'exemple' : 'la sienne (non jointe)' };
  return JSON.stringify(ctx).slice(0, 6000);
}
function openFeedback() {
  const sh = $('#fbSheet'); sh.hidden = false; document.body.classList.add('insheet-fb');
  $('#fbMsg').hidden = true; $('#fbSend').disabled = false;
  $('#fbWhere').textContent = S.step === -1 ? 'depuis l’accueil' : S.step === 4 ? `depuis le résultat${S.pane ? ' (' + S.pane + ')' : ''}` : `depuis l’étape « ${STEP_TITLES[S.step] || ''} »`;
  setTimeout(() => $('#fbText').focus(), 60);
}
function closeFeedback() { $('#fbSheet').hidden = true; document.body.classList.remove('insheet-fb'); }
$('#fbBtn').onclick = openFeedback;
$('#fbClose').onclick = closeFeedback;
$('#fbSheet').addEventListener('click', (e) => { if (e.target.id === 'fbSheet') closeFeedback(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#fbSheet').hidden) closeFeedback(); });
$('#fbText').addEventListener('input', () => { $('#fbMsg').hidden = true; });
$('#fbMood').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $('#fbMsg').hidden = true; $('#fbMood').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
$('#fbSend').onclick = async () => {
  const text = $('#fbText').value.trim(), mood = ($('#fbMood [aria-pressed="true"]') || {}).dataset;
  const mail = $('#fbMail').value.trim(), msg = $('#fbMsg');
  if (!text && !(mood && mood.m)) { msg.hidden = false; msg.className = 'small fbmsg err'; msg.textContent = 'Écrivez un mot, ou choisissez une impression.'; return; }
  if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { msg.hidden = false; msg.className = 'small fbmsg err'; msg.textContent = 'Cette adresse e-mail ne semble pas complète.'; return; }
  fbQ.push({ t: new Date().toISOString(), humeur: mood && mood.m ? ['', 'ça coince', 'ça va', 'j’adore'][+mood.m] : '', message: text.slice(0, 2000), email: mail.slice(0, 120),
    contexte: $('#fbCtx').checked ? feedbackContext() : '', v: BUILD, dev: devKind(), ecran: `${innerWidth}×${innerHeight}` });
  lsJset(FBQ, fbQ); $('#fbSend').disabled = true;
  track('avis', mood && mood.m ? ['', 'coince', 'va', 'adore'][+mood.m] : '');
  const r = await flushFeedback();
  msg.hidden = false; msg.className = 'small fbmsg ok';
  msg.textContent = r === 'envoye' ? 'Merci ! Votre avis est bien arrivé.' : 'Merci ! Votre avis est gardé sur ce téléphone et partira dès que possible.';
  $('#fbText').value = ''; $('#fbMood').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
  setTimeout(() => { if (!$('#fbSheet').hidden) closeFeedback(); }, 1800);
};
track('ouverture', devKind());

aiPing(); renderPing();
renderOptions();
setPhoto(examplePhoto(), true);
renderZones();
show(-1);
// (BUILD est défini en tête de fichier : les statistiques d'usage en ont besoin dès le premier écran)
(() => { const t = $('#buildTag'); if (t) t.textContent = BUILD; })();
// the first screen is ready: let the launch mark fade out rather than cut
requestAnimationFrame(() => requestAnimationFrame(() => {
  const b = $('#boot'); if (!b) return; b.style.opacity = '0'; setTimeout(() => b.remove(), 360);
}));
if (new URLSearchParams(location.search).has('debug')) window.COTEO_DEBUG = { E, S, PH, T, setPhoto, zonePose, ACC, renderResult, generate, drawPhotoView, cellOp, renderCell, linesFor, caisFit, caisSys, caissonLines, frontsOf, layoutModule, noticeFor, zonePt, zonesAroundObstacles, makePdf, cutPlans, renderNotice, renderCut, setUnit,
  // pour la campagne de tests aleatoires
  initCustom, elevationSVG, innerPieces, cellRules, cellCtx, FIN, HANDLES, HFIN, FEET, SHEETS, nestPieces, applyObstacleResults, refreshAll, renderList,
  realRowHeights, realColWidths, gripFit, gripFloor, gripCeil, gripLims, gripSizes, fitSizes, sepTarget, rowLims, colLims, caseLim, renderWarn, overflowNotes, MIN_CASE, MIN_COL, PANEL_MAX, heroCotes, fitCustom, fitAll, pickBudgetActive, renderBudget, totalOf, planIdea, cutSVG, placeLabels, elevationPrims, linkOf, shopUrl, shopsFor, linkShop, liveCotes, frame, fitRadius, stageBand, setFull, SHAPES, applyShape, zonesFromShape, rectZone, OBS, curItems, currentProp, renderDims, caisState, caisFit, unmark, dim };
/* Developer hook used to render the preview pictures of the project cards: ?shot=tv */
(function () {
  const id = new URLSearchParams(location.search).get('shot'); if (!id) return;
  const P = {
    tv: [{ tv: 1, platine: 1, box: 1, ampli: 1, vinyles: 1, caisses: 3 }, [2400, 600, 450]],
    dressing: [{ penderie_l: 1, penderie_c: 2, pulls: 3, tiroirs: 3, chaussures: 1, valises: 1 }, [2400, 2500, 620]],
    biblio: [{ poches: 2, livres: 4, beaux: 1, deco: 2, ferme: 1 }, [2000, 2300, 350]],
    escalier: [{ aspirateur: 1, manteaux: 1, chaussures: 2, tiroirs: 2, etageres: 1, pente: 'gauche', h_bas: 900 }, [2400, 2300, 700]],
    bureau: [{ tiroirs: 3, livres: 1 }, [1700, 2500, 700]],
    autre: [{ etageres: 3, tiroirs: 2, ferme: 1 }, [1200, 900, 450]] }[id];
  if (!P) return;
  S.project = id; S.itemsBy[id] = { ...ENG.defaults(id), ...P[0] }; S.fab = 'sur_mesure'; S.ambiance = 'blanc_bois';
  S.zones = [{ ...DEFZ, A: P[1][0], B: P[1][1], C: P[1][2], D: 0 }];
  show(4); generate(); S.active = 2; renderResult(); document.body.classList.add('shot');
})();
})();
