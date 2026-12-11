// Ancore del sottomenu (LU3G 11/12): dopo la generazione di ogni pagina, gli ID del file del cliente vengono
// assegnati ai titoli corrispondenti (vedi src/lib/anchors.ts). Le pagine senza sottomenu non vengono toccate.
import { defineMiddleware } from 'astro:middleware';
import { anchorRows, applyAnchors } from './lib/anchors';

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const route = ctx.url.pathname.replace(/\/$/, '') || '/';
  if (!anchorRows(route).length || !(res.headers.get('content-type') ?? 'text/html').includes('text/html')) return res;
  const { html, missing } = applyAnchors(route, await res.text());
  if (missing.length) console.warn(`[ancore] ${route}: destinazione non trovata per ${missing.map((m) => `#${m.id} («${m.title}»)`).join(', ')}`);
  return new Response(html, { status: res.status, headers: res.headers });
});
