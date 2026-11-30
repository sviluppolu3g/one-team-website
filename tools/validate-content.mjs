// Validazione statica sul sito generato (dist/):
// 1) ogni pagina del PDF esiste come HTML; 2) ogni testo del PDF (H1-H3, paragrafi, voci, bottoni) è presente;
// 3) nessuna dicitura editoriale (h1)/(bottone)/... è visibile; 4) un solo H1; 5) collegamenti interni validi.
// Output: CONTENT-VALIDATION.md e reports/links.json. Uso: node tools/validate-content.mjs
import fs from 'node:fs';
import path from 'node:path';

const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8'));
const dist = 'dist';
const fileFor = (route) => path.join(dist, route === '/' ? 'index.html' : route.slice(1) + '/index.html');
const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ');
const norm = (s) => decode(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const visibleText = (html) => norm(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '));

const rows = []; const problems = [];
let totalStrings = 0, found = 0;
const allHrefs = new Map();
for (const p of pages) {
  const f = fileFor(p.route);
  if (!fs.existsSync(f)) { problems.push({ page: p.id, route: p.route, issue: 'Pagina non generata' }); rows.push([p.id, p.route, 'MANCANTE', '', '']); continue; }
  const html = fs.readFileSync(f, 'utf8');
  const body = html.split(/<main[^>]*>/)[1]?.split('</main>')[0] ?? html;
  const text = visibleText(body);
  const strings = [];
  for (const b of p.blocks) {
    if (b.type === 'component') continue; // indicazione progettuale, non testo
    if (b.type === 'h1') strings.push(['h1', p.h1]);
    else if (b.type === 'list') b.items.forEach((i) => { strings.push(['voce', i.text]); (i.desc ?? []).forEach((d) => strings.push(['voce', d])); });
    else strings.push([b.type, b.text]);
  }
  const missing = [];
  for (const [t, s] of strings) {
    totalStrings++;
    // le righe brevi (indirizzi) possono essere divise su più elementi: si confronta riga per riga
    const parts = s.split('\n').map(norm).filter(Boolean);
    let ok = parts.every((x) => text.includes(x));
    if (!ok && t === 'voce' && / · /.test(s)) ok = s.split(' · ').map(norm).every((x) => text.includes(x));
    if (ok) found++; else missing.push(`${t}: ${s.slice(0, 90)}`);
  }
  const h1s = (body.match(/<h1[\s>]/g) || []).length;
  const markers = text.match(/\((h1|h2|h3|bottone|componente)\)/g);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = /<meta name="description"/.test(html);
  if (missing.length) problems.push({ page: p.id, route: p.route, issue: `${missing.length} testi non trovati`, missing });
  if (h1s !== 1) problems.push({ page: p.id, route: p.route, issue: `H1 presenti: ${h1s}` });
  if (markers) problems.push({ page: p.id, route: p.route, issue: `Diciture editoriali visibili: ${markers.join(', ')}` });
  if (!desc) problems.push({ page: p.id, route: p.route, issue: 'Meta description mancante' });
  rows.push([p.id, p.route, missing.length ? `${strings.length - missing.length}/${strings.length}` : `${strings.length}/${strings.length}`, h1s, decode(title ?? '')]);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) { const h = m[1]; if (!allHrefs.has(h)) allHrefs.set(h, new Set()); allHrefs.get(h).add(p.route); }
}
// collegamenti interni
const broken = [];
for (const [h, from] of allHrefs) {
  if (/\.(png|jpe?g|webp|svg|woff2|xml|txt|json|css|js|ico)$/i.test(h) || h.startsWith('/_astro/')) { if (!fs.existsSync(path.join(dist, h))) broken.push({ href: h, from: [...from] }); continue; }
  const f = h === '/' ? path.join(dist, 'index.html') : path.join(dist, h.replace(/\/$/, ''), 'index.html');
  if (!fs.existsSync(f)) broken.push({ href: h, from: [...from].slice(0, 5) });
}
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/links.json', JSON.stringify({ checked: allHrefs.size, broken }, null, 1));
const titles = rows.map((r) => r[4]); const dupTitles = titles.filter((t, i) => t && titles.indexOf(t) !== i);
const md = `# CONTENT-VALIDATION

Generato da \`tools/validate-content.mjs\` sul sito compilato (\`dist/\`) il ${new Date().toISOString().slice(0, 10)}.
Confronto programmatico tra i testi estratti dal PDF (\`content/pages.json\`) e il testo visibile dell'HTML di ogni pagina,
ignorando solo indicazioni editoriali e differenze di formattazione (spazi, apostrofi tipografici, a capo).

## Riepilogo
- Pagine attese: ${pages.length} · generate: ${rows.filter((r) => r[2] !== 'MANCANTE').length}
- Testi verificati: ${found}/${totalStrings} (${((found / totalStrings) * 100).toFixed(2)}%)
- Pagine con H1 ≠ 1: ${problems.filter((p) => p.issue.startsWith('H1')).length}
- Diciture editoriali visibili: ${problems.filter((p) => p.issue.startsWith('Diciture')).length}
- Title duplicati: ${dupTitles.length}
- Collegamenti interni distinti verificati: ${allHrefs.size} · non funzionanti: ${broken.length}

## Problemi
${problems.length ? problems.map((p) => `- **${p.page}** \`${p.route}\`: ${p.issue}${p.missing ? '\n' + p.missing.map((m) => `  - ${m}`).join('\n') : ''}`).join('\n') : 'Nessun problema rilevato.'}
${broken.length ? '\n## Collegamenti non funzionanti\n' + broken.map((b) => `- \`${b.href}\` da ${b.from.join(', ')}`).join('\n') : ''}

## Dettaglio per pagina
| ID | Route | Testi trovati | H1 | Title |
|---|---|---|---|---|
${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}
`;
fs.writeFileSync('CONTENT-VALIDATION.md', md);
console.log(`pagine ${rows.length}, testi ${found}/${totalStrings}, problemi ${problems.length}, link rotti ${broken.length}`);
problems.slice(0, 15).forEach((p) => console.log(' -', p.page, p.route, p.issue, (p.missing || []).slice(0, 3).join(' || ')));
broken.slice(0, 10).forEach((b) => console.log(' ! link', b.href, b.from.slice(0, 2).join(',')));
