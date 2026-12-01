# PROJECT-STATUS — registro operativo

Ultimo aggiornamento: 27/11/2026

## Fase corrente
Fasi 1–10 eseguite nel primo ciclo completo. Sito locale pronto per la revisione creativa LU3G.

## Attività completate
- [F1] Ambiente, struttura, PROJECT-BRIEF.md (integrale), CLAUDE.md, skill (SKILLS-SETUP.md), Playwright, agenti.
- [F2] PDF → content/pages.json, SITEMAP.json, INTERNAL-LINKING.json, CONTENT-INVENTORY.md; asset → ASSET-INVENTORY.md,
  content/assets.json, content/dynamic.json; REDIRECT-MAPPING.csv.
- [F3] CREATIVE-RESEARCH.md (28 reference, sezione 5 con la valutazione della hero), research/moodboard.html.
- [F4] DESIGN.md, MOTION-SYSTEM.md, PRODUCT.md, pagina /design-system.
- [F5] Tre prototipi della hero (prototypes/), scelta del concept A, rifinitura.
- [F6–F7] Tutte le 100 pagine, mega menu, ricerca, configuratore, form, motion graphic, SEO.
- [F8] Tre cicli di revisione estetica + detector Impeccable (QA-REPORT.md §5).
- [F9–F10] Validazione contenuti, QA browser, test funzionali, Lighthouse; difetti trovati e corretti.

## Attività in corso
Nessuna.

## Attività mancanti
- Integrazione del backend del form; pagine legali (fuori dal PDF); materiali da One Team (FINAL-REVIEW.md).
- Ottimizzazione delle immagini originali (varianti ridimensionate e AVIF).
- Test cross-browser e su dispositivi reali; test con screen reader.
- Seconda passata creativa sulle pagine interne (obiettivo 9/10 composizione).

## Decisioni progettuali
Concept A della hero; mondo "foglio tecnico / inchiostro blu"; navy del logo #041E42; Mona Sans e Mona Sans Mono;
compositore di sezioni; nessuna sidebar; blu profondo per le sezioni di enfasi; H1 visibile senza "| One Team" e title tag completo (confermato dall'utente).

## Decisioni tecniche
Astro statico (confermato dall'utente); Canvas 2D con mini motore (nessun Three.js); logica del configuratore in
lib/configurator.ts; ricerca su /search-index.json; `PUBLIC_STAGING` per l'indicizzazione; `PUBLIC_FORM_ENDPOINT`
per il form.

## Problemi riscontrati (risolti)
Parser PDF (titoli su due righe, voci di elenco); percorsi degli asset nella build statica; `[hidden]` annullato dal
CSS; contrasto nelle sezioni profonde; decori segnalati dal detector; TBT della hero su mobile; spostamento del layout
nel form; area non preselezionata dai bottoni di contatto.

## Test eseguiti ed esiti
validate-content: 100/100 pagine, 2297/2297 testi, 0 link rotti · qa-browser: 202/202 senza problemi ·
functional: 11/11 · Lighthouse: Performance 98–100, Accessibility 100, Best practice 100, SEO 100 (build di produzione).

## Prossima attività concreta
Raccogliere il feedback della revisione creativa LU3G e applicarlo; in parallelo richiedere a One Team i materiali mancanti.

## Anteprima di revisione (dal 01/12/2026)
- Link fisso: https://one-team-website.netlify.app/ (Netlify, account Sviluppo LU3G, visibilità Public: chi ha il link la vede).
- Si ricostruisce da sola a ogni push su `main` (`netlify.toml`); esclusa dai motori di ricerca (noindex + robots.txt di staging).
- Non è il sito ufficiale: oneteam.it non è toccato. Il link 4321 del Codespace dava 404 dai browser esterni.

## Impedimenti
- Git non disponibile (mancano i Command Line Tools di Apple): nessun repository locale né checkpoint Git. Installabili con
  `xcode-select --install` (richiede l'utente).
- Python assente: la ricerca nel database di UI UX Pro Max non è utilizzabile.
- Figma MCP richiede autorizzazione (/mcp): non usato, design system documentato nel browser.

## Revisione di layout guidata da LU3G (28–30/11/2026)
- Home rivista sezione per sezione fino alla sezione News compresa:
  - corpo testo 16 px, lead 18 px, titoli di sezione 80 px (System Integration 60 px);
  - banda servizi e loghi partner a marquee; esigenze in carosello;
  - System Integration con indice "layout C"; Tecnologie con fascia loghi + 3 schede;
  - ricerca con sfondo a globo Canvas (schede progetto rimosse); News senza bottone.
- Verifica dopo ogni modifica: screenshot a 1440 e 390 px (`reports/screens/r5…r27`), nessun overflow né errore JS.
- **Da fare**:
  - rivedere la CTA finale e il footer della Home, poi le pagine interne;
  - rieseguire build, validate-content, qa-browser, test funzionali (riscrivere il test "tab esigenze" per il carosello) e Lighthouse;
  - aggiornare QA/PERFORMANCE/FINAL-REVIEW.
- Documentazione integrale della conversazione: `docs/conversazione/README.md` (+ zip in `docs/`).

## Livelli di navigazione con accento nei bottoni (01/12/2026)
- Approvato dal cliente sulla pagina di prova `/prova-livelli` (noindex).
- Regola: il colore di un bottone dice dove porta. Industrie = magenta #FF2FA3, Servizi = cobalto #3D5AFE, Prodotti = ambra #FF8A1E.
- Stile delicato: vetro scuro con filo sottile e alone tenue nella tinta (su bianco: fondo bianco, filo e alone pastello). Angoli come il resto del sito.
- Implementazione: `src/lib/levels.ts` (levelOf), `src/components/Button.astro` (classe `lv-btn` + `data-level`), `src/styles/levels.css` (importato in Base).
- Restano neutri: bottoni di contatto, link testuali, link esterni, header.
