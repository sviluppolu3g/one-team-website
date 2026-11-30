// Screenshot con Playwright e Chrome di sistema.
// Uso: node tools/shot.mjs <url> <out.png> [larghezza=1440] [altezza=900] [fullPage=1]
import { chromium } from 'playwright-core';
const [, , url, out, w = '1440', h = '900', full = '1'] = process.argv;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, reducedMotion: process.env.RM === '1' ? 'reduce' : 'no-preference' });
try {
  await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
} catch (e) { console.error('goto:', e.message); }
await page.waitForTimeout(+(process.env.WAIT || 1500));
if (full === '1') { // scorre per attivare lazy load e animazioni in ingresso
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(800);
}
if (process.env.SCROLLTO) { await page.evaluate((sel) => document.querySelector(sel)?.scrollIntoView({ block: 'start' }), process.env.SCROLLTO); await page.waitForTimeout(+(process.env.WAIT2 || 2500)); }
await page.screenshot({ path: out, fullPage: full === '1' });
await browser.close();
console.log('ok', out);
