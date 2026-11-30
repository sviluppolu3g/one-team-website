# Documentazione tecnica — Nuovo sito One Team

[← Torna al README](README.md) · Codice completo: [03-codice-sorgente.md](03-codice-sorgente.md)

## Indice

1. [Stack e ambiente](#1-stack-e-ambiente)
2. [Struttura del progetto](#2-struttura-del-progetto)
3. [Pipeline dei contenuti (PDF → pagine)](#3-pipeline-dei-contenuti-pdf--pagine)
4. [Architettura del sito](#4-architettura-del-sito)
5. [Design system e motion](#5-design-system-e-motion)
6. [Comandi](#6-comandi)
7. [Errori, debugging e soluzioni](#7-errori-debugging-e-soluzioni)
8. [Versioni intermedie e definitive (revisione layout Home)](#8-versioni-intermedie-e-definitive-revisione-layout-home)
9. [Sicurezza, prestazioni, manutenibilità](#9-sicurezza-prestazioni-manutenibilità)

---

## 1. Stack e ambiente

| Elemento | Valore |
|---|---|
| Sistema | macOS (Darwin 27.2, Apple Silicon arm64) |
| Node | **v26.13.1 portatile ufficiale** in `~/.local/node` (checksum SHA-256 verificato con `SHASUMS256.txt`); serve `export PATH=~/.local/node/bin:$PATH` in ogni comando |
| git / Python | **Assenti** (mancano gli Apple Command Line Tools; installarli richiede l'utente) |
| Framework | **Astro 7.4** statico, `build.format: 'directory'`, `trailingSlash: 'never'`, `site: https://www.oneteam.it` |
| Linguaggi | TypeScript (lib e motion), Astro components, CSS puro con custom properties |
| JS client | Isole vanilla: header/mega menu, ricerca, configuratore, form, diagramma SI, scene Canvas, Home |
| Dipendenze | `astro`, `gsap` (installato, non usato), dev: `playwright-core`, `typescript` |
| Strumenti (tools/) | `pdfjs-dist`, `sharp`, `lighthouse` in `tools/node_modules` |
| Browser per test | Google Chrome di sistema tramite `playwright-core` (`channel: 'chrome'`) |

`package.json`:

```json
{
  "scripts": {
    "content": "node tools/parse-content.mjs",
    "dev": "astro dev --port 4321",
    "build": "astro build",
    "preview": "astro preview --port 4321"
  },
  "dependencies": { "astro": "^7.4.13", "gsap": "^3.15.1" },
  "devDependencies": { "playwright-core": "^1.65.1", "typescript": "^7.0.2" }
}
```

`astro.config.mjs` (versione definitiva, con l'esclusione delle cartelle pesanti dal watcher, aggiunta nel turno 11):

```js
export default defineConfig({
  site: 'https://www.oneteam.it',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
  vite: {
    server: {
      fs: { allow: ['.'] },
      watch: { ignored: ['**/dist/**', '**/dist-prod/**', '**/research/**', '**/reports/**', '**/tools/**',
        '**/prototypes/**', '**/materials/**', '**/docs/**', '**/tests/**', '**/public/assets/**'] },
    },
  },
});
```

Variabili d'ambiente pubbliche: `PUBLIC_STAGING` (se `true`: `noindex`, `robots.txt` con `Disallow: /`) e
`PUBLIC_FORM_ENDPOINT` (destinazione del form contatti; se assente il form **non simula** l'invio e lo dichiara).

## 2. Struttura del progetto

```text
one-team-website/
├── PROJECT-BRIEF.md, CLAUDE.md, PRODUCT.md, DESIGN.md, MOTION-SYSTEM.md, PROJECT-STATUS.md, README.md
├── CONTENT-INVENTORY.md, CONTENT-VALIDATION.md, ASSET-INVENTORY.md, CREATIVE-RESEARCH.md, SKILLS-SETUP.md
├── QA-REPORT.md, SEO-REPORT.md, PERFORMANCE-REPORT.md, FINAL-REVIEW.md
├── SITEMAP.json, INTERNAL-LINKING.json, REDIRECT-MAPPING.csv
├── materials/            PDF sorgente dei testi
├── content/              pages.json (testi dal PDF), assets.json (mappa asset), news/eventi/case study/lavora con noi
├── public/               fonts/ (Mona Sans), assets/ (216 asset autentici + partners/marquee ritagliati)
├── src/
│   ├── layouts/Base.astro          <head>, SEO, JSON-LD, header, footer
│   ├── pages/                      index.astro (Home), [...slug].astro (99 pagine), design-system, sitemap, robots, search-index
│   ├── templates/Interior.astro    pagina interna: hero + sezioni composte
│   ├── components/                 Header, Footer, PageHero, Section, Needs, Flow, SiDiagram, ContactForm, SearchOverlay, …
│   ├── lib/                        content.ts, compose.ts, configurator.ts, search-core.ts, matrix.ts, visuals.ts
│   ├── motion/                     engine.ts, scenes/*.ts, home.ts, header.ts, search.ts, configurator.ts, contact-form.ts, …
│   └── styles/                     tokens.css, base.css, components.css, sections.css, home.css
├── tools/                estrazione PDF, parsing, link, inventario, validazione, QA browser, screenshot, export
├── tests/functional.mjs  11 test funzionali Playwright
├── prototypes/           3 prototipi hero (concept A/B/C)
├── research/             pdf/ (estrazione), screenshots/ (ricerca), moodboard.html
├── reports/              screenshot di revisione, report Lighthouse
└── docs/conversazione/   questo archivio
```

## 3. Pipeline dei contenuti (PDF → pagine)

1. **Estrazione**:
   - `node tools/extract-pdf.mjs materials/One-Team-Testi-del-sito-unificati.pdf research/pdf`;
   - usa pdfjs-dist e conserva testo, posizione e dimensione del font per ogni riga;
   - output `research/pdf/pages.json`.
2. **Parsing**: `node tools/parse-content.mjs` riconosce:
   - i marcatori del PDF: `(h1)`, `(h2)`, `(h3)`, `(bottone)`, elenchi puntati, componenti;
   - i percorsi dell'alberatura.
   - Produce `content/pages.json` (100 pagine; blocchi `h1/h2/h3/p/list/button/component`) e `SITEMAP.json`.
   - I marcatori non compaiono mai nel sito.
   - Regole speciali: titoli su due righe uniti; voci di elenco separate; liste con descrizione mista (`i.desc ?? []`).
3. **Collegamenti**: `node tools/build-links.mjs` risolve i 464 bottoni verso le route → `INTERNAL-LINKING.json`.
4. **Inventario**: `node tools/inventory.mjs` → `CONTENT-INVENTORY.md`.
5. **Validazione**: `node tools/validate-content.mjs` confronta ogni testo del PDF con l'HTML della build → `CONTENT-VALIDATION.md` (ultimo esito: 2297/2297).

Regola vincolante: **i testi vivono solo in `content/pages.json`**; i componenti non contengono testi propri (tranne etichette d'interfaccia come "Cerca", "Menu").

## 4. Architettura del sito

- **Routing**: `src/pages/[...slug].astro` genera una pagina statica per ogni voce di `pages.json`, tranne la Home, che ha un layout dedicato in `index.astro`.
- **Composer delle sezioni** (`src/lib/compose.ts`): per ogni sezione H2 sceglie un layout in base alla forma del contenuto:
  - `statement`, `editorial`, `index`, `steps`, `pairs`, `facts`, `locations`, `list-feature`, `links`, `component`;
  - così 99 pagine sono diverse fra loro senza template a card identiche.
- **Visual** (`src/lib/visuals.ts`): associa route → asset o scena Canvas. Dal turno 26 `/industrie/architettura-e-costruzioni` → `service.bim.cde`.
- **Header**: mega menu a due pannelli (macroaree → servizi) e drawer mobile; header compatto allo scroll.
- **Ricerca** (`lib/search-core.ts`, `motion/search.ts`):
  - indice statico `/search-index.json`;
  - normalizzazione degli accenti e sinonimi (es. "BIM" ↔ "Building Information Modeling");
  - overlay da tastiera (`/` o Ctrl/Cmd+K).
- **Configuratore** (`lib/configurator.ts`): 4 passi (industria → esigenza → ambito → risultato) con matrice `lib/matrix.ts` derivata dai testi; risultato con link alle pagine.
- **Form contatti** (`ContactForm.astro`, `motion/contact-form.ts`):
  - area precompilata dal parametro `?p=<route>`;
  - validazione per campo con spazio riservato agli errori;
  - nessun invio simulato.
- **Diagramma System Integration** (`SiDiagram.astro`, `motion/si-diagram.ts`): nodi interattivi da tastiera e mouse.
- **SEO**:
  - title completo dal PDF, meta description dal primo paragrafo, canonical, Open Graph;
  - JSON-LD Organization/WebSite/BreadcrumbList;
  - `sitemap.xml.ts`, `robots.txt.ts`.
- **Home** (`src/pages/index.astro` + `src/styles/home.css` + `src/motion/home.ts`), sezioni in ordine:
  1. hero con scena Canvas e banda servizi a marquee;
  2. "Trasformiamo competenze…" con linea di scroll;
  3. Servizi per la digitalizzazione (indice con anteprima);
  4. "La soluzione parte dai processi" (carosello);
  5. Competenze verticali (mosaico industrie);
  6. System Integration (diagramma + intro + indice layout C);
  7. Tecnologie e prodotti (fascia loghi + 3 schede);
  8. Progetti di ricerca (testo + globo Canvas);
  9. Case study;
  10. Partner (marquee loghi);
  11. News ed eventi (filtri);
  12. chiusura CTA.

## 5. Design system e motion

- **Token** in `src/styles/tokens.css` (tutti i valori passano da qui). Valori definitivi principali:

| Token | Valore |
|---|---|
| `--navy-900` | `#041e42` (navy del logo) |
| `--blue-600` / `--blue-400` / `--blue-100` | `#005bc4` / `#368ef5` / `#eaf2fc` |
| `--ink` | `#152334` |
| `--fs-body` | `1rem` (16 px) — era 17, poi 13, poi 14 |
| `--fs-lead` | `clamp(1.0625rem, 1rem + 0.2vw, 1.125rem)` (17→18 px) — era fino a 22 px |
| `--fs-display` | `clamp(2.6rem, 1.4rem + 5.4vw, 6rem)` (H1 Home; nella Home sovrascritto a ~84 px, poi 80) |
| `--container` | `1440px` |
| Raggi | 2 / 4 / 8 px |
| Easing | expo-out `cubic-bezier(0.16, 1, 0.3, 1)` |

- **Titolo di sezione della Home** (regola comune, definitiva):
  ```css
  font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); /* 80 px a 1440 */
  line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580;
  ```
- **Font**:
  - Mona Sans variabile (larghezza 75–125 %, peso 200–900), woff2 latin e latin-ext self-hosted;
  - Mona Sans Mono solo per dati e codici.
- **Motore Canvas** (`src/motion/engine.ts`):
  - `Stage` con proiezione prospettica 3D → 2D, `line`, `lineT` (tracciamento progressivo), `dot`, `ring`;
  - `flush()` raggruppa le linee per stile, riducendo le chiamate di disegno;
  - `run()` anima per una durata e poi **si ferma a riposo** (niente loop infinito);
  - rispetta `prefers-reduced-motion` (fotogramma finale statico);
  - pausa fuori viewport.
- **Scene** (`src/motion/scenes/`): `hero`, `bim`, `gis`, `manufacturing`, `asset`, `integration`, `it`, `training`, `certification`, `research`.
  - `research` (turno 36) è il globo di 84 nodi su spirale di Fibonacci, archi ai 3 vicini, meridiani come nel logo, 5 hub con impulsi; durata 14 s.
- **Marquee** (hero e partner):
  - due liste identiche (la seconda `aria-hidden`), `@keyframes marquee { to { transform: translateX(-100%); } }`;
  - pausa su hover/focus e fuori viewport;
  - fermo con reduced motion.
- **Carosello processi**: `[data-carousel]` con track a scorrimento nativo; frecce, contatore, tastiera, drag col mouse, swipe touch; si estende fino al bordo destro dello schermo con
  `margin-right: calc(-1 * var(--gutter) - max(0px, (100vw - var(--container)) / 2))`.

Documenti di riferimento: [DESIGN.md](assets/progetto/DESIGN.md), [MOTION-SYSTEM.md](assets/progetto/MOTION-SYSTEM.md), [PRODUCT.md](assets/progetto/PRODUCT.md).

## 6. Comandi

```bash
export PATH=~/.local/node/bin:$PATH
```

```bash
cd ~/Documents/one-team-website && npm install
```

```bash
ASTRO_TELEMETRY_DISABLED=1 npx astro dev --port 4321
```

```bash
npx astro dev stop
```

```bash
npm run build
```

```bash
node tools/validate-content.mjs && node tools/qa-browser.mjs && node tests/functional.mjs
```

```bash
node tools/export-conversation.mjs <transcript.jsonl> docs/conversazione && node tools/export-source.mjs
```

Note:
- In Astro 7 `astro dev` parte come processo separato (daemon): si ferma con `npx astro dev stop`.
- Va riavviato dopo aver modificato `content/assets.json`, che viene letto al caricamento del modulo.
- Il pannello d'anteprima dell'app non usa la `.claude/launch.json` del progetto (vedi §7): si naviga a mano su `http://localhost:4321`.
- Rigenerare i contenuti dal PDF: `node tools/parse-content.mjs`, poi `node tools/build-links.mjs`.
- Loghi partner ritagliati: `node tools/trim-logos.mjs`.

## 7. Errori, debugging e soluzioni

| # | Sintomo | Causa | Soluzione |
|---|---|---|---|
| 1 | `node: command not found` | Node non installato, Homebrew assente | Node portatile ufficiale in `~/.local/node`, checksum verificato |
| 2 | `xcrun: error: invalid active developer path` su git e python3 | Command Line Tools mancanti | Documentato come impedimento; nessun aggiramento |
| 3 | Read sul PDF fallisce | poppler non installato | `tools/extract-pdf.mjs` con pdfjs-dist |
| 4 | Titoli H1/H2 spezzati e bullet uniti | Ritorni a capo del PDF | Regole di continuazione nel parser |
| 5 | Build: `Cannot read properties of undefined (reading 'map')` | Liste con descrizione solo su alcune voci | `(i.desc ?? [])` |
| 6 | Immagini presenti in dev ma assenti in build | Percorsi risolti relativi al bundle | `process.cwd()` in `content.ts` e `Img.astro` |
| 7 | Voci del configuratore duplicate | Le regole `display` dei componenti annullavano `[hidden]` | `[hidden] { display: none !important }` globale |
| 8 | Contrasto insufficiente (axe) | Testo muted su `surface-deep` | Classe `surface-dark` con colori chiari dedicati |
| 9 | Detector Impeccable: decorazioni a righe e griglia | Tacche e griglie decorative | Rimosse |
| 10 | Lighthouse mobile Home: TBT 470 ms | Migliaia di `stroke()` nella hero + avvio immediato | Linee raggruppate (`flush`) e avvio dopo `load`/idle → TBT 0, Performance 98 |
| 11 | CLS nel form | Messaggi d'errore inseriti dinamicamente | Spazio riservato |
| 12 | Area del form non preselezionata | Mancava il contesto | `&p=<route>` nei link al contatto |
| 13 | Dopo lo spostamento, l'anteprima mostrava modifiche non applicate | `preview_start` usa la `launch.json` della vecchia cartella temporanea | Server avviato via Bash da Documenti |
| 14 | `astro dev` non risponde entro 30 s in Documenti | Il watcher sorvegliava migliaia di screenshot e la build | `vite.server.watch.ignored` |
| 15 | Banda marquee dell'hero larga come il contenuto (overflow) | `min-width: auto` degli elementi della griglia | `min-width: 0; width: 100%` |
| 16 | Carosello tagliato al container su schermi > 1440 | Margine negativo pari solo al gutter | Margine che include `(100vw - container) / 2` |
| 17 | Loghi ritagliati non visibili | Server con `assets.json` in cache | Riavvio del server |

## 8. Versioni intermedie e definitive (revisione layout Home)

Il codice **definitivo** è in [03-codice-sorgente.md](03-codice-sorgente.md). Le versioni intermedie sono ricostruibili dai
blocchi "Testo sostituito / Nuovo testo" di ogni modifica nella [cronologia parte 3](01-cronologia-parte-03.md).

| Turno | Elemento | Prima | Dopo (definitivo se non superato) |
|---|---|---|---|
| 10–11, 18 | `--fs-body` | 17 px (`clamp`) | 13 → 14 → **16 px** |
| 13 | `--fs-lead` | fino a 22 px | **17–18 px** |
| 15 | Intro hero | un paragrafo | **due paragrafi** |
| 15–16 | Banda servizi hero | griglia di 8 caselle | caselle uguali centrate → **marquee in loop** |
| 16–17 | Linea "Trasformiamo" | statica | **legata allo scroll**, dall'inizio del titolo |
| 17–18 | H1 hero | 96 px | 84 → **80 px** |
| 18 | Linee grigie banda | solo sopra | **sopra e sotto** |
| 18–19 | Titolo Servizi | ~48 px | 60 → **80 px**; colonne **13fr/12fr**; grafiche senza fondo bianco |
| 20 | Colonna dx processi | distante | troppo vicina → **intermedia** |
| 21–22 | Esigenze | tablist con pannello navy | **carosello di 7 card navy** fino al bordo dello schermo |
| 23–25 | Competenze verticali | 300 px di spazio sopra, titolo piccolo | **160 px**, titolo 80 px, testo sotto, **mosaico più grande** |
| 26 | Immagine Architettura | immagine generica | **`service.bim.cde`** |
| 27–30 | System Integration | testo a destra | titolo **60 px**, intro e bottone a sx, **indice layout C** |
| 31–33 | Tecnologie e prodotti | card in griglia | **fascia loghi + 3 schede**, senza righe |
| 34–37 | Ricerca | testo + 2 schede progetto | titolo 80 px, **schede rimosse**, **globo Canvas** |
| 38 | Case study | testo a destra | testo e bottone **a sx**, card centrate |
| 39–41 | Partner | griglia di loghi su fondo scuro | **marquee** su **fondo bianco**, senza contorni, loghi **ritagliati ~52 px** |
| 42 | News | titolo + testo a destra + bottone | testo **sotto il titolo a sx**, filtri mantenuti, **bottone rimosso** |

## 9. Sicurezza, prestazioni, manutenibilità

- **Sicurezza**:
  - sito statico, nessun backend, nessun segreto nel codice;
  - form senza endpoint finché non viene configurato;
  - nessun hotlinking: asset scaricati e serviti in locale;
  - link esterni con `rel="noopener"`.
- **Prestazioni** (ultima misura, build di produzione, prima della revisione di layout):
  - Lighthouse Performance 98–100, Accessibilità 100, SEO 100;
  - CSS inline automatico, font in woff2 con `swap` e preload;
  - scene Canvas avviate a idle e ferme a riposo.
  - Dopo la revisione di layout le misure **non sono state ripetute**.
  - Le immagini originali (86 MB) vanno ottimizzate prima della pubblicazione.
- **Accessibilità**:
  - WCAG 2.2 AA, focus visibile, skip link, reduced motion;
  - marquee in pausa su focus/hover; carosello usabile da tastiera; descrizioni dell'indice SI sempre visibili su mobile.
- **Manutenibilità**:
  - testi separati dal codice (pages.json) e token centralizzati;
  - composer riusabile; scene indipendenti;
  - struttura pensata per una futura trasposizione in WordPress (vedi [README del progetto](assets/progetto/README.md)).
- **Test**:
  - `tests/functional.mjs`: 11 test (menu, ricerca, configuratore, form, filtri, diagramma, …);
  - il test "Home: tab esigenze da tastiera" è **obsoleto** dal turno 21 e va riscritto per il carosello.
