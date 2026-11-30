# One Team — nuovo sito istituzionale (ambiente di revisione LU3G)

Sito statico Astro con le 100 pagine del documento editoriale `materials/One-Team-Testi-del-sito-unificati.pdf`.
Non pubblicato: l'ambiente è non indicizzabile finché non si costruisce con `PUBLIC_STAGING=false`.

## Avvio locale
Node non è installato a livello di sistema su questo Mac: il progetto usa la copia portatile ufficiale in `~/.local/node`.

```bash
export PATH=~/.local/node/bin:$PATH
```

```bash
npm install
```

```bash
npm run dev
```

Sito in sviluppo: http://localhost:4321 · Design system: http://localhost:4321/design-system

Build e anteprima della versione statica:

```bash
npm run build && npm run preview
```

## Pipeline dei contenuti (dal PDF)
```bash
node tools/extract-pdf.mjs materials/One-Team-Testi-del-sito-unificati.pdf research/pdf
```
```bash
node tools/parse-content.mjs && node tools/build-links.mjs && node tools/inventory.mjs
```
Genera `content/pages.json`, `SITEMAP.json`, `INTERNAL-LINKING.json`, `CONTENT-INVENTORY.md`. I testi non vanno mai
scritti nei componenti: si modifica il PDF (o `content/pages.json`) e si rigenera.

## Verifiche
```bash
npm run build && node tools/validate-content.mjs
```
Per i test nel browser serve la build servita in locale (es. `cd dist && node ../tools/static-server.mjs 4500`):
```bash
node tools/qa-browser.mjs http://localhost:4500 1440,390 && node tests/functional.mjs http://localhost:4500
```

## Struttura
| Percorso | Contenuto |
|---|---|
| `content/` | pages.json (testi del PDF), assets.json (mappa asset), dynamic.json (news, eventi, case study, posizioni reali) |
| `src/styles/` | tokens.css (design token), base, componenti, sezioni, home |
| `src/components/` | header/mega menu, ricerca, sezioni, configuratore, form, motion graphic… |
| `src/templates/Interior.astro` | template delle pagine interne (varianti per tipologia) |
| `src/pages/` | Home, rotta dinamica per le 99 pagine interne, sitemap, robots, indice di ricerca, design system |
| `src/lib/` | modello dati, compositore delle sezioni, matrici, ricerca, configuratore (logica separata) |
| `src/motion/` | interazioni e scene Canvas (motore + 9 scene) |
| `public/assets/` | asset autentici dal sito attuale (originali + WebP) |
| `prototypes/` | i tre prototipi della hero |
| `research/` | estrazione PDF, screenshot, moodboard, materiali del sito attuale |
| `reports/` | screenshot di revisione, Lighthouse, QA, test |
| `tools/`, `tests/` | script di estrazione, validazione, QA e test |

## Integrazioni da completare
- **Modulo contatti**: impostare `PUBLIC_FORM_ENDPOINT` (POST multipart) con il servizio scelto da One Team; fino ad
  allora il modulo valida e dichiara che la richiesta non è stata inviata.
- **Documenti** Modello 231, Codice Etico, canale di segnalazione: collegamenti mostrati come "da fornire".
- **Pagine legali** (privacy, cookie): non previste dal PDF.
- **WordPress/Elementor**: contenuti (JSON), token (CSS custom properties) e componenti sono separati per facilitare
  una ricostruzione.

Documentazione: PROJECT-BRIEF.md · PROJECT-STATUS.md · DESIGN.md · MOTION-SYSTEM.md · CREATIVE-RESEARCH.md ·
CONTENT-INVENTORY.md · ASSET-INVENTORY.md · CONTENT-VALIDATION.md · QA-REPORT.md · SEO-REPORT.md ·
PERFORMANCE-REPORT.md · REDIRECT-MAPPING.csv · FINAL-REVIEW.md · SKILLS-SETUP.md

## Lavorare da qualsiasi computer
1. Apri https://github.com/sviluppolu3g/one-team-website → bottone verde **Code** → scheda **Codespaces** → **Create codespace on main**
   (la seconda volta riapri quello esistente dalla stessa scheda).
2. Attendi l'installazione: il sito parte da solo e si apre l'anteprima (porta 4321, privata). Se non si apre, scheda **Ports** → icona del globo.
3. Per le modifiche con Claude usa il progetto su claude.ai: ogni modifica viene salvata su GitHub (`main`) e il Codespace la scarica alla riapertura
   in automatico: ogni 15 secondi controlla GitHub e l'anteprima si ricarica da sola (`.devcontainer/sync.sh`).
