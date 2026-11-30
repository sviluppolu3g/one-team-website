// Genera research/moodboard.html (statico, autonomo, nessuna libreria esterna).
// Uso: node tools/build-moodboard.mjs
import fs from 'node:fs';

const groups = [
  { id: 'hero', title: 'Hero e motion', note: 'Un gesto visivo forte, possibilmente incorniciato su fondo chiaro. Da evitare intro e gate.', items: [
    ['lusion-hero.png', 'Lusion', 'https://lusion.co/', 'Scena WebGL contenuta in un riquadro su fondo chiaro: il 3D resta un oggetto della pagina.'],
    ['lusion-scroll2.png', 'Lusion', 'https://lusion.co/', 'Il riquadro scorre via e lascia spazio a un display tipografico enorme.'],
    ['stripe-hero.png', 'Stripe', 'https://stripe.com/', 'Un solo gesto (gradiente WebGL) su bianco; H1 peso 300 con la seconda frase in tono.'],
    ['immersive-garden-scroll.png', 'Immersive Garden', 'https://immersive-g.com/', '3D monocromo bianco su bianco e serif editoriale: sofisticazione senza neon.'],
    ['bentley-hero.png', 'Bentley Systems', 'https://www.bentley.com/', 'Parola gigante in maschera sul video; header bianco flottante.'],
    ['kindle-energy-scroll2.png', 'Kindle Energy', 'https://www.kindle-energy.com/', 'Passaggio da foto reale a render isometrico: Physical to Digital.'],
    ['3ds-hero.png', 'Dassault Systèmes', 'https://www.3ds.com/', 'Voxel che si scompongono: metafora del virtual twin (Concept C).'],
    ['active-theory-scroll.png', 'Active Theory', 'https://activetheory.net/', 'Mondo WebGL navigabile: solo ispirazione, scroll e contenuti dentro il canvas (da evitare).'],
    ['unseen-hero.png', 'Unseen Studio', 'https://unseen.co/', 'Segno proprietario animato, ma con gate "Enter" obbligatorio (anti-pattern).'],
  ]},
  { id: 'type', title: 'Tipografia e composizione editoriale', note: 'Grotesk leggero con tracking negativo, mono per i dati, asimmetria su 12 colonne.', items: [
    ['locomotive-scroll.png', 'Locomotive', 'https://locomotive.ca/en', 'Lead paragraph in scala display, liste di link con filetti, composizione asimmetrica.'],
    ['locomotive-hero.png', 'Locomotive', 'https://locomotive.ca/en', 'Blocco a colore pieno alternato alle pagine bianche.'],
    ['arup-hero.png', 'Arup', 'https://www.arup.com/', 'Serif Spectral 68/75 px, tracking −4,76: tono umano per l’ingegneria.'],
    ['linear-hero.png', 'Linear', 'https://linear.app/', 'Inter 64/64 peso 510: titoli compatti come blocchi, prodotto reale come visual.'],
    ['ibm-hero.png', 'IBM', 'https://www.ibm.com/', 'Plex Sans peso 300 in blu, spigoli vivi, nessuna ombra.'],
    ['atalanta-hero.png', 'Atalanta', 'https://www.atalanta.tech/', 'Griglia a colonne visibile, evidenziazione per tono nel titolo.'],
    ['waabi-scroll2.png', 'Waabi', 'https://waabi.ai/', 'Display con interlinea < 1, news con data in mono.'],
    ['palantir-scroll.png', 'Palantir', 'https://www.palantir.com/', 'Indice tipografico numerato dei prodotti: alternativa alle card.'],
    ['studio-freight-hero.png', 'Studio Freight', 'https://studiofreight.com/', 'Griglia modulare con vuoti calcolati, mono per la navigazione.'],
    ['obys-scroll2.png', 'Obys', 'https://obys.agency/', 'Parentesi di inquadratura come mirino: segno riutilizzabile (crop mark).'],
  ]},
  { id: 'nav', title: 'Navigazione e mega menu', note: 'Pattern consigliato: due pannelli (macroaree a sinistra, servizi con descrizione a destra), prima voce già aperta.', items: [
    ['ibm-menu.png', 'IBM', 'https://www.ibm.com/', 'Due pannelli: categorie a sinistra, prodotti con descrizione su 3 colonne, "Explore all".'],
    ['mapbox-menu-sub.png', 'Mapbox', 'https://www.mapbox.com/', 'Due pannelli chiari e compatti; il pannello destro cambia in hover.'],
    ['siemens-menu-sub.png', 'Siemens', 'https://www.siemens.com/', 'Due pannelli su blu notte; righe nome | descrizione separate da filetti.'],
    ['siemens-menu.png', 'Siemens', 'https://www.siemens.com/', 'Da evitare: pannello destro vuoto finché non si sceglie una categoria.'],
    ['stripe-menu.png', 'Stripe', 'https://stripe.com/', 'Colonne per categoria, ogni voce con descrizione di una riga, card evento.'],
    ['autodesk-menu.png', 'Autodesk', 'https://www.autodesk.com/', 'Settore → collezione → top products, più colonna di servizi trasversali.'],
    ['bentley-menu.png', 'Bentley Systems', 'https://www.bentley.com/', 'Featured products e "Expand what you can do", con ricerca dentro il menu.'],
    ['hexagon-menu-sub.png', 'Hexagon', 'https://hexagon.com/', 'Tre pannelli con card editoriale; overlay a tutta altezza (pesante).'],
    ['3ds-menu.png', 'Dassault Systèmes', 'https://www.3ds.com/', 'Menu solo tipografico, prodotto con claim di una riga.'],
    ['esri-menu.png', 'Esri', 'https://www.esri.com/en-us/home', 'Navigare per capacità (Capabilities), non solo per prodotto.'],
    ['linear-menu.png', 'Linear', 'https://linear.app/', 'Pannello compatto: titolo e descrizione, link secondari a lato.'],
    ['arup-services-finder.png', 'Arup', 'https://www.arup.com/', 'Finder dei servizi: ricerca e filtri incrociati servizi × mercati.'],
    ['stripe-mobile-menu.png', 'Stripe (mobile)', 'https://stripe.com/', 'Drill-down con chevron, CTA fisse in basso.', 'm'],
    ['siemens-mobile-menu.png', 'Siemens (mobile)', 'https://www.siemens.com/', 'Drill-down su fondo blu notte.', 'm'],
    ['ibm-mobile-menu.png', 'IBM (mobile)', 'https://www.ibm.com/', 'Lista a livelli con chevron.', 'm'],
    ['esri-mobile-menu.png', 'Esri (mobile)', 'https://www.esri.com/en-us/home', 'Cinque voci, Sign In in fondo.', 'm'],
  ]},
  { id: 'data', title: 'Visualizzazione di dati e sistemi', note: 'Tratto tecnico su fondo chiaro, dati reali, wireframe e layer: il linguaggio di GIS, BIM e System Integration.', items: [
    ['eclipse-space-scroll.png', 'Eclipse Space', 'https://www.eclipse.space/', 'Disegno tecnico a linea (globo e orbite) su bianco: linguaggio CAD luminoso.'],
    ['mapbox-scroll2.png', 'Mapbox', 'https://www.mapbox.com/', 'Città isometrica a wireframe con pin: vicina alla motion GIS e BIM.'],
    ['mapbox-scroll.png', 'Mapbox', 'https://www.mapbox.com/', 'Mappe reali e UI di prodotto come prova tecnologica.'],
    ['cesium-scroll.png', 'Cesium', 'https://cesium.com/', '3D Tiles autentici (città, terreni) come argomento.'],
    ['esri-hero.png', 'Esri', 'https://www.esri.com/en-us/home', 'Città 3D con heatmap: contenuto giusto, palette viola da evitare.'],
    ['kindle-energy-scroll.png', 'Kindle Energy', 'https://www.kindle-energy.com/', 'Capitoli del ciclo di vita come navigazione e indicatore segmentato: Asset Lifecycle.'],
    ['hexagon-scroll2.png', 'Hexagon', 'https://hexagon.com/', 'Sezione blu con barre di avanzamento e citazione.'],
    ['stripe-scroll.png', 'Stripe', 'https://stripe.com/', 'Card dei casi di successo con logo e gradiente.'],
    ['linear-scroll2.png', 'Linear', 'https://linear.app/', 'Changelog come timeline orizzontale con nodi e date.'],
  ]},
  { id: 'product', title: 'Pagine prodotto e servizio', note: 'Storytelling a capitoli, sotto-navigazione sticky, fasce e mosaici invece di card identiche.', items: [
    ['apple-macbook-pro-proled-hero.png', 'Apple MacBook Pro', 'https://www.apple.com/macbook-pro/proled-xdr-display/', 'Eyebrow più titolo display, un’idea per schermata.'],
    ['apple-macbook-pro-proled-scroll.png', 'Apple MacBook Pro', 'https://www.apple.com/macbook-pro/proled-xdr-display/', 'Sotto-navigazione locale sticky (Overview, Tech Specs, Compare, Buy).'],
    ['apple-macbook-pro-hero.png', 'Apple MacBook Pro (scelta modello)', 'https://www.apple.com/macbook-pro/', 'Pagina di scelta tra due modelli: confronto chiaro.'],
    ['anduril-scroll.png', 'Anduril', 'https://www.anduril.com/', 'Prodotti come fasce orizzontali a tutta larghezza.'],
    ['foster-partners-scroll.png', 'Foster + Partners', 'https://www.fosterandpartners.com/', 'Mosaico asimmetrico delle discipline: modello per le 6 industrie.'],
    ['waabi-scroll.png', 'Waabi', 'https://waabi.ai/', 'La piattaforma spiegata in tre tile verticali.'],
    ['siemens-scroll.png', 'Siemens', 'https://www.siemens.com/', 'Card fotografiche con overlay e categoria in maiuscoletto.'],
    ['ibm-scroll.png', 'IBM', 'https://www.ibm.com/', 'Tile a spigolo vivo con pittogramma e freccia.'],
    ['autodesk-scroll.png', 'Autodesk', 'https://www.autodesk.com/', 'Casi cliente con loghi in pill, citazione e CTA.'],
    ['bentley-scroll.png', 'Bentley Systems', 'https://www.bentley.com/', 'Settori fotografici con descrizione (in carosello: da evitare).'],
    ['palantir-scroll2.png', 'Palantir', 'https://www.palantir.com/', 'CTA rettangolari grandi a fine pagina, footer denso di settori.'],
    ['arup-scroll2.png', 'Arup', 'https://www.arup.com/', 'Footer a colore pieno: modello per la CTA finale in blu.'],
  ]},
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const missing = [];
const section = g => `
<section id="${g.id}" aria-labelledby="h-${g.id}">
  <header class="sec-head"><h2 id="h-${g.id}">${esc(g.title)}</h2><p>${esc(g.note)}</p><span class="count">${g.items.length} schede</span></header>
  <div class="grid">
${g.items.map(([f, name, url, cap, m]) => { if (!fs.existsSync('research/screenshots/' + f)) missing.push(f); return `    <figure class="card${m ? ' mobile' : ''}">
      <a class="shot" href="./screenshots/${f}" target="_blank" rel="noopener"><img src="./screenshots/${f}" alt="${esc(name)}: ${esc(cap)}" loading="lazy" decoding="async"></a>
      <figcaption><span class="name">${esc(name)}</span><span class="cap">${esc(cap)}</span><a class="src" href="${url}" target="_blank" rel="noopener noreferrer">${esc(url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))} ↗</a></figcaption>
    </figure>`; }).join('\n')}
  </div>
</section>`;

