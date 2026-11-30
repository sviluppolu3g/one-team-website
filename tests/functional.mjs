// Test funzionali end-to-end (Playwright + Chrome di sistema) sul sito compilato.
// Uso: node tests/functional.mjs [baseUrl]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:4500';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
const test = async (name, fn, viewport = { width: 1440, height: 900 }) => {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  try { const detail = await fn(page); if (errors.length) throw new Error('JS: ' + errors[0]); results.push({ name, ok: true, detail }); }
  catch (e) { results.push({ name, ok: false, detail: e.message }); }
  await ctx.close();
};
const expect = (c, m) => { if (!c) throw new Error(m); };

await test('Ricerca: sinonimo "manutenzione" trova il servizio CMMS/EAM', async (p) => {
  await p.goto(base + '/'); await p.keyboard.press('/');
  await p.fill('[data-search-input]', 'manutenzione impianti'); await p.waitForTimeout(400);
  const hits = await p.$$eval('.search-hit', (a) => a.map((x) => x.getAttribute('href')));
  expect(hits.some((h) => h.includes('cmms-eam')), 'CMMS non trovato: ' + hits.slice(0, 5));
  return `${hits.length} risultati, primo ${hits[0]}`;
});
await test('Ricerca: acronimo "PDM" e stato senza risultati', async (p) => {
  await p.goto(base + '/servizi'); await p.click('.hdr-search');
  await p.fill('[data-search-input]', 'PDM'); await p.waitForTimeout(400);
  const first = await p.$eval('.search-hit', (a) => a.getAttribute('href'));
  expect(first.includes('pdm'), 'primo risultato ' + first);
  await p.fill('[data-search-input]', 'xqzwv'); await p.waitForTimeout(400);
  expect(await p.isVisible('.search-empty'), 'stato vuoto assente');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  expect(await p.isHidden('[data-search]'), 'overlay non chiuso con Esc');
  return 'ok';
});
await test('Mega menu Servizi: hover apre, cambio macroarea aggiorna il pannello', async (p) => {
  await p.goto(base + '/'); await p.hover('[data-trigger="0"]'); await p.waitForTimeout(400);
  expect(await p.isVisible('#mega-0'), 'pannello non aperto');
  await p.hover('[data-area="1"]'); await p.waitForTimeout(250);
  const head = await p.$eval('[data-sub="1"] .mega-sub-head', (e) => e.textContent.trim());
  expect(await p.isVisible('[data-sub="1"]') && head === 'GIS', 'pannello GIS non visibile');
  await p.click('[data-sub="1"] .mega-sub-list a >> nth=0'); await p.waitForLoadState();
  expect(p.url().includes('/servizi/gis/'), 'navigazione fallita ' + p.url());
  return p.url().replace(base, '');
});
await test('Mega menu: tastiera (Tab, Freccia giù, Esc)', async (p) => {
  await p.goto(base + '/'); await p.focus('[data-trigger="1"]'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200);
  expect(await p.isVisible('#mega-1'), 'Industrie non aperto con freccia');
  const focused = await p.evaluate(() => document.activeElement?.closest('#mega-1') !== null);
  expect(focused, 'focus non nel pannello');
  await p.keyboard.press('Escape'); await p.waitForTimeout(250);
  expect(await p.isHidden('#mega-1'), 'Esc non chiude');
  expect(await p.evaluate(() => document.activeElement?.dataset.trigger === '1'), 'focus non restituito al trigger');
  return 'ok';
});
await test('Configuratore: percorso completo e contesto nel modulo contatti', async (p) => {
  await p.goto(base + '/servizi#configuratore');
  await p.check('input[name=needs][value=maintenance]'); await p.check('input[name=needs][value=connect]');
  await p.click('[data-cfg-next]'); await p.check('input[name=techs][value=erp]');
  await p.click('[data-cfg-next]'); await p.check('input[name=sector][value=chem]');
  await p.click('[data-cfg-next]'); await p.check('input[name=goal][value=implementation]');
  await p.click('[data-cfg-next]'); await p.waitForTimeout(300);
  const recs = await p.$$eval('.cfg-rec a', (a) => a.map((x) => x.getAttribute('href')));
  expect(recs.length >= 3 && recs.some((r) => r.includes('asset-management')), 'raccomandazioni: ' + recs);
  await p.click('[data-cfg-contact]'); await p.waitForLoadState(); await p.waitForTimeout(300);
  const msg = await p.inputValue('#f-msg');
  expect(msg.includes('manutenzione') && msg.includes('Servizi suggeriti'), 'contesto non riportato');
  return recs.join(' | ');
});
await test('Contatti: contesto di provenienza, validazione, nessun invio simulato', async (p) => {
  await p.goto(base + '/servizi/bim/scan-to-bim'); await p.click('.phero-ctas a.btn-primary'); await p.waitForLoadState();
  const ctx = await p.textContent('[data-context-text]');
  expect(ctx.includes('Scan to BIM'), 'contesto: ' + ctx);
  expect(await p.isChecked('input[name=area][value=BIM]'), 'area BIM non preselezionata');
  await p.click('.cform button[type=submit]'); await p.waitForTimeout(200);
  expect(await p.isVisible('#e-nome'), 'errore nome non mostrato');
  const focusedId = await p.evaluate(() => document.activeElement?.id); expect(focusedId === 'f-nome', 'focus non sul primo errore: ' + focusedId);
  await p.fill('#f-nome', 'Test'); await p.fill('#f-cognome', 'Prova'); await p.fill('#f-azienda', 'Azienda'); await p.fill('#f-email', 'non-valida');
  await p.click('.cform button[type=submit]'); expect(await p.isVisible('#e-email'), 'email non validata');
  await p.fill('#f-email', 'test@azienda.it'); await p.locator('#f-email').blur(); await p.waitForTimeout(250); await p.click('label.choice:has-text("Vorrei parlare di un progetto")'); expect(await p.isChecked('input[name=aiuto][value="Vorrei parlare di un progetto"]'), 'scelta non selezionabile'); await p.fill('#f-msg', 'Richiesta di prova per il test.'); await p.check('input[name=privacy]');
  await p.click('.cform button[type=submit]'); await p.waitForTimeout(200);
  const st = await p.textContent('[data-status]');
  expect(/non è stata inviata/.test(st), 'stato: ' + st);
  return 'contesto "' + ctx + '"';
});
await test('Menu mobile: apertura, livelli, navigazione', async (p) => {
  await p.goto(base + '/'); await p.click('[data-burger]'); await p.waitForTimeout(200);
  await p.click('[data-open-level="l-0"]'); await p.click('[data-open-level="l-0-1"]');
  const items = await p.$$eval('[data-level="l-0-1"] .mnav-row', (a) => a.length);
  expect(items >= 5, 'voci GIS ' + items);
  await p.click('[data-level="l-0-1"] .mnav-row >> nth=0'); await p.waitForLoadState();
  expect(p.url().includes('/servizi/gis/'), p.url());
  return `${items} servizi GIS`;
}, { width: 390, height: 844 });
await test('Home: tab esigenze da tastiera', async (p) => {
  await p.goto(base + '/'); await p.focus('#need-0'); await p.keyboard.press('ArrowDown');
  expect(await p.getAttribute('#need-1', 'aria-selected') === 'true' && await p.isVisible('#needp-1'), 'tab non cambiato');
  return 'ok';
});
await test('Diagramma System Integration: selezione nodo', async (p) => {
  await p.goto(base + '/'); await p.click('[data-node="erp"]'); await p.waitForTimeout(200);
  const on = await p.$$eval('.sid-edge.is-on', (e) => e.length); const st = await p.textContent('[data-si-status]');
  expect(on >= 2 && st.includes('ERP'), `archi ${on}, stato ${st}`);
  return st;
});
await test('Accesso diretto e refresh di un URL profondo', async (p) => {
  const r = await p.goto(base + '/progetti-innovazione/progetti-europei/ecofact'); await p.reload();
  expect(r.status() === 200 && (await p.textContent('h1')).includes('ECOFACT'), 'status ' + r.status());
  return 'ok';
});
await test('Filtri archivio news', async (p) => {
  await p.goto(base + '/risorse/news'); await p.click('[data-filter="GIS"]');
  const vis = await p.$$eval('[data-topic]', (a) => a.filter((x) => !x.hidden).map((x) => x.dataset.topic));
  expect(vis.length > 0 && vis.every((t) => t === 'GIS'), 'filtro: ' + vis);
  return `${vis.length} articoli GIS`;
});

await browser.close();
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/functional.json', JSON.stringify(results, null, 1));
results.forEach((r) => console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}  — ${r.detail}`));
console.log(`${results.filter((r) => r.ok).length}/${results.length} superati`);
