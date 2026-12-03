// Converte l'estrazione grezza del PDF (research/pdf/pages.json) in contenuti strutturati.
// Output: content/pages.json (blocchi per pagina) e SITEMAP.json (alberatura).
// Le diciture (h1)/(h2)/(h3)/(bottone)/(componente) diventano tipi di blocco e non compaiono come testo.
import fs from 'node:fs';

const raw = JSON.parse(fs.readFileSync('research/pdf/pages.json', 'utf8'));

// ---------- 1. Indice editoriale (pagine PDF 2-6) ----------
const index = [];
let group = null;
for (const pg of raw.slice(1, 6)) {
  for (const l of pg.lines) {
    if (l.size === 13) group = l.text;
    const m = l.text.match(/^(.+?)\s*\.{3,}\s*(\d+)$/);
    if (m && l.size === 10.5) index.push({ group, title: m[1].trim(), pdfPage: +m[2] });
  }
}

// ---------- 2. Righe del corpo, senza intestazioni e piè di pagina ----------
const body = [];
for (const pg of raw.slice(6)) {
  pg.lines.forEach((l, i) => {
    if (l.size === 8.5) return; // intestazione "ONE TEAM / TESTI PER IL SITO" e "LU3G · NOVEMBRE 2026 n"
    const prev = pg.lines[i - 1];
    const gap = prev && prev.size !== 8.5 ? prev.y - l.y : 99; // primo elemento di pagina = nuovo blocco
    body.push({ ...l, page: pg.page, gap });
  });
}

// ---------- 3. Suddivisione in pagine web ----------
const pages = [];
let cur = null;
for (const l of body) {
  if (l.size === 9) {
    const entry = index.find((e) => e.pdfPage === l.page);
    cur = { label: l.text, pdfPage: l.page, pdfPages: [l.page], indexTitle: entry?.title, group: entry?.group, lines: [] };
    pages.push(cur);
    continue;
  }
  if (!cur) continue;
  if (!cur.pdfPages.includes(l.page)) cur.pdfPages.push(l.page);
  cur.lines.push(l);
}

// ---------- 4. Blocchi ----------
const MARK = /^\((h1|h2|h3|bottone|componente)\)\s*/;
const joinLine = (a, b, prevLen) => {
  // Le righe brevi sono a capo intenzionali (indirizzi, elenchi di campi); le lunghe sono a capo tipografici
  if (prevLen < 62 && !/[,;:]$/.test(a)) return a + '\n' + b;
  if (/-$/.test(a) && !/ -$/.test(a)) return a + b; // parola sillabata
  return a + ' ' + b;
};

function toBlocks(lines) {
  const blocks = [];
  let last = null;
  for (const l of lines) {
    const m = l.text.match(MARK);
    const text = l.text.replace(MARK, '');
    const isBullet = !m && /^•\s*/.test(text);
    const headingCont = last && !m && !isBullet && ['h1', 'h2'].includes(last.type) && l.size === last._size && l.gap <= 24;
    const sameBlock = headingCont || (last && !m && !isBullet && l.gap <= 15.5 && l.size === last._size);
    if (sameBlock) {
      if (last.type === 'list') {
        const it = last.items[last.items.length - 1];
        if (it.desc.length) it.desc[it.desc.length - 1] = joinLine(it.desc[it.desc.length - 1], text, last._len);
        else it.text = joinLine(it.text, text, last._len);
      } else last.text = headingCont ? `${last.text} ${text}` : joinLine(last.text, text, last._len);
      last._len = l.text.length;
      continue;
    }
    if (m) {
      const type = { h1: 'h1', h2: 'h2', h3: 'h3', bottone: 'button', componente: 'component' }[m[1]];
      last = { type, text, _size: l.size, _len: l.text.length };
      blocks.push(last);
      continue;
    }
    if (/^•\s*/.test(text)) {
      const item = { text: text.replace(/^•\s*/, ''), desc: [] };
      if (last && last.type === 'list' && l.size === last._size) last.items.push(item);
      else { last = { type: 'list', items: [item], _size: l.size }; blocks.push(last); }
      last._len = l.text.length;
      continue;
    }
    // Paragrafo che segue immediatamente una voce di elenco: descrizione della voce
    // (es. "• Intelligenza Artificiale" / "AI & MCP Server e LLM On Premise" / descrizione)
    if (last && last.type === 'list' && (l.gap <= 20 || l.gap === 99) && l.size === last._size && blocks[blocks.length - 1] === last && last._listDesc !== false) {
      const it = last.items[last.items.length - 1];
      // Solo se la voce è breve (un'etichetta) consideriamo il testo successivo come sua descrizione
      if (it.text.length < 70 && !/[.:]$/.test(it.text)) { it.desc.push(text); last._len = l.text.length; continue; }
    }
    last = { type: 'p', text, _size: l.size, _len: l.text.length };
    blocks.push(last);
  }
  // Un'eventuale riga di componente su più righe resta nel blocco componente
  return blocks.map(({ _size, _len, _listDesc, ...b }) => {
    if (b.items) b.items = b.items.map((it) => (it.desc.length ? it : { text: it.text }));
    return b;
  });
}

