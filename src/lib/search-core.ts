// Motore di ricerca client-side, separato dall'interfaccia (testabile in Node).
export type Doc = { r: string; t: string; h: string; k: string; c: string; hd: string; x: string };
export type Hit = { doc: Doc; score: number; snippet: string };

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`]/g, ' ');

// Sinonimi e acronimi: chi non conosce il nome della tecnologia arriva comunque al servizio giusto.
// Chiave = termine digitato (normalizzato); valori = termini da cercare in aggiunta.
export const SYNONYMS: Record<string, string[]> = {
  manutenzione: ['cmms', 'eam', 'asset'], cmms: ['manutenzione'], eam: ['manutenzione', 'asset'],
  mappe: ['gis', 'webgis', 'cartografia'], mappa: ['gis', 'webgis'], territorio: ['gis'], cartografia: ['gis'], geoportale: ['webgis', 'geoportali'],
  rilievo: ['scan', 'nuvola', 'laser'], laser: ['scan to bim', 'nuvola'], nuvola: ['scan to bim'], scanner: ['scan to bim'],
  gemello: ['digital twin'], twin: ['digital twin'], sensori: ['iot', 'digital twin'], iot: ['sensori', 'digital twin'],
  backup: ['protezione del dato', 'protezione dei dati'], sicurezza: ['cybersecurity', 'sicurezza perimetrale'], firewall: ['sicurezza perimetrale', 'watchguard'], hacker: ['cybersecurity'], ransomware: ['cybersecurity', 'protezione'],
  cnc: ['cam', 'post processor'], fresatrice: ['cam', 'cnc'], tornio: ['cam', 'cnc'], distinta: ['bomer', 'pdm', 'erp'], bom: ['bomer', 'distinte base'],
  ricambi: ['spare parts', 'manualistica'], manuali: ['manualistica', 'autodoks'], catalogo: ['spare parts', 'vault catalog'],
  disegni: ['pdm', 'cad', 'documentazione tecnica'], cad: ['autocad', 'inventor', 'progettazione meccanica'], simulazione: ['fem', 'flexsim'],
  stampa: ['stampa 3d', 'additive'], additive: ['stampa 3d'], ai: ['intelligenza artificiale', 'mcp', 'llm'], llm: ['intelligenza artificiale', 'mcp'], chatgpt: ['intelligenza artificiale', 'llm'],
  ia: ['intelligenza artificiale'], cde: ['common data environment'], gara: ['bandi di gara'], appalto: ['bandi di gara', 'gare'], corsi: ['formazione'], corso: ['formazione'],
  esame: ['certificazione'], certificato: ['certificazione'], revit: ['autodesk', 'bim'], arcgis: ['esri', 'gis'], vault: ['autodesk vault', 'pdm'],
  impianti: ['asset management', 'manutenzione'], reti: ['utility network', 'sinfi', 'utilities'], acqua: ['utilities', 'reti'], gas: ['utilities', 'reti'],
  lavoro: ['lavora con noi', 'posizioni aperte'], carriere: ['lavora con noi'], candidatura: ['lavora con noi'], sede: ['sedi'], indirizzo: ['sedi', 'contatti'],
};

const tokenize = (q: string) => norm(q).split(/[^a-z0-9]+/).filter((w) => w.length > 1 || /\d/.test(w));

export function search(index: Doc[], query: string, limit = 24): Hit[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const phrase = norm(query).trim();
  const prepared = index.map((d) => ({ d, t: norm(d.t), h: norm(d.h), hd: norm(d.hd), x: norm(d.x), c: norm(d.c) }));
  const hits: Hit[] = [];
  for (const p of prepared) {
    let score = 0; let matched = 0;
    tokens.forEach((tok, i) => {
      const last = i === tokens.length - 1;
      const alts = [tok, ...(SYNONYMS[tok] ?? [])];
      let best = 0;
      for (const a of alts) {
        const w = a === tok ? 1 : 0.6;
        const re = new RegExp((/^[a-z0-9]/.test(a) ? '\\b' : '') + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (last && a === tok ? '' : '\\b'));
        let s = 0;
        if (re.test(p.t)) s += 12; if (re.test(p.h)) s += 7; if (re.test(p.c)) s += 3; if (re.test(p.hd)) s += 4;
        const occ = (p.x.match(new RegExp(re.source, 'g')) || []).length; s += Math.min(occ, 6) * 0.8;
        best = Math.max(best, s * w);
      }
      if (best > 0) matched++;
      score += best;
    });
    if (!matched) continue;
    if (matched < tokens.length) score *= 0.35; // non tutti i termini: risultato meno rilevante
    if (phrase.length > 3 && (p.t.includes(phrase) || p.h.includes(phrase))) score += 20;
    else if (phrase.length > 3 && p.x.includes(phrase)) score += 6;
    hits.push({ doc: p.d, score, snippet: snippet(p.d.x, tokens) });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function snippet(text: string, tokens: string[], len = 170): string {
  const n = norm(text);
  let pos = -1;
  for (const t of tokens) { const i = n.indexOf(t); if (i >= 0 && (pos < 0 || i < pos)) pos = i; }
  if (pos < 0) return text.slice(0, len) + (text.length > len ? '…' : '');
  const start = Math.max(0, text.lastIndexOf('. ', pos) + 2 > pos - 120 ? text.lastIndexOf('. ', pos) + 2 : pos - 60);
  const out = text.slice(start, start + len);
  return (start > 0 ? '…' : '') + out + (start + len < text.length ? '…' : '');
}

export const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
export function highlight(s: string, tokens: string[]) {
  let out = escapeHtml(s);
  const ns = norm(out);
  // evidenzia rispettando gli accenti: lavora sugli indici della stringa normalizzata (stessa lunghezza)
  const marks: [number, number][] = [];
  tokens.forEach((t) => { let i = ns.indexOf(t); while (i >= 0) { marks.push([i, i + t.length]); i = ns.indexOf(t, i + t.length); } });
  marks.sort((a, b) => b[0] - a[0]);
  let last = Infinity;
  for (const [a, b] of marks) { if (b > last) continue; out = out.slice(0, a) + '<mark>' + out.slice(a, b) + '</mark>' + out.slice(b); last = a; }
  return out;
}
export { tokenize };
