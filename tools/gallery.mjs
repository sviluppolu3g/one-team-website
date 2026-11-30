// Esplora una galleria: screenshot + elenco link esterni/titoli. node tools/gallery.mjs slug url
import { chromium } from 'playwright-core'; import fs from 'node:fs';
const [, , slug, url] = process.argv;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
let status = null;
try { const r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 }); status = r?.status(); } catch (e) { status = e.message.split('\n')[0]; }
await p.waitForTimeout(5000);
for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(400); }
await p.screenshot({ path: `research/screenshots/gallery-${slug}.png` });
const links = await p.evaluate(() => [...document.querySelectorAll('a')].map(a => ({ t: (a.innerText || a.title || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 80), h: a.href })).filter(l => l.t && l.h.startsWith('http')));
fs.writeFileSync(`research/data/gallery-${slug}.json`, JSON.stringify({ url, status, title: await p.title(), links }, null, 1));
console.log(slug, status, await p.title(), links.length);
await b.close();