// ---------- 5. Slug, percorsi e gerarchia ----------
const slugify = (s) => s.toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/&/g, ' ').replace(/['’]/g, '-')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const SECTION_BASE = {
  'Home': '', 'Servizi': '/servizi', 'Industrie': '/industrie', 'Prodotti': '/prodotti',
  'Progetti & Innovazione': '/progetti-innovazione', 'Risorse': '/risorse', 'One Team': '/one-team', 'Contatti': '/contatti',
};
// Slug brevi e parlanti per le macroaree (le pagine figlie stanno sotto la propria macroarea)
const MACRO_SLUG = {
  'BIM': 'bim', 'GIS': 'gis', 'Manufacturing': 'manufacturing', 'Asset Management': 'asset-management',
  'System Integration & Sviluppo': 'system-integration-sviluppo', 'Soluzioni IT': 'soluzioni-it',
  'Formazione': 'formazione', 'Certificazioni': 'certificazioni',
};
const ONE_TEAM_PRODUCTS = ['BIP – BIM Inspect Platform', 'Geomaster', 'Forma Reflect', 'AutoDoks', 'BOMer', 'PlanMaster', 'Vault Catalog', 'Encoder', 'Transmittal'];
const EU_PROJECTS = ['BIM4EEB', 'INFINITE', 'ECOFACT', 'BuildON', 'CRETE VALLEY', 'RETIME', 'INTEGRATES'];
const SHORT = { // slug più brevi dove il titolo d'indice è lungo
  'Servizi BIM e BIM Management': '', 'BIP – BIM Inspect Platform': 'bip', 'News e approfondimenti': 'news',
  'Eventi e webinar': 'eventi', 'Prodotti One Team': 'one-team', 'Certificazioni e riconoscimenti': 'certificazioni-riconoscimenti',
};

const out = pages.map((p, i) => {
  const [section, macro] = p.label.split(' / ');
  const blocks = toBlocks(p.lines);
  const h1Full = blocks.find((b) => b.type === 'h1')?.text || p.indexTitle;
  const title = p.indexTitle;
  let route; let parent = null; let template; let category = section;
  const own = SHORT[title] ?? slugify(title);

  if (section === 'Home') { route = '/'; template = 'home'; }
  else if (section === 'Contatti') { route = '/contatti'; template = 'contact'; }
  else if (section === 'Servizi' && !macro) { route = '/servizi'; template = 'hub'; }
  else if (section === 'Servizi') {
    const base = `/servizi/${MACRO_SLUG[macro]}`;
    const isMacro = title === macro || (macro === 'BIM' && title === 'Servizi BIM e BIM Management');
    route = isMacro ? base : `${base}/${own}`;
    template = isMacro ? 'service-area' : (macro === 'Certificazioni' && title !== 'Certificazioni BIM' ? 'certification' : 'service');
    parent = isMacro ? '/servizi' : base; category = `Servizi / ${macro}`;
  } else if (section === 'Industrie') {
    route = title === 'Industrie' ? '/industrie' : `/industrie/${own}`;
    template = title === 'Industrie' ? 'hub' : 'industry'; parent = title === 'Industrie' ? null : '/industrie';
  } else if (section === 'Prodotti') {
    if (title === 'Prodotti') { route = '/prodotti'; template = 'hub'; }
    else if (ONE_TEAM_PRODUCTS.includes(title)) { route = `/prodotti/one-team/${own}`; template = 'product'; parent = '/prodotti/one-team'; }
    else { route = `/prodotti/${own}`; template = 'technology'; parent = '/prodotti'; }
  } else if (section === 'Progetti & Innovazione') {
    if (title === 'Progetti & Innovazione') { route = '/progetti-innovazione'; template = 'hub'; }
    else if (EU_PROJECTS.includes(title)) { route = `/progetti-innovazione/progetti-europei/${own}`; template = 'eu-project'; parent = '/progetti-innovazione/progetti-europei'; }
    else { route = `/progetti-innovazione/${own}`; template = title === 'Case Studies' ? 'archive' : 'listing'; parent = '/progetti-innovazione'; }
  } else if (section === 'Risorse') {
    route = title === 'Risorse' ? '/risorse' : `/risorse/${own}`;
    template = title === 'Risorse' ? 'hub' : 'archive'; parent = title === 'Risorse' ? null : '/risorse';
  } else if (section === 'One Team') {
    route = `/one-team/${own}`; template = 'institutional'; parent = null;
  }
  if (parent === undefined) parent = null;
  if (['/prodotti/one-team', '/prodotti/autodesk', '/prodotti/esri', '/prodotti/accruent', '/prodotti/tecnologie-it'].includes(route)) template = route === '/prodotti/one-team' ? 'listing' : 'technology';
  if (route === '/progetti-innovazione/progetti-europei') template = 'listing';

  const [h1Pdf, seoSuffix] = h1Full.split(/\s+\|\s+/);
  // titolo visibile modificato su richiesta esplicita LU3G (03/12); il title SEO resta quello del PDF
  const H1_EDIT = { '/servizi/manufacturing': 'Manufacturing per la Digitalizzazione Industriale' };
  const h1 = H1_EDIT[route] ?? h1Pdf;
  const firstP = blocks.find((b) => b.type === 'p')?.text?.replace(/\n/g, ' ') || '';
  const description = firstP.length > 158 ? firstP.slice(0, 155).replace(/\s+\S*$/, '') + '…' : firstP;
  return {
    id: `p${String(i + 1).padStart(3, '0')}`,
    title, navLabel: title, slug: route.split('/').pop() || 'home', route, section, macro: macro || null, category,
    parent, template, h1, seo: { title: h1Full, description }, pdfPage: p.pdfPage, pdfPages: p.pdfPages, blocks,
  };
});

// Gerarchia per l'alberatura
for (const p of out) p.children = out.filter((c) => c.parent === p.route).map((c) => c.route);

fs.mkdirSync('content', { recursive: true });
fs.writeFileSync('content/pages.json', JSON.stringify(out, null, 1));
const sitemap = {
  generatedFrom: 'materials/One-Team-Testi-del-sito-unificati.pdf',
  totalPages: out.length,
  menu: Object.keys(SECTION_BASE),
  pages: out.map(({ id, title, route, section, macro, parent, template, pdfPage, children, h1 }) => ({ id, title, h1, route, section, macro, parent, template, pdfPage, children })),
};
fs.writeFileSync('SITEMAP.json', JSON.stringify(sitemap, null, 1));

// ---------- 6. Controlli ----------
const dup = out.map((p) => p.route).filter((r, i, a) => a.indexOf(r) !== i);
const count = (t) => out.reduce((n, p) => n + p.blocks.filter((b) => b.type === t).length, 0);
console.log({ pages: out.length, indexEntries: index.length, duplicateRoutes: dup, h1: count('h1'), h2: count('h2'), h3: count('h3'), buttons: count('button'), components: count('component'), unmatched: out.filter((p) => !p.title).map((p) => p.pdfPage) });