const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moodboard One Team</title>
<meta name="description" content="Moodboard della creative research per il sito One Team (LU3G): screenshot di studio raggruppati per tema.">
<style>
:root{--bg:#ffffff;--panel:#f5f7fa;--ice:#eaf2fc;--ink:#152334;--muted:#4a5a70;--line:#d9e1ec;--blue:#005bc4;--navy:#071b38;--mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;--sans:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#071b38;--panel:#0c2448;--ice:#103c80;--ink:#eaf2fc;--muted:#a9bad3;--line:#1d3a66;--blue:#79b0f7}}
:root[data-theme="dark"]{--bg:#071b38;--panel:#0c2448;--ice:#103c80;--ink:#eaf2fc;--muted:#a9bad3;--line:#1d3a66;--blue:#79b0f7}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 var(--sans)}
.wrap{max-width:1440px;margin:0 auto;padding:0 clamp(16px,4vw,56px)}
.top{border-bottom:1px solid var(--line);padding:clamp(32px,6vw,72px) 0 28px}
.eyebrow{font:500 12px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 18px}
h1{font-size:clamp(2rem,1.2rem + 3vw,3.5rem);line-height:1.04;letter-spacing:-.03em;font-weight:500;margin:0;max-width:18ch}
.lead{max-width:62ch;color:var(--muted);font-size:clamp(1rem,.95rem + .3vw,1.15rem);margin:18px 0 0}
nav.toc{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
nav.toc ol{list-style:none;display:flex;gap:4px 22px;flex-wrap:wrap;margin:0;padding:12px 0;counter-reset:t}
nav.toc li{counter-increment:t;white-space:nowrap}
@media (max-width:700px){nav.toc ol{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
section{scroll-margin-top:52px}
nav.toc a{color:var(--ink);text-decoration:none;font-size:14px}
nav.toc a::before{content:"0" counter(t) " ";font:12px var(--mono);color:var(--blue)}
nav.toc a:hover,nav.toc a:focus-visible{color:var(--blue)}
section{padding:clamp(40px,6vw,80px) 0 8px;border-bottom:1px solid var(--line)}
.sec-head{display:grid;grid-template-columns:repeat(12,1fr);gap:8px 24px;align-items:end;margin-bottom:28px}
.sec-head h2{grid-column:span 5;font-size:clamp(1.5rem,1.1rem + 1.4vw,2.25rem);line-height:1.1;letter-spacing:-.02em;font-weight:500;margin:0}
.sec-head p{grid-column:6 / span 5;margin:0;color:var(--muted)}
.sec-head .count{grid-column:11 / span 2;text-align:right;font:12px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
@media (max-width:800px){.sec-head h2,.sec-head p,.sec-head .count{grid-column:1 / -1;text-align:left}}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:28px 24px;padding-bottom:48px}
.card{margin:0;display:flex;flex-direction:column;gap:10px}
.card.mobile .shot{aspect-ratio:auto;max-width:220px}
.card.mobile .shot img{height:auto;aspect-ratio:390/844;object-fit:cover}
.shot{display:block;border:1px solid var(--line);background:var(--panel);aspect-ratio:16/10;overflow:hidden}
.shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.shot:hover img,.shot:focus-visible img{transform:scale(1.02)}
@media (prefers-reduced-motion:reduce){.shot img{transition:none}}
.shot:focus-visible,.src:focus-visible,nav.toc a:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
figcaption{display:flex;flex-direction:column;gap:3px}
.name{font-weight:600;font-size:15px}
.cap{color:var(--muted);font-size:14px;line-height:1.45}
.src{font:12px var(--mono);color:var(--blue);text-decoration:none;word-break:break-all}
.src:hover{text-decoration:underline}
footer{padding:40px 0 64px;color:var(--muted);font-size:14px}
footer code{font-family:var(--mono);font-size:13px}
</style>
</head>
<body>
<header class="top"><div class="wrap">
  <p class="eyebrow">One Team · LU3G · Creative research · 27.11.2026</p>
  <h1>Moodboard delle reference</h1>
  <p class="lead">Screenshot di studio raccolti con Playwright su 28 siti (studi creativi, enterprise tech, engineering, GIS, energia, spazio, architettura). Clicca un’immagine per vederla a piena risoluzione. L’analisi completa è in <code>CREATIVE-RESEARCH.md</code>. Tutte le immagini appartengono ai rispettivi proprietari e sono usate solo come riferimento interno.</p>
</div></header>
<nav class="toc" aria-label="Temi"><div class="wrap"><ol>${groups.map(g => `<li><a href="#${g.id}">${esc(g.title)}</a></li>`).join('')}</ol></div></nav>
<main class="wrap">
${groups.map(section).join('\n')}
</main>
<footer class="wrap">Non accessibili: awwwards.com (403), cssdesignawards.com (502), pagine di dettaglio di land-book (challenge), zettajoule.com (timeout), resn.com (DNS, usato resn.co.nz). Script: <code>tools/analyze.mjs</code>, <code>tools/megamenu.mjs</code>, <code>tools/build-moodboard.mjs</code>.</footer>
</body>
</html>
`;
fs.writeFileSync('research/moodboard.html', html);
console.log('moodboard ok', groups.reduce((n, g) => n + g.items.length, 0), 'schede', missing.length ? 'MANCANTI: ' + missing.join(', ') : '');
