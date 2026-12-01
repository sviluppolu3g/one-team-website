// Copia la build statica (dist) in una cartella pronta per essere servita sotto un sottopercorso,
// es. https://www.oneteam.it/demo2026 — riscrive solo i collegamenti interni del NUOVO sito.
// Uso: node tools/rebase-dist.mjs /demo2026 [dist] [dist-demo]
import fs from 'node:fs';
import path from 'node:path';

const base = (process.argv[2] || '/demo2026').replace(/\/$/, '');
const src = process.argv[3] || 'dist';
const out = process.argv[4] || 'dist-demo';
if (!/^\/[a-z0-9-]+$/i.test(base)) throw new Error('Percorso base non valido: ' + base);

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });

// cartelle e file di primo livello del sito: solo questi percorsi vengono prefissati
const top = fs.readdirSync(src).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const T = `(?:${top.join('|')})`;
const end = `(?=[/"'\`?#)\\s,]|$)`;

const rewrite = (txt, ext) => {
  if (ext === '.html' || ext === '.xml' || ext === '.json' || ext === '.js' || ext === '.mjs') {
    // stringhe e attributi che iniziano con /<cartella del sito>
    txt = txt.replace(new RegExp(`(["'\`(=]|,\\s*|\\s)/(${T})${end}`, 'g'), (m, pre, p) => `${pre}${base}/${p}`);
  }
  if (ext === '.html') {
    // collegamento alla home
    txt = txt.replace(/(href|action)="\/"/g, `$1="${base}/"`);
  }
  if (ext === '.js' || ext === '.mjs') {
    txt = txt.replace(/(["'`])\/\1/g, `$1${base}/$1`);
  }
  if (ext === '.css') {
    txt = txt.replace(new RegExp(`url\\((["']?)/(${T})`, 'g'), `url($1${base}/$2`);
  }
  return txt;
};

let n = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { walk(f); continue; }
    const ext = path.extname(e.name).toLowerCase();
    if (!['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.webmanifest'].includes(ext)) continue;
    const before = fs.readFileSync(f, 'utf8');
    const after = rewrite(before, ext);
    if (after !== before) { fs.writeFileSync(f, after); n++; }
  }
};
walk(out);
// nessuna indicizzazione dell'anteprima (oltre al meta robots già presente nelle pagine)
fs.writeFileSync(path.join(out, '.htaccess'), 'Header set X-Robots-Tag "noindex, nofollow"\nOptions -Indexes\n');
console.log(`Anteprima pronta in ${out}/ con base ${base} (${n} file aggiornati)`);
