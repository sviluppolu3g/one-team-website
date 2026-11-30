// Contact sheet di studio (uso interno): node tools/contact.mjs out.png slug1 slug2 ...
import { chromium } from 'playwright-core';
import path from 'node:path'; import fs from 'node:fs';
const [, , out, ...slugs] = process.argv;
const dir = path.resolve('research/screenshots');
const rows = slugs.map(s => `<div class=r><b>${s}</b>${['hero','scroll','scroll2','mobile','menu'].map(k=>fs.existsSync(`${dir}/${s}-${k}.png`)?`<img class=${k} src="file://${dir}/${s}-${k}.png">`:'').join('')}</div>`).join('');
const html = `<style>body{margin:0;font:14px sans-serif;background:#ddd}.r{display:flex;gap:6px;align-items:flex-start;padding:4px}b{width:90px}img{width:420px;border:1px solid #999}img.mobile{width:120px}</style>${rows}`;
fs.writeFileSync(process.env.SP + '/_cs.html', html);
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 1900, height: 400 } });
await p.goto('file://' + process.env.SP + '/_cs.html'); await p.waitForTimeout(500); await p.screenshot({ path: out, fullPage: true }); await b.close();
