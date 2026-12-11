// Sottomenu e ancore per pagina (LU3G 11/12): fonte unica il file del cliente
// materials/One-Team-Sottomenu-e-ancore.xlsx, convertito in content/anchors.json (etichette, livelli e ID come da file).
import data from '../../content/anchors.json';

export interface AnchorRow { level: string; title: string; label: string; pos: 'main' | 'sub' | 'more' | 'opt'; parent: string | null; id: string }
export interface AnchorItem { id: string; label: string; subs: { id: string; label: string }[] }

const ALL = data as Record<string, AnchorRow[]>;
export const anchorRows = (route: string): AnchorRow[] => ALL[route] ?? [];

/** voci di primo livello (sottomenu + «Se presente»), gruppo «Altre sezioni», sottovoci sotto la voce madre */
export function anchorMenu(route: string) {
  const rows = anchorRows(route);
  const item = (r: AnchorRow): AnchorItem => ({ id: r.id, label: r.label, subs: [] });
  const main = rows.filter((r) => r.pos === 'main' || r.pos === 'opt').map(item);
  const more = rows.filter((r) => r.pos === 'more').map(item);
  const byLabel = new Map([...main, ...more].map((i) => [i.label, i]));
  for (const r of rows.filter((r) => r.pos === 'sub')) byLabel.get(r.parent ?? '')?.subs.push({ id: r.id, label: r.label });
  return { main, more };
}

const ENT: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', rsquo: "'", lsquo: "'", ndash: '–', mdash: '—', egrave: 'è', agrave: 'à' };
const decode = (s: string) => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/&(\w+);/g, (m, n) => ENT[n] ?? m);
const norm = (s: string) => decode(s.replace(/<[^>]+>/g, '')).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();

/**
 * Assegna gli ID del file ai titoli della pagina già generata (H2/H3 con lo stesso testo del PDF, nell'ordine della pagina);
 * le voci del sottomenu senza destinazione nella pagina vengono nascoste. Restituisce l'HTML e gli ID non trovati.
 */
export function applyAnchors(route: string, html: string) {
  const rows = anchorRows(route);
  if (!rows.length) return { html, missing: [] as AnchorRow[] };
  // destinazioni dopo il sottomenu: prima i titoli H2-H4, in mancanza i nomi nelle card/elenchi (es. catalogo Prodotti)
  const navAt = html.indexOf('class="anav"');
  const start = navAt > 0 ? html.indexOf('</nav>', navAt) : html.indexOf('<main');
  const heads = [...html.matchAll(/<(h[2-4])\b([^>]*)>([\s\S]*?)<\/\1>/g)].filter((m) => (m.index ?? 0) > start);
  const names = [...html.matchAll(/<(span)\b([^>]*class="[^"]*-name\b[^"]*"[^>]*)>([^<]*)<\/span>/g)].filter((m) => (m.index ?? 0) > start);
  const used = new Set<number>();
  const edits: { at: number; len: number; text: string; oldId?: string; newId: string }[] = [];
  const missing: AnchorRow[] = [];
  for (const r of rows) {
    if (html.includes(`id="${r.id}"`)) continue; // già presente nel template (es. «Industrie correlate»)
    const t = norm(r.title);
    let k = heads.findIndex((m, i) => !used.has(i) && norm(m[3]) === t);
    let m = heads[k];
    if (k >= 0) used.add(k);
    else { const j = names.findIndex((x) => norm(x[3]) === t && !edits.some((e) => e.at === x.index)); m = names[j]; if (j < 0) { missing.push(r); continue; } }
    const attrs = m[2];
    const old = attrs.match(/\sid="([^"]*)"/)?.[1];
    const nextAttrs = old ? attrs.replace(/\sid="[^"]*"/, ` id="${r.id}"`) : ` id="${r.id}"${attrs}`;
    edits.push({ at: m.index!, len: `<${m[1]}${attrs}>`.length, text: `<${m[1]}${nextAttrs}>`, oldId: old, newId: r.id });
  }
  let out = html;
  for (const e of edits.sort((a, b) => b.at - a.at)) out = out.slice(0, e.at) + e.text + out.slice(e.at + e.len);
  for (const e of edits) if (e.oldId) out = out.split(`aria-labelledby="${e.oldId}"`).join(`aria-labelledby="${e.newId}"`);
  for (const r of missing) out = out.split(`data-anav-for="${r.id}"`).join(`data-anav-for="${r.id}" hidden`);
  return { html: out, missing };
}
