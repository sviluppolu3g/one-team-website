# QA-REPORT

Data: 27/11/2026 · Sito compilato (`npm run build` → `dist/`) servito in locale · Chrome di sistema via Playwright.
Tutti i risultati qui sotto sono **effettivamente eseguiti**; i file grezzi sono in `reports/`.

## 1. Compilazione
`astro build`: 101 pagine HTML (100 editoriali + `/design-system`), sitemap, robots, indice di ricerca. Nessun errore.

## 2. Completezza e fedeltà dei contenuti — `tools/validate-content.mjs` → CONTENT-VALIDATION.md
| Controllo | Esito |
|---|---|
| Pagine del PDF generate | **100/100** |
| Testi del PDF presenti nell'HTML (H1–H3, paragrafi, voci, bottoni) | **2297/2297** |
| Diciture editoriali visibili `(h1)`, `(bottone)`… | **0** |
| Pagine con H1 ≠ 1 | **0** |
| Title duplicati | **0** |
| Collegamenti interni non funzionanti | **0** (su tutti gli href interni distinti) |

Iterazioni: primo giro 2292/2297 (bottone nelle pagine blog e due righe della sede di Milano non rese) → corretti.

## 3. Browser su tutte le pagine — `tools/qa-browser.mjs` → reports/qa-browser.json
101 pagine × 2 larghezze (1440 e 390 px) = **202 controlli: 0 problemi**
(errori console/JS, richieste fallite, overflow orizzontale, immagini rotte, numero di H1).
Difetto trovato e corretto durante la QA: nella build statica il controllo di esistenza degli asset risolveva i
percorsi dal bundle compilato e le immagini non venivano rese (in sviluppo sì). Ora i percorsi partono dalla radice.

## 4. Test funzionali — `tests/functional.mjs` → reports/functional.json — **11/11 superati**
1. Ricerca: "manutenzione impianti" → primo risultato Gestione della manutenzione (CMMS/EAM) grazie ai sinonimi.
2. Ricerca: "PDM" → Implementazione PDM; stato senza risultati; chiusura con Esc.
3. Mega menu Servizi: hover, cambio macroarea (GIS), navigazione a un servizio.
4. Mega menu da tastiera: Freccia giù apre e porta il focus nel pannello, Esc chiude e restituisce il focus.
5. Configuratore: 4 passi → raccomandazioni (Asset Management, System Integration) → contatti con il riepilogo nel messaggio.
6. Contatti: contesto di provenienza ("Scan to BIM"), area BIM preselezionata, errori accessibili con focus sul
   primo campo, email non valida, **nessun invio simulato** (messaggio esplicito: invio non collegato).
7. Menu mobile a livelli (390 px) fino a una pagina GIS.
8. Home: tab delle esigenze da tastiera.
9. Diagramma System Integration: selezione ERP → flussi verso EAM, Data platform, Applicazioni Enterprise e annuncio vocale.
10. Accesso diretto e refresh di un URL profondo (ECOFACT).
11. Filtri dell'archivio news (GIS).

Difetti trovati dai test e corretti: area non preselezionata dai bottoni di contatto (mancava il percorso di
provenienza); spostamento del layout quando un messaggio d'errore spariva (ora lo spazio è riservato).

## 5. Revisione estetica (3 cicli) — screenshot in `reports/screens/`
| Ciclo | Rilievi | Correzioni |
|---|---|---|
| 1 (`c1-*`) | Configuratore con voci duplicate (CSS che annullava `hidden`); foto industria assente; etichette GIS tagliate a destra; fascia macroaree della hero senza margine; etichetta "System Integration" sovrapposta a "BIM" | regola globale `[hidden]`; percorsi asset; area grafica rientrata; padding; nodi ricollocati |
| 2 (`c2-*`) | Detector Impeccable: contrasto insufficiente in sezioni blu profondo; tacche metriche e griglia di sfondo decorative | classi scure applicate alle superfici profonde; decori rimossi |
| 3 (`c3-*`) | Hero e mobile ricontrollati dopo l'ottimizzazione del motore Canvas | resa invariata, nessuna regressione |

Detector Impeccable finale (reports/impeccable-detect.json): nessun contrasto insufficiente e nessun decoro a righe o griglia.
Restano: `overused-font` (Mona Sans, scelta motivata in DESIGN.md), `flat-type-hierarchy` (misura titoli nascosti
agli occhi o del footer) e `cramped-padding`, che è un falso positivo dell'analisi statica: le sezioni hanno un
padding verticale calcolato con `clamp()` (circa 133 px a 1440), che il rilevatore non risolve.

## 6. Accessibilità
Lighthouse Accessibility **100** su tutte le pagine misurate (mobile e desktop). Navigazione da tastiera verificata
(mega menu, ricerca, tab, configuratore, form, diagramma). Focus visibile, skip link, `prefers-reduced-motion`,
testi alternativi, motion graphic con descrizione testuale. Non eseguito: test con screen reader reali (VoiceOver/NVDA).

## 7. Non coperto / da fare
- Test cross-browser (Safari, Firefox) e su dispositivi reali: eseguito solo Chrome.
- Invio reale del form: manca il backend (variabile `PUBLIC_FORM_ENDPOINT`).
- Verifica dei diritti d'uso delle immagini (ASSET-INVENTORY.md).
