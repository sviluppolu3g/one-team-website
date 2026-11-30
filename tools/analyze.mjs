// Analisi reference: screenshot hero, mid-scroll, mobile 390 + rilevamento tecnologie/font.
// Uso: node tools/analyze.mjs <slug> <url> [mobile=1]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [, , slug, url, mobile = '1'] = process.argv;
const SS = 'research/screenshots', DATA = 'research/data';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const out = { slug, url, errors: [] };

async function rejectCookies(page) {
  const labels = [/required only/i, /reject all/i, /reject optional/i, /rifiuta/i, /decline/i, /refuse/i, /only necessary/i, /necessary only/i, /essential only/i, /reject/i, /deny/i, /use necessary/i, /strictly necessary/i, /continue without/i];
  for (const re of labels) {
    try {
      const b = page.getByRole('button', { name: re }).first();
      if (await b.isVisible({ timeout: 300 })) { await b.click({ timeout: 1500 }); out.cookie = String(re); await page.waitForTimeout(600); return; }
    } catch {}
  }
}
async function hideOverlays(page) {
  // Solo per lo screenshot: nasconde banner cookie/locale residui SENZA accettarli.
  await page.addStyleTag({ content: '#onetrust-consent-sdk,#truste-consent-track,#consent_blackbar,.truste_overlay,.truste_box_overlay,#CybotCookiebotDialog,[id*=cookie-banner i],[class*=cookie-banner i],[id*=consent-banner i],[class*=CookieConsent i],[aria-label*=cookie i][role=dialog],[aria-label*=consent i][role=dialog],.cmp-container,#usercentrics-root,.ibm-geo-modal,[class*=geolocation i],[class*=locale-switcher-modal i],.ac-gn-geo,#ac-localnav-geo{display:none!important}' }).catch(()=>{});
}
async function go(page) {
  try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); } catch (e) { out.errors.push('goto ' + e.message.split('\n')[0]); }
  try { await page.waitForLoadState('networkidle', { timeout: 12000 }); } catch {}
  await page.waitForTimeout(+(process.env.WAIT || 3500));
  await rejectCookies(page);
  await page.waitForTimeout(+(process.env.POSTWAIT||0));
  await hideOverlays(page);
if (process.env.CLOSE) { for (const r of [/^(stay|rimani|resta|annulla|cancel)/i, /^(close|chiudi)$/i]) { try { const x = page.getByRole('button', { name: r }).first(); if (await x.isVisible({ timeout: 500 })) { await x.click({ timeout: 1500, force: true }); await page.waitForTimeout(800); } } catch {} } }
}

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA, locale: 'en-US' });
const page = await ctx.newPage();
const resp = await go(page);
out.title = await page.title().catch(() => '');
await page.screenshot({ path: `${SS}/${slug}-hero.png` }).catch(e => out.errors.push(e.message));
// tecnologia & font
out.tech = await page.evaluate(() => {
  const w = window;
  const scripts = [...document.scripts].map(s => s.src).filter(Boolean);
  const has = re => scripts.some(s => re.test(s));
  const canv = [...document.querySelectorAll('canvas')].map(c => { let gl = null; try { gl = c.getContext('webgl2') ? 'webgl2?' : null; } catch {} return { w: c.width, h: c.height }; });
  const ff = sel => { const el = document.querySelector(sel); if (!el) return null; const cs = getComputedStyle(el); return { font: cs.fontFamily, size: cs.fontSize, lh: cs.lineHeight, weight: cs.fontWeight, ls: cs.letterSpacing, text: (el.innerText || '').trim().slice(0, 90) }; };
  const fonts = new Set(); try { document.fonts.forEach(f => fonts.add(f.family.replace(/"/g, '') + ' ' + f.weight + (f.status === 'loaded' ? '' : '(u)'))); } catch {}
  const html = document.documentElement.outerHTML;
  return {
    gsap: !!w.gsap || has(/gsap|greensock|ScrollTrigger/i), gsapVersion: w.gsap?.version || null,
    scrollTrigger: !!w.ScrollTrigger || has(/ScrollTrigger/i),
    three: !!w.THREE || !!w.__THREE__ || has(/three/i), threeRev: w.__THREE__ || null,
    lenis: !!w.lenis || !!w.Lenis || document.documentElement.classList.contains('lenis') || /lenis/.test(document.documentElement.className),
    locomotive: /has-scroll-smooth|data-scroll-container/.test(html.slice(0, 200000)),
    react: !!document.querySelector('[data-reactroot], #__next') || !!w.__NEXT_DATA__ || has(/_next\//),
    next: !!w.__NEXT_DATA__ || has(/_next\//) || !!w.next,
    nuxt: !!w.__NUXT__ || has(/_nuxt\//), astro: !!document.querySelector('astro-island') || has(/_astro\//),
    webflow: /webflow/i.test(html.slice(0, 5000)) || !!w.Webflow, framer: has(/framer/i) || /framerusercontent/.test(html.slice(0, 100000)),
    vue: !!w.__VUE__, lottie: !!w.lottie || !!w.bodymovin || !!document.querySelector('lottie-player, dotlottie-player'), rive: has(/rive/i),
    barba: !!w.barba, swup: !!w.swup, pixi: !!w.PIXI, spline: !!document.querySelector('spline-viewer') || has(/spline/i),
    canvases: canv.length, canvasSizes: canv.slice(0, 3), videos: document.querySelectorAll('video').length, svgs: document.querySelectorAll('svg').length,
    scriptHosts: [...new Set(scripts.map(s => { try { return new URL(s).host } catch { return '' } }))].slice(0, 15),
    h1: ff('h1'), h2: ff('h2'), p: ff('main p, p'), nav: ff('header a, nav a'), body: getComputedStyle(document.body).fontFamily,
    fonts: [...fonts].slice(0, 25), docHeight: document.documentElement.scrollHeight,
  };
}).catch(e => { out.errors.push('eval ' + e.message); return null; });
// mid scroll
try {
  const H = out.tech?.docHeight || 5000;
  for (let y = 0; y < H * 0.45; y += 500) { await page.mouse.wheel(0, 500); await page.waitForTimeout(140); }
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${SS}/${slug}-scroll.png` });
  for (let y = 0; y < H * 0.3; y += 500) { await page.mouse.wheel(0, 500); await page.waitForTimeout(140); }
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${SS}/${slug}-scroll2.png` });
} catch (e) { out.errors.push('scroll ' + e.message); }
await ctx.close();
if (mobile === '1') {
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' });
  const p2 = await m.newPage();
  await go(p2);
  await p2.screenshot({ path: `${SS}/${slug}-mobile.png` }).catch(e => out.errors.push(e.message));
  await m.close();
}
await browser.close();
fs.writeFileSync(`${DATA}/${slug}.json`, JSON.stringify(out, null, 2));
console.log('done', slug, out.errors.join(' | '));
