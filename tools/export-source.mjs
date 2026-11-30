// Raccoglie il codice sorgente definitivo del progetto in un unico Markdown (blocchi completi, nessuna omissione).
import fs from 'node:fs'; import path from 'node:path';
const [, , out] = process.argv;
const roots = ['astro.config.mjs', 'package.json', 'tsconfig.json', '.claude/launch.json', 'src', 'tools', 'tests', 'prototypes'];
const skip = /node_modules|\.DS_Store|\/assets\//;
const ext = { '.mjs': 'js', '.js': 'js', '.ts': 'ts', '.astro': 'astro', '.css': 'css', '.json': 'json', '.html': 'html' };
const files = [];
const walk = (p) => { if (skip.test(p) || !fs.existsSync(p)) return; const st = fs.statSync(p); if (st.isDirectory()) fs.readdirSync(p).sort().forEach((f) => walk(path.join(p, f))); else if (ext[path.extname(p)]) files.push(p); };
roots.forEach(walk);
const toc = files.map((f, i) => `${i + 1}. [\`${f}\`](#f${i + 1})`).join('\n');
const body = files.map((f, i) => { const c = fs.readFileSync(f, 'utf8'); const t = c.includes('```') ? '````' : '```'; return `<a id="f${i + 1}"></a>\n### ${i + 1}. \`${f}\`\n\n${c.split('\n').length} righe\n\n${t}${ext[path.extname(f)]}\n${c.replace(/\n$/, '')}\n${t}`; }).join('\n\n');
fs.writeFileSync(out, `# Codice sorgente completo (versione definitiva al ${new Date().toISOString().slice(0, 10)})\n\n[← Torna al README](README.md)\n\nTutti i file di codice del progetto \`one-team-website\`, integrali. Non inclusi: dipendenze (\`node_modules\`), file generati (\`dist/\`), dati di contenuto voluminosi (\`content/*.json\`, descritti in [02-documentazione-tecnica.md](02-documentazione-tecnica.md)) e asset binari.\n\n## Indice dei file (${files.length})\n\n${toc}\n\n${body}\n`);
console.log(files.length, 'file');
