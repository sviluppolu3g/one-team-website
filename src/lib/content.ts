// Modello dati del sito: legge i contenuti generati dal PDF e li organizza per i template.
// Nessun testo editoriale vive nei componenti: tutto arriva da content/pages.json.
import pagesJson from '../../content/pages.json';
import linking from '../../INTERNAL-LINKING.json';
import fs from 'node:fs';
import path from 'node:path';
// percorsi risolti dalla radice del progetto (valido sia in sviluppo sia nella build statica)
const ROOT = process.cwd();

export type Item = { text: string; desc?: string[] };
export type Block =
  | { type: 'h1' | 'h2' | 'h3' | 'p' | 'component'; text: string }
  | { type: 'button'; text: string; href: string | null; linkType: string }
  | { type: 'list'; items: Item[] };
export type Page = {
  id: string; title: string; navLabel: string; slug: string; route: string; section: string; macro: string | null;
  category: string; parent: string | null; template: string; h1: string; seo: { title: string; description: string };
  pdfPage: number; pdfPages: number[]; blocks: Block[]; children: string[];
};
export type Section = { heading: string | null; id: string; blocks: Block[] };

export const pages = pagesJson as unknown as Page[];
export const byRoute: Record<string, Page> = Object.fromEntries(pages.map((p) => [p.route, p]));
export const byId: Record<string, Page> = Object.fromEntries(pages.map((p) => [p.id, p]));
export const page = (route: string) => byRoute[route];

const readJson = (file: string, fallback: any) => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')); } catch { return fallback; }
};
/** Mappa centralizzata degli asset (content/assets.json): chiave → { src, alt, width, height, ... } */
export const assets: Record<string, { src: string; alt: string; width?: number; height?: number; credit?: string; rights?: string }> =
  readJson('content/assets.json', {});
export const asset = (key: string) => (assets[key] && fs.existsSync(path.join(ROOT, 'public', assets[key].src)) ? assets[key] : undefined);
/** Contenuti dinamici reali (news, eventi, case study, posizioni) recuperati dal sito attuale */
export const dynamic: { news: any[]; events: any[]; caseStudies: any[]; jobs: any[] } =
  Object.assign({ news: [], events: [], caseStudies: [], jobs: [] }, readJson('content/dynamic.json', {}));

