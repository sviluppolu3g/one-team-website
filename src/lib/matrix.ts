// Matrici di relazione tra industrie, servizi e prodotti.
// Il PDF indica "Servizi per il settore ... secondo le matrici" senza riportarle: le ricaviamo in modo verificabile
// dai collegamenti e dalle citazioni presenti nel testo di ciascuna pagina industria (vedi INTERNAL-LINKING.json).
import { pages, byRoute, blockText, type Page } from './content';
import linking from '../../INTERNAL-LINKING.json';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
// termini con cui un servizio/prodotto viene citato nel testo
const ALIASES: Record<string, string[]> = {
  '/servizi/bim/scan-to-bim': ['scan to bim', 'nuvole di punti'], '/servizi/bim/model-checking-bim-e-data-validation': ['model checking'],
  '/servizi/bim/bim-management-e-cde': ['common data environment', 'cde'], '/servizi/bim/integrazione-bim-gis': ['bim-gis', 'bim e gis'],
  '/servizi/bim/bim-implementation': ['bim implementation'], '/servizi/bim/project-coaching-e-training-on-the-job-bim': ['project coaching'],
  '/servizi/gis/webgis-e-geoportali': ['webgis', 'geoportal'], '/servizi/gis/gis-per-utilities-sinfi-e-utility-network': ['sinfi', 'utility network'],
  '/servizi/gis/consulenza-per-le-field-operations': ['field operations', 'attivita sul campo', 'field maps'],
  '/servizi/manufacturing/implementazione-pdm': ['pdm'], '/servizi/manufacturing/implementazione-plm': ['plm'], '/servizi/manufacturing/analisi-fem': ['fem'],
  '/servizi/manufacturing/formazione-cam': ['cam'], '/servizi/manufacturing/bim-for-manufacturing': ['bim for manufacturing'],
  '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts': ['spare parts', 'manualistica'], '/servizi/manufacturing/stampa-3d': ['stampa 3d', 'additive'],
  '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim': ['flexsim', 'fusion operations'],
  '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': ['cmms', 'eam', 'manutenzione'],
  '/servizi/asset-management/gestione-della-documentazione-tecnica': ['documentazione tecnica', 'engineering document'],
  '/servizi/system-integration-sviluppo/digital-twin': ['digital twin'], '/servizi/system-integration-sviluppo/ai-e-mcp-server': ['mcp', 'intelligenza artificiale'],
  '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': ['applicazioni web'],
};
const own = (p: Page) => [norm(p.title.split(' – ')[0]), ...(ALIASES[p.route] ?? [])];

export function linkedFrom(route: string): string[] {
  return ((linking as any).buttons as any[]).filter((b) => b.from === route && b.type?.startsWith('internal')).map((b) => b.target.split('#')[0]);
}

/** Servizi (macroaree e sottoservizi) e prodotti associati a un'industria */
export function industryMatrix(ind: Page) {
  const text = norm(ind.blocks.map(blockText).join(' '));
  const linked = new Set(linkedFrom(ind.route));
  const mentions = (p: Page) => own(p).some((a) => a.length > 2 && new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text));
  const services = pages.filter((p) => (p.template === 'service' || p.template === 'certification') && (linked.has(p.route) || mentions(p)));
  const areas = pages.filter((p) => p.template === 'service-area' && (linked.has(p.route) || services.some((s) => s.parent === p.route)));
  const products = pages.filter((p) => p.template === 'product' && (linked.has(p.route) || mentions(p)));
  const technologies = pages.filter((p) => p.template === 'technology' && (linked.has(p.route) || mentions(p)));
  return {
    groups: areas.map((a) => ({ area: a, services: services.filter((s) => s.parent === a.route) })),
    products, technologies,
  };
}

/** Industrie per nome (dai blocchi componente) */
export const industryByName = (name: string) => pages.find((p) => p.template === 'industry' && norm(p.title) === norm(name));
export const industries = () => pages.filter((p) => p.template === 'industry');
export const euProjects = () => pages.filter((p) => p.template === 'eu-project');
export const productsOneTeam = () => pages.filter((p) => p.template === 'product');
export { byRoute };
