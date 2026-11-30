// IBM: il click su "Required only" ricarica la pagina; qui si nascondono solo gli overlay (senza accettare nulla).
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome' });
for (const [vp, name] of [[{ width: 1440, height: 900 }, 'desk'], [{ width: 390, height: 844 }, 'mobile']]) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: name === 'mobile' ? 2 : 1 });
  await p.goto('https://www.ibm.com/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
  const info = await p.evaluate(() => { const out = []; document.querySelectorAll('body *').forEach(e => { const cs = getComputedStyle(e); if ((cs.position === 'fixed') && e.getBoundingClientRect().height > 80) { out.push(e.tagName + '#' + e.id + '.' + String(e.className).slice(0, 60)); e.style.setProperty('display', 'none', 'important'); } }); document.documentElement.style.overflow = 'auto'; document.body.style.overflow = 'auto'; return out; });
  console.log(name, info);
  await p.screenshot({ path: `research/screenshots/ibm-${name === 'desk' ? 'hero' : 'mobile'}.png` });
  if (name === 'desk') { await p.mouse.wheel(0, 2400); await p.waitForTimeout(1500); await p.screenshot({ path: 'research/screenshots/ibm-scroll.png' }); await p.mouse.wheel(0, 2400); await p.waitForTimeout(1500); await p.screenshot({ path: 'research/screenshots/ibm-scroll2.png' }); }
  await p.close();
}
await b.close();
