// Risolve la destinazione di ogni bottone del PDF e produce INTERNAL-LINKING.json.
// Regole esplicite e verificabili: alias manuali → corrispondenza col titolo → intento "contatto".
// I bottoni di contatto portano a /contatti conservando il contesto della pagina di provenienza.
import fs from 'node:fs';

const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8'));
const byRoute = Object.fromEntries(pages.map((p) => [p.route, p]));
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9& ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Alias espliciti (etichetta normalizzata senza verbo → route). Tenerli qui rende la logica verificabile.
const ALIAS = {
  'servizi': '/servizi', 'tutti servizi': '/servizi', 'servizi bim': '/servizi/bim', 'servizi gis': '/servizi/gis',
  'servizi manufacturing': '/servizi/manufacturing', 'asset management': '/servizi/asset-management',
  'servizi di asset management': '/servizi/asset-management', 'soluzioni it': '/servizi/soluzioni-it', 'tutte soluzioni it': '/servizi/soluzioni-it',
  'servizio soluzioni it': '/servizi/soluzioni-it', 'servizi it': '/servizi/soluzioni-it', 'system integration & sviluppo': '/servizi/system-integration-sviluppo',
  'formazione': '/servizi/formazione', 'certificazioni': '/servizi/certificazioni', 'bim': '/servizi/bim', 'gis': '/servizi/gis',
  'servizi di certificazione bim': '/servizi/certificazioni', 'certificazioni bim per ruolo': '/servizi/certificazioni/certificazioni-bim',
  'certificazioni bim': '/servizi/certificazioni/certificazioni-bim', 'percorsi di formazione bim': '/servizi/formazione/formazione-per-il-bim-management',
  'formazione autodesk': '/servizi/formazione/formazione-autodesk-per-il-building-e-le-infrastrutture',
  'formazione per building e infrastrutture': '/servizi/formazione/formazione-autodesk-per-il-building-e-le-infrastrutture',
  'formazione per progettazione meccanica e produzione': '/servizi/formazione/formazione-autodesk-per-la-progettazione-meccanica-e-la-produzione',
  'formazione autodesk per progettazione meccanica e produzione': '/servizi/formazione/formazione-autodesk-per-la-progettazione-meccanica-e-la-produzione',
  'formazione per bim management': '/servizi/formazione/formazione-per-il-bim-management', 'formazione per il bim management': '/servizi/formazione/formazione-per-il-bim-management',
  'project coaching bim': '/servizi/bim/project-coaching-e-training-on-the-job-bim', 'modellazione bim': '/servizi/bim/modellazione-bim-per-edifici-e-infrastrutture',
  'consulenza per gare bim': '/servizi/bim/consulenza-per-bandi-di-gara-bim', 'model checking bim': '/servizi/bim/model-checking-bim-e-data-validation',
  'model checking e data validation': '/servizi/bim/model-checking-bim-e-data-validation', 'servizio di model checking': '/servizi/bim/model-checking-bim-e-data-validation',
  'automation engineering': '/servizi/bim/automation-engineering-per-il-bim', 'realta virtuale per bim': '/servizi/bim/realta-virtuale-e-xr-per-il-bim',
  'interoperabilita bim gis': '/servizi/bim/integrazione-bim-gis', 'gestione del cde': '/servizi/bim/bim-management-e-cde',
  'implementazione e gestione del cde': '/servizi/bim/bim-management-e-cde', 'cde implementation & management': '/servizi/bim/bim-management-e-cde',
  'webgis e geoportali': '/servizi/gis/webgis-e-geoportali', 'servizi gis per utility': '/servizi/gis/gis-per-utilities-sinfi-e-utility-network',
  'sviluppo di soluzioni gis personalizzate': '/servizi/gis/sviluppo-di-soluzioni-gis-personalizzate', 'formazione esri per gis': '/servizi/formazione/formazione-esri-per-il-gis',
  'implementazione pdm': '/servizi/manufacturing/implementazione-pdm', 'pdm e gestione dei dati tecnici': '/servizi/manufacturing/implementazione-pdm',
  'implementazione plm': '/servizi/manufacturing/implementazione-plm', 'analisi fem': '/servizi/manufacturing/analisi-fem',
  'formazione cam': '/servizi/manufacturing/formazione-cam', 'sviluppo di post processor': '/servizi/manufacturing/sviluppo-di-post-processor',
  'gestione della manualistica e degli spare parts': '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts',
  'manualistica tecnica e spare parts': '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts',
  'servizio manualistica e spare parts': '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts',
  'formazione e assistenza cad': '/servizi/manufacturing/formazione-e-assistenza-cad', 'stampa 3d': '/servizi/manufacturing/stampa-3d',
  'fusion operations e flexsim': '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim',
  'implementazione di fusion operations e flexsim': '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim',
  'simulazione dei processi produttivi': '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim',
  'gestione della manutenzione degli asset': '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam',
  'gestione della documentazione tecnica': '/servizi/asset-management/gestione-della-documentazione-tecnica',
  'consulenza e integrazione dei sistemi': '/servizi/asset-management/consulenza-e-integrazione-dei-sistemi',
  'digital twin': '/servizi/system-integration-sviluppo/digital-twin', 'applicazioni web enterprise': '/servizi/system-integration-sviluppo/applicazioni-web-enterprise',
  'ai e mcp server': '/servizi/system-integration-sviluppo/ai-e-mcp-server', 'protezione dei dati aziendali': '/servizi/soluzioni-it/protezione-del-dato',
  'protezione del dato': '/servizi/soluzioni-it/protezione-del-dato', 'cybersecurity': '/servizi/soluzioni-it/cybersecurity',
  'sicurezza perimetrale': '/servizi/soluzioni-it/sicurezza-perimetrale', 'assistenza it': '/servizi/soluzioni-it/assistenza-it',
  'industrie': '/industrie', 'settori': '/industrie', 'industria manifatturiera': '/industrie/industria-manifatturiera', 'settore infrastrutture': '/industrie/infrastrutture',
  'prodotti': '/prodotti', 'prodotti one team': '/prodotti/one-team', 'tutti prodotti one team': '/prodotti/one-team', 'applicazioni': '/prodotti/one-team',
  'prodotti e tecnologie it': '/prodotti/tecnologie-it', 'tecnologie it': '/prodotti/tecnologie-it', 'prodotti esri': '/prodotti/esri',
  'prodotti accruent': '/prodotti/accruent', 'prodotti autodesk': '/prodotti/autodesk', 'tecnologie autodesk': '/prodotti/autodesk', 'bip': '/prodotti/one-team/bip',
  'progetti di ricerca': '/progetti-innovazione/progetti-europei', 'progetti europei': '/progetti-innovazione/progetti-europei', 'tutti progetti europei': '/progetti-innovazione/progetti-europei',
  'case study': '/progetti-innovazione/case-studies', 'casi d uso': '/progetti-innovazione/case-studies', 'progetto ecofact': '/progetti-innovazione/progetti-europei/ecofact',
  'progetto infinite': '/progetti-innovazione/progetti-europei/infinite', 'partner tecnologici': '/one-team/partner-tecnologici',
  'news e approfondimenti': '/risorse/news', 'sedi': '/one-team/sedi', 'una sede one team': '/one-team/sedi', 'posizioni aperte': '/one-team/lavora-con-noi#posizioni-aperte',
  'candidatura spontanea': '/one-team/lavora-con-noi#candidatura-spontanea', 'profilo bim manager': '/servizi/certificazioni/bim-manager',
  'profilo bim coordinator': '/servizi/certificazioni/bim-coordinator', 'profilo cde manager': '/servizi/certificazioni/cde-manager', 'profilo bim specialist': '/servizi/certificazioni/bim-specialist',
  'servizio adatto': '/servizi#configuratore', 'gis web': '/servizi/gis/webgis-e-geoportali', 'prodotti e tecnologie it': '/prodotti/tecnologie-it', 'consulenza per le gare bim': '/servizi/bim/consulenza-per-bandi-di-gara-bim', 'realta virtuale per il bim': '/servizi/bim/realta-virtuale-e-xr-per-il-bim', 'soluzione adatta': '/servizi#configuratore',
};
// Prodotti di terze parti citati nel PDF senza pagina dedicata: portano alla pagina tecnologia che li descrive
const THIRD_PARTY = {
  'watchguard': '/prodotti/tecnologie-it', 'syneto': '/prodotti/tecnologie-it', 'maintenance connection': '/prodotti/accruent', 'meridian': '/prodotti/accruent',
  'redeye': '/prodotti/accruent', 'autodesk revit': '/prodotti/autodesk', 'autodesk navisworks': '/prodotti/autodesk', 'autodesk recap pro': '/prodotti/autodesk',
  'autodesk inventor': '/prodotti/autodesk', 'autodesk fusion': '/prodotti/autodesk', 'autodesk vault': '/prodotti/autodesk', 'autodesk fusion manage': '/prodotti/autodesk',
  'arcgis enterprise': '/prodotti/esri', 'arcgis online': '/prodotti/esri', 'utility network': '/prodotti/esri', 'gemon': '/prodotti/one-team',
  'exportsinfi': '/prodotti/one-team', 'gis web': '/prodotti/one-team/geomaster',
};
const CONTACT = /^(parla|parlaci|confrontati|richiedi|valuta|discuti|raccontaci|proponi|progetta|individua|contattaci|confronta i profili)/;
const NAV = /^(scopri|esplora|vai a|vai alla|vai ai|approfondisci|trova)\s+/;
const FILLER = new Set(['il', 'lo', 'la', 'i', 'gli', 'le', 'l', 'tutti', 'tutte', 'e', 'per', 'di', 'del', 'della', 'dei', 'degli', 'delle', 'una', 'un']);
const key = (s) => s.split(' ').filter((w) => !FILLER.has(w)).join(' ');
const ALIAS_K = Object.fromEntries(Object.entries(ALIAS).map(([k, v]) => [key(k), v]));
const THIRD_K = Object.fromEntries(Object.entries(THIRD_PARTY).map(([k, v]) => [key(k), v]));
const STOP = /^(il|lo|la|i|gli|le|l|tutti|tutte)\s+/;

