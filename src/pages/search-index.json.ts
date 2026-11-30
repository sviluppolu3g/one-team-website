// Indice di ricerca statico: tutte le pagine con titoli, intestazioni e testo integrale.
import { pages, blockText, byRoute } from '../lib/content';

const TYPE: Record<string, string> = {
  home: 'Pagine', hub: 'Pagine', 'service-area': 'Servizi', service: 'Servizi', certification: 'Servizi', industry: 'Industrie',
  technology: 'Prodotti e tecnologie', product: 'Prodotti e tecnologie', listing: 'Pagine', 'eu-project': 'Progetti e innovazione',
  archive: 'Risorse', institutional: 'One Team', contact: 'One Team',
};

export function GET() {
  const data = pages.map((p) => ({
    r: p.route,
    t: p.title,
    h: p.h1,
    k: p.route.startsWith('/progetti-innovazione') ? 'Progetti e innovazione' : p.route.startsWith('/risorse') ? 'Risorse' : TYPE[p.template] ?? 'Pagine',
    c: p.parent ? byRoute[p.parent]?.navLabel ?? '' : p.section,
    hd: p.blocks.filter((b) => b.type === 'h2' || b.type === 'h3').map((b) => (b as any).text).join(' | '),
    x: p.blocks.filter((b) => b.type === 'p' || b.type === 'list').map(blockText).join(' '),
  }));
  return new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
