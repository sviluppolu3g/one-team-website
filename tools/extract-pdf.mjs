// Estrae il testo del PDF editoriale pagina per pagina, ricostruendo le righe
// e annotando dimensione font, grassetto e colore (rosso = indicazione editoriale).
// Uso: node tools/extract-pdf.mjs materials/<file>.pdf research/pdf
import fs from 'node:fs';
import path from 'node:path';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

const [, , input, outDir] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(input)), useSystemFonts: true }).promise;
const OPS = pdfjs.OPS;
const pages = [];

for (let p = 1; p <= doc.numPages; p++) {
  const page = await doc.getPage(p);
  const content = await page.getTextContent();
  // Colori di riempimento in ordine di disegno del testo
  const ops = await page.getOperatorList();
  const colors = [];
  let fill = '#000000';
  for (let i = 0; i < ops.fnArray.length; i++) {
    const fn = ops.fnArray[i];
    if (fn === OPS.setFillRGBColor) {
      const a = ops.argsArray[i];
      fill = typeof a[0] === 'string' ? a[0] : '#' + a.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
    } else if (fn === OPS.setFillGray) {
      const g = Math.round(ops.argsArray[i][0] * 255).toString(16).padStart(2, '0');
      fill = '#' + g + g + g;
    } else if (fn === OPS.showText || fn === OPS.showSpacedText) {
      colors.push(fill);
    }
  }
  const styles = content.styles;
  const items = content.items.filter((it) => 'str' in it);
  // pdf.js produce un item per showText nella maggior parte dei casi: associamo per indice
  let ci = 0;
  const lines = [];
  let cur = null;
  for (const it of items) {
    if (it.str === '' && !it.hasEOL) continue;
    const y = Math.round(it.transform[5]);
    const size = Math.round(Math.hypot(it.transform[2], it.transform[3]) * 10) / 10;
    const font = styles[it.fontName]?.fontFamily || '';
    const color = colors[ci++] || '#000000';
    if (!cur || Math.abs(cur.y - y) > 2) {
      cur = { y, size, bold: /bold|black|semibold/i.test(it.fontName + font), colors: new Set(), text: '' };
      lines.push(cur);
    }
    cur.text += it.str;
    if (it.str.trim()) cur.colors.add(color);
    cur.size = Math.max(cur.size, size);
  }
  const out = lines
    .map((l) => ({ y: l.y, size: l.size, colors: [...l.colors], text: l.text.replace(/\s+/g, ' ').trim() }))
    .filter((l) => l.text);
  pages.push({ page: p, lines: out });
}

fs.writeFileSync(path.join(outDir, 'pages.json'), JSON.stringify(pages, null, 1));
const txt = pages
  .map((pg) => `\n===== PAGINA ${pg.page} =====\n` + pg.lines.map((l) => {
    const red = l.colors.some((c) => /^#(e|f|d|c)[0-9a-f]([0-3])[0-9a-f]([0-3])[0-9a-f]$/i.test(c));
    return `${red ? '[ROSSO] ' : ''}[${l.size}] ${l.text}`;
  }).join('\n'))
  .join('\n');
fs.writeFileSync(path.join(outDir, 'pages.txt'), txt);
console.log('pagine:', doc.numPages, 'colori trovati:', [...new Set(pages.flatMap((p) => p.lines.flatMap((l) => l.colors)))].join(' '));
