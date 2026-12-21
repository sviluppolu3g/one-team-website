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

## Anteprima di revisione (dal 01/12/2026) — dal 02/12 la versione aggiornata è su https://www.oneteam.it/demo2026 (Netlify in pausa)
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

## 01/12/2026 — colori di categoria ritirati, footer ridotto
- Su richiesta LU3G i bottoni tornano ai colori di prima (niente accento per Industrie/Servizi/Prodotti). Resta solo la pagina di prova `/prova-livelli` (noindex) con `src/styles/levels.css`.
- Home, mosaico Industrie: titoli in light (senza colore di categoria).
- Footer: solo colonne Servizi, Prodotti, Industrie; contatti della Sede Legale e Direzione Generale forniti da LU3G (indirizzo, tel., fax, e-mail, PEC).

## 01/12/2026 — pagina Servizi ridisegnata (template dedicato)
- `src/templates/ServiziHub.astro` + `src/styles/servizi-hub.css` (usato solo per `/servizi`, da `[...slug].astro`). Riusa le classi della Home (indice servizi, carosello).
- Header e hero bianchi (header del sito chiaro sopra le sezioni bianche, blu sulle sezioni blu), card dei servizi animate, titoli light.
- Introduzione bianca; indice servizi su blu come in Home; "Parti dal problema" a carosello su bianco (servizi collegati dalla tabella del configuratore); configuratore su blu con sfondo animato; Competenze integrate a carosello con le immagini delle Industrie; "Non sai ancora…" con 3 card; chiusura separata con riga e divisorio verticale.
- `src/motion/home.ts`: il carosello ora gestisce più caroselli nella stessa pagina.

## 01/12/2026 — anteprima su oneteam.it/demo2026 (Netlify in pausa per crediti esauriti)
- `tools/rebase-dist.mjs`: copia `dist` in `dist-demo` aggiungendo `/demo2026` ai soli collegamenti interni del nuovo sito; aggiunge `.htaccess` con `X-Robots-Tag: noindex`. Verificato in locale (nessun link senza prefisso, nessun file mancante, nessun errore JS).
- `.github/workflows/deploy-demo.yml`: avvio manuale (Claude lo lancia una volta a fine richiesta, non a ogni commit); costruisce e carica via FTP(S) nella cartella dell'account FTP limitato. Si attiva quando LU3G imposta i Secrets FTP_HOST, FTP_USER, FTP_PASSWORD (facoltativi FTP_DIR, FTP_PROTOCOL). Il sito attuale di oneteam.it non viene toccato.
- 02/12/2026: anteprima ONLINE su https://www.oneteam.it/demo2026 (verificata nel browser: home e /servizi). Caricamento FTPS con lftp verso `shde-4e177.serverlet.com` (nome del certificato), account FTP limitato a `httpdocs/demo2026`. Avvio: `gh api -X POST repos/sviluppolu3g/one-team-website/actions/workflows/deploy-demo.yml/dispatches -f ref=main`, una volta a fine richiesta.

## 02/12/2026 — Homepage (richieste LU3G)
- Hero: la scritta "one team" si riempie di bianco (`--fill`), poi zoom e comparsa della grafica (timeline in `src/motion/home.ts`).
- Blocco "Trasformiamo competenze…" in blu come l'header, con i fasci di luce che seguono il mouse (secondo canvas `data-hero-rays`).
- Fasci di luce più corti (`src/motion/rays.ts`, LEN 40).
- Blocco servizi su fondo bianco.
- Mosaico industrie: immagini a colori (tolti filtro duotone e velo blu, resta solo la sfumatura in basso per leggere i titoli).
- System integration: tolti i titoli "Tecnologie e ambiti applicativi" e "Servizi di System Integration"; 4 card come quelle dei prodotti.

## 02/12/2026 — Homepage, seconda tornata
- Fasci di luce: un solo motore (`src/motion/rays.ts`) in coordinate di viewport, disegnato da più canvas `data-hero-rays`
  (hero, blocco valore, ricerca, CTA finale, footer solo in home): i fasci passano da una sezione all'altra senza stacco
  e scorrono sotto la banda delle macroaree (banda semitrasparente con sfocatura).
