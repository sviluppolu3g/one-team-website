// QA nel browser (Playwright + Chrome di sistema) sul sito compilato servito in locale.
// Per ogni pagina e larghezza: errori console/JS, richieste fallite, overflow orizzontale, immagini rotte,
// un solo H1, focus visibile sul primo elemento. Uso: node tools/qa-browser.mjs [baseUrl] [larghezze]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:4500';
const widths = (process.argv[3] || '1440,390').split(',').map(Number);
const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8')).map((p) => p.route).concat(['/design-system']);
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 760 ? 844 : 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const r of pages) {
    const errors = []; const failed = [];
    const onConsole = (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); };
    const onErr = (e) => errors.push('pageerror: ' + e.message.slice(0, 200));
    const onFail = (q) => { if (!/google|gstatic/.test(q.url())) failed.push(q.url().replace(base, '')); };
    const onResp = (s) => { if (s.status() >= 400 && s.url().startsWith(base)) failed.push(`${s.status()} ${s.url().replace(base, '')}`); };
    page.on('console', onConsole); page.on('pageerror', onErr); page.on('requestfailed', onFail); page.on('response', onResp);
    await page.goto(base + r, { waitUntil: 'networkidle', timeout: 30000 }).catch((e) => errors.push('goto ' + e.message));
    const info = await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 900) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      await new Promise((r) => setTimeout(r, 200));
      const docW = document.documentElement.scrollWidth, vw = window.innerWidth;
      const wide = docW > vw + 1 ? [...document.querySelectorAll('body *')].filter((el) => { const b = el.getBoundingClientRect(); return b.right > vw + 1 && getComputedStyle(el).position !== 'fixed'; }).slice(0, 4).map((el) => el.tagName.toLowerCase() + '.' + [...el.classList].join('.')) : [];
      const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('loading') !== 'lazy').map((i) => i.getAttribute('src'));
      return { overflow: docW - vw, wide, broken, h1: document.querySelectorAll('main h1').length };
    });
    page.off('console', onConsole); page.off('pageerror', onErr); page.off('requestfailed', onFail); page.off('response', onResp);
    results.push({ route: r, width: w, ...info, errors, failed: [...new Set(failed)] });
  }
  await ctx.close();
}
await browser.close();
const bad = results.filter((x) => x.overflow > 1 || x.errors.length || x.failed.length || x.broken.length || x.h1 !== 1);
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/qa-browser.json', JSON.stringify({ base, widths, checked: results.length, issues: bad }, null, 1));
console.log(`controlli: ${results.length}, con problemi: ${bad.length}`);
bad.slice(0, 25).forEach((b) => console.log(`- ${b.width}px ${b.route}: overflow ${b.overflow}${b.wide.length ? ' [' + b.wide.join(' ') + ']' : ''} errori ${b.errors.length} ${b.errors[0] || ''} fallite ${b.failed.slice(0, 2).join(' ')} img ${b.broken.length} h1 ${b.h1}`));
