# CREATIVE RESEARCH — One Team (LU3G)

Data: 27 novembre 2026 · Riferimento: PROJECT-BRIEF §08, §09, §10, §11, §12, §16, §17, §18, §27
Moodboard consultabile: `research/moodboard.html` (apri il file nel browser; per rigenerarla: `node tools/build-moodboard.mjs`)

---

## 0. Metodo

- **Strumenti**: Playwright + Chrome di sistema, eseguito in locale. Script scritti per questa ricerca, tutti in `tools/`:
  - `tools/analyze.mjs`: prima schermata desktop 1440×900, due screenshot durante lo scroll (circa 45% e 75% della pagina, con rotella reale per attivare ScrollTrigger e Lenis), prima schermata mobile 390×844 @2x. Rileva globali JS (`window.gsap`, `__THREE__`, classi Lenis/Locomotive, Next/Nuxt/Astro), canvas, video e la tipografia calcolata (`getComputedStyle` su h1/h2/p/nav, `document.fonts`).
  - `tools/megamenu.mjs`: apre il mega menu con hover o click (e mobile) e attiva anche una seconda categoria (`SUB=`), per studiare i pattern a due pannelli.
  - `tools/bundle-sniff.mjs`: cerca firme testuali nei bundle JS (GSAP, ScrollTrigger, SplitText, Lenis, Three, GLSL, Lottie…), perché quasi tutti i siti compilano le librerie nel bundle e non le espongono su `window`.
  - `tools/gallery.mjs`: esplora le gallerie, salva uno screenshot ed estrae i link.
  - `tools/ibm-shot.mjs`: caso particolare di IBM (vedi le note).
- **Dati grezzi**: `research/data/<slug>.json` (tecnologia e tipografia), `research/data/<slug>.bundle.json` (firme nei bundle), `research/data/gallery-*.json` (link estratti dalle gallerie).
- **Cookie**: è stato cliccato "Rifiuta / Reject all / Only necessary / Decline" quando presente. Quando un banner offriva solo "Accetta" o "Gestisci" (Arup, IBM), **non è stato accettato nulla**: il banner è stato nascosto via CSS solo per lo screenshot. Nessun login, nessun anti-bot aggirato.
- **Affidabilità**: "verificato" indica un dato letto nel DOM o nel bundle. Le firme nei bundle possono dare falsi positivi: `barba` e `swup` sono stati scartati perché la regex trova parole comuni. "GLSL" indica la presenza di shader, che possono anche provenire da librerie di mappe (Mapbox GL, Cesium).

### Accessibilità delle fonti

| Fonte | Esito |
|---|---|
| awwwards.com (animation / architecture / technology) | **Bloccato**: HTTP 403 (challenge Cloudflare). Documentato in `research/screenshots/gallery-awwwards-animation.png`, non aggirato |
| cssdesignawards.com/website-gallery | **Non disponibile**: HTTP 502 Bad Gateway al momento della ricerca |
| land-book.com | Homepage accessibile. Le **pagine di dettaglio** sono dietro un challenge Cloudflare, quindi gli URL di destinazione sono stati ricavati per dominio |
| godly.website | Reindirizza a un feed (recent.design) i cui link puntano a post su X: poco utile per siti enterprise |
| siteinspire.com (categoria Technology) | OK: fonte di Waabi, Atalanta, Eclipse Space |
| gsap.com/showcase | OK: soprattutto portfolio e siti di agenzia, utile per le tecniche |
| tympanus.net/codrops/hub | OK: fonte di tecniche (vedi §C) |
| resn.com | DNS non risolto (`ERR_NAME_NOT_RESOLVED`). Analizzato il dominio attivo **resn.co.nz** |
| zettajoule.com (da Land-book) | Timeout di connessione: scartato |
| autodesk.com | Bundle non leggibile in headless (0 KB intercettati). Tecnologia rilevata solo dal DOM |
| ibm.com | Cliccare "Required only" ricarica la pagina e produce uno screenshot bianco. Usato `tools/ibm-shot.mjs`, che nasconde soltanto gli overlay fissi |
| fosterandpartners.com mobile | Con user agent iPhone restituisce una **pagina 404** (documentato in `foster-partners-mobile.png`) |

**Totale reference analizzate nel browser: 28** (8 studi creativi, 11 corporate/tech richieste, 9 aggiuntive). Più di 150 screenshot in `research/screenshots/`.

---

## 1. Studi creativi internazionali