const titleIndex = new Map();
for (const p of pages) {
  for (const k of [p.title, p.h1]) titleIndex.set(norm(k), p.route);
}
const anchor = (s) => '#' + norm(s).replace(/ /g, '-');

function resolve(label, page) {
  const n = norm(label);
  if (n === 'invia la richiesta') return { type: 'form-submit', target: null, confidence: 'alta' };
  if (n === 'indicazioni stradali') return { type: 'external-maps', target: 'maps', confidence: 'alta', note: 'Google Maps con l’indirizzo della sede' };
  if (n === 'invia la tua candidatura') return { type: 'mailto', target: 'mailto:risorseumane@oneteam.it', confidence: 'alta', note: 'Indirizzo indicato nel PDF' };
  if (/cordis/.test(n)) return { type: 'external', target: 'cordis', confidence: 'media', note: 'URL CORDIS del progetto da confermare' };
  if (/^scarica|canale di segnalazione/.test(n)) return { type: 'document', target: null, confidence: 'bassa', note: 'Documento/servizio da fornire da One Team (Modello 231, Codice Etico, whistleblowing)' };
  if (titleIndex.has(n)) return { type: 'internal', target: titleIndex.get(n), confidence: 'alta' };
  if (CONTACT.test(n)) return { type: 'contact', target: `/contatti?da=${encodeURIComponent(page.route)}`, confidence: 'alta' };
  let rest = n.replace(NAV, '');
  if (rest !== n || ALIAS_K[key(rest)]) {
    while (STOP.test(rest)) rest = rest.replace(STOP, '');
    if (ALIAS_K[key(rest)]) return { type: 'internal', target: ALIAS_K[key(rest)], confidence: 'alta' };
    if (THIRD_K[key(rest)]) return { type: 'internal-anchor', target: THIRD_K[key(rest)] + anchor(rest), confidence: 'media', note: 'Prodotto di terze parti senza pagina dedicata nel PDF: sezione nella pagina tecnologia' };
    if (titleIndex.has(rest)) return { type: 'internal', target: titleIndex.get(rest), confidence: 'alta' };
    const hit = pages.find((p) => norm(p.title).includes(rest) || norm(p.title).replace(/ – .*/, '') === rest);
    if (hit) return { type: 'internal', target: hit.route, confidence: 'media' };
  }
  return { type: 'unresolved', target: null, confidence: 'bassa' };
}

