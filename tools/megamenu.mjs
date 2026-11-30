// Apre il mega menu di una reference e lo fotografa. node tools/megamenu.mjs slug url "Label1|Label2" [suffix=menu] [mobile=0]
import { chromium } from 'playwright-core';
const [, , slug, url, labels, suffix = 'menu', mobile = '0'] = process.argv;
const re = new RegExp('^\\s*(' + labels + ')\\s*$', 'i');
const b = await chromium.launch({ channel: 'chrome' });
const isM = mobile === '1';
const ctx = await b.newContext(isM ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' } : { viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', locale: 'en-US' });
const p = await ctx.newPage();
try { await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); } catch (e) { console.log('goto', e.message.split('\n')[0]); }
try { await p.waitForLoadState('networkidle', { timeout: 10000 }); } catch {}
await p.waitForTimeout(3000);
for (const r of [/required only/i, /reject all/i, /rifiuta/i, /decline/i, /only necessary/i, /reject/i]) { try { const x = p.getByRole('button', { name: r }).first(); if (await x.isVisible({ timeout: 300 })) { await x.click({ timeout: 1500 }); await p.waitForTimeout(600); break; } } catch {} }
await p.addStyleTag({ content: '#onetrust-consent-sdk,#truste-consent-track,#consent_blackbar,.truste_overlay,.truste_box_overlay,#CybotCookiebotDialog,[class*=cookie-banner i],[class*=CookieConsent i],[aria-label*=cookie i][role=dialog],#usercentrics-root,[class*=geolocation i]{display:none!important}' }).catch(() => {});

if (process.env.CLOSE) { for (const r of [/^(stay|rimani|resta|annulla|cancel)/i, /^(close|chiudi)$/i]) { try { const x = p.getByRole('button', { name: r }).first(); if (await x.isVisible({ timeout: 500 })) { await x.click({ timeout: 1500, force: true }); await p.waitForTimeout(800); } } catch {} } }
let el = null;
for (const loc of [p.getByRole('button', { name: re }), p.getByRole('menuitem', { name: re }), p.getByRole('link', { name: re }), p.getByText(re)]) {
  const n = await loc.count().catch(() => 0);
  for (let i = 0; i < n && !el; i++) { const c = loc.nth(i); const bb = await c.boundingBox().catch(() => null); if (bb && bb.y < 200 && await c.isVisible().catch(() => false)) el = c; }
  if (el) break;
}
if (!el) { console.log(slug, 'label not found'); await p.screenshot({ path: `research/screenshots/${slug}-${suffix}-notfound.png` }); await b.close(); process.exit(0); }
if (!isM) { await el.hover({ force: true, timeout: 5000 }).catch(e => console.log("hover", e.message.split("\n")[0])); await p.waitForTimeout(1200); }
const exp = await el.getAttribute('aria-expanded').catch(() => null);
if (isM || exp === 'false' || process.env.CLICK) { await el.click({ timeout: 3000, force: true }).catch(e => console.log('click', e.message.split('\n')[0])); await p.waitForTimeout(1400); }
if (process.env.SUB) { // apre una sottovoce (pattern a due pannelli)
  const s = p.getByText(new RegExp('^\\s*(' + process.env.SUB + ')\\s*$', 'i')).first();
  try { if (isM) await s.click({ timeout: 2000 }); else await s.hover({ timeout: 2000 }); await p.waitForTimeout(1200); } catch (e) { console.log('sub', e.message.split('\n')[0]); }
}
await p.screenshot({ path: `research/screenshots/${slug}-${suffix}.png` });
console.log('ok', slug, suffix, 'expanded=', await el.getAttribute('aria-expanded').catch(() => null));
await b.close();