- Logo in apertura: il bianco riempie le lettere dal basso verso l'alto (clip-path pilotato da `--fill`).
- "La soluzione parte dai processi" più vicina ai servizi (padding ridotti).
- 4 card System Integration su fondo bianco, stile card su bianco (bordo sottile, traccia blu al passaggio).
- CTA finale: rimossa la grafica a linee, al suo posto i fasci che proseguono nel footer.
- Cursore: su fondi chiari diventa blu scuro (`src/motion/cursor.ts` + `.cursor-on-light` in theme-dark.css), su tutte le pagine.
- In sospeso: sostituzione immagini industrie con foto reali (proposta all'utente).

## 02/12/2026 — Card, news, menu, pagina Servizi
- Home, 4 card SI: etichetta = titolo del gruppo dal PDF ("Tecnologie e ambiti applicativi" / "Servizi di System Integration e sviluppo"), più piccola; titoli ridotti.
- Home, news: le card sono i 5 filtri (categorie), tolte anteprime articoli ed evento.
- Menu a tendina: nessuna macroarea evidenziata all'apertura, solo al passaggio/focus.
- Servizi: spazi ridotti sopra elenco servizi e "Parti dal problema"; configuratore rimosso (`#configuratore` ora è il carosello delle esigenze);
  "Tecnologie, prodotti e sviluppo custom" su bianco con "Scopri i Prodotti" e card dei 5 prodotti; "Non sai ancora…" blu con titolo grande e fasci; tolta la ClosingBand.
- Tolti i bottoni verso il configuratore ("Trova la soluzione adatta" / "Trova il servizio adatto") in home e Servizi (scelta LU3G).
- Corretto: il fondo bianco dei servizi in home non si applica più alla pagina Servizi (blu come richiesto).

## 02/12/2026 — Pagine generali nello stile Servizi
- Nuovo template `src/templates/HubPage.astro` per /industrie, /prodotti, /progetti-innovazione, /risorse (collegato in `[...slug].astro`):
  header bianco con card animate, sezione elenco su blu (H3 ≥ 3), sezioni bianche titolo/testo, ultima sezione blu con titolo grande,
  bottoni sotto il titolo e fasci di luce che proseguono nel footer.
- Footer: canvas dei fasci sempre presente (stili in components.css); si anima solo dove la pagina chiama `initRays`.
- Servizi: "Non sai ancora…" con bottone sotto il titolo e testo allineato in alto; meno spazio tra "Parti dal problema" e "Competenze integrate".
- Home news: titoli delle card più a sinistra (padding ridotto).
- One Team: nel PDF non esiste una pagina generale (/one-team): da chiarire con LU3G.

## 02/12/2026 — Industrie come card con immagine
- /industrie: tolte card nell'header ed elenco blu; le industrie sono card a 2 colonne con immagine, titolo, descrizione e bottone (testi dal PDF).
- Effetto immagini (ispirazione lusion.co/projects): `src/motion/warp-cards.ts`, WebGL per card — lente con leggera separazione cromatica
  che segue il mouse, zoom al passaggio, incurvatura in base alla velocità di scroll; fallback all'immagine normale.

## 02/12/2026 — Elenchi blu di servizi e prodotti
- Fasci di luce (`data-hero-rays`) anche negli elenchi blu di Servizi e delle pagine generali.
- Prodotti: al passaggio compaiono descrizione e bottoni delle sottocategorie (schede H3 della pagina prodotto con bottone "Scopri…" interno, testi dal PDF).

## 03/12/2026 — Menu fisso, loghi, pagina BIM
- Header sempre visibile durante lo scroll (`src/motion/header.ts`).
- Home: loghi (tecnologie, prodotti, partner) in bianco e nero, a colori al passaggio.
- /servizi/bim: nuovo template `src/templates/ServiceAreaPage.astro` + `src/styles/service-area.css`:
  header blu con titoli light e fasci, banda servizi animata come in Home, sezione con immagine di sfondo in trasparenza
  (case.b-b-progetti-il), servizi come l'elenco Prodotti (descrizione + bottoni), sezione su bianco con card, niente banda contatti, fasci nel footer.
- Testi della colonna destra: tutti partono dalla 8ª colonna su home, pagine generali e pagine interne (scelta LU3G).

### 03/12 — Pagine di macroarea (round G)
- Header delle macroaree alto come in Home (100svh meno header), banda servizi in basso, fasci che proseguono sotto la banda nella sezione con immagine.
- Layout ServiceAreaPage esteso a tutte le macroaree (template `service-area`): BIM, GIS, Manufacturing, Asset Management, System Integration & Sviluppo, Soluzioni IT, Formazione, Certificazioni. Immagini di sfondo in `AREA_BG` (`src/pages/[...slug].astro`).
- Round H (03/12): header macroaree allineato in alto; sezione immagine più alta e più visibile; titoli di sezione -10%; testi lunghi divisi in due paragrafi alla frase centrale (primo in grassetto leggero nella sezione immagine); sottoblocchi con titolo come le sezioni e testo sotto a sinistra; sezioni bianche più basse separate da linea; ultima sezione breve come CTA della Home. Struttura per sezioni in ordine di PDF (più elenchi consecutivi = un unico blocco servizi con numerazione continua: Manufacturing). Sfondo GIS provvisorio `service.gis.hero`, in attesa di scelta.
- 03/12: CTA macroaree con testo allineato in alto al titolo e sezione più bassa; H1 Manufacturing senza "Servizi" (richiesta esplicita LU3G, mappa H1_EDIT in tools/parse-content.mjs; title SEO invariato).
- 03/12: macroaree, ripristinati testi introduttivi delle sezioni-elenco e gli elenchi puntati del PDF (validate-content: nessun testo mancante su /servizi/*).
- Round I (03/12): sezione con immagine sempre subito sotto l'header; CTA solo per titoli-domanda; "Leggi di più" (details) nei testi bianchi con 3+ paragrafi; H1 System Integration su 3 righe; sezione immagine più alta (min 86svh), foto SI cambiata; elenco servizi anche con 2 voci; Soluzioni IT: tre caroselli come in Home (hprocess/data-carousel), rimossi su richiesta "Perché scegliere One Team…" e il sottoblocco "Costruiamo un'infrastruttura IT…" (mappe HIDE/HIDE_SUB/CAROUSEL in ServiceAreaPage); sottopagine dei servizi: elenco "altri servizi" su fondo bianco.
- Round J (03/12): bottoni affiancati (tpl-servizi), bottoni a contorno nelle sezioni immagine; Soluzioni IT 'Dall'infrastruttura…' a step senza link (STEPS); testo introduttivo degli elenchi a sinistra; sfondo Asset Management service.bim.fieldTablet; SI: H1 su 3 righe, due caroselli, rimosso 'Quali sistemi…'; Formazione percorsi a card su bianco (CARDS); sezioni bianche più basse.
- Round K (03/12): bottoni su una riga in tutto il sito (white-space: nowrap; a capo solo se il testo supera la colonna intera, via fitBtns in Base); elenchi servizi e step delle macroaree su fondo bianco senza fasci; titolo della sezione immagine più largo (span 7); caroselli SI con 3 card quasi quadrate sotto il titolo e 'Leggi di più' (CAR_WIDE).
- 03/12: header macroaree con allineamento ottico del testo al titolo; caroselli SI senza frecce e card di pari altezza; Soluzioni IT 'Tecnologie e prodotti': rimando di sezione sotto titolo e testo (regola secBtn).
- 03/12: caroselli di Soluzioni IT nella colonna destra con sole card intere (2 visibili).
- 03/12: SI bottone 'Scopri i prodotti One Team' di nuovo nella card (secBtn escluso per CAR_WIDE); caroselli Soluzioni IT tagliati a destra fino al bordo schermo, card intere a sinistra; sezioni Soluzioni IT più compatte (classe area-<slug> sul body).
- 03/12: header macroaree con contenuto centrato in verticale tra breadcrumb e banda; H1 SI a capo dopo 'System' (H1_BREAK); Formazione: card 2 per riga con rimando come bottone.
- 03/12: macroaree, rimandi alla pagina stessa → #servizi; header senza bottoni con 'Parla con un esperto' (Certificazioni); CTA finale su tutte (se la pagina non ne ha una nel PDF, si riusa la CTA della Home 'Trasformiamo insieme…' con il bottone di contatto della pagina).
- 03/12: banda macroaree riempita con le voci ripetute in loop (min. 10 voci per giro).
- 03/12: foto industrie fornite da LU3G (assets industry.*.photo, public/assets/industries/industria-*.jpg/webp) in Home, Industrie, Servizi e pagine delle industrie; B/N con colore al passaggio in Home e Industrie; CTA Home allineata in alto; Industrie: titoli -10% e bottone 'Parla con un esperto' nell'header; pagine industria (tpl-industry) con titoli light e testi lead come le macroaree.
- 03/12: Industrie header allineato in alto, H1 a capo prima di 'per'; nuovo template IndustryPage (solo /industrie/architettura-e-costruzioni): header con foto B/N e blu in trasparenza, prime 3 sezioni come card su 3 colonne con Leggi di più, blocchi successivi su bianco (src/styles/industry.css).
- 03/12: home, "La soluzione parte dai processi": i bottoni nelle card tornano dentro la card e vanno a capo (regressione causata dalla regola globale dei bottoni su una riga).
- 03/12: Architettura e Costruzioni: rimosso "Servizi per il settore" (richiesta LU3G); altre industrie con carosello immagini come in /servizi; banda blu sostituita da richiamo a Servizi e Prodotti (testi del PDF di /servizi); CTA finale come nelle pagine servizi.
- 03/12: layout di Architettura e Costruzioni (IndustryPage) esteso a tutte le pagine industria; "Servizi per il settore" rimosso ovunque, "Progetti europei correlati" mantenuto in Ricerca e Sviluppo; bottoni delle card Servizi/Prodotti come gli altri bottoni.
- 03/12: nuova foto Ricerca e Sviluppo (upload LU3G) in home, Industrie, Servizi e pagine industria; Territorio e Ambiente: "Leggi di più" nelle sezioni a più paragrafi; Manifatturiera: bottoni lunghi delle card a capo dentro la card; Ricerca e Sviluppo: progetti europei a carosello sotto "Consulta le schede dei progetti".
- 03/12: Prodotti: header allineato in alto; tendina Prodotti a due pannelli come Servizi (Prodotti One Team separati dai partner, descrizione dal PDF della pagina Prodotti); hover delle voci leggibile sul fondo scuro.
- 03/12: Progetti & Innovazione: tendina a due pannelli come Prodotti; H1 a capo prima di "digitale"; sezione Case Study su bianco; carosello dei progetti europei e degli ultimi 10 case study sotto le rispettive sezioni.
- 03/12: Risorse: "I blog tecnici" su bianco; tendina Risorse a due pannelli con i gruppi del PDF; News e approfondimenti su bianco, header senza grafica, titoli e testi come le altre pagine, immagini delle card intere in bianco e nero con colore al passaggio del mouse.
- 04/12: Risorse con nuovo template ResourcePage (News, Eventi, BIM/GIS/Manufacturing Blog): bianco, header più alto senza grafica, titoli come le altre pagine, card tutte uguali (immagine intera 2:1, B/N con colore all'hover), filtri + "Mostra altri". News: rimossi "Cerchi un tema specifico?" e il blocco Risorse. Nuove pagine singole news /risorse/news/<slug> (30, template src/pages/risorse/news/[slug].astro, dati da dynamic.json, link all'articolo originale; microcopy "Leggi l'articolo completo"). Eventi: calendario dei prossimi appuntamenti con EVENTI DI ESEMPIO marcati (DEMO_EVENTS in src/lib/resources.ts, scelta LU3G: togliere prima della pubblicazione), eventi passati filtrabili per tipologia, CTA finale al posto di Risorse + banda contatti.
- 04/12: Risorse (News, Eventi, blog): titolo e testo dell'header in alto; nei blog il bottone "Scopri i servizi…" sotto il testo dell'header; tolta la banda "Parla con un esperto" (News e blog; Eventi ha la CTA).
- 04/12: Chi siamo su fondo bianco, header senza grafica.
- 04/12: Chi siamo con template dedicato AboutPage: H1 senza "Chi siamo –" (modifica richiesta LU3G), testo a destra allineato in alto; storia con foto di sfondo (service.formazione.coaching, B/N + blu; da sostituire con una foto aziendale se disponibile); Come lavoriamo in card; Ricerca + Partner in una sezione a due colonne; rimandi a Servizi, Industrie, Prodotti; banda contatti rimossa.
- 04/12: Chi siamo: video YouTube (Uw9olm4uaX8, da 6s, dominio youtube-nocookie) a tutto schermo in apertura, muto in loop con bottone audio; due card (La storia / Innovazione e digitalizzazione = H1); "Scopri i servizi" nella card System Integration; sezioni sotto compattate; rimossa la sezione storia con foto. Partner tecnologici su bianco, header senza grafica, titoli e testi come le altre pagine. Nota: dal cloud YouTube non è raggiungibile, video da verificare nel browser.
- 04/12: Partner tecnologici con template dedicato PartnerPage: H1 a capo prima di "Tecnologici"; ecosistemi su due righe in 3 card con loghi; Soluzioni IT con titolo/testo in alto e carosello; tecnologie specialistiche in card; "Dalla tecnologia alla soluzione" con titolo a sx, due blocchi di testo a dx e voci a carosello; rimossi "Costruiamo l'ecosistema…" e la banda contatti (richiesta LU3G).
- 04/12: Partner tecnologici: tolto "One Team combina tecnologie dei propri partner con:" e la riga orizzontale, testi della sezione "Dalla tecnologia…" avvicinati, blocco blu finale con fasci (effetto mouse) "Costruiamo l'ecosistema tecnologico…" (h3) con "Scopri i servizi" e "Parla con un esperto". Certificazioni e riconoscimenti su bianco con lo stesso template di Partner (card, loghi ISO, blocco blu finale "Altri riconoscimenti e qualifiche").
- 04/12: Certificazioni: "Leggi di più" nelle card "Il progetto con WOWnature" e "Modello 231 e Codice Etico"; titoli più grandi nelle 3 card di "Governance, etica e segnalazioni". I bottoni "Scarica la Parte Generale del Modello 231", "Scarica il Codice Etico" e "Accedi al canale di segnalazione" restano non cliccabili: nel PDF non hanno link (href nullo); servono i file/URL dal cliente.
- 09/12: Certificazioni più compatta (sezioni e blocco "Altri riconoscimenti" meno alti). Sedi e Lavora con noi passate al template PartnerPage su bianco (header come Partner/Certificazioni, senza grafica, senza blocco Contattaci prima del footer). Sedi: sedi e One Team Point a carosello con telefono, e-mail e Google Maps; "Trova la sede…" come riga di testo con il suo bottone. Lavora con noi: posizioni aperte a carosello (content/dynamic.json), ancore #posizioni-aperte e #candidatura-spontanea, blocco blu finale "Porta le tue competenze nel team".
- 09/12: blocco blu finale: titolo e testo centrati verticalmente (Partner, Certificazioni, Lavora con noi); su Partner blocco più alto.
- 09/12: header più alto su Partner, Certificazioni, Sedi e Lavora con noi; Sedi: "Trova la sede One Team più vicina" come blocco blu finale con fasci.
- 09/12: header delle 4 pagine One Team ancora più alto (quasi a schermo intero).
- 09/12: header delle 4 pagine One Team ridotto di 30 px, titolo e testo centrati verticalmente nell header.
- 09/12: Progetti e innovazione: testo a destra nell header allineato in alto al titolo. Progetti europei su bianco con template PartnerPage: progetti a carosello (con "Scopri…" nella card), "Collaborare a un progetto di ricerca" allineato a sinistra come gli altri blocchi; rimossi l indice dei progetti in fondo e il blocco "Proponi una collaborazione" prima del footer, e la barra di link sotto l header.
- 09/12: Case study su bianco con il template delle News (ResourcePage): card con immagine intera e filtri, "Mostra altri"; rimossi la barra Progetti & Innovazione e il blocco "Parla con un esperto" prima del footer ("Hai un esigenza simile?" resta). Schede progetti europei: nuovo template EuProjectPage su bianco, header centrato, sezioni PDF come card in un unica sezione (dati progetto come tabella con link CORDIS), altri progetti europei a carosello con "Tutti i progetti europei", rimandi a Servizi, Industrie e Prodotti al posto del blocco "Parla con un esperto".
- 09/12: progetti europei: titoli più grandi nelle card di testo; INFINITE con le 4 card su una riga (2 sotto i 1200px).
- 09/12: INFINITE: card in carosello a 3 alla volta (la quarta, Dati del progetto, scorrendo), testi compattati con "Leggi di più", altezza come nelle altre schede.
- 09/12: Progetti europei: titolo e testo dell header centrati tra loro. Contatti: nuovo template ContactPage su bianco, header senza grafica, "Parliamo del tuo progetto" con il solo modulo (le etichette dei campi non sono più ripetute come testo), Contatti One Team, Sedi e Lavora con noi come 3 card in un unica sezione.
- 09/12: Contatti: card subito sotto il modulo senza linea di separazione; "Parliamo del tuo progetto" su una riga con il testo sotto; primo testo dell header in grassetto.
- 09/12: BIM Implementation: nuovo template ServicePage su bianco (header senza grafica con titolo e testo centrati; "Da dove iniziare", "Regole, standard e strumenti" e "Progetto pilota e formazione" come 3 card sotto "Dal metodo alla prima commessa"; servizi BIM e BIM Management a carosello; blocco blu finale "Trasformiamo insieme…" con il bottone "Valuta il percorso BIM…" al posto della fascia contatti). Per ora applicato solo a questa pagina.
- 09/12: template ServicePage esteso a tutte le 11 pagine di Servizi BIM e BIM Management (sezioni di solo testo consecutive come card affiancate, voci h3 come card, elenchi come lista); aggiunti i rimandi a Industrie, Prodotti e Progetti & Innovazione prima del blocco blu (opzione consigliata, in attesa di conferma).
- 09/12: template ServicePage esteso a tutte le 42 pagine servizio (GIS, Manufacturing, Asset Management, System Integration, Soluzioni IT, Formazione, Certificazioni): voci oltre 3 a carosello, ultimo gruppo con bottone di contatto ("Proteggi i dati…", "Quali decisioni…") come blocco blu finale, altrimenti "Trasformiamo insieme…"; rimandi a Industrie, Prodotti e Progetti & Innovazione (scelta utente).
- 09/12: sezione "altri servizi dell area" e "Progetti europei" nelle schede: bottone sotto il titolo.
- 09/12: pagine servizio: titolo e testo dell header centrati orizzontalmente (scelta utente), secondo bottone dell header secondario.
- 09/12: pagine servizio: header più basso con titolo e testo più piccoli, sezioni più compatte. Menu Servizi: sottoservizi su una riga (2 colonne, 1 colonna per le aree con al massimo 5 voci).
- 09/12: pagine servizio: più spazio tra barra di navigazione e titolo; "Leggi di più" nelle card affiancate (Scan to BIM, Integrazione BIM-GIS, Realtà virtuale e tutte le pagine con la stessa impostazione); sezione con testo e una sola voce come due card affiancate (BIM Management e CDE: "CDE Management…" e "Consegna e integrazioni"). Menu a tendina: verificato su tutte le pagine e su tutti i menu, nessuna voce va a capo.
- 09/12: pagine servizio: carosello degli altri servizi dell area su fondo blu; titolo "Servizi GIS", "Servizi Manufacturing", "Servizi Asset Management", "Servizi System Integration & Sviluppo".
- 09/12/2026 — Animazione card homepage (traccia bordo) estesa a tutte le card del sito (pt-card, ab-card, ncard, hub, pi-card); pagine servizio: hero copy max 88ch (testo ~4 righe), clamp card ridotto con Leggi di più; GIS per utilities: Leggi di più nel blocco 'Preparare i dati…', 'Implementare Esri…' con testo sotto il titolo, rimosso 'Da quale rete stai partendo?' (su richiesta utente). Verificato con Playwright.
- 10/12/2026 — Pagine servizio: testo header lungo su 4 righe (larghezza calcolata sulla lunghezza, verificato 4 righe su tutte le pagine con testo lungo); card con testi lunghi compattate con Leggi di più (anche nei caroselli); Gestione della manutenzione: le 4 card in un unico carosello; Consulenza e integrazione dei sistemi: sezioni più compatte. Verificato con Playwright.
- 10/12/2026 — Simulazione FEM e Formazione CAM: testo header su 3 righe; Formazione CAM: tutte le card con Leggi di più e altezza ridotta; BIM for Manufacturing confermato su 4 righe. Verificato con Playwright.
- 10/12/2026 — Documentazione tecnica: card più basse (clamp ridotto, Leggi di più in tutte le card); Consulenza e integrazione: sezioni ancora più compatte. Manutenzione già a carosello. Verificato con Playwright.
- 10/12/2026 — Applicazioni web enterprise: sezioni compatte, domande in grassetto in 'Progettare l'applicazione…'; Protezione del dato: titolo 'Proteggere un patrimonio…' su 3 righe, sezioni compatte, 'Applicazioni e casi d'uso' a carosello, 'Tecnologie per la protezione…' con testo e bottone 'Scopri i prodotti e le tecnologie IT' sotto il titolo; Cybersecurity: 'Dalla prevenzione…' e 'Tecnologie per la Cybersecurity' con testo sotto il titolo (bottone spostato), casi d'uso a carosello; Sicurezza perimetrale: sezioni compatte, 'Dal perimetro…' e 'WatchGuard…' con testo sotto il titolo, casi d'uso a carosello. Verificato con Playwright.
- 10/12/2026 — Assistenza IT: 'Dal problema tecnico…' e 'Applicazioni e casi d'uso' con testo sotto il titolo; 'Tecnologie per monitoraggio e assistenza IT' a carosello con testo e bottone 'Scopri i prodotti e le tecnologie IT' sotto il titolo. Verificato con Playwright.
- 10/12/2026 — Pagine dei sottoservizi: card nello stile della Home (angoli arrotondati, titoli compatti in grassetto, senza numerazione); caroselli alternati con impostazione 'La soluzione parte dai processi' (titolo e testo a sinistra, carosello a destra fino al bordo); sezioni centrali alternate sul blu; rimandi finali specifici a industrie (foto scelte) e prodotti (loghi) dai collegamenti del PDF, altrimenti da quelli dell'area (Progetti & Innovazione non più nei rimandi finali). Elemento grafico dalla Home: non applicato su richiesta. Verificato con Playwright (desktop e mobile).
- 10/12/2026 — Automation Engineering per il BIM: 'Scegliere l'attività e la tecnologia' con il suo testo come prima di 3 card, con le due voci. Verificato con Playwright.
- 10/12/2026 — Pagine dei sottoservizi: altri servizi dell'area come elenco nello stile 'Servizi per la digitalizzazione aziendale' della Home (numero, nome, descrizione della voce attiva, freccia), sul blu. Verificato con Playwright.
- 10/12/2026 — Caroselli laterali dei sottoservizi: le card proseguono fino al bordo destro dello schermo (margine annullato da una regola generica). Verificato a 1288/1440/1920 px senza scroll orizzontale.
- 10/12/2026 — Casi d'uso: card più ampie e numerate (numero grande in alto, voce in basso); tutti i caroselli dei sottoservizi proseguono fino al bordo destro dello schermo. Verificato a 390 e 1440 px su tutte le 42 pagine, senza scroll orizzontale.
- 10/12/2026 — 'Applicazioni e casi d'uso' uguale nelle 4 pagine Soluzioni IT: titolo a sinistra e testo a destra, carosello sotto, card con numero piccolo in alto a sinistra e voce nella card. Verificato con Playwright.
- 10/12/2026 — Pagine delle singole certificazioni (BIM Manager, BIM Coordinator, CDE Manager, BIM Specialist) portate sul modello dei sottoservizi come Certificazioni BIM; Formazione Esri: rimandi a Infrastrutture e Territorio e Ambiente. Check generale delle 46 pagine dei sottoservizi: nessun link interno rotto, nessun errore JavaScript, nessuno scroll orizzontale (390/1440 px), testi header al massimo su 4 righe.
- 10/12/2026 — Formazione e Certificazioni: nell'header il primo bottone di contatto già presente nella pagina (il PDF non ne prevede uno nell'header); lo stesso bottone va nel blocco blu finale. Verificato su tutte le 9 pagine.
- 10/12/2026 — 'Applicazioni e casi d'uso' (4 pagine Soluzioni IT): titolo e testo a sinistra, carosello a destra fino al bordo, come 'Servizi di assistenza IT per le aziende'. Verificato con Playwright.
- 10/12/2026 — Nuovo template ProductPage per le 9 pagine dei prodotti One Team: hero sul blu con fasci che seguono il mouse, logo nei colori originali su lastra bianca, grafica tematica più grande con alone e movimento; prima sezione centrata su bianco (con l'immagine della sezione sotto); voci h3 come card numerate; sezioni di solo testo affiancate in colonne; rimandi ai servizi collegati (elenco su blu), alle industrie (foto) e agli altri prodotti One Team (card numerate a carosello); rimosso il blocco contatti prima del footer. Verificato a 390/1440 px su tutte le 9 pagine.
- 10/12/2026 — Pagine prodotti: rimossa l'immagine dalla sezione sotto l'hero (solo testo); servizi collegati su bianco. Verificato sulle 9 pagine a 390/1440 px.
- 10/12/2026 — Pagine prodotti: hero uniforme (grafica a destra più piccola, titolo su 2–3 righe, bottoni affiancati); servizi collegati senza linea sotto l'ultima voce. Verificato sulle 9 pagine a 390/1440 px.
- 10/12/2026 — Barra di ancore sotto l'header (richiesta LU3G) su aree di servizio, sottoservizi, certificazioni e pagine prodotto One Team (63 pagine): componente `AnchorNav`, fissa sotto il menu, sezione in vista sottolineata in blu, scorrimento orizzontale su mobile. Le etichette brevi sono testi nuovi richiesti esplicitamente da LU3G ("trova delle etichette brevi che facciano riferimento alle sezioni"), una per sezione, raccolte in `src/lib/anchors.ts`; voci finali "Altri servizi", "Industrie e prodotti" (sottoservizi) e "Servizi", "Industrie", "Altri prodotti" (prodotti). Esclusa la call to action finale. Verifica: nessun overflow a 390/1440 px, nessun errore JS, il clic porta la sezione subito sotto la barra.
- 10/12/2026 — Barra di ancore rimossa dalle pagine generali delle aree di servizio (richiesta LU3G): resta su sottoservizi, certificazioni e prodotti One Team (55 pagine).
- 11/12/2026 — Sottomenu della pagina rifatto secondo il file del cliente `materials/One-Team-Sottomenu-e-ancore.xlsx` (convertito in `content/anchors.json`, 61 pagine, 399 voci): etichette, ID e livelli come da file; sostituiscono le etichette brevi del 10/12. Voci principali in riga, sottovoci a tendina sotto la voce madre, controllo «Altre sezioni» nelle 4 pagine IT e in Autodesk, voce «Contatti» sul titolo di chiusura, «Industrie correlate» sul blocco delle industrie nelle schede prodotto. Su mobile, o se le voci non entrano in una riga, controllo «In questa pagina». Aggiunto anche ai cataloghi Prodotti, Prodotti One Team, Autodesk, Esri, Accruent, Tecnologie IT. Gli ID vengono assegnati ai titoli dal middleware (`src/middleware.ts`) confrontando il testo del PDF; le voci senza destinazione vengono nascoste e segnalate in build. Unica voce senza destinazione: «Valutazione della rete esistente» (sezione «Da quale rete stai partendo?» rimossa su richiesta LU3G il 10/12) — LU3G 11/12: la sezione resta tolta e la voce nascosta. Verifica: tutte le voci portano al titolo sotto la barra a 1440/1280/390 px, nessun overflow, nessun errore JS.
- 11/12/2026 — Sottomenu: tolte le tendine delle sottovoci, restano solo le voci principali (gli ID delle sottovoci restano sui titoli); stile ripreso dal sottomenu delle pagine prodotto IBM indicato da LU3G (barra bianca 48px con filetto grigio, voci 14px grigie con fondo al passaggio, voce attiva scura con barra blu di 3px, angoli vivi, frecce quando le voci non entrano, «Altre sezioni» a destra; su mobile selettore «In questa pagina»). Pagina IBM non raggiungibile dall'ambiente di lavoro: stile ricostruito sul sistema Carbon di IBM. Verifica: tutte le voci a 1440/1280/390 px portano al titolo, nessun overflow, nessun errore JS.
- 11/12/2026 — Pagine prodotto, blocco «Prodotti One Team»: carosello numerato sostituito da griglia di card come nelle pagine IBM (4 colonne, 2 su tablet, 1 su mobile; nome e testo breve in alto, logo/icona del prodotto in basso a sinistra, freccia in basso a destra; BOMer ed Encoder senza logo). Scelta LU3G: «Nome, testo breve e logo». Verifica: 9 pagine, nessun overflow a 390/1440 px, nessun errore JS.
- 11/12/2026 — Home, «Prodotti One Team in evidenza»: card uniformate a quelle «Prodotti One Team» delle pagine prodotto (stile IBM: nome e testo in alto, logo nei colori originali in basso a sinistra, freccia in basso a destra, bordo grigio, angoli vivi, fondo grigio al passaggio). Classi condivise .ot-card in theme-dark.css. Verifica: nessun overflow a 390/1440 px, nessun errore JS.
- 11/12/2026 — Pagina «Prodotti One Team» rifatta (nuovo template ProductFamilyPage, struttura ispirata alle pagine prodotto IBM): header blu con fasci di luce e banda animata dei prodotti come nelle aree di servizio; sottomenu; una sezione per famiglia (Modelli BIM…, Cartografia…, Progettazione meccanica…, Trasmissioni documentali) alternata bianco/blu con card prodotto in stile IBM (nome, testo completo del PDF, logo, freccia se c'è la scheda); chiusura blu «Integrare un'applicazione nel tuo processo»; rimosso l'indice delle schede in fondo (ripetuto). Il bottone «Esplora le applicazioni» porta alla prima sezione. Sottomenu dinamico su tutte le pagine: bianco sulle sezioni chiare, blu sulle sezioni blu; anche l'header ora legge lo sfondo sotto il sottomenu. Verifica: ancore 61 pagine ok, nessun overflow, nessun errore JS.
- 11/12/2026 — Prodotti One Team: header a tutta altezza come nelle aree di servizio; famiglie Cartografia, Progettazione meccanica e Trasmissioni a schede come i casi d'uso delle pagine IBM (scelta LU3G «Schede come IBM»): elenco dei prodotti a sinistra, prodotto selezionato a destra con logo, testo del PDF e bottone «Scopri…» se c'è la scheda; tastiera con frecce/Home/Fine. La prima famiglia resta a card. Verifica: ancore ok, nessun overflow, nessun errore JS.
- 11/12 (richiesta LU3G): card «Prodotti One Team» in Home con l'animazione del bordo delle altre card; pagina BIP – BIM Inspect Platform reimpaginata sul modello IBM Cloud Pak for Data (panoramica titolo/testo affiancati, fasi di validazione come blocchi numerati su blu, approfondimenti a righe, servizi come elenco verticale). Hero, testi, Industrie e Prodotti One Team invariati. Verificato a 1440/390 (nessun overflow, ancore ok).
- 11/12 (richiesta LU3G): header delle 45 pagine servizio/certificazione e prime sezioni centrate delle pagine prodotto allineati a sinistra (titolo, testo, bottoni). La hero animata della Home resta centrata. BIP: sezione Servizi riportata all'elenco precedente.
- 11/12 (richiesta LU3G): BIP, titoli e testi portati alle stesse dimensioni delle altre pagine prodotto (titoli di sezione come .ab-title, titoli di blocco come le card, testi 16px).
- 11/12 (richiesta LU3G): schema della pagina BIP esteso a tutte le pagine prodotto One Team (panoramica titolo/testo affiancati, blocchi numerati, righe di approfondimento, sfondi alternati bianco/blu). Testi, hero, Servizi, Industrie e Prodotti One Team invariati. Ancore, overflow e navigazione verificati.
- 11/12 (richiesta LU3G): Forma Reflect, AutoDoks e PlanMaster: le 3 sezioni sul blu diventano 3 card affiancate su bianco. Transmittal: le 3 sezioni sul blu diventano un unico blocco a schede verticali (come le famiglie della pagina Prodotti One Team); il sottomenu apre la scheda corrispondente.
- 14/12 (richiesta LU3G): pagine prodotto One Team. Grafica dell'header diversa per ogni prodotto (nuove animazioni per PlanMaster, Vault Catalog, Encoder e Transmittal; Forma Reflect e BOMer su grafiche esistenti non usate da altri prodotti); logo sopra il titolo rimosso; linee di divisione a tutta larghezza; sezioni più compatte; sezioni sul blu come card; titoli delle righe su bianco con lo stile dei titoli di sezione; titolo «Servizi» piccolo con collegamento, come «Industrie».
- 14/12 (richiesta LU3G): pagine prodotto, tolte le linee a tutta larghezza sotto «Servizi», sopra «Industrie» e sotto le card Industrie; tolto «Leggi di più» dalle card di Forma Reflect, Transmittal, Geomaster, AutoDoks e PlanMaster (testo intero); Transmittal, elenco numerato nella card «Dal documento alla trasmissione».
- 14/12 (richiesta LU3G): pagine Autodesk, Esri, Accruent e Tecnologie IT passate al template delle pagine prodotto (header blu con grafica animata, sottomenu ad ancore, sezioni a card alternate bianco/blu, righe titolo/testo, Servizi collegati, card «Prodotti» con le altre famiglie). Testi invariati.
- 14/12 (richiesta LU3G): pagine principali dei prodotti (Prodotti One Team, Autodesk, Esri, Accruent, Tecnologie IT). Header blu con illustrazione isometrica diversa per ogni pagina che si costruisce seguendo lo scroll (sezione agganciata su desktop, come la Home; su mobile si costruisce da sola, statica con «riduci movimento»); banda scorrevole con i nomi dei prodotti; corpo sul modello IBM Db2 (prodotti a righe: nome a sinistra, testo e link a destra; righe titolo/testo); su Prodotti One Team le schede sostituite dalle righe (scelta LU3G); titoli finali «Servizi correlati» e «Prodotti correlati». Testi invariati.
- 14/12 (richiesta LU3G): pagine principali dei prodotti. Illustrazioni dell'header più piccole e nello stile a linee luminose delle grafiche d'area (stessi soggetti, stessa costruzione a scroll); prodotti in card affiancate, 4 per riga (2 su tablet, 1 su mobile); loghi dei prodotti rimossi.
- 14/12 (richiesta LU3G): Prodotti One Team, sezioni «Cartografia, reti…» e «Progettazione meccanica…» con card della stessa dimensione in carosello (frecce, contatore, swipe); Autodesk, sezioni «Building e BIM» e «Infrastrutture e territorio» a schede orizzontali come i casi d'uso IBM (titolo, schede, titolo del prodotto, testo e bottone).
- 14/12 (richiesta LU3G): schede orizzontali (stile casi d'uso IBM) anche su Autodesk «Manufacturing», Esri «Prodotti Esri per il GIS» e sulle sezioni a card di Prodotti One Team (i due caroselli restano); Tecnologie IT, «Dalla scelta dell'hardware…»: elenco numerato senza bordi, bottoni invariati.
- 14/12 (richiesta LU3G): Prodotti One Team, tutte le famiglie a schede orizzontali (anche Cartografia e Progettazione meccanica, al posto dei caroselli); Autodesk, sezioni blu a 3 colonne (CAM, simulazione, produzione) e a 2 colonne (Estensioni, Consulenza); Esri e Accruent, sezione blu a 3 colonne; Tecnologie IT, sezione delle 4 tecnologie su bianco a schede orizzontali.
- 14/12 (richiesta LU3G): sezioni blu a colonne (Autodesk, Esri, Accruent), un'unica linea orizzontale continua da bordo a bordo al posto delle linee sulle singole colonne; titoli delle colonne più grandi.
- 14/12/2026 — Richiesta LU3G: sezioni blu a 2/3 colonne (Autodesk, Esri, Accruent) divise da linee verticali tra le colonne al posto della linea orizzontale; titoli grandi mantenuti; su mobile separatori orizzontali tra colonne impilate.
- 14/12/2026 — Check generale (130 pagine a 390 e 1440 px): 0 errori JS, 0 risorse mancanti, 0 scroll orizzontale, un H1 per pagina, 0 link interni rotti; corretti 2 rimandi ad ancore non più esistenti (Autodesk Inventor, ArcGIS Utility Network da /prodotti e dalle pagine Autodesk/Esri) in src/middleware.ts. Filtri news, ricerca, menu mobile, validazione del modulo verificati.
- 21/12/2026 — Richiesta LU3G: nel menu in alto, dopo One Team e prima di Cerca, bottone di cambio lingua «ENG» (solo bottone, nessuna traduzione; visibile anche su mobile accanto alla ricerca). Tra 1101 e 1360 px Cerca diventa solo icona e le voci restano su una riga. Verificato a 390/1101/1280/1440 px.
- 21/12/2026 — Richiesta LU3G: nel menu in alto icone di login e carrello dopo ENG (solo icone, nessuna funzione: l'acquisto dei prodotti verrà definito più avanti); bottone Cerca rimosso dall'header e dal menu mobile (la ricerca resta nel codice). Tra 1101 e 1240 px voci più strette per restare su una riga. Verificato a 390/1101–1440 px, 0 errori JS.
- 22/12/2026 — Richiesta LU3G: note sulle pagine su demo2026, porting del plugin LU3G Page Notes (repo lu3gofficial/lu3g-page-notes) per il sito statico. File in `public/notes/`: `api.php` (API in un file, note e risposte in `notes/data/notes.data.php` creato sul server, mai caricato né cancellato dal deploy FTP; file dati protetti da riga PHP iniziale e .htaccess), `config.php` (solo hash dei codici: ruolo team LU3G e ruolo cliente; codici in chiaro consegnati a LU3G), `boot.js` (accesso con nome e codice), `page-notes.js`/`page-notes.css` (script del plugin senza Elementor/barra admin: pulsante «Note» fisso, «Esci», prompt per Claude con route, template, sezione e testo della zona). Attivazione: `?note` nell'indirizzo; ai visitatori non arriva nessun file (loader inline in Base.astro). Testato in locale con PHP sotto /demo2026: login errato/corretto, nota, risposta, risolta, permessi (il cliente non modifica né elimina note altrui), prompt, persistenza, link ?lu3g-note, mobile 390 px, 0 errori JS.
- 22/12/2026 — Richiesta LU3G: bottone fisso «Aggiungi o consulta le note» in basso a destra su tutte le pagine dell'anteprima (solo con PUBLIC_STAGING): apre l'accesso con nome e codice (cliente o team), dopo l'accesso lascia il posto al pulsante «Note» dello strumento; ?note resta valido. Verificato a 390 e 1440 px (annulla e riapri, accesso, cambio pagina), 0 errori JS.
