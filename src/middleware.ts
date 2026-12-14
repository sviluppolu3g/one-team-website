// Ancore del sottomenu (LU3G 11/12): dopo la generazione di ogni pagina, gli ID del file del cliente vengono
// assegnati ai titoli corrispondenti (vedi src/lib/anchors.ts). Le pagine senza sottomenu non vengono toccate.
import { defineMiddleware } from 'astro:middleware';
import { anchorRows, applyAnchors } from './lib/anchors';

// collegamenti del PDF che puntano a ID sostituiti da quelli del file del cliente (check 14/12)
const LINK_ALIAS: Record<string, string> = {
  '/prodotti/autodesk#autodesk-inventor': '/prodotti/autodesk#autodesk-inventor-professional',
  '/prodotti/esri#utility-network': '/prodotti/esri#arcgis-utility-network',
};
const fixLinks = (html: string) => Object.entries(LINK_ALIAS).reduce((h, [a, b]) => h.split(`href="${a}"`).join(`href="${b}"`), html);

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const route = ctx.url.pathname.replace(/\/$/, '') || '/';
  if (!(res.headers.get('content-type') ?? 'text/html').includes('text/html')) return res;
  if (!anchorRows(route).length) return new Response(fixLinks(await res.text()), { status: res.status, headers: res.headers });
  const { html: raw, missing } = applyAnchors(route, await res.text());
  const html = fixLinks(raw);
  if (missing.length) console.warn(`[ancore] ${route}: destinazione non trovata per ${missing.map((m) => `#${m.id} («${m.title}»)`).join(', ')}`);
  return new Response(html, { status: res.status, headers: res.headers });
});
