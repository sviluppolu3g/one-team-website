// Sitemap XML delle 100 pagine editoriali (esclusa la pagina di servizio del design system).
import { pages } from '../lib/content';
import { articles, articleHref } from '../lib/resources';
export function GET({ site }: { site: URL }) {
  const urls = pages.map((p) => `  <url><loc>${new URL(p.route === '/' ? '/' : p.route, site).href}</loc><priority>${p.route === '/' ? '1.0' : p.parent ? '0.6' : '0.8'}</priority></url>`).concat(articles.map((a) => `  <url><loc>${new URL(articleHref(a), site).href}</loc><priority>0.5</priority></url>`)).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
