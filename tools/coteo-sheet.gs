/**
 * COTEO — le tableur des avis et du compteur d'étapes.
 *
 * À coller dans un Google Sheet : Extensions → Apps Script → remplacer tout le contenu par ce fichier.
 * Puis, une seule fois, lancer la fonction « installer » (bouton ▶), accepter les autorisations, et
 * déployer en application web (Déployer → Nouveau déploiement → Application web, exécuter en tant que
 * « Moi », accès « Tout le monde »). L'adresse qui finit par /exec va dans Vercel, variable COTEO_SHEET_URL.
 *
 * Facultatif : Paramètres du projet → Propriétés du script → TOKEN = un mot de passe au hasard, et le même
 * dans Vercel, variable COTEO_SHEET_TOKEN. Seul le serveur de COTEO pourra alors écrire ici.
 */

var AVIS = 'Avis', ETAPES = 'Étapes', TABLEAU = 'Entonnoir';
var GARDE_MOIS = 25;   // durée de conservation maximale (recommandation CNIL pour la mesure d'audience)

// L'ordre du parcours : chaque ligne du tableau compte les visiteurs arrivés jusque-là.
var PARCOURS = [
  ['ouverture', 'Ouvrent l’appli'],
  ['nouveau_projet', 'Commencent un projet'],
  ['photo', 'Ajoutent leur photo'],
  ['ia_analyse', 'Font analyser la photo par l’IA'],
  ['etape_cotes', 'Arrivent aux cotes'],
  ['etape_contenu', 'Arrivent au contenu'],
  ['etape_profil', 'Arrivent au profil'],
  ['resultat', 'Voient leurs 3 propositions'],
  ['liste', 'Ouvrent la liste de courses'],
  ['clic_enseigne', 'Cliquent vers une enseigne'],
  ['notice', 'Ouvrent la notice'],
  ['pdf', 'Téléchargent un PDF'],
  ['enregistrer', 'Enregistrent leur projet'],
  ['avis', 'Donnent leur avis']
];
var TYPES = ['tv', 'dressing', 'biblio', 'escalier', 'bureau', 'autre'];

function doPost(e) {
  var out = { ok: false };
  try {
    var b = JSON.parse(e.postData.contents);
    var token = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (token && b.token !== token) return reply({ ok: false, error: 'jeton' });
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      if (b.kind === 'avis') {
        feuille(ss, AVIS).appendRow([quand(b.t), b.humeur || '', b.message || '', b.email || '', b.v || '', b.dev || '', b.ecran || '', b.contexte || '']);
        out = { ok: true };
      } else if (b.kind === 'etapes') {
        var rows = (b.events || []).map(function (x) { return [quand(x.t), b.anon || '', b.session || '', x.e || '', x.p || '', x.d || '', b.v || '', b.dev || '']; });
        if (rows.length) { var sh = feuille(ss, ETAPES); sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows); }
        out = { ok: true, n: rows.length };
      } else out = { ok: false, error: 'type' };
    } finally { lock.releaseLock(); }
  } catch (err) { out = { ok: false, error: String(err).slice(0, 120) }; }
  return reply(out);
}
// Une adresse ouverte dans le navigateur répond simplement qu'elle marche.
function doGet() { return reply({ ok: true, coteo: 'tableur branché' }); }

function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function quand(t) { var d = new Date(t); return isNaN(d.getTime()) ? new Date() : d; }

var ENTETES = {};
ENTETES[AVIS] = ['Date', 'Impression', 'Message', 'E-mail', 'Version', 'Appareil', 'Écran', 'Projet joint'];
ENTETES[ETAPES] = ['Date', 'Visiteur (anonyme)', 'Visite', 'Étape', 'Type de meuble', 'Détail', 'Version', 'Appareil'];

function feuille(ss, nom) {
  var sh = ss.getSheetByName(nom);
  if (!sh) {
    sh = ss.insertSheet(nom);
    sh.getRange(1, 1, 1, ENTETES[nom].length).setValues([ENTETES[nom]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/** À lancer une fois : crée les onglets, le tableau de l'entonnoir et le ménage mensuel. */
function installer() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  feuille(ss, AVIS); feuille(ss, ETAPES);
  var t = ss.getSheetByName(TABLEAU) || ss.insertSheet(TABLEAU, 0);
  t.clear();
  t.getRange('A1').setValue('Parcours des visiteurs').setFontWeight('bold').setFontSize(14);
  t.getRange('A2').setValue('Un visiteur = un téléphone (identifiant anonyme). Mis à jour tout seul.').setFontColor('#777777');
  t.getRange(4, 1, 1, 5).setValues([['Étape', 'Visiteurs (total)', '% du départ', 'Visiteurs (30 derniers jours)', 'Visites (total)']]).setFontWeight('bold');
  var E = "'" + ETAPES + "'!";
  PARCOURS.forEach(function (p, i) {
    var r = 5 + i;
    t.getRange(r, 1).setValue(p[1]);
    t.getRange(r, 2).setFormula('=IFERROR(COUNTUNIQUE(FILTER(' + E + 'B2:B,' + E + 'D2:D="' + p[0] + '")),0)');
    t.getRange(r, 3).setFormula('=IF($B$5=0,"",B' + r + '/$B$5)');
    t.getRange(r, 4).setFormula('=IFERROR(COUNTUNIQUE(FILTER(' + E + 'B2:B,' + E + 'D2:D="' + p[0] + '",' + E + 'A2:A>=TODAY()-30)),0)');
    t.getRange(r, 5).setFormula('=IFERROR(COUNTUNIQUE(FILTER(' + E + 'C2:C,' + E + 'D2:D="' + p[0] + '")),0)');
  });
  t.getRange(5, 3, PARCOURS.length, 1).setNumberFormat('0%');
  var r0 = 6 + PARCOURS.length;
  t.getRange(r0, 1, 1, 3).setValues([['Type de meuble', 'Propositions vues', 'Avis reçus']]).setFontWeight('bold');
  TYPES.forEach(function (ty, i) {
    var r = r0 + 1 + i;
    t.getRange(r, 1).setValue(ty);
    t.getRange(r, 2).setFormula('=IFERROR(COUNTUNIQUE(FILTER(' + E + 'B2:B,' + E + 'D2:D="resultat",' + E + 'E2:E="' + ty + '")),0)');
    t.getRange(r, 3).setFormula('=COUNTIFS(' + E + 'D2:D,"avis",' + E + 'E2:E,"' + ty + '")');
  });
  t.setColumnWidth(1, 260); t.setColumnWidths(2, 4, 170);
  // ménage le 1er de chaque mois : rien n'est gardé plus de 25 mois
  ScriptApp.getProjectTriggers().forEach(function (tr) { if (tr.getHandlerFunction() === 'menage') ScriptApp.deleteTrigger(tr); });
  ScriptApp.newTrigger('menage').timeBased().onMonthDay(1).atHour(4).create();
}

/** Supprime ce qui a plus de 25 mois, dans les deux onglets. */
function menage() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), limite = new Date();
  limite.setMonth(limite.getMonth() - GARDE_MOIS);
  [AVIS, ETAPES].forEach(function (nom) {
    var sh = ss.getSheetByName(nom); if (!sh || sh.getLastRow() < 2) return;
    var dates = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues(), n = 0;
    for (var i = 0; i < dates.length; i++) { if (dates[i][0] instanceof Date && dates[i][0] < limite) n++; else break; }
    if (n) sh.deleteRows(2, n);   // les lignes arrivent dans l'ordre : les plus anciennes sont en haut
  });
}