export const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/&/g, ' ').replace(/['’]/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Divide i blocchi in introduzione (H1, paragrafi, CTA) e sezioni guidate dagli H2 */
export function splitSections(p: Page): { intro: Block[]; sections: Section[] } {
  const intro: Block[] = [];
  const sections: Section[] = [];
  let cur: Section | null = null;
  const used = new Set<string>();
  for (const b of p.blocks) {
    if (b.type === 'h1') continue;
    if (b.type === 'h2') {
      let id = slugify(b.text) || 'sezione';
      while (used.has(id)) id += '-2';
      used.add(id);
      cur = { heading: b.text, id, blocks: [] };
      sections.push(cur);
      continue;
    }
    // Un H3 prima del primo H2 apre una sezione senza titolo H2 (es. chiusure con H3)
    if (!cur) { intro.push(b); continue; }
    cur.blocks.push(b);
  }
  return { intro, sections };
}

/** Raggruppa i blocchi di una sezione per H3: [{ heading, blocks }] (il primo gruppo può non avere titolo) */
export function groupByH3(blocks: Block[]) {
  const groups: { heading: string | null; blocks: Block[] }[] = [];
  let cur: { heading: string | null; blocks: Block[] } = { heading: null, blocks: [] };
  for (const b of blocks) {
    if (b.type === 'h3') { if (cur.heading || cur.blocks.length) groups.push(cur); cur = { heading: b.text, blocks: [] }; }
    else cur.blocks.push(b);
  }
  if (cur.heading || cur.blocks.length) groups.push(cur);
  return groups;
}

/** Breadcrumb dalla gerarchia */
export function breadcrumb(p: Page) {
  const trail: { label: string; href: string }[] = [];
  let cur: Page | undefined = p;
  while (cur) { trail.unshift({ label: cur.navLabel, href: cur.route }); cur = cur.parent ? byRoute[cur.parent] : undefined; }
  const sectionHub: Record<string, string> = { 'One Team': '/one-team/chi-siamo' };
  if (p.section === 'One Team' && p.route !== '/one-team/chi-siamo') trail.unshift({ label: 'One Team', href: sectionHub['One Team'] });
  if (p.route !== '/') trail.unshift({ label: 'Home', href: '/' });
  return trail;
}

/** Pagine collegate dai bottoni (INTERNAL-LINKING.json) */
export const relatedRoutes = (route: string): string[] => ((linking as any).related?.[route] ?? []) as string[];

/** Chiave tematica della pagina, usata per motion graphic e visual */
export const AREA_KEYS: Record<string, string> = {
  BIM: 'bim', GIS: 'gis', Manufacturing: 'manufacturing', 'Asset Management': 'asset', 'System Integration & Sviluppo': 'integration',
  'Soluzioni IT': 'it', Formazione: 'training', Certificazioni: 'certification',
};
export function areaOf(p: Page): string {
  if (p.macro) return AREA_KEYS[p.macro] ?? 'integration';
  const m: Record<string, string> = {
    '/industrie/architettura-e-costruzioni': 'bim', '/industrie/infrastrutture': 'gis', '/industrie/territorio-e-ambiente': 'gis',
    '/industrie/industria-manifatturiera': 'manufacturing', '/industrie/industria-chimica-e-farmaceutica': 'manufacturing', '/industrie/ricerca-e-sviluppo': 'integration',
    '/prodotti/autodesk': 'bim', '/prodotti/esri': 'gis', '/prodotti/accruent': 'asset', '/prodotti/tecnologie-it': 'it',
  };
  if (m[p.route]) return m[p.route];
  if (p.template === 'product') {
    // una grafica diversa per ogni prodotto (LU3G 14/12)
    const map: Record<string, string> = { bip: 'bim', geomaster: 'gis', 'forma-reflect': 'it', autodoks: 'manufacturing', bomer: 'integration', planmaster: 'planmaster', 'vault-catalog': 'vault', encoder: 'encoder', transmittal: 'transmittal' };
    return map[p.slug] ?? 'integration';
  }
  return 'integration';
}

/** Struttura del menu principale (dall'alberatura del PDF) */
export type NavGroup = { label: string; href: string; intro?: string; children: { label: string; href: string; children?: { label: string; href: string }[] }[] };
const kids = (route: string) => (byRoute[route]?.children ?? []).map((r) => byRoute[r]);
const short = (p: Page) => p.navLabel;
export function navigation(): NavGroup[] {
  const servizi = byRoute['/servizi'];
  return [
    {
      label: 'Servizi', href: '/servizi',
      children: kids('/servizi').map((m) => ({ label: short(m), href: m.route, children: kids(m.route).map((c) => ({ label: short(c), href: c.route })) })),
    },
    { label: 'Industrie', href: '/industrie', children: kids('/industrie').map((p) => ({ label: short(p), href: p.route })) },
    {
      label: 'Prodotti', href: '/prodotti',
      children: [
        { label: 'Prodotti One Team', href: '/prodotti/one-team', children: kids('/prodotti/one-team').map((p) => ({ label: short(p), href: p.route })) },
        ...['/prodotti/autodesk', '/prodotti/esri', '/prodotti/accruent', '/prodotti/tecnologie-it'].map((r) => ({ label: short(byRoute[r]), href: r })),
      ],
    },
    {
      label: 'Progetti & Innovazione', href: '/progetti-innovazione',
      children: [
        { label: 'Progetti europei', href: '/progetti-innovazione/progetti-europei', children: kids('/progetti-innovazione/progetti-europei').map((p) => ({ label: short(p), href: p.route })) },
        { label: short(byRoute['/progetti-innovazione/case-studies']), href: '/progetti-innovazione/case-studies' },
      ],
    },
    { label: 'Risorse', href: '/risorse', children: kids('/risorse').map((p) => ({ label: short(p), href: p.route })) },
    { label: 'One Team', href: '/one-team/chi-siamo', children: pages.filter((p) => p.section === 'One Team').map((p) => ({ label: short(p), href: p.route })) },
  ].map((g) => ({ ...g, intro: undefined })) as NavGroup[];
  void servizi;
}

/** Testo semplice di un blocco (per ricerca e meta) */
export const blockText = (b: Block): string =>
  b.type === 'list' ? b.items.map((i) => [i.text, ...(i.desc ?? [])].join(' ')).join(' ') : (b as any).text ?? '';

/** Nome breve per elementi di navigazione compatti (es. "BIP – BIM Inspect Platform" → "BIP") */
export const shortName = (p: Page) => p.title.split(' – ')[0];
