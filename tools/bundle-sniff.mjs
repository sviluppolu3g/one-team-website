// Rileva librerie dentro i bundle JS (firme testuali). node tools/bundle-sniff.mjs slug url
import { chromium } from 'playwright-core'; import fs from 'node:fs';
const [, , slug, url] = process.argv;
const sig = { gsap: /gsap|GreenSock/, ScrollTrigger: /ScrollTrigger/, SplitText: /SplitText/, Lenis: /lenis/i, three: /WebGLRenderer|three\.module|REVISION\s*=\s*"1\d\d"/, ogl: /\bogl\b|new Renderer\(\{.*dpr/, GLSL: /gl_FragColor|precision (high|medium)p float/, barba: /barba/i, swup: /swup/i, taxi: /@unseenco\/taxi|taxi\.js/i, lottie: /bodymovin|lottie/i, rive: /@rive-app|rive\.wasm/, motion: /framer-motion|motion\/react/, locomotive: /locomotive-scroll/, pixi: /PIXI\./, spline: /@splinetool/, swiper: /swiper/i, webgpu: /navigator\.gpu/ };
const found = {}; let bytes = 0;
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on('response', async r => { try { const ct = r.headers()['content-type'] || ''; if (!/javascript|ecmascript/.test(ct) && !/\.m?js(\?|$)/.test(r.url())) return; const t = await r.text(); bytes += t.length; for (const [k, re] of Object.entries(sig)) if (re.test(t)) found[k] = true; } catch {} });
try { await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 }); } catch {}
try { await p.waitForLoadState('networkidle', { timeout: 12000 }); } catch {}
await p.waitForTimeout(3000);
const inline = await p.evaluate(() => [...document.scripts].filter(s => !s.src).map(s => s.textContent).join('\n'));
for (const [k, re] of Object.entries(sig)) if (re.test(inline)) found[k] = true;
const res = { slug, url, jsKB: Math.round(bytes / 1024), libs: Object.keys(found) };
fs.writeFileSync(`research/data/${slug}.bundle.json`, JSON.stringify(res)); console.log(JSON.stringify(res));
await b.close();