const links = [];
for (const p of pages) {
  for (const b of p.blocks) {
    if (b.type !== 'button') continue;
    const r = resolve(b.text, p);
    b.href = r.target; b.linkType = r.type; // annotazione usata dal sito
    links.push({ from: p.route, pageId: p.id, label: b.text, ...r });
  }
}
// Relazioni tra pagine (genitore/figli + collegamenti dai bottoni) per i blocchi "correlati"
const related = {};
for (const l of links) if (l.type.startsWith('internal')) {
  const to = l.target.split('#')[0];
  if (to !== l.from && byRoute[to]) (related[l.from] ||= new Set()).add(to);
}
fs.writeFileSync('content/pages.json', JSON.stringify(pages, null, 1));
fs.writeFileSync('INTERNAL-LINKING.json', JSON.stringify({
  rules: 'Vedi tools/build-links.mjs: alias espliciti, titoli di pagina, intento contatto → /contatti?da=<pagina>, prodotti di terze parti → pagina tecnologia.',
  summary: links.reduce((a, l) => ((a[l.type] = (a[l.type] || 0) + 1), a), {}),
  related: Object.fromEntries(Object.entries(related).map(([k, v]) => [k, [...v]])),
  buttons: links,
}, null, 1));
const un = links.filter((l) => l.type === 'unresolved');
console.log(JSON.stringify(links.reduce((a, l) => ((a[l.type] = (a[l.type] || 0) + 1), a), {})));
for (const u of un) console.log('NON RISOLTO:', u.pageId, u.label);
for (const u of links.filter((l) => l.confidence === 'media' && l.type === 'internal')) console.log('MEDIA:', u.label, '→', u.target);
