// Ritaglia i margini vuoti dei loghi partner per la fascia a scorrimento della Home.
// Crea copie in public/assets/partners/marquee/ (gli originali restano invariati) e aggiorna content/assets.json
// con le chiavi "marquee.<partner>". Uso: node tools/trim-logos.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = require('./node_modules/sharp');
const assets = JSON.parse(fs.readFileSync('content/assets.json', 'utf8'));
const keys = JSON.parse(process.argv[2]);
fs.mkdirSync('public/assets/partners/marquee', { recursive: true });
for (const k of keys) {
  const a = assets[k]; if (!a) { console.log('manca', k); continue; }
  const src = path.join('public', a.src);
  const name = k.replace(/^(partner|badge)\./, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  const out = `public/assets/partners/marquee/${name}.png`;
  // trim: rimuove bordi uniformi (bianco o trasparente) con una piccola tolleranza
  const img = sharp(src).trim({ threshold: 18 });
  const { data, info } = await img.png().toBuffer({ resolveWithObject: true });
  // margine di sicurezza di 4% per non tagliare il marchio a filo
  const pad = Math.round(Math.max(info.width, info.height) * 0.04);
  await sharp(data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toFile(out);
  const m = await sharp(out).metadata();
  assets['marquee.' + name] = { ...a, src: out.replace(/^public/, ''), webp: undefined, width: m.width, height: m.height, source: a.source, note: `Copia ritagliata di ${a.src} per la fascia loghi` };
  console.log(k.padEnd(28), `${a.width}x${a.height} → ${m.width}x${m.height}`);
}
fs.writeFileSync('content/assets.json', JSON.stringify(assets, null, 1));