### 1.1 Lusion — https://lusion.co/
- **Screenshot**: `research/screenshots/lusion-hero.png`, `lusion-scroll.png`, `lusion-scroll2.png`, `lusion-mobile.png`
- **Estetica**: fondo grigio-lavanda chiarissimo e un unico grande "schermo" scuro con angoli arrotondati, che contiene una scena 3D di oggetti a croce (bianco, nero, blu oltremare). Palette ridotta a tre valori più un blu saturo. Dimostra che un sito molto tecnologico può avere un **fondo chiaro**.
- **Elementi interessanti**: la scena WebGL è contenuta in un riquadro che si allarga con lo scroll invece di occupare tutto lo schermo. Il testo resta su fondo chiaro e quindi leggibile. Micro-indicatori "+" agli angoli e "SCROLL TO EXPLORE" in mono, come segni di registro tipografico. Titoli display molto grandi ("Bold Ideas, Brought to Life") che entrano a metà scroll.
- **Layout**: header minimo (logo, claim su due righe, pill "Let's talk" e "Menu"). Riquadro hero di circa 1200 px centrato con margini laterali di 120 px. Sezioni successive a piena larghezza.
- **Navigazione**: un solo pulsante "Menu" che apre un overlay. Nessun mega menu: è un portfolio.
- **Animazioni**: corpi rigidi con fisica (collisioni) e reazione al cursore, materiali lucidi, scala del contenitore legata allo scroll.
- **Tecnica (verificata)**: Three.js r158, Astro, shader GLSL custom, 3 canvas. Font: Aeonik, IBM Plex Mono, LusionMono.
- **Per One Team**: il principio del **"canvas incorniciato" su fondo bianco** è perfetto per un sito luminoso, con il 3D che resta un oggetto della pagina. Il blu oltremare su bianco e grigio è vicino alla palette del brief (Primary Blue #005BC4). Gli oggetti modulari che si incastrano ricordano l'interoperabilità.
- **Usabilità**: H1 molto piccolo (36 px) rispetto al visual. Messaggio poco esplicito.
- **Performance**: 1,9 MB di JS, fisica in tempo reale e GPU sempre attiva. Richiede di sospendere il rendering fuori viewport e un fallback statico.

### 1.2 Immersive Garden — https://immersive-g.com/
- **Screenshot**: `immersive-garden-hero.png`, `immersive-garden-scroll.png`, `immersive-garden-scroll2.png`, `immersive-garden-mobile.png`
- **Estetica**: grigio carta chiaro, oggetti 3D bianchi in rilievo (gesso, porcellana), serif editoriale sottile (PS Times), testo piccolo e molto spazio vuoto. Atmosfera da galleria d'arte.
- **Elementi interessanti**: transizione da una schermata "manifesto" a un video incorniciato ("Interactive") che sale dal basso. Blocchi di testo serif a 36 px con interlinea 1.2 usati come H2 narrativi. Elementi 3D monocromi che si fondono col fondo (rilievo bianco su bianco).
- **Layout**: centratura assoluta in hero, poi testo a sinistra su colonne strette e media che emergono dal fondo.
- **Navigazione**: "Menu" testuale in alto a destra, "See all projects" in basso a sinistra.
- **Animazioni**: scroll storytelling, SplitText, reveal a maschera dei media, Lottie per piccoli dettagli.
- **Tecnica (verificata)**: Nuxt/Vue, Three.js r151, GSAP con ScrollTrigger e SplitText, Lenis, Lottie, 12 canvas. 3,4 MB di JS.
- **Per One Team**: il **3D monocromo "bianco su bianco"** (edifici e componenti come rilievo in gesso) è una strada sofisticata per BIM e Manufacturing su fondo chiaro, senza effetti neon. Il ritmo lento e cinematografico va riservato a pochi momenti (CTA finale, intro di sezione).
- **Usabilità**: la prima schermata è quasi vuota per oltre 3 secondi (con un'attesa di 3,5 s lo screenshot era vuoto, con 12 s si vede la scena): è un caricamento percepito come intro. Testo a 14 px con basso contrasto.
- **Performance**: pesante (3,4 MB di JS, 12 canvas). Da evitare come modello per le pagine interne.

### 1.3 Active Theory — https://activetheory.net/
- **Screenshot**: `active-theory-hero.png`, `active-theory-scroll.png`, `active-theory-scroll2.png`, `active-theory-mobile.png`
- **Estetica**: ambiente WebGL scuro (verde petrolio e nero), un oggetto vetroso iridescente con "nastri" di luce, particelle e funghi bioluminescenti. Fotorealismo stilizzato.
- **Elementi interessanti**: lo scroll non scorre una pagina ma muove una camera dentro un mondo. Il colore della luce cambia di scena in scena (blu, poi arancio). Navigazione a pillola "Work / Contact" in vetro scuro.
- **Layout**: nessun layout documentale. Pagina alta 900 px: tutto avviene dentro il canvas.
- **Navigazione**: due voci. Il resto del contenuto vive nell'esperienza 3D.
- **Animazioni**: navigazione della camera, particelle, rifrazione, post-processing.
- **Tecnica (verificata)**: motore WebGL proprietario (shader GLSL nel bundle, nessun Three o GSAP riconoscibile), 2,5 MB di JS, font nbarchitekt (mono).
- **Per One Team**: **solo come ispirazione** per l'idea di "mondo connesso" del Concept A. È l'opposto di quello che serve a un sito con 100 pagine e 8 macroaree: scroll alterato, contenuti nascosti, estetica dark permanente con iridescenze (vietata dal brief).
- **Usabilità**: contenuti non indicizzabili né leggibili senza interazione. Scroll hijacking.
- **Performance**: GPU intensiva, molto penalizzante su mobile di fascia media.

### 1.4 Locomotive — https://locomotive.ca/en
- **Screenshot**: `locomotive-hero.png`, `locomotive-scroll.png`, `locomotive-scroll2.png`, `locomotive-mobile.png`
- **Estetica**: alternanza netta tra sezioni a colore pieno (hero rosso con ritratto) e pagine bianche editoriali. Display serif condensato (LocomotiveNew) e Helvetica Now per il testo. Piccoli segni grafici (asterischi, sigle "OPS/DES/DEV") usati come marchi editoriali.
- **Elementi interessanti**: H1 a 70/77 px con parole spezzate da glifi. Paragrafo introduttivo a 26/31 px (scala molto alta: il testo di apertura diventa elemento grafico). Lista di link "Agency →, Careers →" separati da filetti sottili. Media ritagliati e scontornati, posizionati in modo **asimmetrico** su una griglia a 12 colonne.
- **Layout**: griglia editoriale con grandi vuoti, testo spostato a destra e immagine a sinistra-centro, colonne sfalsate.
- **Navigazione**: header testuale in una riga ("Work, Agency, Careers, Store" e "Let's talk"), nessun dropdown.
- **Animazioni**: scroll fluido, reveal tipografici, transizioni tra pagine, WebGL leggero sulle immagini.
- **Tecnica (verificata)**: GSAP con ScrollTrigger e SplitText, Lenis (classe `lenis` sull'html), Three.js r165, Swiper. 3,5 MB di JS.
- **Per One Team**: **modello principale per la composizione editoriale** (20% della direzione indicata dal brief): paragrafo di apertura in scala display, liste di link con filetti, griglia asimmetrica, alternanza tra blocchi di colore pieno (per One Team il blu profondo) e pagine bianche.
- **Usabilità**: alcuni testi a 12–13 px con interlinea stretta. Lo scroll fluido modifica la sensazione naturale (il brief chiede di non alterarlo: se si usa Lenis serve un `lerp` alto e va disattivato su touch e con reduced motion).
- **Performance**: bundle grande, ma il contenuto è HTML reale e quindi indicizzabile.

### 1.5 Unseen Studio — https://unseen.co/
- **Screenshot**: `unseen-hero.png`, `unseen-scroll.png`, `unseen-scroll2.png`, `unseen-mobile.png`
- **Estetica**: rosa cipria, mascotte "occhi" in tratto nero, pulsante "Enter". Neue Montreal per il testo e Saol Display come serif.
- **Elementi interessanti**: identità molto riconoscibile ottenuta con un solo segno animato. Personalità e ironia.
- **Layout e navigazione**: **gate d'ingresso obbligatorio** ("Enter"): lo scroll non produce effetti finché non si entra (i tre screenshot sono identici).
- **Animazioni e tecnica (verificata)**: Three.js r143, GSAP con ScrollTrigger, shader GLSL.
- **Per One Team**: utile solo l'idea di un **segno grafico proprietario animato** (per One Team potrebbe essere il "nodo" o la connessione del logo). Il gate d'ingresso è un **anti-pattern esplicito** del brief ("Intro obbligatorie").
- **Usabilità**: contenuto bloccato dall'intro, testo a 14 px.
- **Performance**: tracker di terze parti numerosi (insightful-cloud, demandbase).

### 1.6 Resn — https://resn.co.nz/ (resn.com non risolve)
- **Screenshot**: `resn-hero.png`, `resn-scroll.png`, `resn-scroll2.png`, `resn-mobile.png`
- **Estetica**: nero assoluto, un poliedro di cristallo che appare dal buio, tipografia Fort Extralight con tracking largo.
- **Elementi interessanti**: rivelazione progressiva tramite luce (il primo screenshot è completamente nero), materiale rifrattivo.
- **Navigazione**: "View all projects", tutto il resto dentro l'esperienza.
- **Tecnica (verificata)**: Three.js, GSAP, GLSL. 5,4 MB di JS (il più pesante del campione). Script HubSpot.
- **Per One Team**: niente di direttamente applicabile oltre al principio della **rivelazione per luce** di un oggetto. La schermata nera iniziale è un anti-pattern (attesa artificiale).
- **Usabilità e performance**: contenuto invisibile all'arrivo, bundle eccessivo.

### 1.7 Obys Agency — https://obys.agency/
- **Screenshot**: `obys-hero.png`, `obys-scroll.png`, `obys-scroll2.png`, `obys-mobile.png`
- **Estetica**: preloader nero con immagine in scala di grigi incorniciata, poi bianco con una colonna verticale di immagini e grandi parentesi quadre "[ ]" come mirino. Logo display OBYS®.
- **Elementi interessanti**: le **parentesi come cursore e mirino** che inquadrano il progetto attivo. Microtipografia a 11 px in colonne sottilissime, indice dei progetti in lista testuale a sinistra.
- **Layout**: asse verticale centrale e testo ai margini: composizione da poster svizzero.
- **Animazioni e tecnica (verificata)**: WebGL custom (GLSL) per le distorsioni delle immagini, font proprietari Obys e ObysSans.
- **Per One Team**: le **parentesi o crocini di inquadratura** sono un segno ingegneristico (crop marks, viewport CAD) riutilizzabile come motivo per evidenziare un elemento in hover o lo stato attivo di un layer GIS. Il preloader no.
- **Usabilità**: 11 px è illeggibile per testi informativi. Preloader.

### 1.8 Studio Freight (ora Darkroom) — https://studiofreight.com/
- **Screenshot**: `studio-freight-hero.png`, `studio-freight-scroll.png`, `studio-freight-scroll2.png`, `studio-freight-mobile.png`
- **Estetica**: fondo avorio, griglia di decine di miniature di progetti disposte come un muro con vuoti calcolati, titolo serif "Moving Missions Forward" (JJannon) al centro, tipografia mono (Publico Text Mono) per la navigazione.
- **Elementi interessanti**: **precisione della griglia** (miniature allineate su moduli quadrati, vuoti come respiro), contatore "16 / 13" in basso a sinistra, header in mono a 14 px.
- **Layout**: griglia modulare che occupa tutto il viewport, con il testo in un vuoto centrale.
- **Animazioni e tecnica (verificata)**: Lenis (sono gli autori della libreria), GSAP con ScrollTrigger, Nuxt.
- **Per One Team**: la **griglia modulare con vuoti** può ispirare la sezione Partner e Tecnologie (loghi su moduli) e il mosaico Industrie. Il mono per micro-etichette (contatori, coordinate) è coerente col linguaggio CAD/GIS.
- **Usabilità**: le miniature senza etichetta non spiegano nulla. Per One Team ogni modulo deve avere testo.
- **Performance**: buona (1,7 MB di JS, nessun canvas).

---

## 2. Reference corporate e tecnologiche

### 2.1 Stripe — https://stripe.com/
- **Screenshot**: `stripe-hero.png`, `stripe-scroll.png`, `stripe-scroll2.png`, `stripe-mobile.png`, `stripe-menu.png`, `stripe-mobile-menu.png`
- **Estetica**: bianco dominante, un unico grande **gradiente mesh animato** (arancio, rosa, viola: palette da non riprendere, ma il principio sì) che taglia la hero in diagonale. Söhne Variable con peso 300 per H1 e H2: autorevolezza ottenuta con la leggerezza, non col grassetto. Indaco come colore d'azione.
- **Elementi interessanti**: H1 di 44/50,6 px con peso 300 e tracking −0,88 px, con la **seconda frase in grigio** nella stessa riga tipografica (gerarchia ottenuta con il colore e non con la dimensione). Loghi clienti in riga subito sotto la CTA. Card dei casi di successo con logo su fondo colorato. Sezioni "lettera annuale" e "libro della settimana": contenuti editoriali dentro un sito di prodotto.
- **Layout**: griglia a 12 colonne con linee verticali sottili visibili in alcune sezioni (guide di costruzione), testo a sinistra e visual a destra. Card con angoli piccoli (4–8 px) e ombre minime.
- **Mega menu**: **a colonne per categoria** ("Pagamenti, Ricavi, Gestione del denaro, Finanza integrata, Altro"), ogni voce con **nome e descrizione di una riga**, card evento a destra e link "Vedi tutti i prodotti" in fondo. Pannello bianco con ombra morbida e animazione di apertura che parte dalla voce. Su mobile: lista con chevron e drill-down, CTA fisse in basso ("Inizia ora", "Contattaci").
- **Animazioni**: gradiente WebGL a flusso lento, globo e particelle nelle sezioni tecniche, micro-hover sulle frecce dei link (la freccia si estende).
- **Tecnica (verificata)**: Next.js, Three.js r178, shader GLSL, 2 canvas, 6,2 MB di JS. Font: sohne-var e Source Code Pro.
- **Per One Team** (30% della direzione indicata dal brief): (1) **un solo gesto visivo forte in hero** su fondo bianco; per One Team non un gradiente generico ma un campo di linee e dati blu; (2) H1 leggero e grande con la seconda metà in tono più chiaro; (3) mega menu con descrizioni di una riga, fondamentale per chi "non conosce il nome esatto della tecnologia" (§15); (4) linee della griglia visibili come segno di ingegneria.
- **Usabilità**: il gradiente rende il testo sovrapposto meno leggibile su alcune parole (in hero il testo passa sopra il colore).
- **Performance**: pesante ma ben ottimizzato (canvas a risoluzione adattiva). Il gradiente WebGL si può sostituire con CSS e SVG per One Team.

### 2.2 Linear — https://linear.app/
- **Screenshot**: `linear-hero.png`, `linear-scroll.png`, `linear-scroll2.png`, `linear-mobile.png`, `linear-menu.png`
- **Estetica**: dark quasi nero, Inter Variable con peso 510 (un peso intermedio, segno di precisione), screenshot reali dell'applicazione come visual principale, giallo e azzurro pastello solo nelle testimonianze.
- **Elementi interessanti**: H1 a 64/64 px (interlinea 1.0), H2 a 48/48 px, tracking −1,4 px: **titoli compatti come blocchi**. Il prodotto reale è l'eroe. Changelog come timeline orizzontale con punti e date. Filetti di 1 px a bassissimo contrasto. Berkeley Mono per i dettagli.
- **Layout**: colonna centrale stretta, sezioni separate da molto nero, titolo di sezione a sinistra e descrizione a destra su due colonne (5 e 7).
- **Mega menu**: pannello compatto e scuro **a 2 colonne con titolo e descrizione** (Intake, Plan and monitor, AI and automations, Build review and ship), più una colonna di link secondari (Integration directory, Changelog, Mobile, Security) e una riga "New" in fondo. Apertura istantanea con fade e leggero spostamento verticale.
- **Animazioni**: piccole animazioni dentro le UI (cursori, stati), reveal discreti. Niente 3D.
- **Tecnica (verificata)**: Next.js, nessuna libreria di animazione riconoscibile nel bundle (CSS e animazioni React). Inter Variable e Berkeley Mono.
- **Per One Team** (15%): rigore dei titoli (interlinea 1.0–1.05, tracking negativo), **pesi intermedi del font variabile**, layout titolo/descrizione 5+7, filetti e mono per i dati, mega menu con descrizioni. Il dark permanente non è adatto (il brief chiede un sito luminoso): va usato solo nelle sezioni blu profondo.
- **Usabilità**: contrasto basso dei testi secondari (grigio su nero).
- **Performance**: ottima rispetto all'effetto ottenuto.

### 2.3 Autodesk — https://www.autodesk.com/
- **Screenshot**: `autodesk-hero.png`, `autodesk-scroll.png`, `autodesk-scroll2.png`, `autodesk-mobile.png`, `autodesk-menu.png`
- **Estetica**: nero e grafite con giallo acido per le promozioni, hero con render di prodotto (veicolo) e video. Font proprietario Artifakt (Legend per display, Element per testo).
- **Elementi interessanti**: hero con H2 a 68/81 px in peso 700. Riga di loghi clienti come "pill" scure. Card "Explore free on-demand learning" con icone a tratto. Footer a 4 colonne molto ordinato.
- **Mega menu (architettura informativa di riferimento, 10% della direzione)**: pannello a tutta larghezza con **3 colonne per settore** (Architecture, Engineering & Construction · Product Design & Manufacturing · Media & Entertainment). Ogni colonna ha una "Collection" con icona e descrizione, poi "Top products" come lista, e a destra una colonna di servizi trasversali (Download, Viewers, Platform Services, Discover, How to buy). In basso il pulsante "View all products". È esattamente il problema di One Team: **settori × prodotti × servizi trasversali**.
- **Animazioni**: video di prodotto, carosello, hover sulle card.
- **Tecnica (verificata)**: Next.js, Three.js r174 (1 canvas), 16 video in pagina.
- **Per One Team**: lo schema "**collezione di settore, poi prodotti principali, poi link trasversali**" va adattato al mega menu Servizi e Industrie. La lingua visiva (nero e giallo, promozioni) no.
- **Usabilità**: tre popup sovrapposti (cookie, cambio paese, promo), H1 reale a 20 px (l'H1 semantico è una piccola etichetta).
- **Performance**: 16 video e molti script di terze parti (speedcurve, upsellit): pesante.

### 2.4 Bentley Systems — https://www.bentley.com/
- **Screenshot**: `bentley-hero.png`, `bentley-scroll.png`, `bentley-scroll2.png`, `bentley-mobile.png`, `bentley-menu.png`
- **Estetica**: header bianco flottante con angoli arrotondati sopra una hero video scura con la parola "Reimagine" gigante in trasparenza. Sotto, fondo bianco e card fotografiche di infrastrutture (trasporti, miniere, acqua). Inter con H1 a 56/62 px, peso 600, tracking −1,68 px. JetBrains Mono per etichette.
- **Elementi interessanti**: **parola gigante in maschera sul video** ("Reimagine" che fa da texture). Sezione "Deep expertise where it matters most" con carosello di settori fotografici. Blocco "Infrastructure depends on the people who get it right" con collage di immagini su fondo nero.
- **Mega menu**: diviso in **"Featured products"** (lista di nomi a due colonne: MicroStation, SYNCHRO 4D, PLAXIS 2D, OpenRoads…) e **"Expand what you can do"** (righe con icona, titolo e descrizione: partner, studenti, catalogo, servizi), più una card promo e un **campo "Search software" dentro il menu**. Pannello bianco staccato dall'header con angoli arrotondati.
- **Animazioni**: video hero, caroselli, hover.
- **Tecnica (verificata)**: Swiper, Video.js, UserWay (accessibilità), Drift, OptiMonk.
- **Per One Team**: il settore è lo stesso (infrastrutture, BIM, digital twin), quindi è un benchmark diretto di contenuto. Ottima l'idea della **ricerca interna dentro il mega menu**. Da evitare: popup promozionali, carosello che nasconde settori.
- **Usabilità**: tre overlay (promo, chat, accessibilità) sopra i contenuti su mobile.
- **Performance**: molti script di terze parti (4,4 MB di JS).

### 2.5 IBM — https://www.ibm.com/
- **Screenshot**: `ibm-hero.png`, `ibm-scroll.png`, `ibm-scroll2.png`, `ibm-mobile.png`, `ibm-menu.png`, `ibm-mobile-menu.png`
- **Estetica**: Carbon Design System. IBM Plex Sans **peso 300 a 54/63 px in blu** (#0f62fe) per l'H1, illustrazioni isometriche azzurre, griglia rigorosa a 16 colonne, angoli a 0 px, nessuna ombra.
- **Elementi interessanti**: **tile quadrate a spigolo vivo** con pittogramma a tratto e freccia in basso a destra (la card "minima" più autorevole del campione). Sezione "Storie di innovazione" con H2 in peso 300. Footer nero con logo a strisce.
- **Mega menu (il migliore per 8 macroaree)**: **due pannelli**: a sinistra le categorie (Artificial intelligence, Data & analytics, DevOps, Integration, Security, Technology business management) con la voce attiva su fondo grigio; a destra il titolo della categoria come link ("Artificial intelligence →") e i prodotti su 3 colonne, ognuno con **nome e descrizione di una riga**; in basso a sinistra la barra blu "Explore all products →". È **il pattern indicato dal brief** (§15): macroaree a sinistra, servizi a destra, accesso sia alla pagina principale sia alle sottopagine.
- **Mobile**: lista con chevron e drill-down a livelli.
- **Animazioni**: minime (fade e slide del pannello, hover sulle tile).
- **Tecnica (verificata)**: web components Carbon for IBM.com (`c4d-*`), Adobe Franklin (rum.hlx.page), Lottie. 26 MB di JS intercettati, in gran parte da terze parti.
- **Per One Team**: **modello del mega menu Servizi** e del principio "autorevolezza attraverso la sottrazione" (spigoli vivi, peso 300, nessuna ombra), coerente con gli anti-pattern del brief (niente angoli eccessivamente arrotondati né ombre diffuse).
- **Usabilità**: modal di cambio paese e banner cookie sovrapposti all'arrivo. Su mobile la hero è dominata dal testo.
- **Performance**: peso di terze parti enorme. Lezione: pochi tag di terze parti.

### 2.6 Hexagon — https://hexagon.com/
- **Screenshot**: `hexagon-hero.png`, `hexagon-scroll.png`, `hexagon-scroll2.png`, `hexagon-mobile.png`, `hexagon-menu.png`, `hexagon-menu-sub.png`
- **Estetica**: bianco, blu navy e azzurro, con banner giallo-lime. Hero "From microns to Mars" con foto di un topografo ritagliata da una **forma diagonale** (taglio a 60°, richiamo all'esagono). Hexagon Akkurat a 67/76 px, peso 400, tracking −2,5 px.
- **Elementi interessanti**: **slash diagonale** come elemento di brand che taglia la fotografia (clip-path). Grande sezione blu con citazione e indicatori di progresso a barre. Story "Burj Khalifa" in carosello con progress bar.
- **Mega menu**: overlay a tutta altezza con barra "Products | Close ×" in blu e **tre pannelli**: a sinistra Featured, Technologies e "Product groups" (Geospatial mapping, Machine control, Measurement and scanning, Monitoring, Operational software, Positioning…) più i link rapidi "Find a product, Find a partner, Contact sales"; al centro i prodotti con descrizione; a destra la card "Technology overview" con immagine. Click per aprire.
- **Tecnica (verificata)**: Next.js, nessuna libreria di animazione. Material Symbols Sharp, Slick carousel.
- **Per One Team**: è il benchmark più vicino come dominio (GIS, misura, reality capture, digital twin). Il **taglio diagonale geometrico sulle foto** è un'idea forte per dare un segno proprietario alle immagini (per One Team il taglio può derivare dalla geometria del logo). Il terzo pannello "editoriale" nel mega menu serve a promuovere un contenuto.
- **Usabilità**: il mega menu a tutta altezza copre tutta la pagina e c'è molto testo piccolo. Caroselli con frecce piccole.
- **Performance**: leggera (0,7 MB di JS).

### 2.7 Palantir — https://www.palantir.com/
- **Screenshot**: `palantir-hero.png`, `palantir-scroll.png`, `palantir-scroll2.png`, `palantir-mobile.png`
- **Estetica**: fotografia cinematografica desaturata a tutto schermo (microscopio, paracadute), poi **lista di prodotti in tipografia enorme e sottile** (Gotham, Foundry, Ontology, Apollo) con descrizione di una riga e numerazione discreta a destra (".2 .3 .4"). Font Alliance No.1 e No.2.
- **Elementi interessanti**: **indice tipografico dei prodotti** (la lista è la navigazione), grandi CTA rettangolari "Request a Demo →" e "Start Building →" a mezza pagina, footer con elenchi densissimi di settori e casi.
- **Layout**: tutto a sinistra, molto spazio vuoto a destra, numerazione a margine.
- **Navigazione**: hamburger più "Get Started" e ricerca. Il menu completo è in overlay.
- **Animazioni**: transizioni di immagini, SplitText sui titoli, sfocatura dei titoli in uscita durante lo scroll (visibile in `palantir-scroll.png`: "Gotham" sfumato in alto).
- **Tecnica (verificata)**: Next.js, GSAP con ScrollTrigger e SplitText. 6 video.
- **Per One Team**: **l'indice tipografico numerato** è una soluzione elegante per presentare le 8 macroaree in homepage senza card identiche (§16: "numerazioni discrete"). Le CTA rettangolari grandi sono adatte alla chiusura di pagina.
- **Usabilità**: H1 semantico a 18 px, il menu nascosto dietro l'hamburger anche su desktop riduce la scopribilità.
- **Performance**: 5,9 MB di JS e 6 video.

### 2.8 Siemens — https://www.siemens.com/
- **Screenshot**: `siemens-hero.png`, `siemens-scroll.png`, `siemens-scroll2.png`, `siemens-mobile.png`, `siemens-menu.png`, `siemens-menu-sub.png`, `siemens-mobile-menu.png`
- **Estetica**: petrolio e blu notte (#000028), verde acqua come accento, fotografie con grafiche lineari turchesi sovrapposte. Siemens Sans Black (peso 900) per i titoli a 32/44 px.
- **Elementi interessanti**: "A network of problem solvers": card fotografiche con overlay turchese e categoria in maiuscoletto. Sezione con mosaico di 4 card su fondo blu notte, una delle quali a colore pieno.
- **Mega menu**: **due pannelli su fondo blu notte**: a sinistra 11 categorie di prodotto con chevron (Connectivity, Control, Data cloud, Energy, **Drive technology**, Product design and lifecycle…); alla selezione si apre a destra un pannello con il titolo della categoria, sottogruppi (Electric drives, Industrial controls, Motors) e righe "nome prodotto | descrizione" separate da filetti; a destra "Explore catalog: See all products". Su mobile: lista a drill-down su fondo blu.
- **Tecnica (verificata)**: Astro, nessuna libreria di animazione. Usercentrics, Amplitude.
- **Per One Team**: **variante "dark" del pattern a due pannelli**, adatta all'header nelle sezioni blu profondo. Le **righe nome/descrizione separate da filetti** sono più leggibili delle colonne di Stripe quando i servizi sono 10–12.
- **Usabilità**: pannello destro vuoto finché non si seleziona una categoria (in `siemens-menu.png` è vuoto): **da evitare**; per One Team la prima macroarea va mostrata già aperta.
- **Performance**: leggera (0,9 MB di JS).

### 2.9 Dassault Systèmes — https://www.3ds.com/
- **Screenshot**: `3ds-hero.png`, `3ds-scroll.png`, `3ds-scroll2.png`, `3ds-mobile.png`, `3ds-menu.png`
- **Estetica**: blu Dassault su bianco, hero con render 3D di **cubi voxel blu-ciano che si disgregano** (metafora "virtual twin"), pill bianche come CTA. Font proprietario "3ds".
- **Elementi interessanti**: il visual dei cubi che si scompongono è vicino al Concept C di One Team (layer e geometrie che si separano). Card cliente scure con logo, testo e "Learn more". Footer chiaro a 4 colonne.
- **Mega menu**: a colonne per tipo (Industrial AI Solutions · Featured products in 2 colonne con nome e claim di una riga: 3DEXPERIENCE, 3DVIA, BIOVIA, CATIA, DELMIA, ENOVIA, GEOVIA, SIMULIA, SOLIDWORKS · Buy · Partners). Testo blu su bianco, nessuna immagine.
- **Animazioni**: GSAP con ScrollTrigger (verificato), video.
- **Tecnica (verificata)**: Vue, GSAP 3.10.2 esposto su `window`, Swiper.
- **Per One Team**: il **mega menu solo tipografico con claim di una riga per prodotto** è adatto alla voce "Tecnologie e prodotti". La metafora voxel e virtual twin conferma la strada del Concept C, che però va eseguita in modo più astratto e lineare (wireframe) per evitare l'effetto "render stock".
- **Usabilità**: titolo hero piccolo rispetto al visual, molti caroselli.
- **Performance**: media (3,5 MB di JS).

### 2.10 Arup — https://www.arup.com/
- **Screenshot**: `arup-hero.png`, `arup-scroll.png`, `arup-scroll2.png`, `arup-mobile.png`, `arup-services-finder.png`
- **Estetica**: **serif editoriale Spectral** a 68/75 px con tracking molto negativo (−4,76 px), su bianco, fotografie documentarie di persone al lavoro, footer **rosso Arup pieno**.
- **Elementi interessanti**: il serif a grande dimensione dà un tono umano e da ricerca a una società di ingegneria. Titoli dei progetti grandi e sobri. Footer a colore pieno con descrizione aziendale a sinistra e link a destra.
- **Navigazione**: header testuale a due gruppi (Markets, Services, Projects, Insights | About, Careers, News, Contact). La voce **Services porta a una pagina "finder"** con barra "Search services" e filtri a chip per **Services** e **Markets** (`arup-services-finder.png`) invece che a un dropdown.
- **Animazioni**: GSAP con ScrollTrigger e SplitText (verificati), video in hero, Swiper.
- **Per One Team**: il **finder dei servizi con ricerca e filtri incrociati servizi × settori** è un'ottima soluzione per la pagina indice Servizi e per il componente "La soluzione parte dai processi" (§16), utile per gli utenti non tecnici. Il footer a colore pieno funziona bene per la CTA finale in blu istituzionale.
- **Usabilità**: il banner cookie offre solo "Manage" o "Accept" (nessun "Reject" diretto). Per One Team serve un "Rifiuta" al primo livello.
- **Performance**: 11 video in pagina.

### 2.11 Apple MacBook Pro — https://www.apple.com/macbook-pro/
- **Screenshot**: `apple-macbook-pro-hero.png`, `apple-macbook-pro-scroll.png`, `apple-macbook-pro-scroll2.png`, `apple-macbook-pro-mobile.png`. La pagina prodotto vera è in https://www.apple.com/macbook-pro/proled-xdr-display/ : `apple-macbook-pro-proled-hero.png`, `-scroll.png`, `-scroll2.png`, `-mobile.png`
- **Nota**: a novembre 2026 `/macbook-pro/` è una **pagina di scelta tra due modelli** (PROLED XDR e Liquid Retina XDR). Lo storytelling è nelle sottopagine.
- **Estetica**: nero, prodotto illuminato, SF Pro Display. H1 a 32 px con "eyebrow" più titolo display grande ("A screen come true."). Card arrotondate bianche nella sezione "Keep exploring Mac".
- **Elementi interessanti**: **sotto-navigazione locale sticky** (Overview, Tech Specs, Compare, Buy): pattern utile per le pagine prodotto di One Team (al posto della sidebar "In questa pagina", vietata). Sequenze a immagini legate allo scroll, testo che entra per frasi.
- **Animazioni**: sequenze di frame su canvas, video legati allo scroll, Lottie, WebGL (verificati: GLSL, Lottie, Three). 13 video.
- **Per One Team**: **storytelling a capitoli** con un'idea per schermata (per l'esplosione Manufacturing: un componente che si scompone legato allo scroll, con didascalie che compaiono per frasi). La **sub-nav orizzontale sticky** per le pagine prodotto lunghe.
- **Usabilità**: note legali lunghissime, molte sezioni dipendenti dallo scroll.
- **Performance**: pagina alta 39.450 px con 13 video. Funziona solo con un controllo rigoroso del caricamento lazy.

---

## 3. Reference aggiuntive dalle gallerie e dalla ricerca

Selezionate per il dominio (energia, spazio, geospaziale, ingegneria, architettura, deep-tech B2B) e per come organizzano informazioni complesse. La fonte è indicata per ciascuna.

### 3.1 Waabi — https://waabi.ai/ (da SiteInspire, Technology)
- **Screenshot**: `waabi-hero.png`, `waabi-scroll.png`, `waabi-scroll2.png`, `waabi-mobile.png`
- **Estetica**: fotografia cinematografica di un camion autonomo, titolo display (Zagma) a 60/54 px con interlinea inferiore a 1 ("Built to think. Born to haul."), puntino corallo come unico accento. Navigazione a pillola bianca centrata.
- **Elementi interessanti**: tre card verticali a tutta altezza (Waabi World, Mixed Reality Testing, Waabi Driver) che spiegano la piattaforma in tre parole. News con data in mono. Chiusura "Build Physical AI with us." in serif grande su bianco.
- **Tecnica (verificata)**: Lenis. Interlinea negativa sui titoli.
- **Per One Team**: **la piattaforma spiegata in 3 tile verticali** (utile per la sezione Ricerca: ECOFACT e INTEGRATES). Alternanza foto scura e bianco editoriale.
- **Criticità**: navigazione a 10 px, troppo piccola.

### 3.2 Kindle Energy — https://www.kindle-energy.com/ (da Land-book)
- **Screenshot**: `kindle-energy-hero.png`, `kindle-energy-scroll.png`, `kindle-energy-scroll2.png`, `kindle-energy-mobile.png`
- **Estetica**: fotografia industriale (centrali elettriche, operatori) con grading caldo. Neue International (nbInternational) a peso 300, H2 50/45 px. Barra di navigazione grigia traslucida con capitoli **Develop · Construct · Operate · Optimize · Invest**.
- **Elementi interessanti**: **il ciclo di vita dell'asset come struttura del sito**: la navigazione principale coincide con le fasi del ciclo di vita, con un indicatore di avanzamento a segmenti in basso a sinistra durante lo scroll. Le scene passano dalla foto reale a un **render isometrico arancione dell'impianto** (fisico → digitale).
- **Tecnica (verificata)**: GSAP con ScrollTrigger e Lottie. Pagina alta 24.000 px.
- **Per One Team**: è la reference più diretta per la **motion graphic Asset Lifecycle** (§17), con le fasi come capitoli e un indicatore segmentato, e per il passaggio da **foto reale a modello** (BIM "Physical to Digital").
- **Criticità**: pagina lunghissima, banner cookie con solo "Accept". La barra traslucida è al limite del glassmorphism (da non riprendere).

### 3.3 Atalanta — https://www.atalanta.tech/ (da SiteInspire, Technology)
- **Screenshot**: `atalanta-hero.png`, `atalanta-scroll.png`, `atalanta-scroll2.png`, `atalanta-mobile.png`
- **Estetica**: grigio caldo scuro, Terra vista dall'orbita, testo display sottile (MD Lorien) con la parte importante in bianco e il resto in grigio ("Provably correct decision-making for **the world's most important missions**"). Etichette FK Aktual a 12 px con tracking 3%.
- **Elementi interessanti**: **linee verticali di griglia visibili** su tutta la pagina (colonne a vista), torre di raffreddamento come immagine "Argo for Energy", form di contatto integrato nella griglia.
- **Tecnica (verificata)**: GSAP con ScrollTrigger e SplitText.
- **Per One Team**: **la griglia a 12 colonne resa visibile** con filetti all'1–4% di opacità come segno di ingegneria. Titolo con evidenziazione per tono (bianco e grigio).
- **Criticità**: contrasto basso del grigio su grigio.

### 3.4 Eclipse Space — https://www.eclipse.space/ (da SiteInspire, Technology)
- **Screenshot**: `eclipse-space-hero.png`, `eclipse-space-scroll.png`, `eclipse-space-scroll2.png`, `eclipse-space-mobile.png`
- **Estetica**: satellite su fondo nero, poi **sezioni bianche con disegno tecnico a linea di un globo e delle orbite** (illustrazione a tratto grigio), titolo display enorme in outline ("ECLIPSE. OWNED BY YOU") a 130 px. Header con nav in Gorton Perfected (mono tecnico) e CTA nera "Contact".
- **Elementi interessanti**: il **disegno tecnico a linea come illustrazione principale su fondo bianco**. Ora locale ("LOCAL TIME") in basso a sinistra, come dettaglio da strumento.
- **Tecnica (verificata)**: Webflow, GSAP con ScrollTrigger, Lenis, Lottie.
- **Per One Team**: **illustrazioni tecniche a tratto sottile su bianco** (stile CAD) per GIS (reticolato e curve di livello) e BIM (sezioni e assonometrie). È la traduzione "luminosa" del linguaggio tecnico richiesto dal brief.
- **Criticità**: un titolo outline così grande riduce la leggibilità.

### 3.5 Cesium — https://cesium.com/ (scelta per il dominio: GIS 3D e digital twin)
- **Screenshot**: `cesium-hero.png`, `cesium-scroll.png`, `cesium-scroll2.png`, `cesium-mobile.png`, `cesium-menu.png`
- **Estetica**: blu notte e petrolio, globo 3D e città fotogrammetriche, Roboto a peso 900 per gli H2 (40/44 px), CTA gialla.
- **Elementi interessanti**: tre blocchi "Performant / Precise / Open" con thumbnail di **3D Tiles reali** (città, terreni): la tecnologia mostrata con dati autentici. Footer petrolio con colonne e blog.
- **Mega menu**: dropdown verticale con prodotti, descrizione e sottolink indentati (Cesium ion > Self-Hosted, 3D Tiling Pipeline…): funziona per 6–8 voci, non per 8×12.
- **Tecnica (verificata)**: GLSL (CesiumJS), UserWay.
- **Per One Team**: riferimento di **contenuto** per GIS e digital twin (cosa mostrare: tile 3D, terreno, città). Lo stile visivo è troppo datato e generico.
- **Criticità**: dropdown lungo e stretto, carosello eventi in hero.

### 3.6 Esri — https://www.esri.com/en-us/home (scelta per il dominio: GIS)
- **Screenshot**: `esri-hero.png`, `esri-scroll.png`, `esri-scroll2.png`, `esri-mobile.png`, `esri-menu.png`, `esri-mobile-menu.png`
- **Estetica**: hero scura con mappa 3D di una città e heatmap (viola e giallo: palette da evitare), Avenir Next.
- **Mega menu**: **4 colonne tematiche** (ArcGIS · Capabilities · Buy ArcGIS · Featured product con immagine), ogni voce con nome e descrizione, pulsanti "All products →" e "All capabilities →" per colonna. Su mobile: lista a drill-down a 5 voci con "Sign In" in fondo.
- **Tecnica (verificata)**: molti script di marketing (ZoomInfo, AdRoll, Pardot, Marketo): 8 MB di JS.
- **Per One Team**: è il partner tecnologico GIS di riferimento del settore. Utile la **colonna "Capabilities"** (navigare per capacità e non per prodotto) per chi non conosce i nomi delle tecnologie (§15).
- **Criticità**: peso delle terze parti, heatmap viola.

### 3.7 Anduril — https://www.anduril.com/ (deep-tech industriale, enterprise premium)
- **Screenshot**: `anduril-hero.png`, `anduril-scroll.png`, `anduril-scroll2.png`, `anduril-mobile.png`
- **Estetica**: fotografia e video aerei a tutto schermo, Helvetica Now Display (H2 40/50 px), nero e grigio, prodotti come **pannelli a tutta larghezza con nome grande** (ArsenalOS™, Arsenal-1) e immagine a destra. Tipografia di prodotto "Roadrunner / Menace / Dive-XL" sopra fotografie.
- **Elementi interessanti**: **liste di prodotto a fasce orizzontali** (nome a sinistra, render a destra, filetto tra le fasce) leggibili e scalabili. Navigazione per domini ("Air, Land, Sea, Space, Lattice, Arsenal").
- **Tecnica (verificata)**: Lenis, SplitText, GLSL.
- **Per One Team**: **le fasce orizzontali** sono un'alternativa alle card per la pagina "Tecnologie e prodotti" (prodotti proprietari distinti dalle piattaforme). La navigazione per domini si adatta alle macroaree.
- **Criticità**: tono militare. Su mobile il titolo in maiuscolo occupa tutto lo schermo.

### 3.8 Foster + Partners — https://www.fosterandpartners.com/ (architettura)
- **Screenshot**: `foster-partners-hero.png`, `foster-partners-scroll.png`, `foster-partners-scroll2.png`, `foster-partners-mobile.png` (pagina 404 con user agent mobile)
- **Estetica**: fotografia architettonica a tutto schermo, poi **mosaico "Expertise" su fondo grafite** (Engineering, Technology and Research, Interiors, Urban and Landscape Design, Workplace Consultancy) con didascalie in basso a sinistra su ogni immagine. Open Sans, header minimo.
- **Elementi interessanti**: **mosaico asimmetrico di discipline** (una tile grande e 4–5 piccole) che non sembra una griglia di card identiche.
- **Tecnica (verificata)**: nessuna libreria di animazione, 0,7 MB di JS, Google Maps.
- **Per One Team**: modello per il **mosaico delle 6 industrie** (§16: "layout a mosaico") con didascalie sovrapposte leggibili.
- **Criticità**: versione mobile rotta (404), tipografia generica.

### 3.9 Mapbox — https://www.mapbox.com/ (piattaforma geospaziale B2B)
- **Screenshot**: `mapbox-hero.png`, `mapbox-scroll.png`, `mapbox-scroll2.png`, `mapbox-mobile.png`, `mapbox-menu.png`, `mapbox-menu-sub.png`
- **Estetica**: bianco, blu Mapbox (#4264fb), Cera Pro a peso 700 (H2 56/70 px), mappe reali come visual e UI di navigazione in device.
- **Elementi interessanti**: card "99.99%" sovrapposta a una mappa. **Città isometrica a wireframe con pin** (sezione "Your partner in innovation"). Mappe tematiche reali.
- **Mega menu**: **due pannelli chiari**: a sinistra 6 categorie con icona (Maps, Navigation, Search, AI, Data, Self-hosted), a destra il titolo della categoria con descrizione, poi i prodotti su 2 colonne con nome, descrizione e badge "NEW". **Al cambio categoria il pannello destro si aggiorna in hover** (`mapbox-menu-sub.png`, Navigation attivo). Altezza contenuta (circa 200 px).
- **Tecnica (verificata)**: GSAP con ScrollTrigger, Lottie, GLSL (Mapbox GL), Swiper.
- **Per One Team**: è il **pattern a due pannelli in versione chiara e compatta**, quello più vicino allo stile luminoso richiesto. La **città isometrica a wireframe** è vicina alla motion graphic GIS e BIM.
- **Criticità**: le icone colorate nella colonna sinistra sono decorative.

### 3.10 Tecniche di creative coding (Codrops e GSAP Showcase, non reference di sito)
Dalla Codrops Hub e dallo showcase GSAP (`research/screenshots/gallery-codrops-hub.png`, `gallery-gsap-showcase.png`) le tecniche pertinenti sono:
- *On-Scroll Animation Ideas for Sticky Sections* (2024): pinning con cambi di stato, per i layer GIS.
- *Staggered 3D Grid Animations with Scroll-Triggered Effects* (2024): griglie 3D con stagger, per la composizione dei layer.
- *Some On-Scroll Text Highlight Animations* (2024): evidenziazione progressiva del testo, per la sezione editoriale "Trasformiamo competenze…".
- *Animated Product Grid Preview with GSAP & Clip-Path* (2025): anteprime con clip-path, per i servizi in hover.
- *How to Create Responsive and SEO-friendly WebGL Text* (2025): testo HTML reale sincronizzato con WebGL.
- *Matrix Sentinels: dynamic particle trails with TSL* (2025): scie di particelle, per i flussi dati della System Integration (da semplificare).

---

## 4. Sintesi

### (a) Mega menu per 8 macroaree × fino a 12 sottoservizi

Confronto dei pattern osservati:

| Pattern | Esempi | Pro | Contro per One Team |
|---|---|---|---|
| Colonne per categoria, tutte visibili | Stripe, 3DS, Esri, Autodesk | Tutto a colpo d'occhio | Con 8×12 = 96 voci diventa un muro di testo |
| **Due pannelli: categorie a sinistra, dettaglio a destra** | **IBM, Mapbox, Siemens** | Scala a 8×12, un livello solo, pagina principale e sottopagine raggiungibili | Richiede gestione accurata dell'hover (intento diagonale) e della tastiera |
| Tre pannelli con promo | Hexagon | Spazio per contenuti in evidenza | Overlay a tutta altezza, pesante |
| Finder con ricerca e filtri | Arup, Bentley (search nel menu) | Ottimo per chi non conosce i nomi | Non sostituisce il menu, lo affianca |
| Indice tipografico | Palantir | Elegante e minimale | Non scala oltre 6–8 voci |

**Raccomandazione per One Team: mega menu "Servizi" a due pannelli, chiaro, a tutta larghezza, con altezza costante.**
1. **Colonna sinistra (3 colonne su 12)**: le 8 macroaree in lista verticale con numerazione mono discreta (01–08), nome e descrizione di 4–6 parole visibile solo sulla voce attiva. La voce attiva ha una barra verticale Electric Blue di 2 px e il fondo Ice Blue (#EAF2FC). **La prima macroarea è già aperta all'apertura** (evitare il pannello vuoto di Siemens).
2. **Pannello destro (9 colonne)**: in testa il nome della macroarea come link alla pagina principale ("BIM →"), con una frase descrittiva. Sotto, fino a 12 sottoservizi su **3 colonne × 4 righe**, ciascuno con nome e descrizione di una riga (pattern Stripe e IBM), oppure righe separate da filetti (Siemens) se le descrizioni sono lunghe. A destra un piccolo visual tecnico statico (miniatura della motion graphic della macroarea, in SVG) o un link a un caso reale.
3. **Riga di servizio in fondo**: "Tutti i servizi →" · campo "Cerca un servizio o una tecnologia" (Bentley e Arup) · CTA "Parla con un esperto".
4. **Interazione**: apertura al click su desktop (e in hover con un ritardo di intento di 120–150 ms). Cambio categoria in hover con **tolleranza diagonale** (safe triangle) e in click o focus. Navigazione da tastiera con frecce su/giù nella lista e Tab verso il pannello destro, Esc per chiudere, `aria-expanded` e `aria-controls` come in IBM e Siemens. Animazioni: apertura in 200–240 ms (opacità e translateY di 8 px, ease-out), cambio categoria come crossfade da 150 ms del pannello destro con stagger da 20 ms delle righe, chiusura in 150 ms. Niente rimbalzi.
5. **Mobile** (Stripe, IBM, Siemens, Esri): pannello a schermo intero, voci di primo livello con chevron, **drill-down di un livello** con "← Indietro" e il link alla pagina principale della macroarea in cima al secondo livello. CTA "Contatti" fissa in basso (Stripe). Ricerca in cima.
6. Gli altri menu (Industrie, Tecnologie e prodotti, Azienda) sono più semplici: colonne tipografiche (3DS) con eventualmente una card editoriale.

### (b) Pattern tipografici osservati

Valori calcolati nel browser (H1 e H2 = dimensione/interlinea, peso, tracking):

| Sito | Font | H1 | H2 | Nota |
|---|---|---|---|---|
| Stripe | Söhne Var | 44/50,6 px · 300 · −0,88 | 32/35,2 · 300 | Peso leggero = autorevolezza |
| Linear | Inter Variable | 64/64 · 510 · −1,41 | 48/48 · 510 · −1,06 | Interlinea 1.0, peso intermedio |
| IBM | IBM Plex Sans | 54/63 · 300 | 54/63 · 300 | Leggero e blu |
| Bentley | Inter | 56/62 · 600 · −1,68 | 20/26 · 600 | Mono JetBrains per le etichette |
| Hexagon | Akkurat | 67/76 · 400 · −2,50 | 44/48 · 400 · −1,70 | Neo-grotesk svizzero |
| Arup | Spectral (serif) | 68/75 · 400 · −4,76 | idem | Serif editoriale per l'ingegneria |
| Locomotive | LocomotiveNew + Helvetica Now | 70/77 · 400 | 26/31 (lead) | Paragrafo di apertura in scala display |
| Mapbox | Cera Pro | — | 56/70 · 700 | Geometrico |
| Waabi | Zagma | — | 60/54 · 400 · −1,8 | Interlinea < 1 |
| Kindle | Neue International | — | 50/45 · 300 · −0,5 | Leggero, interlinea < 1 |
| Eclipse | Display custom + Gorton (mono) | — | 130/139 | Mono tecnico per la nav |
| Lusion | Aeonik + IBM Plex Mono | 36/40 | 22/30 | Mono per i segni di registro |

**Regolarità emerse**
- **Display neo-grotesk o grotesk leggero** (peso 300–510) con **tracking negativo** proporzionale alla dimensione (circa −2/−3% a 56–70 px) e **interlinea 1.0–1.1** sui titoli. Il grassetto 700+ compare solo nei siti più datati (Cesium, Siemens, Autodesk).
- **Una famiglia mono complementare** per etichette, numerazioni, coordinate, date e metadati (Stripe, Linear, Bentley, Lusion, Eclipse, Studio Freight): è il ponte naturale verso il linguaggio CAD e GIS.
- **Testo corrente a 16–20 px** con interlinea 1.5–1.6 nei siti corporate. Lead paragraph a 20–26 px (Hexagon 20/28, Locomotive 26/31).
- **Gerarchia per tono** (seconda frase in grigio o blu chiaro: Stripe, Atalanta) più che per dimensione.
- Un serif (Arup, Immersive Garden, Waabi, Studio Freight) dà calore editoriale, ma è sempre una seconda voce.

**Scala consigliata (fluida, rapporto circa 1.25 su mobile e 1.333 su desktop)**
- Display H1: `clamp(2.75rem, 1.6rem + 4.6vw, 6rem)`, interlinea 1.02, tracking −0.035em, peso 400–500
- H2 editoriale: `clamp(2rem, 1.3rem + 2.6vw, 3.75rem)`, interlinea 1.08, tracking −0.025em
- H3: `clamp(1.375rem, 1.1rem + 0.9vw, 1.75rem)`, interlinea 1.2, tracking −0.01em
- Lead: `clamp(1.125rem, 1rem + 0.5vw, 1.5rem)`, interlinea 1.45
- Body: 1.0625rem (17 px), interlinea 1.6, larghezza massima 66ch
- Etichetta mono: 0.75–0.8125rem, maiuscolo, tracking +0.06em

### (c) Tecniche di motion applicabili

Principio generale: **CSS e SVG come base, GSAP con ScrollTrigger per le timeline legate allo scroll, Three.js (o React Three Fiber) solo per la hero e al massimo uno o due momenti di livello 1**. Il campione mostra che i siti corporate più autorevoli (IBM, Siemens, Hexagon, Linear) ottengono la qualità con pochissimo motion, mentre gli studi (Active Theory, Resn) sacrificano contenuto e performance.

| Ambito | Tecnica proposta | Riferimenti osservati | Implementazione |
|---|---|---|---|
| **Hero** | Canvas incorniciato su fondo bianco (non full-bleed scuro) con una scena di **linee e punti blu**: geometrie di edifici, infrastrutture e territorio in wireframe che si connettono progressivamente. Reazione leggera al cursore, nessuna intro: il testo H1 è visibile subito. | Lusion (riquadro su fondo chiaro), Stripe (un solo gesto forte), Eclipse (tratto tecnico su bianco), 3DS (geometrie che si scompongono) | Three.js con `LineSegments` e `Points` (pochi draw call), `frameloop="demand"` e pausa con IntersectionObserver. Fallback SVG statico e `prefers-reduced-motion`. In alternativa (se il 3D risulta amatoriale) SVG e Canvas 2D isometrico |
| **BIM — Physical to Digital** | Edificio fotografico → disegno tecnico → nuvola di punti → wireframe → modello BIM → schede informative, guidato dallo scroll in una sezione pinned | Kindle Energy (foto → render isometrico), Apple (capitoli per schermata), Immersive Garden (monocromo bianco) | GSAP ScrollTrigger con `scrub` su una timeline SVG (`stroke-dashoffset` per il disegno, maschere `clip-path` tra gli stati). La nuvola di punti in Canvas 2D o Three `Points` (circa 20–40k punti) |
| **GIS — Layered Geography** | Layer cartografici (curve di livello, reticolo, reti, infrastrutture, etichette di coordinate) che si separano in assonometria e si ricompongono | 3DS (layer), Mapbox (città isometrica a wireframe), Codrops "Staggered 3D Grid" | CSS 3D transforms (`rotateX(55deg) rotateZ(-45deg)` e `translateZ` per layer) con SVG dentro ogni layer, scrub GSAP. Nessun WebGL necessario |
| **Manufacturing — Exploded View** | Componente meccanico che si scompone lungo un asse con linee di quota e callout dati | Apple (sequenza legata allo scroll), Hexagon (immagini di metrologia) | Preferibile un **SVG assonometrico** a parti separate animate in translate più linee di quota disegnate. In alternativa un GLB leggero (< 300 KB, Draco) in Three.js con esplosione in scrub |
| **Asset Lifecycle** | Ciclo a capitoli (asset, documentazione, manutenzione, dati operativi, sensori, informazioni) con un indicatore segmentato | Kindle Energy (Develop → Optimize, progress a segmenti) | Sezione pinned con stati discreti (non scrub continuo), anello o percorso SVG con un nodo che avanza. Accessibile anche come lista statica |
| **System Integration — Connected Intelligence** | Grafo di nodi (BIM, GIS, ERP, EAM, CMMS, IoT, AI, Digital Twin, Data platform, Enterprise apps) con **animated beams** e pacchetti che viaggiano lungo i collegamenti. In hover su un nodo si accendono i suoi flussi e compare una didascalia | Stripe (linee di connessione), Linear (precisione), Codrops "particle trails" (semplificato) | SVG con `<path>` e `stroke-dasharray` animato in CSS (`@keyframes` sul dashoffset) per i flussi. GSAP solo per gli stati interattivi. Pausa fuori viewport. Etichette HTML reali |
| **Tipografia** | Reveal per riga a maschera (non per lettera), evidenziazione progressiva del testo editoriale | Locomotive, Palantir, Immersive Garden (SplitText) | SplitText (gratuito da GSAP 3.13) o CSS `animation-timeline: view()` con fallback |
| **Mega menu e micro-interazioni** | Fade e translate di 8 px, crossfade del pannello, frecce che si estendono in hover | Stripe, Linear, IBM | Solo CSS (transizioni da 150–240 ms) |
| **Scroll** | **Scroll nativo** (il brief vieta di alterarlo). Lenis eventualmente solo su desktop con `lerp` alto, disattivato con reduced motion e su touch | Studio Freight, Locomotive, Waabi | Valutare in MOTION-SYSTEM.md. Default: nessuno smooth scroll |

### (d) Cosa evitare (osservato nel campione)
1. **Intro, gate e preloader obbligatori**: Unseen ("Enter"), Obys, Resn (schermata nera), Immersive Garden (oltre 3 s di vuoto).
2. **Scroll hijacking e contenuti dentro il canvas**: Active Theory e Resn (contenuti non leggibili né indicizzabili).
3. **Pannello destro vuoto nel mega menu** finché non si sceglie una categoria (Siemens). Mega menu a tutta altezza che copre la pagina (Hexagon).
4. **Overlay sovrapposti all'arrivo** (cookie, paese, promo, chat): Autodesk, Bentley, IBM. Banner senza "Rifiuta" al primo livello (Arup, Kindle).
5. **H1 semantico minuscolo** con un titolo visivo diverso (Autodesk 20 px, Palantir 18 px, Lusion 36 px): un problema per SEO e gerarchia.
6. **Testi a 10–12 px** per informazioni utili (Waabi, Obys, Studio Freight) e grigio su grigio a basso contrasto (Atalanta, Linear).
7. **Gradienti mesh viola, rosa e arancio** (Stripe), heatmap viola (Esri), iridescenze e neon (Active Theory), barre traslucide in vetro (Kindle, Active Theory): vietati da §11.
8. **Caroselli che nascondono settori o casi** (Bentley, Hexagon, Siemens, Cesium).
9. **Peso di terze parti** (IBM 26 MB di JS intercettati, Esri 8 MB, Resn 5,4 MB): limitare i tag.
10. **Render 3D "stock"** (voxel lucidi, globi generici): se un 3D non raggiunge la qualità di Lusion, meglio SVG e tratto tecnico (§16).

---

## 5. Direzione artistica proposta per One Team

### Nome di lavoro: **"Blueprint in Light"** (concept interno: *Connected Intelligence – Engineering the Digital World*, da non usare come claim)

**Idea**: il sito come un **foglio tecnico luminoso** su cui il mondo fisico (edifici, territorio, impianti, asset) viene progressivamente **misurato, disegnato e connesso**. Il bianco è il foglio. Il blu è l'inchiostro tecnico: il segno sottile del disegno, il dato, la connessione. Le sezioni **blu profondo** sono i momenti in cui il sistema è "acceso" (System Integration, CTA finale, Ricerca), come uno schermo di controllo dentro la pagina e non come una dark mode.

Combinazione indicata dal brief, tradotta in decisioni:
- **Stripe (30%)**: un solo gesto visivo forte per sezione. Mega menu con descrizioni. Griglia a 12 colonne con filetti visibili. H1 leggero con frase secondaria in tono.
- **Lusion (25%)**: 3D o motion graphic **incorniciato** su fondo chiaro, oggetti modulari che si incastrano. Segni di registro in mono (+, coordinate, contatori).
- **Locomotive (20%)**: lead paragraph in scala display, asimmetria, liste di link con filetti, alternanza tra pagina bianca e blocco di colore pieno (blu).
- **Linear (15%)**: titoli compatti (interlinea circa 1.02), pesi intermedi, layout titolo/descrizione 5+7, precisione dei filetti da 1 px.
- **Autodesk (10%)**: architettura informativa del mega menu e dei footer (settore → prodotti → servizi trasversali).

### Palette (dal brief §11, da tarare sul logo ufficiale)
- Base: **White #FFFFFF**, **Light Grey #F5F7FA**, **Ice Blue #EAF2FC** (fondi dei pannelli, stato attivo del menu).
- Testo: **Dark Text #152334**. Testo secondario derivato (per esempio #4A5A70: 7.03:1 su bianco).
- Sezioni immersive: **Deep Navy #071B38**, con **Institutional Blue #103C80** per i piani intermedi.
- Azione e tecnologia: **Primary Blue #005BC4** (CTA, link: contrasto misurato 6.38:1 su bianco, 5.65:1 su Ice Blue), **Electric Blue #368EF5** solo per tratti, flussi, nodi, focus e stati attivi (5.19:1 su Deep Navy; su bianco è solo 3.31:1, quindi niente testo piccolo).
- Gradienti: solo **tonali blu → blu** (Navy → Institutional) e **sfumature di linee** (opacità variabile del tratto). Mai multicolore.

### Principi compositivi
1. **Il foglio e la griglia**: griglia a 12 colonne con **filetti verticali visibili** all'opacità minima (circa 6% del blu) in hero e nelle sezioni tecniche, invisibili nelle sezioni editoriali. Margini laterali generosi (desktop: 6–8vw).
2. **Asimmetria guidata**: titoli allineati a sinistra su 7–8 colonne, testo di supporto spostato sulle colonne 8–12 (pattern 5+7 di Linear). Niente centrature sistematiche (solo la CTA finale può essere centrata).
3. **Un gesto per sezione**: ogni sezione ha una funzione narrativa e un solo elemento visivo dominante (motion graphic, fotografia reale, indice tipografico o diagramma).
4. **Tratto tecnico**: illustrazioni e motion in **linea sottile (1–1,5 px) blu e grafite su bianco**, con nodi pieni piccoli, quote, crocini di registro e coordinate in mono: il linguaggio CAD e GIS come identità.
5. **Indici tipografici numerati** al posto delle griglie di card: 8 macroaree come indice (01–08) con anteprima tecnica contestuale in hover (Palantir più Codrops clip-path). Industrie come mosaico asimmetrico (Foster + Partners). Prodotti come fasce orizzontali (Anduril).
6. **Ritmo delle superfici**: bianco → Light Grey → bianco → **Deep Navy** (System Integration) → bianco editoriale → Ice Blue (Ricerca) → **Deep Navy** (CTA finale). Mai due sezioni blu consecutive.
7. **Forme**: angoli 0–4 px (IBM e Hexagon), nessuna ombra diffusa (solo filetti e cambi di tono), pulsanti rettangolari con freccia che si estende in hover.
8. **Fotografia**: solo immagini autentiche One Team e partner. Dove servono, si può usare un **taglio geometrico proprietario** (clip-path derivato dal logo, come la diagonale di Hexagon) per renderle riconoscibili.
9. **Motion "misurato"**: livello 1 (hero, System Integration, CTA) in WebGL o SVG. Livello 2 (macroaree) con motion graphic SVG legate allo scroll. Livello 3 con reveal per riga e micro-interazioni. Scroll nativo, nessuna intro, `prefers-reduced-motion` gestito per livelli.

### Opzioni tipografiche (tutte con licenza SIL OFL, verificate su Google Fonts il 27/11/2026)

**Opzione 1 — consigliata: Mona Sans (variabile in larghezza e peso) + IBM Plex Mono**
- *Perché*: Mona Sans (GitHub, OFL) ha un **asse di larghezza 75–125** oltre al peso 200–900. Si può comporre l'H1 in larghezza espansa (wdth 110–115, peso 400–500) per un tono monumentale e ingegneristico, e il testo in larghezza normale per la leggibilità. Una sola famiglia, quindi coerenza e performance (un solo file variabile). È meno abusata di Inter e Geist e ha un'aria tecnica e "costruita" senza essere fredda. **IBM Plex Mono** per etichette, numerazioni 01–08, coordinate e metadati: richiama la tradizione dell'ingegneria e dei sistemi informativi (IBM) e ha ottimi glifi accentati italiani.
- Uso: H1 wdth 112 / wght 450 / tracking −0.035em · H2 wdth 104 / wght 450 · body wdth 100 / wght 400 · etichette Plex Mono 500 in maiuscolo.

**Opzione 2 — Host Grotesk + JetBrains Mono**
- *Perché*: Host Grotesk (Element Type, 2024, OFL) è un **neo-grotesk di impostazione svizzera**, vicino ad Akkurat (Hexagon) e Söhne (Stripe): il registro più "enterprise premium" e istituzionale, sobrio e preciso, con pesi 300–800. JetBrains Mono come voce tecnica (già usata da Bentley, quindi coerente con il settore). È l'opzione più sicura per autorevolezza e leggibilità nelle 100 pagine.
- Uso: H1 peso 400 a interlinea 1.02 e tracking −0.03em, con la seconda frase in grigio-blu (pattern Stripe).

**Opzione 3 — Geist + Geist Mono**
- *Perché*: Geist (Vercel, OFL) offre la massima precisione e la massima coerenza tra sans e mono (stesso disegno), da 100 a 900, ed è vicino all'estetica Linear. *Rischio*: molto diffuso nei prodotti SaaS e AI del 2024–2026, quindi meno distintivo (il brief chiede di evitare l'estetica da startup AI). Va preso in considerazione solo se la priorità è la sobrietà assoluta.

> Le alternative citate nel brief (Manrope, Inter, Space Grotesk, Plus Jakarta Sans) sono state scartate come famiglia principale: Inter e Plus Jakarta sono onnipresenti nei template SaaS, Space Grotesk ha forme quirky poco istituzionali, Manrope ha forme arrotondate meno precise ad alto corpo. IBM Plex Sans resta una valida alternativa conservativa (riferimento IBM).

### Come si traduce nella homepage (indicazioni per i concept §16)
- **Hero**: H1 a sinistra su 7 colonne, con a destra (o sotto, su mobile) un **riquadro tecnico incorniciato** in cui un territorio a curve di livello, un edificio in wireframe e un componente industriale vengono "disegnati" in tratto blu e poi **connessi da linee di dati**. È una sintesi dei Concept A e C con tratto da Concept B. Crocini e coordinate in mono agli angoli del riquadro.
- **Servizi**: indice numerato 01–08 con anteprima della motion graphic della macroarea in hover o focus (su mobile in accordion statico).
- **System Integration**: sezione **Deep Navy** con il grafo interattivo a beams in Electric Blue, il momento più "acceso" del sito.
- **CTA finale**: Deep Navy con tipografia display molto grande e le stesse linee della hero che si ricompongono (chiusura circolare della narrazione).

## 5. Valutazione dei tre prototipi della hero (Fase 5)

Prototipi: `prototypes/hero-a.html`, `hero-b.html`, `hero-c.html` (stessa composizione e stesso testo del PDF; cambia solo
la scena). Screenshot reali a 1440×900: `research/screenshots/proto-hero-a-1440.png`, `proto-hero-a2-1440.png` (A rifinito),
`proto-hero-a2-390.png`, `proto-hero-b-1440.png`, `proto-hero-b-scan.png`, `proto-hero-c-1440.png`.
Criteri valutati con le linee guida di Taste (design-taste-frontend), Impeccable (critique/craft floor), Emil Kowalski
(emil-design-eng, animate) e Frontend Design.

| Criterio | A — Connected Digital World | B — Physical to Digital | C — Digital Intelligence Layers |
|---|---|---|---|
| Impatto estetico | Alto: scena ricca, tracciamento progressivo | Alto, il più raffinato | Medio-alto, pulito |
| Originalità | Alta: il territorio, l'edificio, il ponte e la fabbrica confluiscono in un nodo | Alta | Media: i "layer impilati" sono un motivo diffuso |
| Coerenza con il brand | Nodi e collegamenti = simbolo del logo | Buona | Buona |
| Chiarezza del messaggio | **Massima**: mostra la convergenza BIM, GIS, Manufacturing, infrastrutture, dati e System Integration richiesta dal brief | Solo BIM/GIS | Gli ambiti diventano astratti; etichette sovrapposte |
| Leggibilità | Buona dopo la rifinitura (scala 0,8, scena spostata a destra) | Ottima | Buona |
| Usabilità | Nessuna interazione obbligatoria; parallasse discreto | idem | idem |
| Performance | Canvas 2D, ~2 KB di scena; ottimizzata (linee raggruppate): Lighthouse mobile 98, TBT 0 ms | Leggera | Leggera |
| Accessibilità | Decorativa (`aria-hidden`), testo reale nell'HTML, reduced motion = stato finale | idem | idem |
| Mobile | Scena sotto il testo, compatta, senza etichette secondarie | Buona | Etichette illeggibili |

**Scelta: Concept A**, rifinito con la qualità di B (riempimenti traslucidi, profondità). Non è il più complesso
tecnicamente (B è più elaborato): è quello che spiega meglio l'offerta in un solo sguardo.
B è stato riusato come motion graphic della macroarea BIM; il linguaggio a livelli di C vive nella scena GIS.
Nessuna scena Three.js: il tratto vettoriale in Canvas risulta più preciso e meno "amatoriale" di un 3D a superfici.
