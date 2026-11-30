// Genera CONTENT-INVENTORY.md a partire da content/pages.json.
import fs from 'node:fs';
const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8'));
const c = (p, t) => p.blocks.filter((b) => b.type === t).length;
const words = (p) => p.blocks.map((b) => [b.text, ...(b.items || []).flatMap((i) => [i.text, ...(i.desc || [])])].join(' ')).join(' ').split(/\s+/).filter(Boolean).length;
const rows = pages.map((p) => `| ${p.id} | ${p.title} | \`${p.route}\` | ${p.template} | ${p.parent ? `\`${p.parent}\`` : '—'} | ${p.pdfPages.join(', ')} | ${c(p, 'h2')} | ${c(p, 'h3')} | ${c(p, 'button')} | ${c(p, 'component')} | ${words(p)} |`);
const comps = pages.flatMap((p) => p.blocks.filter((b) => b.type === 'component').map((b) => `- **${p.id} ${p.title}**: ${b.text.replace(/\n/g, ' ')}`));
const tpl = pages.reduce((a, p) => ((a[p.template] = (a[p.template] || 0) + 1), a), {});
const md = `# CONTENT-INVENTORY — 100 pagine web

Fonte: \`materials/One-Team-Testi-del-sito-unificati.pdf\` (145 pagine editoriali). Generato da \`tools/inventory.mjs\`
dopo \`tools/extract-pdf.mjs\` → \`tools/parse-content.mjs\` → \`tools/build-links.mjs\`.

## Regole di estrazione
- Rimossi: intestazione "ONE TEAM / TESTI PER IL SITO", piè di pagina "LU3G · NOVEMBRE 2026 n", indice editoriale (pagine 1-6).
- Le diciture (h1), (h2), (h3), (bottone), (componente) diventano tipi di blocco e non compaiono come testo.
- I testi non sono stati riscritti né sintetizzati. Le righe a capo tipografiche sono ricomposte; gli a capo brevi
  (indirizzi, elenchi di campi) sono conservati.
- **H1 e title tag**: nel PDF ogni H1 termina con "| One Team" (es. "System Integrator e Digitalizzazione Aziendale | One Team").
  La stringa completa è usata come \`<title>\`; l'H1 visibile usa la parte prima di " | ". Decisione reversibile, da confermare con LU3G.
- I blocchi (componente) sono indicazioni progettuali: vengono realizzati come componenti, non stampati.

## Riepilogo
- Pagine: ${pages.length} · H1: ${pages.reduce((n, p) => n + c(p, 'h1'), 0)} · H2: ${pages.reduce((n, p) => n + c(p, 'h2'), 0)} · H3: ${pages.reduce((n, p) => n + c(p, 'h3'), 0)} · Bottoni: ${pages.reduce((n, p) => n + c(p, 'button'), 0)} · Componenti: ${pages.reduce((n, p) => n + c(p, 'component'), 0)}
- Template: ${Object.entries(tpl).map(([k, v]) => `${k} ${v}`).join(' · ')}

## Inventario
| ID | Titolo (indice PDF) | Route | Template | Genitore | Pag. PDF | H2 | H3 | Bottoni | Comp. | Parole |
|---|---|---|---|---|---|---|---|---|---|---|
${rows.join('\n')}

## Indicazioni (componente) presenti nel PDF
${comps.join('\n')}

## Collegamenti
Ogni bottone ha una destinazione risolta in \`INTERNAL-LINKING.json\` (regole in \`tools/build-links.mjs\`).
Collegamenti da verificare con One Team: schede CORDIS dei progetti europei (URL), documenti Modello 231 / Codice Etico /
canale di segnalazione, prodotti di terze parti senza pagina dedicata (portano alla sezione della pagina tecnologia).
`;
fs.writeFileSync('CONTENT-INVENTORY.md', md);
console.log('CONTENT-INVENTORY.md', rows.length, 'righe');
