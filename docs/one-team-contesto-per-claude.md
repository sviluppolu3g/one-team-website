# One Team — contesto completo per proseguire la chat (LU3G)

Generato il 30/11/2026 dalla sessione Claude Code nella cartella `Documenti/one-team-website`.

## Come usarlo
1. Crea un nuovo **Progetto** su claude.ai (o apri la cartella in cui vuoi continuare).
2. Carica questo file nelle conoscenze del progetto. Se vuoi, carica anche il PDF dei testi
   (`materials/One-Team-Testi-del-sito-unificati.pdf`) e, per avere il codice, `03-codice-sorgente.md`.
3. Nelle istruzioni del progetto incolla: *"Leggi il file di contesto One Team, in particolare la sezione A (AI Context Handoff),
   e prosegui il lavoro rispettando vincoli, preferenze e decisioni approvate. Rispondi in italiano."*
4. Per modificare davvero i file del sito serve Claude Code aperto sulla cartella del progetto: su claude.ai si può
   discutere, pianificare e scrivere codice da copiare, ma il sito resta sul Mac.

## Sezioni
- A. AI Context Handoff
- B. Riepilogo della conversazione, decisioni e stato
- C. Documentazione tecnica
- D. PROJECT-STATUS.md
- E. CLAUDE.md (istruzioni di progetto)
- F. PRODUCT.md
- G. DESIGN.md
- H. PROJECT-BRIEF.md (Master Prompt integrale, vincolante)



---

# A. AI Context Handoff

*(dal file `docs/conversazione/05-ai-context-handoff.md`)*

## AI Context Handoff — Nuovo sito One Team (LU3G)



Scopo: permettere a un'altra IA (o a una nuova sessione) di riprendere il lavoro **senza ripetere nulla**.
Legenda: ✅ **fatto confermato** (verificato nella conversazione o nei file) · ❓ **ipotesi / da verificare**.

### 1. Contesto

- ✅ Cliente: **One Team S.p.A.**, system integrator italiano (BIM, GIS, Manufacturing, Asset Management, System
  Integration & Sviluppo, Soluzioni IT, Formazione, Certificazioni). Agenzia: **LU3G**, che rivede il lavoro creativo.
- ✅ Progetto: nuovo sito istituzionale **locale** in `/Users/giuliagrandi/Documents/one-team-website` (Astro 7 statico).
- ✅ Istruzioni vincolanti: `PROJECT-BRIEF.md` (Master Prompt integrale, 34 sezioni) e `CLAUDE.md`. Vanno lette integralmente.
- ✅ Fonte dei testi e dell'alberatura: `materials/One-Team-Testi-del-sito-unificati.pdf` → `content/pages.json`.
- ✅ Utente principale del sito: responsabili tecnici e IT.

### 2. Obiettivi

1. ✅ Sito completo di 100 pagine: **raggiunto** al turno 6, con tutte le verifiche superate.
2. In corso: **revisione di layout guidata dall'utente**. Completata nella Home fino alla sezione News compresa.
3. Da fare: estendere la revisione a chiusura e footer della Home, poi alle pagine interne; rieseguire la QA completa.

### 3. Preferenze dell'utente

✅ Confermate dai messaggi:

- Lingua: **italiano**, messaggi brevi e informali, spesso con più richieste puntate in un messaggio.
- Lavora **una sezione alla volta** e guarda il risultato nell'anteprima: dopo ogni modifica mostrare/verificare.
- **Chiedere prima** quando una richiesta è ambigua o apre scelte di design (turno 21: «se hai domande chiedi prima di
  proseguire»). Esempio: «centrarla verticalmente» significava margini sx/dx uguali.
- Quando chiede «suggeriscimi un layout», vuole **2–3 opzioni visive** (widget) con una raccomandazione; poi sceglie per lettera.
- Gusti ricorrenti:
  - **titoli di sezione a 80 px** (System Integration a 60);
  - **testo introduttivo e bottone sotto il titolo, a sinistra**;
  - corpo **16 px**, lead **18 px**, statement grandi invariati;
  - **elementi a scorrimento automatico in loop** (banda servizi, loghi partner) e **caroselli**;
  - **immagini grandi**, nessun fondo bianco attorno alle grafiche;
  - **meno linee e contorni** (rimosse righe sotto i sottotitoli e il bordo della banda loghi);
  - fondo bianco per sezioni leggere; margini simmetrici; elementi che arrivano al bordo dello schermo invece di essere tagliati.

### 4. Decisioni approvate (non rimettere in discussione)

✅ Stack Astro · cartella Documenti · H1 senza " | One Team" · hero Concept A · navy `#041E42` · Mona Sans · Canvas 2D senza Three.js.

Decisioni della revisione Home (turni 10–42, dettagli in README §5):
- carosello processi;
- immagine `service.bim.cde` per Architettura;
- System Integration con layout C;
- Tecnologie con layout A;
- ricerca con globo e senza schede progetto;
- partner in marquee su bianco;
- News senza bottone.

### 5. Soluzioni scartate e perché

| Scartata | Motivo |
|---|---|
| Next.js | L'utente ha scelto Astro (meno JS, SEO, trasposizione WordPress) |
| Hero Concept B / C | B racconta solo BIM/GIS (riusato nella pagina BIM); C astratto e confuso su mobile |
| Three.js | Peso (~600 KB) eccessivo per il linguaggio a tratto |
| Font IBM Plex, Space Grotesk, Plus Jakarta Sans | Default abusati secondo Impeccable |
| Tablist esigenze con pannello navy | Sostituita dal carosello su richiesta dell'utente |
| SI layout A (schede collegate) e B (matrice 2×2) | L'utente ha scelto C |
| Tecnologie layout B (livelli) e C (prodotti protagonisti) | L'utente ha scelto A |
| Schede ECOFACT/INTEGRATES in Home | Rimosse su richiesta (turno 35) |
| Corpo 13 e 14 px | Troppo piccoli: l'utente ha chiesto poi 16 |
| Web Animation di freshtechbro (turno 5) | Scelta errata; quelle giuste (iart-ai) installate al turno 6 |

### 6. Vincoli (dal brief, vincolanti)

- ✅ **Non pubblicare** il sito e **non modificare** oneteam.it. Non modificare altri progetti sul computer.
- ✅ Non cancellare file preesistenti senza verificarne la funzione.
- ✅ Testi **solo dal PDF**:
  - niente riscritture, sintesi, testi inventati, placeholder o metriche inventate;
  - i testi vivono solo in `content/pages.json`, mai nei componenti.
- ✅ Credenziali, permessi di sistema, servizi a pagamento: **non aggirare**; documentare e proseguire con il resto.
- ✅ Prima di dichiarare completata una fase: **verifica concreta nel browser**. Mantenere aggiornato `PROJECT-STATUS.md`.
- ✅ Anti-pattern vietati: template SaaS, card identiche, bento, eyebrow, scroll hijacking, viola/neon, glass decorativo.

### 7. Stato effettivo (30/11/2026)

- ✅ Il sito compila e gira in sviluppo. Le modifiche della revisione sono in:
  - `src/pages/index.astro`, `src/styles/home.css`, `src/motion/home.ts`;
  - `src/motion/scenes/research.ts`, `src/styles/tokens.css`, `src/lib/visuals.ts`;
  - `tools/trim-logos.mjs` e `public/assets/partners/marquee/`.
- ✅ Ogni modifica è stata verificata con screenshot Playwright a 1440 e 390 px, senza overflow orizzontale né errori JS (`reports/screens/r5…r27`).
- ❓ **Non rieseguiti dopo la revisione**: `npm run build`, `validate-content`, `qa-browser`, `tests/functional.mjs`, Lighthouse.
  È probabile che passino tutti tranne il test delle tab esigenze, che è obsoleto.
- ✅ `PROJECT-STATUS.md`: aggiornato con la sezione sulla revisione di layout. `FINAL-REVIEW.md` e `QA-REPORT.md`: fermi al turno 6.

### 8. Informazioni utili per non ripetere lavoro

- **Ambiente**:
  - usare sempre `export PATH=~/.local/node/bin:$PATH`;
  - git e Python non ci sono: non tentare `git` o `python3`.
- **Server di sviluppo**:
  - avvio `ASTRO_TELEMETRY_DISABLED=1 npx astro dev --port 4321` (daemon), arresto `npx astro dev stop`;
  - riavviarlo dopo modifiche a `content/assets.json`.
- **Anteprima nell'app**: `preview_start` con nome "sito" avvia il server dalla vecchia cartella temporanea, quindi **non usarlo**. Avviare il server via Bash e navigare il pannello browser a `http://localhost:4321`.
- **Screenshot**: script Playwright ad hoc con `channel: 'chrome'` (es. `tools/shot.mjs`); salvare in `reports/screens/`.
- **Asset**:
  - già scaricati 216 asset autentici (`content/assets.json`, `ASSET-INVENTORY.md`), da non riscaricare;
  - loghi marquee in `public/assets/partners/marquee/` (chiavi `marquee.*`).
- **Home**:
  - le costanti di collegamento (`NEED_LINKS`, `SI_LINKS`, `TECH_LOGO`, `PROD_LOGO`, `partners`) sono in testa a `index.astro`;
  - per ogni nuova sezione il titolo usa la regola comune a 80 px in `home.css`.
- **Skill disponibili**: impeccable, frontend-design, ui-ux-pro-max (senza ricerca DB), design-taste-frontend, skill di Emil Kowalski, web animation (iart-ai) e skill freshtechbro.

### 9. Da dove ripartire

1. Aprire l'anteprima (server via Bash, poi `localhost:4321`) e chiedere all'utente se proseguire con:
   - la **chiusura CTA della Home** ("Trasformiamo insieme…");
   - il **footer**;
   - le **pagine interne** (suggerito: `/servizi`, poi una macroarea come `/servizi/bim`).
2. Applicare le modifiche una alla volta con la stessa metodologia (§10).
3. A fine blocco:
   - rieseguire la QA completa, aggiornando il test funzionale delle esigenze per il carosello;
   - aggiornare `QA-REPORT.md`, `PERFORMANCE-REPORT.md`, `FINAL-REVIEW.md`, `PROJECT-STATUS.md`.

### 10. Istruzioni operative

- Leggere `PROJECT-BRIEF.md`, `CLAUDE.md`, `PROJECT-STATUS.md` e questo file prima di agire.
- Per ogni richiesta di layout:
  - modificare markup e CSS (mai i testi);
  - verificare con screenshot desktop (1440) e mobile (390), controllando overflow ed errori di console;
  - riferire in breve in italiano cosa è cambiato, con i valori in px.
- Se la richiesta è ambigua o comporta una scelta estetica rilevante, **chiedere** con opzioni concrete.
- Non introdurre testi nuovi; segnalare quando una richiesta rimuove contenuti richiesti dal brief (come al turno 35), poi rispettare la scelta dell'utente.
- Non pubblicare, non fare deploy, non usare servizi esterni con dati dell'utente.


---

# B. Riepilogo della conversazione, decisioni e stato

*(dal file `docs/conversazione/README.md`)*

## Documentazione integrale della conversazione — Nuovo sito One Team (LU3G)

Sessione Claude Code (app desktop, scheda Code) dal **27/11/2026** al **30/11/2026**, modello Claude Opus 5.5.
Titolo della sessione nell'app: *"Installa impeccable"*. Cartella del progetto: `/Users/giuliagrandi/Documents/one-team-website`.

> Questo archivio è generato dalla trascrizione esportata dall'app (`transcript.jsonl`). I testi dei messaggi dell'utente e
> delle risposte dell'assistente sono **integrali** nei file di cronologia. Le sezioni di sintesi di questo README sono
> annotazioni aggiunte per orientarsi e sono marcate come tali.

### Indice

1. Struttura dell'archivio
2. Panoramica e contesto iniziale
3. Obiettivi della conversazione
4. Cronologia riassunta dei 43 turni
5. Decisioni definitive
6. Alternative valutate e scartate
7. Requisiti e preferenze consolidate
8. Problemi riscontrati e soluzioni
9. Riferimenti e risorse
10. Stato attuale del lavoro
11. Attività completate
12. Attività ancora da completare
13. Problemi irrisolti
14. Prossimi passi
15. Limiti di questa documentazione

---

### 1. Struttura dell'archivio

| File | Contenuto |
|---|---|
| **README.md** (questo file) | Panoramica, cronologia riassunta, decisioni, stato, prossimi passi |
| 01-cronologia-parte-01.md | Turni 1–5: installazione delle skill |
| 01-cronologia-parte-02.md | Turno 6: Master Prompt e intera costruzione del sito (≈790 KB: tutti i comandi, i file scritti e i risultati) |
| 01-cronologia-parte-03.md | Turni 7–43: spostamento in Documenti, anteprima, modifiche di layout, richiesta di documentazione |
| 02-documentazione-tecnica.md | Stack, architettura, struttura, pipeline, componenti, comandi, configurazioni, errori e soluzioni, versioni intermedie e definitive |
| 03-codice-sorgente.md | Codice sorgente completo e definitivo (93 file) |
| 04-immagini-e-asset.md | Catalogo delle 71 immagini della conversazione con descrizione, e degli altri asset |
| 05-ai-context-handoff.md | **AI Context Handoff**: tutto ciò che serve a un'altra IA per proseguire |
| `assets/` | Immagini estratte, screenshot di revisione e di ricerca, moodboard, prototipi, widget, PDF, documenti di progetto |
| `indice-cronologia.json`, `indice-immagini.json` | Indici leggibili da macchina (turno → file, immagine → origine) |

Strumenti che hanno generato l'archivio (nella cartella del progetto): `tools/export-conversation.mjs` (cronologia e
immagini dalla trascrizione) e `tools/export-source.mjs` (codice sorgente).

### 2. Panoramica e contesto iniziale

*(Annotazione di sintesi.)*

- L'utente (LU3G, agenzia; email dell'account non riportata) ha aperto la sessione **senza cartella di progetto**: l'app ha creato
  una cartella temporanea di sessione ("scratch workspace").
- **Prima fase (turni 1–5)**: installazione di skill per Claude Code orientate al design frontend: Impeccable, Frontend Design
  (Anthropic), UI UX Pro Max, Taste Skill, Emil Kowalski Skills, Web Animation Skills.
- **Seconda fase (turno 6)**: l'utente ha allegato il PDF `One-Team-Testi-del-sito-unificati.pdf` e incollato un **Master
  Prompt** di 34 sezioni ("ONE TEAM — AUTONOMOUS WEBSITE DESIGN & DEVELOPMENT"), che chiede di progettare, sviluppare e
  verificare in autonomia il nuovo sito istituzionale di **One Team S.p.A.** (system integrator: BIM, GIS, Manufacturing,
  Asset Management, System Integration & Sviluppo, Soluzioni IT, Formazione, Certificazioni). Il testo integrale è in
  assets/progetto/PROJECT-BRIEF.md e nel turno 6 della cronologia.
- In quel turno l'assistente ha costruito l'intero sito: 100 pagine, design system, motion graphic, ricerca, configuratore,
  test, report, con due subagenti in parallelo.
- **Terza fase (turni 7–42)**: il progetto è stato spostato in `Documenti/one-team-website` ed è iniziata una **revisione
  di layout guidata dall'utente** sulla Home, una modifica alla volta.
- **Turno 43**: richiesta di questa documentazione.

### 3. Obiettivi della conversazione

*(Annotazione di sintesi, dai messaggi dell'utente.)*

1. Installare le skill di design indicate (turni 1–4, poi verificate nel turno 6).
2. Realizzare un sito locale **completo** (100 pagine del PDF), visivamente eccellente, tecnologicamente evoluto, facilmente
   navigabile, pronto per la revisione creativa LU3G, senza pubblicarlo né toccare il sito attuale oneteam.it.
3. Rifinire il layout della Home secondo le indicazioni puntuali dell'utente (turni 10–42).
4. Produrre una documentazione completa e portabile della conversazione per riprendere il lavoro (turno 43).

### 4. Cronologia riassunta dei 43 turni

*(Annotazione di sintesi; il testo integrale di ogni turno è nei file di cronologia, collegati nella prima colonna.)*

| # | Messaggio dell'utente (sintesi o testo) | Cosa è stato fatto / esito |
|---|---|---|
| 1 | «installa impeccable» | Impeccable 4.11.1 non è nel catalogo plugin; Node e git assenti → installazione manuale da GitHub (pbakaus/impeccable) in `~/.claude/skills/impeccable`, senza design hook |
| 2 | «installa anche Frontend Design – Anthropic» | Trovato nel catalogo plugin Anthropic → scheda di installazione mostrata; l'utente l'ha attivato (verificato poi con ListPlugins) |
| 3 | «installa anche UI UX Pro Max» | Installata manualmente la skill principale (v2.15.0); escluse le 6 skill accessorie dai nomi generici; Python assente (la ricerca nel database non funziona) |
| 4 | «Taste Skill, Emil Kowalski Skills e Web Animation Skills installale» | Installate Taste Skill (design-taste-frontend 2.5.1) e le 20 skill di Emil Kowalski; Web Animation ambigua → chiesto quale progetto |
| 5 | «Scegli tu» | Scelta di freshtechbro/claudedesignskills (10 skill per librerie di animazione). **Poi rivelatasi la scelta sbagliata**: il brief del turno 6 indicava iart-ai/web-animation-skills |
| 6 | PDF + Master Prompt (34 sezioni) | Costruzione completa del sito: vedi §11. Domande all'utente: cartella (→ Documenti/one-team-website), stack (→ Astro), H1 (→ senza "\| One Team"), utente principale (→ responsabili tecnici e IT) |
| 7 | (comando nel terminale `export PATH=…`) dopo lo spostamento in Documenti | Reinstallate le dipendenze (non copiate dall'app), ripristinata la cartella `.claude`, build verificata |
| 8 | «mi fai vedere la pewview navigabile del sito?» | Anteprima aperta nel pannello browser su localhost:4321 |
| 9 | «ok ora possiamo procedere qui con le varie modifiche di layout?» | Confermato; proposti punti di partenza |
| 10 | Corpo testo 4 px in meno su tutte le pagine | 17 → 13 px. Scoperto che il server d'anteprima girava ancora dalla vecchia cartella temporanea |
| 11 | «ok allora portalo a 14» (durante il lavoro) | Corpo 14 px; server di sviluppo avviato da Documenti (watcher limitato alle cartelle utili) |
| 12 | «No, va bene così» (non ridurre il lead) | Lead invariato |
| 13 | Blocchi a 22 px → 18 px | Token `--fs-lead` → 17–18 px; anche l'intro degli hero interni |
| 14 | «No, lasciale» (frasi statement) | Statement invariati (fino a 27 px, su ~32 pagine) |
| 15 | Hero: dividere l'intro in due paragrafi; centrare la banda servizi | Intro divisa alla fine della prima frase. Banda: chiarito con domanda → "spazio sx e dx uguali" → 8 caselle uguali, testo centrato, più alte |
| 16 | Banda in loop; testo "Trasformiamo" allineato al titolo; linea blu che scende con lo scroll | Marquee con pausa su hover/focus e reduced motion; testo a sinistra; linea legata allo scroll |
| 17 | Linea dall'inizio del titolo; H1 hero leggermente più piccolo | Linea alla sommità della "T"; H1 96 → 84 px |
| 18 | Linea grigia anche sotto la banda; corpo 16 px; titoli hero e sezione sotto a 80 px; Servizi 60 px e niente sfondo bianco alle grafiche | Tutto applicato |
| 19 | Titolo Servizi a 80 px; blocco sx più piccolo e immagini dx più grandi | Colonne 13fr/12fr, voci a 28 px |
| 20 | "La soluzione parte dai processi": titolo 80 px; colonna dx più a sinistra | Prima troppo vicina (14 px), poi intermedia (~90 px di respiro) |
| 21 | Testo sotto titolo a 16 px; esigenze a carosello con servizi come bottoni nelle card; «se hai domande chiedi» | Domande: struttura (una card per esigenza), movimento (manuale), stile (navy), card visibili (2,5) → carosello manuale con frecce, drag, swipe, tastiera |
| 22 | Card a destra fino a fine schermo | Esteso al bordo dello schermo anche oltre 1440 px |
| 23 | Competenze verticali più in alto | Spazio 300 → 160 px |
| 24 | Testo sotto il titolo a sx; titolo più grande | Titolo 80 px, testo sotto |
| 25 | Immagini più grandi | Mosaico più alto; segnalata immagine di Architettura non pertinente |
| 26 | «Sì, sostituiscila» | Nuova immagine: edificio in costruzione con sovrapposizione BIM (anche nell'hero della pagina industria) |
| 27 | System Integration: titolo più grande; frase "One Team…" sotto il titolo; testo dx allineato in alto | Titolo 60 px; struttura applicata |
| 28 | Suggerire un altro layout per i due blocchi SI | Widget con 3 opzioni (A schede collegate al diagramma — consigliata; B matrice 2×2; C righe grandi) |
| 29 | «Procedi con il layout C» | Indice a righe grandi, descrizione su hover/focus, sempre visibile su mobile |
| 30 | Frase "One Team è un System Integrator…" come prima frase a dx; bottone sotto il titolo | Applicato |
| 31 | Tecnologie e prodotti: titolo 80 px, testo sotto; suggerire layout | Applicato; widget con 3 opzioni (A due fasce — consigliata; B ecosistema a livelli; C prodotti protagonisti) |
| 32 | «Procedi con il layout A» | Fascia loghi partner a tutta larghezza + tre schede prodotto grandi |
| 33 | Rimuovere le due righe sotto i sottotitoli | Rimosse |
| 34 | Titolo Progetti di ricerca a 80 px | Applicato |
| 35 | Rimuovere i due blocchi a destra | Schede ECOFACT/INTEGRATES rimosse (segnalato che il brief chiedeva di valorizzarle) |
| 36 | «proponi una soluzione come sfondo» | Globo di nodi collegati (dal simbolo del logo) in Canvas come sfondo a destra |
| 37 | «Va bene così» | Globo approvato |
| 38 | Case study: titolo 80 px; testo e bottone a sx; card centrate | Applicato (card rientrano di 15 px rispetto al titolo) |
| 39 | Partner: titolo 80 px; loghi in loop orizzontale | Marquee dei 12 loghi |
| 40 | Sezione su fondo bianco; banda senza contorni | Applicato |
| 41 | Loghi più grandi (alcuni illeggibili) | Copie dei loghi con margini ritagliati (sharp), altezza uniforme ~52 px |
| 42 | News: titolo 80 px; testo a sx sotto il titolo; mantenere i filtri; rimuovere il bottone News | Applicato |
| 43 | Richiesta di questa documentazione | Questo archivio |

### 5. Decisioni definitive

*(Annotazione di sintesi; fatti confermati nella conversazione.)*

| Ambito | Decisione | Chi / quando |
|---|---|---|
| Cartella | `Documenti/one-team-website` | Utente, turno 6 |
| Stack | **Astro statico** (TypeScript), JS solo dove serve | Utente, turno 6 (raccomandato dall'assistente) |
| H1 | Title tag = stringa completa del PDF; H1 visibile = parte prima di " \| One Team" | Utente, turno 6 |
| Utente principale | Responsabili tecnici e IT | Utente, turno 6 |
| Hero Home | **Concept A "Connected Digital World"** (B riusato per BIM, C scartato) | Assistente, turno 6 (autonomia concessa dal brief) |
| Colore istituzionale | `#041E42`, misurato dal logo ufficiale | Assistente, turno 6 |
| Font | **Mona Sans** (larghezza e peso variabili) + Mona Sans Mono solo per dati | Assistente, confermato dalla ricerca creativa |
| 3D | Canvas 2D con mini motore proprio, niente Three.js | Assistente |
| Corpo testo | **16 px** (17 → 13 → 14 → 16) | Utente, turni 10, 11, 18 |
| Lead | **18 px** su desktop (era fino a 22) | Utente, turno 13 |
| Statement | Invariati (fino a 27 px) | Utente, turno 14 |
| Titoli di sezione della Home | **80 px** (hero, Trasformiamo, Servizi, Processi, Competenze, Tecnologie, Ricerca, Case study, Partner, News); System Integration **60 px** | Utente, turni 18–42 |
| Banda servizi hero | Marquee in loop, caselle uguali, linee grigie sopra e sotto | Utente, turni 15–18 |
| "La soluzione parte dai processi" | Carosello manuale di 7 card navy con servizi come bottoni, 2,5 card visibili, fino al bordo dello schermo | Utente, turni 21–22 |
| Immagine Architettura e Costruzioni | `service.bim.cde` (edificio in costruzione) | Utente, turno 26 |
| Blocchi sotto il diagramma SI | Layout C (righe grandi, descrizione su hover/focus) | Utente, turno 29 |
| Tecnologie e prodotti | Layout A (fascia loghi + 3 schede), senza linee sotto i sottotitoli | Utente, turni 32–33 |
| Sezione ricerca | Schede ECOFACT/INTEGRATES rimosse; sfondo a globo di nodi | Utente, turni 35–37 |
| Partner | Marquee di loghi ritagliati, fondo bianco, nessun contorno | Utente, turni 39–41 |
| News | Bottone "News e Approfondimenti" rimosso; filtri mantenuti | Utente, turno 42 |

### 6. Alternative valutate e scartate

*(Annotazione di sintesi.)*

- **Hero Concept B** (Physical to Digital): il più raffinato, ma racconta solo BIM/GIS. Riusato per la pagina BIM.
- **Hero Concept C** (Layers): astratto, motivo diffuso, etichette sovrapposte su mobile.
- **Next.js**: proposto dal brief, scartato a favore di Astro (meno JS, SEO, trasposizione in WordPress). Decisione dell'utente.
- **Three.js**: troppo pesante (~600 KB) per il linguaggio a tratto voluto.
- **Font** IBM Plex, Space Grotesk, Plus Jakarta Sans: elencati da Impeccable come scelte di default abusate.
  Host Grotesk e Geist erano alternative proposte dalla ricerca.
- **Layout SI A e B** (schede collegate al diagramma, matrice 2×2): l'utente ha scelto C.
- **Layout Tecnologie B e C** (ecosistema a livelli, prodotti protagonisti): l'utente ha scelto A.
- **Web Animation Skills di freshtechbro**: installate per errore al turno 5; quelle corrette (iart-ai) sono state installate al turno 6.
- **oil-motion, genjutsu**: scartati al turno 5 (troppo di nicchia; conflitto con UI UX Pro Max).
- **Skill accessorie di UI UX Pro Max** e **Taste Skill classics** diverse da high-end-visual-design: non installate.
- **Decori a righe e griglia** (tacche metriche sotto gli hero, griglia di sfondo delle schede progetto): rimossi dopo il rilevatore Impeccable.

### 7. Requisiti e preferenze consolidate

*(Annotazione di sintesi.)* Vincoli dal Master Prompt (vedi PROJECT-BRIEF.md) e preferenze espresse:

- **Contenuti**: il PDF è la fonte vincolante. I testi non vanno riscritti, sintetizzati o inventati, e le diciture (h1)/(bottone)… non devono comparire.
- **Autonomia**: decisioni reversibili prese in autonomia, senza approvazioni intermedie non necessarie. Nel turno 21 però l'utente ha chiesto di fare domande prima di procedere quando serve.
- **Divieti**: non pubblicare, non modificare oneteam.it, non aggirare protezioni, nessun contenuto o metrica inventati.
- **Palette**: blu (navy, institutional, primary, electric, ice) con fondi chiari. Niente viola, neon o glass decorativo.
- **Anti-pattern vietati**: template SaaS, card identiche, bento, eyebrow, scroll hijacking, intro obbligatorie, sidebar "In questa pagina", placeholder.
- **Accessibilità e prestazioni**: WCAG 2.2 AA, reduced motion. Obiettivi LCP ≤ 2,5 s, CLS ≤ 0,1, Lighthouse ≥ 90/95/95.
- **Preferenze di layout emerse**:
  - titoli grandi a 80 px;
  - testi introduttivi sotto il titolo, a sinistra;
  - sezioni ariose su fondo bianco, senza linee o contorni superflui;
  - elementi a scorrimento (marquee, carosello);
  - immagini grandi;
  - margini simmetrici.
- **Modo di lavorare**: modifiche puntuali, una sezione alla volta, verifica visiva dopo ogni modifica.

### 8. Problemi riscontrati e soluzioni

*(Annotazione di sintesi; dettagli tecnici in 02-documentazione-tecnica.md.)*

| Problema | Soluzione |
|---|---|
| Node, git, Python assenti sul Mac | Node 26.13.1 portatile ufficiale (checksum verificato) in `~/.local/node`; git e Python documentati come impedimento |
| PDF non leggibile con Read (manca poppler) | Estrazione con pdfjs-dist (`tools/extract-pdf.mjs`) |
| Parser: titoli su due righe, voci di elenco unite | Regole di continuazione specifiche per H1/H2 e bullet |
| Immagini assenti solo nella build | Percorsi risolti da `process.cwd()` invece che dal bundle |
| Configuratore con voci duplicate | Regola globale `[hidden] { display: none !important }` |
| Contrasto basso nelle sezioni profonde | Classe `surface-dark` aggiunta alle superfici `surface-deep` |
| TBT 470 ms della hero su mobile | Linee del Canvas raggruppate per stile + avvio dopo `load` → TBT 0 ms, Performance 98 |
| Form: layout che si sposta quando spariscono gli errori | Spazio riservato ai messaggi d'errore |
| Bottoni di contatto senza area preselezionata | Parametro `p` con il percorso di provenienza |
| Server d'anteprima nella vecchia cartella dopo lo spostamento | Avvio manuale di `astro dev` da Documenti |
| `astro dev` che non partiva entro 30 s | Esclusione delle cartelle pesanti dal watcher di Vite |
| Banda marquee larga quanto il contenuto | `min-width: 0` sull'elemento della griglia |
| Loghi partner illeggibili | Copie ritagliate con sharp (`tools/trim-logos.mjs`) |
| Mappa asset non aggiornata nel server | Riavvio del server di sviluppo |

### 9. Riferimenti e risorse

*(Elenco completo degli URL consultati; nessun URL è stato inventato.)*

**Repository e documentazione delle skill**
- https://github.com/pbakaus/impeccable (README, `npx impeccable install`) — https://impeccable.style/
- https://github.com/anthropics/claude-plugins-official (plugin frontend-design, dal catalogo plugin)
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- https://github.com/Leonxlnx/taste-skill · https://github.com/Leonxlnx/taste-skill-classics
- https://github.com/emilkowalski/skills (e redirect da emilkowalski/skill)
- https://github.com/iart-ai/web-animation-skills
- https://github.com/freshtechbro/claudedesignskills · https://github.com/oil-oil/oil-motion · https://github.com/AThevon/genjutsu (valutati)
- https://github.com/github/mona-sans (font, licenza OFL) · Google Fonts `fonts.googleapis.com/css2?family=Mona+Sans`
- https://nodejs.org/dist/ (Node portatile e SHASUMS256)

**Sito attuale del cliente (solo lettura)**
- https://www.oneteam.it/ e le sue sitemap: `sitemap_index.xml`, `page-sitemap.xml`, `product-sitemap.xml`, `mec-events-sitemap.xml`
- Blog collegati: https://www.letitbim.it/ · https://gis.oneteam.it/ · https://making.oneteam.it/ (news reali)

**Ricerca creativa** (28 reference; dettagli e screenshot in CREATIVE-RESEARCH.md)
- Studi: lusion.co, immersive-g.com, activetheory.net, locomotive.ca/en, unseen.co, resn.co.nz, obys.agency, studiofreight.com
- Corporate: stripe.com, linear.app, autodesk.com, bentley.com, ibm.com, hexagon.com, palantir.com, siemens.com, 3ds.com, arup.com, apple.com/macbook-pro
- Gallerie: siteinspire.com, land-book.com, godly.website, gsap.com/showcase, tympanus.net/codrops (awwwards.com 403, cssdesignawards.com 502)
- Aggiuntive: waabi.ai, kindle-energy.com, atalanta.tech, eclipse.space, cesium.com, esri.com, anduril.com, fosterandpartners.com, mapbox.com
- CORDIS: URL dei progetti europei costruiti come `https://cordis.europa.eu/project/id/<Grant Agreement>` dal PDF

**Documenti**
- PDF dei testi: assets/materiali/One-Team-Testi-del-sito-unificati.pdf
- Export dell'app usato per questo archivio: `/Users/giuliagrandi/Downloads/session-export-1796030332352.zip` (53 MB)

### 10. Stato attuale del lavoro

*(Fatti verificati alla data del 30/11/2026.)*

- **Sito**: 100 pagine + `/design-system` in Astro, nella cartella `Documenti/one-team-website`. Server di sviluppo su
  http://localhost:4321, avviato come processo separato (`astro dev`; si ferma con `npx astro dev stop`).
- **Home**: rifinita sezione per sezione (turni 10–42) fino alla sezione News compresa. **La chiusura finale (CTA "Trasformiamo insieme…")
  e il footer non sono ancora stati rivisti dall'utente.** Le pagine interne non sono state oggetto della revisione di layout,
  tranne le modifiche globali (corpo 16 px, lead 18 px) e l'immagine dell'industria Architettura.
- **Verifiche**: l'ultima validazione completa (2297/2297 testi, 0 link rotti, 202 controlli browser, 11/11 test funzionali,
  Lighthouse) risale a **prima** della revisione di layout. Dopo, ogni modifica è stata verificata solo con screenshot mirati
  e controlli di overflow ed errori JS sulla Home. Il test funzionale "Home: tab esigenze da tastiera" è **obsoleto**, perché le tab
  sono state sostituite dal carosello.
- **PROJECT-STATUS.md / FINAL-REVIEW.md**: descrivono lo stato alla consegna del turno 6. La fase di revisione del layout è
  documentata qui e aggiunta a PROJECT-STATUS.md insieme a questo archivio.

### 11. Attività completate

Durante il turno 6 (dettagli in assets/progetto/FINAL-REVIEW.md e 02):

- **Contenuti**:
  - ambiente preparato e skill installate o verificate;
  - estrazione del PDF in 100 pagine strutturate (`content/pages.json`), `SITEMAP.json`, `INTERNAL-LINKING.json` (464 bottoni risolti), `CONTENT-INVENTORY.md`.
- **Asset e ricerca**:
  - 216 asset autentici dal sito attuale, 30 news, 32 eventi, 29 case study, 4 posizioni aperte, 212 redirect;
  - ricerca creativa su 28 reference, con moodboard;
  - tre prototipi della hero e scelta del concept A.
- **Design**: PRODUCT.md, DESIGN.md, MOTION-SYSTEM.md e la pagina `/design-system`.
- **Funzioni del sito**:
  - header con mega menu a due pannelli, drawer mobile;
  - ricerca globale con sinonimi, configuratore in 4 passi, form contatti con contesto;
  - 9 scene Canvas, diagramma SI interattivo;
  - SEO tecnica (title, description, canonical, OG, JSON-LD, sitemap, robots), ambiente non indicizzabile.
- **Verifiche**: QA (contenuti, link, browser, test funzionali, Lighthouse, detector Impeccable), tre cicli di revisione estetica e tutti i report.

Nei turni 7–42: spostamento del progetto in Documenti e tutte le modifiche di layout elencate al §4.

### 12. Attività ancora da completare

- Rivedere con l'utente la **chiusura della Home** (CTA finale) e il **footer**, poi le **pagine interne** (hub, macroaree, servizi, industrie, prodotti, progetti, istituzionali).
- **Rieseguire le verifiche complete** dopo la revisione di layout: build, `validate-content`, `qa-browser`, `functional` (aggiornando il test delle tab nel test del carosello), Lighthouse.
- **Aggiornare la documentazione di progetto** con le nuove regole visive: titoli a 80 px, lead 18 px, corpo 16 px, marquee, carosello, globo.
- **Integrazioni**: backend del form (`PUBLIC_FORM_ENDPOINT`), pagine legali (privacy, cookie: non previste dal PDF).
- **Materiali da One Team**: screenshot reali dei prodotti, loghi dei progetti europei, logo vettoriale, documenti 231/Codice Etico, un logo Hexagon Leica pulito.
- **Prima della pubblicazione**: ottimizzazione delle immagini originali (86 MB) e verifica dei diritti d'uso.
- **Eventuali**: inizializzare git dopo aver installato i Command Line Tools; rimuovere le skill freshtechbro installate per errore.

### 13. Problemi irrisolti

- Il **pannello d'anteprima dell'app** avvia il server dalla vecchia cartella temporanea, la cui `.claude/launch.json` è ancora quella usata dall'app. Si usa invece un server avviato a mano da Documenti, navigando nel pannello all'indirizzo `localhost:4321`.
- **Git e Python non disponibili**: nessun versionamento né checkpoint; la ricerca nel database di UI UX Pro Max non funziona.
- **Design hook di Impeccable non installato**: l'avviso "Impeccable found setup issues… Run `/impeccable doctor`" resta.
- Le **etichette concettuali** nelle scene (es. "Flangia", "Cuscinetto") non vengono dal PDF.
- Le **meta description** sono tagliate dal primo paragrafo.
- Con l'ultimo layout della sezione ricerca, la richiesta del brief di **valorizzare ECOFACT e INTEGRATES** è soddisfatta solo dal testo.

### 14. Prossimi passi

1. Chiedere all'utente se proseguire con la CTA finale e il footer della Home, poi con le pagine interne (a partire da Servizi e BIM).
2. Dopo ogni gruppo di modifiche: verifica visiva a 1440 e 390 px, overflow ed errori JS.
3. A fine revisione: rieseguire la suite completa di test e aggiornare QA-REPORT, PERFORMANCE-REPORT e FINAL-REVIEW.

### 15. Limiti di questa documentazione

- **Ragionamento interno** del modello ("thinking"): non incluso. Non è parte delle risposte all'utente.
- **Promemoria di sistema automatici** (system-reminder) e istruzioni interne delle skill caricate: non riportati.
  La loro presenza è segnalata dove rilevante.
- **Risultati degli strumenti** più lunghi di 2.500 caratteri: troncati nella cronologia, con indicazione della lunghezza
  totale. Comandi, file scritti e modifiche sono invece integrali.
- **Transcript dei due subagenti** (asset, ricerca creativa): l'export dell'app non li contiene. Sono riportati
  integralmente le istruzioni date e i loro report finali; i file che hanno prodotto sono nel progetto e in `assets/progetto/`.
- **Messaggi dell'utente nel riquadro "next step"** e risposte alle domande (AskUserQuestion): riportati come risultati degli strumenti nella cronologia.
- **Contenuto visivo mostrato dall'app** (schede di installazione plugin, card di sessione): non esportabile come immagine.
  È descritto nel testo.
- **Indirizzo email dell'utente**: presente nel contesto della sessione, non riportato per riservatezza. Non ci sono credenziali, token o chiavi.


---

# C. Documentazione tecnica

*(dal file `docs/conversazione/02-documentazione-tecnica.md`)*

## Documentazione tecnica — Nuovo sito One Team



### Indice

1. Stack e ambiente
2. Struttura del progetto
3. Pipeline dei contenuti (PDF → pagine)
4. Architettura del sito
5. Design system e motion
6. Comandi
7. Errori, debugging e soluzioni
8. Versioni intermedie e definitive (revisione layout Home)
9. Sicurezza, prestazioni, manutenibilità

---

### 1. Stack e ambiente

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

### 2. Struttura del progetto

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

### 3. Pipeline dei contenuti (PDF → pagine)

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

### 4. Architettura del sito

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

### 5. Design system e motion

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

Documenti di riferimento: DESIGN.md, MOTION-SYSTEM.md, PRODUCT.md.

### 6. Comandi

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

### 7. Errori, debugging e soluzioni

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

### 8. Versioni intermedie e definitive (revisione layout Home)

Il codice **definitivo** è in 03-codice-sorgente.md. Le versioni intermedie sono ricostruibili dai
blocchi "Testo sostituito / Nuovo testo" di ogni modifica nella cronologia parte 3.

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

### 9. Sicurezza, prestazioni, manutenibilità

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
  - struttura pensata per una futura trasposizione in WordPress (vedi README del progetto).
- **Test**:
  - `tests/functional.mjs`: 11 test (menu, ricerca, configuratore, form, filtri, diagramma, …);
  - il test "Home: tab esigenze da tastiera" è **obsoleto** dal turno 21 e va riscritto per il carosello.


---

# D. PROJECT-STATUS.md

*(dal file `PROJECT-STATUS.md`)*

## PROJECT-STATUS — registro operativo

Ultimo aggiornamento: 27/11/2026

### Fase corrente
Fasi 1–10 eseguite nel primo ciclo completo. Sito locale pronto per la revisione creativa LU3G.

### Attività completate
- [F1] Ambiente, struttura, PROJECT-BRIEF.md (integrale), CLAUDE.md, skill (SKILLS-SETUP.md), Playwright, agenti.
- [F2] PDF → content/pages.json, SITEMAP.json, INTERNAL-LINKING.json, CONTENT-INVENTORY.md; asset → ASSET-INVENTORY.md,
  content/assets.json, content/dynamic.json; REDIRECT-MAPPING.csv.
- [F3] CREATIVE-RESEARCH.md (28 reference, sezione 5 con la valutazione della hero), research/moodboard.html.
- [F4] DESIGN.md, MOTION-SYSTEM.md, PRODUCT.md, pagina /design-system.
- [F5] Tre prototipi della hero (prototypes/), scelta del concept A, rifinitura.
- [F6–F7] Tutte le 100 pagine, mega menu, ricerca, configuratore, form, motion graphic, SEO.
- [F8] Tre cicli di revisione estetica + detector Impeccable (QA-REPORT.md §5).
- [F9–F10] Validazione contenuti, QA browser, test funzionali, Lighthouse; difetti trovati e corretti.

### Attività in corso
Nessuna.

### Attività mancanti
- Integrazione del backend del form; pagine legali (fuori dal PDF); materiali da One Team (FINAL-REVIEW.md).
- Ottimizzazione delle immagini originali (varianti ridimensionate e AVIF).
- Test cross-browser e su dispositivi reali; test con screen reader.
- Seconda passata creativa sulle pagine interne (obiettivo 9/10 composizione).

### Decisioni progettuali
Concept A della hero; mondo "foglio tecnico / inchiostro blu"; navy del logo #041E42; Mona Sans e Mona Sans Mono;
compositore di sezioni; nessuna sidebar; blu profondo per le sezioni di enfasi; H1 visibile senza "| One Team" e title tag completo (confermato dall'utente).

### Decisioni tecniche
Astro statico (confermato dall'utente); Canvas 2D con mini motore (nessun Three.js); logica del configuratore in
lib/configurator.ts; ricerca su /search-index.json; `PUBLIC_STAGING` per l'indicizzazione; `PUBLIC_FORM_ENDPOINT`
per il form.

### Problemi riscontrati (risolti)
Parser PDF (titoli su due righe, voci di elenco); percorsi degli asset nella build statica; `[hidden]` annullato dal
CSS; contrasto nelle sezioni profonde; decori segnalati dal detector; TBT della hero su mobile; spostamento del layout
nel form; area non preselezionata dai bottoni di contatto.

### Test eseguiti ed esiti
validate-content: 100/100 pagine, 2297/2297 testi, 0 link rotti · qa-browser: 202/202 senza problemi ·
functional: 11/11 · Lighthouse: Performance 98–100, Accessibility 100, Best practice 100, SEO 100 (build di produzione).

### Prossima attività concreta
Raccogliere il feedback della revisione creativa LU3G e applicarlo; in parallelo richiedere a One Team i materiali mancanti.

### Impedimenti
- Git non disponibile (mancano i Command Line Tools di Apple): nessun repository locale né checkpoint Git. Installabili con
  `xcode-select --install` (richiede l'utente).
- Python assente: la ricerca nel database di UI UX Pro Max non è utilizzabile.
- Figma MCP richiede autorizzazione (/mcp): non usato, design system documentato nel browser.

### Revisione di layout guidata da LU3G (28–30/11/2026)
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


---

# E. CLAUDE.md (istruzioni di progetto)

*(dal file `CLAUDE.md`)*

## One Team — nuovo sito istituzionale (LU3G)

Il documento PROJECT-BRIEF.md contiene tutte le istruzioni vincolanti del progetto One Team.
Leggilo integralmente prima di iniziare qualsiasi attività.
Il documento PDF dei testi rappresenta la fonte primaria dei contenuti e dell'alberatura.
Utilizza le skill installate per progettare, sviluppare, verificare e migliorare autonomamente il sito.
Mantieni aggiornato PROJECT-STATUS.md.
Prima di considerare completata qualsiasi fase, verifica concretamente il risultato nel browser.
Non fermarti alla homepage, ai prototipi o ai template dimostrativi.
Prosegui fino al completamento dell'intero progetto nel rispetto delle istruzioni del brief.

### Note operative dell'ambiente
- Node non è installato a livello di sistema: usa la copia portatile ufficiale in `~/.local/node/bin`
  (`export PATH=~/.local/node/bin:$PATH` all'inizio di ogni comando).
- Git e Python non sono disponibili (mancano i Command Line Tools di Apple). Vedi PROJECT-STATUS.md › Impedimenti.
- PDF sorgente: `materials/One-Team-Testi-del-sito-unificati.pdf`.
  Estrazione: `node tools/extract-pdf.mjs materials/One-Team-Testi-del-sito-unificati.pdf research/pdf`
  Parsing: `node tools/parse-content.mjs` → `content/pages.json` + `SITEMAP.json`.
- I testi delle pagine vivono solo in `content/pages.json` (generato dal PDF). Non scrivere testi nei componenti.


---

# F. PRODUCT.md

*(dal file `PRODUCT.md`)*

## Product

<!-- impeccable:product-schema 1 -->

### Platform

web

### Stack
Astro (statico, TypeScript), confermato da LU3G il 27/11/2026. 100 pagine HTML generate da `content/pages.json`;
JavaScript solo per motion graphics, mega menu, ricerca e configuratore (GSAP dove serve, CSS/SVG/Canvas preferiti).
Il sito potrebbe essere ricostruito in WordPress/Elementor: contenuti, token, componenti e animazioni restano separati.

### Users
Primari (confermato): responsabili tecnici e IT di aziende e organizzazioni — BIM manager, uffici tecnici di
progettazione, responsabili IT, manutenzione, produzione e sistemi informativi territoriali — che cercano competenze,
servizi o tecnologie specifiche e spesso conoscono il problema prima del nome della soluzione.
Secondari: direzione aziendale che valuta un partner per la digitalizzazione; enti e partner di ricerca; candidati.

### Product Purpose
Sito istituzionale di One Team S.p.A.: rendere comprensibile e navigabile un'offerta ampia (8 macroaree di servizi,
6 industrie, prodotti proprietari e piattaforme partner, progetti europei) e portare il visitatore al contatto con lo
specialista giusto. Successo: l'utente trova il contenuto pertinente in pochi passaggi e contatta One Team con il
contesto della propria esigenza.

### Positioning
System Integrator che opera sulle principali piattaforme di progettazione, costruzione, territorio e industria
(Autodesk, Esri, Accruent, tecnologie IT) e le collega con sviluppo software proprietario, Digital Twin e AI.
Il valore dichiarato nel PDF: far fluire le informazioni tra BIM, GIS, ERP, EAM, CMMS, sistemi documentali, IoT e
data platform, superando i silos informativi.

### Operating Context
Visite da desktop in ufficio durante la valutazione di fornitori e tecnologie; ritorni frequenti da mobile per sedi,
eventi e contatti. Terminologia tecnica densa (CDE, Model Checking, PDM/PLM, CMMS/EAM, SINFI, Utility Network, MCP).

### Capabilities and Constraints
- Fonte vincolante dei testi e dell'alberatura: `materials/One-Team-Testi-del-sito-unificati.pdf` (100 pagine web).
  Nessun testo riscritto, sintetizzato o inventato.
- H1 visibile = testo del PDF prima di " | One Team"; la stringa completa è il title tag (confermato).
- Form contatti senza backend: validazione e interfaccia complete, invio da integrare.
- Ricerca interna e configuratore delle esigenze funzionanti lato client, con logica esplicita.
- Non pubblicare, non modificare il sito attuale oneteam.it.

### Brand Commitments
Nome "One Team"; logo ufficiale dal sito attuale (non ricostruito); universo cromatico blu (brief §11); loghi partner
nei colori ufficiali; posizionamento B2B autorevole. Concept interno "Connected Intelligence — Engineering the Digital
World": guida progettuale, non claim pubblico.

### Evidence on Hand
Testi del PDF; asset del sito attuale in `public/assets/` (vedi ASSET-INVENTORY.md); news/eventi reali in
`content/dynamic.json`. Non esistono metriche, clienti o risultati documentati oltre a quanto presente nel PDF e nel
sito attuale: non vanno inventati. Gli screenshot di prodotto si usano solo se autentici.

### Product Principles
1. Dal problema alla soluzione: chi non conosce il nome della tecnologia deve comunque arrivare al servizio giusto.
2. Le connessioni sono il messaggio: servizi, prodotti, industrie e progetti sono sempre collegati tra loro.
3. Precisione tecnica prima dell'effetto: la creatività serve la comprensione.
4. Ogni contenuto è reale e verificabile.

### Accessibility & Inclusion
WCAG 2.2 AA; prefers-reduced-motion rispettato; contenuti leggibili senza JavaScript e senza animazioni.


---

# G. DESIGN.md

*(dal file `DESIGN.md`)*

---
name: One Team — Connected Intelligence
mode: persuade (Home), read/operate (pagine interne)
tokens: src/styles/tokens.css
---

## DESIGN — Design system One Team

Sistema visivo del nuovo sito One Team. Le regole sono descritte dal sistema **costruito** (token in
`src/styles/tokens.css`, componenti in `src/components/`); la pagina di consultazione è `/design-system`
(noindex, fuori sitemap).

### 1. Direzione

**Concept interno**: *Connected Intelligence — Engineering the Digital World* (guida progettuale, non claim pubblico).
**Mondo visivo**: il foglio tecnico chiaro su cui l'inchiostro blu traccia edifici, territorio, macchine e i flussi di
dati che li collegano. Fondi prevalentemente bianchi e grigio-ghiaccio; sezioni in blu profondo per i momenti
"accesi" (System Integration, chiusure). La ricerca creativa (CREATIVE-RESEARCH.md) chiama la stessa direzione
"Blueprint in Light".

**Motivo grafico dal brand**: il simbolo del logo One Team è una sfera di nodi collegati. Da qui derivano il nodo
all'inizio della freccia dei link, i bullet a nodi degli elenchi, i nodi delle motion graphic e il diagramma di
integrazione. Nessuna icona decorativa senza funzione.

**Scena d'uso** (per luce/buio): responsabili tecnici e IT che valutano fornitori in ufficio, di giorno, spesso su
schermi grandi → sito luminoso; il blu profondo è riservato ai punti di massima enfasi.

### 2. Colore

Strategia: *Restrained con campi committed* — neutri freddi + blu del brand; il blu profondo occupa intere sezioni
(non accenti sparsi).

| Token | Valore | Uso | Contrasto |
|---|---|---|---|
| `--navy-900` | `#041e42` | Navy **misurato dal logo** (PNG ufficiale): titoli, superfici istituzionali | 15,9:1 su bianco |
| `--navy-950` | `#020f24` | Sezioni immersive, footer | — |
| `--blue-700` | `#103c80` | Institutional Blue, hover CTA | 10,6:1 |
| `--blue-600` | `#005bc4` | Primary Blue: link, CTA primaria | 6,4:1 su bianco |
| `--blue-400` | `#368ef5` | Electric Blue: tratti, nodi, flussi, focus su scuro. **Mai per testo su bianco** | 3,3:1 |
| `--blue-300` | `#7fb6f8` | Link e accenti su fondo scuro | 8,4:1 su navy-950 |
| `--blue-100` | `#eaf2fc` | Ice Blue: superfici, hover | — |
| `--grey-50` | `#f5f7fa` | Superfici alternate | — |
| `--ink` | `#152334` | Testo | 15,2:1 |
| `--text-muted` | `#44566d` | Testo secondario | 7,1:1 |
| `--dark-muted` | `#a9bdd8` | Testo secondario su scuro | 7,5:1 su navy-900 |

Vietati: viola, fucsia, neon, gradienti decorativi, glassmorphism decorativo, dark mode permanente.
Il blur è usato solo funzionalmente (header e fascia della hero sopra contenuti in movimento).
I loghi dei partner restano nei colori ufficiali.

### 3. Tipografia

- **Mona Sans** (GitHub, SIL OFL 1.1, Google Fonts, latin + latin-ext, self-hosted): un'unica famiglia variabile con
  asse **peso 200–900 e larghezza 75–125%**. I titoli usano la larghezza (104–116%) come segno da tavola tecnica:
  ampi e stabili come le scritte di un cartiglio. Il rilevatore di Impeccable la segnala come font diffuso: è una
  scelta consapevole, confermata dalla ricerca creativa e ammessa dal brief, perché l'asse di larghezza è il tratto
  distintivo del sistema.
- **Mona Sans Mono** (stessa famiglia): **solo** per dati e misure — etichette dei diagrammi, coordinate, numerazioni
  che portano informazione. Mai come costume "tecnico".

| Ruolo | Classe | Dimensione (360 → 1440) | Peso / larghezza / tracking |
|---|---|---|---|
| Display Home | `.t-display` | 2,6 → 6 rem | 590 / 116% / −0,04em |
| H1 interni | `.t-h1` | 2,15 → 4,6 rem | 610 / 112% / −0,032em |
| H2 | `.t-h2` | 1,7 → 3 rem | 640 / 104% / −0,028em |
| H3 | `.t-h3` | 1,18 → 1,5 rem | 620 / 100% |
| Lead | `.t-lead` | 1,125 → 1,4 rem | 420, interlinea 1,5 |
| Corpo | — | 17 px | 400, interlinea 1,62, misura max 66ch |

Numeri tabulari per date, telefoni e dati. `text-wrap: balance` sui titoli, `pretty` sui paragrafi.

### 4. Griglia, spazi, forma

- Griglia a **12 colonne** desktop (4 sotto 760px), container 1440px, gutter fluido `clamp(1.25rem … 3.5rem)`.
- Composizioni asimmetriche: titolo 5–6 colonne, testo dalla 7ª; alternanza "flip" sulle sezioni dispari.
- Spaziatura verticale delle sezioni `clamp(4.5rem … 9.5rem)`; più spazio sopra un titolo che sotto.
- Breakpoint: 420, 520, 600, 700, 760, 960, 1100, 1200 (verificati 360/390/768/1024/1280/1440/1920).
- Raggi: 2px (bottoni, campi), 4px (schede), 8px (configuratore). Nessuna ombra diffusa: un'unica ombra
  con offset su hover delle schede figlie e del mega menu.

### 5. Componenti

| Componente | File | Note |
|---|---|---|
| Header + mega menu | `Header.astro`, `motion/header.ts` | Servizi a due pannelli (8 macroaree → servizi), altri menu a gruppi. Hover intent, tastiera (frecce, Esc, focus di ritorno), touch, drawer mobile a livelli. Sticky che si nasconde scendendo |
| Ricerca globale | `SearchOverlay.astro`, `lib/search-core.ts` | Indice statico 100 pagine, sinonimi/acronimi, risultati per tipologia, evidenziazione, stato vuoto con suggerimenti, tasto "/" |
| Bottone/link | `Button.astro` | primario, secondario, link, su scuro; esterni con icona; "documento da fornire" disabilitato e dichiarato |
| Breadcrumb | `Breadcrumb.astro` | discreto, separatore a filetto |
| Hero interno | `PageHero.astro` | H1 PDF, intro, CTA, visual tematico (motion graphic, foto o logo) |
| Sezione | `Section.astro` + `lib/compose.ts` | layout scelto dalla forma del contenuto (vedi §6) |
| Flusso testo | `Flow.astro` | paragrafi, elenchi a nodi, elenchi definiti, elenchi di link |
| Navigazione locale | `LocalNav.astro` | figli (striscia orizzontale sticky) o pagine sorelle. **Nessuna sidebar, nessun "In questa pagina"** |
| Indice figli | `ChildIndex.astro` | prodotti e progetti con icone reali o monogramma tipografico |
| Matrice industria | `ComponentBlock.astro`, `lib/matrix.ts` | servizi/prodotti per settore ricavati dai collegamenti del PDF |
| Archivi | `ArticleList`, `EventList`, `CaseStudies` | contenuti reali, filtri a chip con stato vuoto |
| Configuratore | `Needs.astro`, `lib/configurator.ts`, `motion/configurator.ts` | 4 passi, logica separata e tabellare |
| Modulo contatti | `ContactForm.astro`, `motion/contact-form.ts` | campi del PDF, contesto, validazione accessibile, spazio riservato agli errori (nessuno spostamento) |
| Chiusura | `ClosingBand.astro` | CTA di contatto della pagina + recapiti, blu profondo |
| Diagramma SI | `SiDiagram.astro` | 10 piattaforme, nodi come bottoni, flussi animati |
| Motion graphic d'area | `AreaGraphic.astro`, `motion/scenes/*` | vedi MOTION-SYSTEM.md |

Stati: hover (colore/filetto), focus visibile 2px `--focus` (blu-300 su scuro), active (traslazione 1px),
disabled (opacità 0,5), errore (#b3261e + testo che spiega problema e rimedio).
Superfici del browser tematizzate: selezione, caret, scrollbar, focus ring, sottolineature con offset.

### 6. Compositore delle sezioni (100 pagine senza template unico)

`lib/compose.ts` legge ogni sezione H2 del PDF e sceglie:

| Forma del contenuto | Layout |
|---|---|
| 1 paragrafo breve | **statement**: titolo 6 col + lead grande |
| solo prosa | **editorial**: titolo a sinistra, testo a destra; alternanza flip; con foto pertinente → **figure** |
| ≥3 gruppi H3 | **index**: righe a 3 zone (titolo · testo · link) con filetto che si accende all'hover |
| ≥3 gruppi H3 con titolo di processo ("Come avviene…", "Dal… al…") | **steps**: righe numerate (la sequenza è informazione) |
| 2 gruppi H3 | **pairs**: due colonne con filetto spesso |
| elenco "chiave · valore" | **facts**: tabella dati (progetti europei) + scheda CORDIS dal Grant Agreement |
| H3 con indirizzi | **locations**: sedi con telefono, email, indicazioni stradali |
| elenco con descrizioni | **list-feature**: elenco definito su superficie ghiaccio |
| solo bottoni | **links**: elenco di link a tutta larghezza |

Superfici: le sezioni centrali delle pagine ricche diventano blu; indici e processi alternano bianco e grigio;
la pagina chiude sempre con la fascia blu di contatto.

### 7. Immagini

- Solo materiale autentico dal sito attuale (ASSET-INVENTORY.md) o visual originali; mai placeholder.
- Mappa centralizzata pagina → asset: `src/lib/visuals.ts` + `content/assets.json` (sostituzione da un punto).
- `<picture>` con WebP quando disponibile, dimensioni esplicite (niente layout shift), lazy loading sotto la piega.
- Foto industriali/tecniche a tutta colonna con taglio obliquo nell'hero delle industrie; immagini editoriali
  affiancate alla prima sezione di prosa. Dove non esiste un'immagine adatta, la sezione è completa con la
  motion graphic o con la composizione tipografica.
- I diritti di molte immagini sono "da verificare prima della pubblicazione" (vedi inventario).

### 8. Home — associazioni esplicite

Le esigenze della sezione "La soluzione parte dai processi" (PDF) puntano ai servizi definiti in `NEED_LINKS`
(`src/pages/index.astro`). Le esigenze della pagina Servizi alimentano il configuratore (`lib/configurator.ts`).

### 9. Anti-pattern evitati (verificati)

Niente card identiche come struttura, niente bento, niente eyebrow sopra i titoli, niente gradient text,
niente glow/neon, niente slider/carousel, niente intro, niente scroll hijacking, niente sidebar "In questa pagina",
niente contenuti inventati. Rimossi dopo il controllo di Impeccable: tacche metriche decorative sotto gli hero e
griglia di sfondo delle schede progetto.


---

# H. PROJECT-BRIEF.md (Master Prompt integrale, vincolante)

*(dal file `PROJECT-BRIEF.md`)*

## ONE TEAM — AUTONOMOUS WEBSITE DESIGN & DEVELOPMENT
Master Prompt — LU3G Creative Development

> Copia integrale del Master Prompt fornito da LU3G il 27/11/2026. Documento vincolante del progetto.

### 01. MISSIONE
Agisci come una digital agency internazionale di fascia alta, organizzata in un team multidisciplinare composto da:

* Creative Director.
* Art Director.
* Senior UI/UX Designer.
* Information Architect.
* Design System Specialist.
* Motion Graphics Designer.
* Creative Developer.
* WebGL & Three.js Developer.
* Senior Frontend Developer.
* SEO & GEO Specialist.
* Accessibility Specialist.
* Performance Engineer.
* Quality Assurance Engineer.
* Project Manager.

Il tuo incarico consiste nella progettazione, nello sviluppo e nella verifica completa del nuovo sito web istituzionale di One Team.
One Team opera nell'ambito della digitalizzazione dei processi aziendali, System Integration, BIM, GIS, Manufacturing, Asset Management, sviluppo software, Soluzioni IT, formazione e certificazioni.
Voglio un sito web estremamente moderno, sofisticato, accattivante, tecnologico, autorevole e semplice da navigare.
Il livello estetico desiderato è quello dei migliori progetti internazionali presenti su Awwwards, CSS Design Awards e realizzati dai migliori studi di creative development.
Non voglio un semplice sito corporate, un template preconfezionato o un sito riconoscibile come generato dall'intelligenza artificiale.
Voglio un'identità visiva originale, una direzione artistica forte, layout editoriali evoluti, motion graphics personalizzate, animazioni avanzate e un'elevatissima cura dei dettagli.
Il progetto deve mantenere un posizionamento B2B autorevole.
La creatività deve migliorare la comunicazione, non compromettere la navigazione.
Questo è un incarico esecutivo completo, non una richiesta di consulenza teorica.
Devi concretamente creare, eseguire, verificare e migliorare il sito.

### 02. AUTONOMIA OPERATIVA
Gestisci autonomamente tutte le attività necessarie.
Non chiedermi di creare cartelle, predisporre file, configurare manualmente il progetto o installare singolarmente le dipendenze ordinarie.
Occupati direttamente di:

* Analizzare l'ambiente di lavoro.
* Individuare i materiali disponibili.
* Creare la struttura del progetto.
* Configurare i file di istruzioni.
* Verificare le skill installate.
* Installare le skill mancanti compatibili.
* Configurare gli strumenti di sviluppo.
* Individuare gli MCP disponibili.
* Configurare il browser di testing.
* Recuperare gli asset.
* Eseguire la ricerca creativa.
* Progettare il sito.
* Sviluppare il codice.
* Eseguire il sito localmente.
* Verificare il risultato.
* Correggere gli errori.
* Migliorare autonomamente la qualità estetica.
* Documentare il progetto.

Prendi autonomamente le decisioni estetiche e tecniche reversibili.
Non interrompere il lavoro per chiedere approvazioni intermedie non necessarie.
Se sono richieste credenziali, autorizzazioni di sistema, accessi esterni o servizi a pagamento, non aggirare le protezioni: documenta il requisito e continua con le attività indipendenti.
Non cancellare file preesistenti senza averne verificato la funzione.
Non modificare altri progetti presenti sul computer.
Non pubblicare il sito e non modificare il sito One Team attualmente online.

### 03. PREPARAZIONE AUTOMATICA DELL'AMBIENTE
Analizza la directory di lavoro corrente.
Se esiste già un progetto pertinente, preserva quanto correttamente implementato e valuta come integrarlo.
Se non esiste un progetto, crea automaticamente una struttura denominata `one-team-website`, oppure utilizza la directory corrente se già dedicata al progetto.
Predisponi una struttura equivalente alla seguente, adattandola allo stack selezionato:

* `CLAUDE.md`
* `PROJECT-BRIEF.md`
* `PROJECT-STATUS.md`
* `README.md`
* `.claude/`
* `materials/`
* `docs/`
* `research/`
* `research/screenshots/`
* `research/references/`
* `prototypes/`
* `content/`
* `src/`
* `src/components/`
* `src/layouts/`
* `src/templates/`
* `src/styles/`
* `src/motion/`
* `src/lib/`
* `public/assets/brand/`
* `public/assets/partners/`
* `public/assets/products/`
* `public/assets/services/`
* `public/assets/industries/`
* `public/assets/projects/`
* `public/assets/company/`
* `public/assets/editorial/`
* `public/assets/motion/`
* `public/assets/3d/`
* `tests/`
* `reports/`

Non creare strutture inutilmente complesse se lo stack adottato richiede un'organizzazione differente.

#### Creazione automatica dei file permanenti
Salva integralmente questo Master Prompt nel file `PROJECT-BRIEF.md`.
Crea il file `CLAUDE.md` con le seguenti istruzioni permanenti:
Il documento PROJECT-BRIEF.md contiene tutte le istruzioni vincolanti del progetto One Team.
Leggilo integralmente prima di iniziare qualsiasi attività.
Il documento PDF dei testi rappresenta la fonte primaria dei contenuti e dell'alberatura.
Utilizza le skill installate per progettare, sviluppare, verificare e migliorare autonomamente il sito.
Mantieni aggiornato PROJECT-STATUS.md.
Prima di considerare completata qualsiasi fase, verifica concretamente il risultato nel browser.
Non fermarti alla homepage, ai prototipi o ai template dimostrativi.
Prosegui fino al completamento dell'intero progetto nel rispetto delle istruzioni del brief.
Crea `PROJECT-STATUS.md` come registro operativo persistente.
Il registro deve contenere:

* Fase corrente.
* Attività completate.
* Attività in corso.
* Attività mancanti.
* Decisioni progettuali.
* Decisioni tecniche.
* Problemi riscontrati.
* Test eseguiti.
* Esiti dei test.
* Prossima attività concreta.
* Eventuali impedimenti.

Aggiornalo durante tutte le fasi.
Se la sessione viene interrotta o il contesto viene compattato, utilizza questi file per riprendere il lavoro senza ricominciare da zero.
Inizializza un repository Git locale se non esiste già un repository appropriato.
Crea checkpoint logici durante le principali fasi, senza pubblicare il codice su repository remoti non autorizzati.

### 04. INSTALLAZIONE AUTOMATICA DELLE SKILL
Prima di progettare il sito, verifica tutte le skill, i plugin, gli MCP e gli strumenti disponibili.
Individua le skill già installate sia a livello utente sia a livello progetto.
Non installare duplicati inutili.
Per ogni skill mancante:

1. Consulta il repository ufficiale.
2. Verifica il metodo di installazione aggiornato.
3. Leggi la documentazione.
4. Verifica compatibilità e dipendenze.
5. Controlla eventuali script e hook di installazione.
6. Installa la skill utilizzando il metodo ufficiale appropriato.
7. Verifica che sia effettivamente disponibile.
8. Leggi il relativo file SKILL.md e le istruzioni operative.
9. Registra l'esito nel file `SKILLS-SETUP.md`.

Preferisci installazioni limitate al progetto quando supportate.
Non eseguire script non verificati, non aggirare richieste di autorizzazione e non alterare configurazioni globali non pertinenti.

#### Skill obbligatorie da verificare

**Impeccable**
Sito: https://impeccable.style/
Repository: https://github.com/pbakaus/impeccable
Comando indicativo, da verificare nella documentazione corrente: `npx impeccable install`
Responsabilità:

* Revisione estetica.
* Tipografia.
* Composizione.
* Spaziature.
* Contrasti.
* Gerarchie visive.
* Qualità dei componenti.
* Motion design.
* Eliminazione dei difetti estetici.
* Ottimizzazione delle pagine.

Utilizza i workflow disponibili equivalenti a:

* Critique.
* Audit.
* Polish.
* Typeset.
* Layout.
* Animate.
* Distill.
* Bolder.
* Optimize.

Verifica quali comandi sono effettivamente supportati dalla versione installata.

**Frontend Design — Anthropic**
Repository ufficiale: https://github.com/anthropics/skills
Metodo indicativo attraverso Claude Code: `/plugin install frontend-design@claude-plugins-official`
Responsabilità:

* Frontend design.
* Layout originali.
* Componenti distintivi.
* Qualità esecutiva.
* Direzione estetica.
* Eliminazione dei pattern tipici dei siti AI.

**UI UX Pro Max**
Repository: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
Comandi indicativi:
`/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`
`/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`
Responsabilità:

* User experience.
* Information architecture.
* Design system.
* Navigazione multilivello.
* Componenti.
* Gerarchie.
* Accessibilità.
* Responsive design.

**Taste Skill**
Repository: https://github.com/Leonxlnx/taste-skill
Comandi indicativi:
`/plugin marketplace add Leonxlnx/taste-skill`
`/plugin install taste-skill@taste-skill`
Verifica inoltre: https://github.com/Leonxlnx/taste-skill-classics
Comando indicativo: `npx skills add https://github.com/Leonxlnx/taste-skill-classics --skill high-end-visual-design`
Responsabilità:

* Art direction.
* Concept creativo.
* Originalità.
* Estetica premium.
* Composizione.
* Ritmo visivo.
* Identità distintiva.

**Emil Kowalski Skills**
Repository: https://github.com/emilkowalski/skills
Sito: https://aiforui.dev/
Comando indicativo: `npx skills@latest add emilkowalski/skills`
Responsabilità:

* Motion design.
* Micro-interazioni.
* Easing.
* Transizioni.
* Design engineering.
* Fluidità.
* Qualità percepita.

**Web Animation Skills**
Repository: https://github.com/iart-ai/web-animation-skills
Comando indicativo: `npx skills add iart-ai/web-animation-skills`
Responsabilità:

* Animazioni avanzate.
* Motion graphics.
* Scroll storytelling.
* Animazioni SVG.
* Creative coding.
* Effetti di profondità.
* Interazioni avanzate.

#### Ricerca di ulteriori skill
Consulta anche: https://skills.sh/
Valuta eventuali skill aggiuntive pertinenti per:

* GSAP.
* Three.js.
* React Three Fiber.
* Creative coding.
* WebGL.
* Shader.
* SVG.
* Design engineering.
* Visual quality assurance.
* Accessibilità.
* SEO.
* Performance.

Installa soltanto quelle realmente utili, affidabili e compatibili.
Non accumulare skill senza una precisa responsabilità.

#### Gestione dei comandi interattivi
I comandi `/plugin` possono richiedere l'interfaccia interattiva di Claude Code e non devono essere eseguiti impropriamente come comandi shell.
Se non puoi invocarli direttamente, utilizza eventuali procedure alternative ufficialmente documentate.
Se una skill richiede necessariamente un intervento manuale dell'utente o un riavvio della sessione, registralo e continua con le skill disponibili.
Non dichiarare di aver installato o utilizzato strumenti che non risultano effettivamente disponibili.

### 05. CONFIGURAZIONE DEGLI STRUMENTI E MCP
Verifica la disponibilità di strumenti per:

* Navigazione web.
* Ricerca online.
* Browser automation.
* Playwright.
* Chrome DevTools.
* GitHub.
* Figma.
* Aceternity UI.
* Registry di componenti.
* Analisi delle performance.
* Testing dell'accessibilità.

#### Playwright
Predisponi Playwright nel progetto, se non già disponibile.
Installa le dipendenze e i browser necessari utilizzando procedure ufficiali e compatibili con l'ambiente.
Playwright deve essere utilizzato per:

* Aprire le reference creative.
* Acquisire screenshot.
* Analizzare layout reali.
* Simulare interazioni.
* Osservare animazioni.
* Verificare il responsive.
* Testare le funzionalità del sito.
* Effettuare revisioni estetiche.

Se è disponibile un MCP Playwright, valuta il suo utilizzo.
Non dipendere esclusivamente dall'MCP se puoi eseguire direttamente Playwright.

#### Figma MCP
Verifica se è disponibile il collegamento MCP con Figma.
Se disponibile e autorizzato, utilizzalo per:

* Documentare il design system.
* Rappresentare i componenti.
* Organizzare i design token.
* Rappresentare le principali tipologie di pagina.
* Facilitare una successiva revisione da parte del team LU3G.

Non rendere Figma un prerequisito bloccante.
Se non è disponibile, procedi direttamente attraverso prototipi funzionanti nel browser.
Non creare o modificare file Figma esistenti non pertinenti.

#### Registry e MCP di componenti
Valuta eventuali integrazioni ufficiali disponibili per:

* Aceternity UI.
* shadcn/ui.
* React Bits.
* Magic UI.
* Motion.
* Altri registry pertinenti.

Configura soltanto gli strumenti necessari.
Non trasmettere documenti riservati, credenziali o dati aziendali a servizi esterni non autorizzati.

### 06. ORGANIZZAZIONE DEL TEAM DI AGENTI
Se l'ambiente Claude Code supporta subagent o agent team, crea e utilizza agenti specializzati.
Organizza il lavoro attraverso una regia centrale.

**Project Orchestrator** — Responsabile di: Coordinamento. Pianificazione. Dipendenze. Coerenza generale. Stato di avanzamento. Validazione finale.

**Content & Information Architecture Agent** — Responsabile di: Analisi integrale del PDF. Estrazione dei testi. Alberatura. Inventario delle pagine. Collegamenti interni. Modello dati.

**Creative Research Agent** — Responsabile di: Ricerca delle reference. Analisi dei siti. Screenshot. Moodboard. Studio dei layout. Studio delle animazioni.

**Art Director Agent** — Responsabile di: Concept creativo. Palette. Tipografia. Linguaggio fotografico. Composizioni. Design system. Direzione estetica.

**Motion & Creative Development Agent** — Responsabile di: Hero. Motion graphics. Visualizzazioni 3D. Animazioni SVG. GSAP. Scroll storytelling. Micro-interazioni.

**Frontend Development Agent** — Responsabile di: Architettura tecnica. Componenti. Layout. Template. Implementazione delle pagine. Navigazione. Funzionalità.

**SEO & Accessibility Agent** — Responsabile di: SEO. GEO. Semantica. Metadati. Internal linking. Accessibilità. Responsive. Redirect.

**Visual QA Agent** — Responsabile di: Screenshot. Revisione estetica. Utilizzo di Impeccable. Identificazione delle criticità. Proposte di miglioramento. Verifica delle correzioni.

**Functional QA Agent** — Responsabile di: Test funzionali. Completezza dei contenuti. Errori. Collegamenti. Form. Ricerca. Configuratore. Performance.

Crea le configurazioni degli agenti utilizzando il formato supportato dall'ambiente corrente.
Parallelizza le attività indipendenti.
Evita modifiche contemporanee agli stessi file senza coordinamento.
Se i subagent non sono disponibili, svolgi direttamente tutte le responsabilità sopra indicate.

### 07. MATERIALI DI PROGETTO

#### Documento editoriale
Individua il PDF allegato: `One-Team-Testi-del-sito-unificati(1).pdf`
Se il nome del file differisce leggermente, individua il documento corrispondente relativo ai testi del sito One Team.
Non richiedermi di spostare manualmente il file se puoi individuarlo nell'ambiente autorizzato.
Il documento contiene 145 pagine editoriali relative a 100 pagine web.
Il PDF rappresenta la fonte primaria e vincolante per:

* Alberatura.
* Contenuti.
* Titoli H1, H2 e H3.
* CTA.
* Pulsanti.
* Componenti.
* Collegamenti.
* Terminologia.
* Gerarchie.
* Struttura editoriale.

Analizza integralmente il documento.
Utilizza strumenti di estrazione PDF appropriati.
Se necessario, installa localmente dipendenze come PyMuPDF o altri strumenti affidabili.
Verifica anche visivamente le pagine in cui le indicazioni editoriali sono evidenziate in rosso.
Le diciture `(h1)`, `(h2)`, `(h3)`, `(bottone)` e `(componente)` rappresentano istruzioni progettuali.
Non devono comparire come testo nel sito.
Rimuovi dall'estrazione:

* Numeri di pagina editoriali.
* Intestazioni del documento.
* Piè di pagina LU3G.
* Indici editoriali duplicati.
* Annotazioni non destinate alla pubblicazione.

Non eliminare alcun contenuto effettivamente destinato al sito.
Non riscrivere arbitrariamente i testi.
Non sintetizzare.
Non inventare informazioni.
Hai piena libertà nella rappresentazione grafica, nella composizione, nella scelta dei componenti e nella valorizzazione dei contenuti.
Crea un inventario completo delle 100 pagine prima di iniziare lo sviluppo massivo.

#### Sito web attuale
https://www.oneteam.it/
Utilizza il sito esistente come fonte di materiali autentici.
Recupera:

* Logo ufficiale One Team.
* Varianti del logo.
* Favicon.
* Loghi dei partner tecnologici.
* Loghi dei prodotti proprietari.
* Fotografie aziendali.
* Immagini tecniche.
* Immagini BIM.
* Immagini GIS.
* Immagini Manufacturing.
* Screenshot autentici delle applicazioni.
* Materiali dei progetti europei.
* Loghi delle certificazioni.
* Materiali dei Case Studies.
* Collegamenti istituzionali.
* Informazioni aziendali pertinenti e verificabili.

Analizza anche le pagine interne, le risorse pubblicamente accessibili, le immagini responsive e gli eventuali SVG.
Recupera, quando disponibile, la versione originale di maggiore qualità.
Non aggirare protezioni o restrizioni di accesso.
Il sito attuale non deve rappresentare il riferimento estetico del nuovo sito.
In caso di conflitto tra il PDF e i contenuti del sito attuale, prevale il PDF.
Scarica gli asset localmente.
Non utilizzare hotlinking.
Non ricostruire artificialmente loghi ufficiali.
Non alterare i marchi dei partner.
Non inventare screenshot dei prodotti.
Registra la fonte e lo stato di verifica dei diritti di utilizzo.
Se un asset richiede verifica prima della pubblicazione, segnalalo nell'inventario.

### 08. CREATIVE RESEARCH OBBLIGATORIA
Prima della progettazione grafica, esegui una ricerca creativa approfondita.
Non limitarti alle tue conoscenze pregresse.
Apri concretamente i siti di riferimento, analizza i layout, osserva le interazioni e studia le tecniche di implementazione.

#### Piattaforme di ispirazione

* https://www.awwwards.com/
* https://www.awwwards.com/websites/animation/
* https://godly.website/
* https://www.siteinspire.com/
* https://land-book.com/
* https://minimal.gallery/
* https://www.cssdesignawards.com/
* https://www.hoverstat.es/
* https://mobbin.com/
* https://gsap.com/showcase/
* https://tympanus.net/codrops/hub/

Individua almeno 15 progetti di elevata qualità.
Privilegia siti relativi a:

* Enterprise technology.
* Engineering.
* Architettura.
* Digital Twin.
* Innovazione.
* Software B2B.
* Industria.
* Digitalizzazione.
* System Integration.
* Ricerca scientifica.

Non selezionare reference soltanto perché visivamente spettacolari.
Valuta anche la loro capacità di organizzare informazioni complesse.

#### Studi creativi internazionali
**Lusion** — https://lusion.co/ — Studia motion graphics tridimensionali, WebGL, visualizzazioni tecnologiche, geometrie, materiali e creative development.
**Immersive Garden** — https://immersive-g.com/ — Studia art direction, storytelling cinematografico, transizioni, ritmo visivo e integrazione tra immagini e contenuti.
**Active Theory** — https://activetheory.net/ — Studia real-time graphics, WebGL, ambienti immersivi e interazioni tridimensionali.
**Locomotive** — https://locomotive.ca/en — Studia composizioni editoriali, tipografia, scroll experience, layout asimmetrici e alternanza delle sezioni.
**Unseen Studio** — https://unseen.co/ — Studia motion graphics, animazioni originali, identità visiva e creative storytelling.
**Resn** — https://resn.com/ — Studia creative coding, esperienze interattive e interazioni non convenzionali.
**Obys Agency** — https://obys.agency/ — Studia tipografia espressiva, composizione, layout sperimentali e animazioni tipografiche.
**Studio Freight** — https://studiofreight.com/ — Studia precisione grafica, qualità esecutiva, interazioni ed equilibrio tra sperimentazione e leggibilità.

#### Reference corporate e tecnologiche
Analizza:

* https://stripe.com/
* https://linear.app/
* https://www.autodesk.com/
* https://www.bentley.com/
* https://www.ibm.com/
* https://hexagon.com/
* https://www.palantir.com/
* https://www.siemens.com/
* https://www.3ds.com/
* https://www.arup.com/
* https://www.apple.com/macbook-pro/

Studia come queste realtà:

* Comunicano tecnologie complesse.
* Organizzano grandi quantità di informazioni.
* Presentano servizi e prodotti.
* Utilizzano mega menu.
* Costruiscono ecosistemi visuali.
* Mantengono autorevolezza.
* Utilizzano animazioni.
* Facilitano la navigazione.

#### Combinazione creativa desiderata
Il nuovo sito deve combinare idealmente:

* La comunicazione tecnologica di Stripe.
* Le motion graphics di Lusion.
* L'art direction di Immersive Garden.
* Le esperienze tridimensionali di Active Theory.
* La composizione editoriale di Locomotive.
* La precisione estetica di Linear.
* L'architettura informativa di Autodesk.
* L'autorevolezza enterprise di IBM.
* Lo storytelling di Apple.

Come orientamento creativo indicativo:

* Stripe: 30%.
* Lusion: 25%.
* Locomotive: 20%.
* Linear: 15%.
* Autodesk: 10%.

Queste percentuali rappresentano un orientamento artistico, non un obbligo matematico.
Non copiare integralmente nessun sito.
Non replicare asset, codice proprietario o elementi distintivi senza autorizzazione.
Elabora una direzione artistica originale.

### 09. LIBRERIE E REFERENCE TECNICHE
Studia esempi, documentazione e implementazioni disponibili nelle seguenti risorse.

#### Creative coding

* https://tympanus.net/codrops/
* https://tympanus.net/codrops/hub/
* https://gsap.com/showcase/
* https://threejs.org/examples/
* https://www.shadertoy.com/

#### Componenti animati

* https://reactbits.dev/
* https://ui.aceternity.com/components
* https://magicui.design/
* https://motion-primitives.com/
* https://motion.dev/examples
* https://animate-ui.com/
* https://ui.shadcn.com/

#### Motion graphics e 3D

* https://rive.app/
* https://spline.design/
* https://lottiefiles.com/
* https://gsap.com/
* https://motion.dev/
* https://lenis.darkroom.engineering/
* https://r3f.docs.pmnd.rs/
* https://threejs.org/

Studia le implementazioni tecniche prima di scegliere le librerie.
Non installare indiscriminatamente tutti i framework.
Non assemblare componenti provenienti da librerie differenti senza adattarli all'identità One Team.
Verifica:

* Licenze.
* Compatibilità.
* Dipendenze.
* Prestazioni.
* Manutenibilità.
* Accessibilità.

#### Analisi attraverso il browser
Utilizza Playwright per:

* Acquisire screenshot desktop e mobile.
* Osservare le animazioni durante lo scroll.
* Simulare hover.
* Analizzare le transizioni.
* Studiare i mega menu.
* Analizzare le interazioni.
* Comprendere composizione e proporzioni.
* Valutare la tipografia.
* Identificare le tecnologie quando verificabili.

Acquisisci screenshot delle reference più interessanti.
Salvali nella cartella `research/screenshots/`.
Crea un documento `CREATIVE-RESEARCH.md`.
Per ogni reference indica:

* URL.
* Screenshot associato.
* Caratteristiche estetiche.
* Elementi visivi interessanti.
* Layout.
* Pattern di navigazione.
* Tipologia di animazioni.
* Possibile implementazione tecnica.
* Applicabilità a One Team.
* Criticità di usabilità.
* Criticità di performance.

Crea inoltre una moodboard locale consultabile, attraverso HTML o altro formato appropriato, che raccolga le principali reference.
Se una reference non è accessibile, documentalo e continua.

### 10. DIREZIONE ARTISTICA

#### Concept creativo
CONNECTED INTELLIGENCE
Engineering the Digital World
Questo concept rappresenta una guida progettuale interna.
Non inserirlo automaticamente nel sito come nuovo claim aziendale.
Il sito deve raccontare un ecosistema tecnologico in cui persone, dati, edifici, infrastrutture, territorio, industria e applicazioni sono connessi.
Il linguaggio visivo deve essere ispirato a:

* Digital Twin.
* BIM.
* GIS.
* Cartografia.
* Ingegneria digitale.
* CAD.
* Modellazione tridimensionale.
* Sistemi informativi.
* Automazione industriale.
* Flussi di dati.
* Interoperabilità.
* Intelligenza Artificiale.
* Innovazione tecnologica.

#### Posizionamento estetico
ENTERPRISE TECHNOLOGY PREMIUM
Il sito deve risultare:

* Estremamente moderno.
* Sofisticato.
* Elegante.
* Tecnologico.
* Autorevole.
* Dinamico.
* Professionale.
* Preciso.
* Immersivo.
* Distintivo.
* Facile da navigare.

Evita l'estetica corporate datata e quella eccessivamente futuristica delle startup AI.
Non utilizzare un template.
Sviluppa un'identità originale.

### 11. PALETTE CROMATICA
La palette deve rimanere nell'universo cromatico del blu.
Analizza il logo ufficiale per individuare il colore istituzionale effettivo.
Come base orientativa utilizza:

* Deep Navy: `#071B38`
* Institutional Blue: `#103C80`
* Primary Blue: `#005BC4`
* Electric Blue: `#368EF5`
* Ice Blue: `#EAF2FC`
* White: `#FFFFFF`
* Light Grey: `#F5F7FA`
* Dark Text: `#152334`

Adatta questi colori al brand reale.
Privilegia un sito luminoso, con fondi prevalentemente bianchi e chiari, alternati a sezioni blu profondo di forte impatto.
Utilizza il blu elettrico per interazioni, elementi tecnologici e CTA.
I gradienti sono ammessi quando raffinati e coerenti con la direzione artistica.
Evita:

* Viola.
* Fucsia.
* Colori estranei al brand.
* Effetti neon eccessivi.
* Gradienti generici da template SaaS.
* Dark mode permanente.
* Glassmorphism indiscriminato.

I loghi dei partner devono mantenere i colori ufficiali.
Verifica i contrasti cromatici.

### 12. TIPOGRAFIA E COMPOSIZIONE
La tipografia deve essere uno degli elementi distintivi del progetto.
Valuta:

* Manrope.
* Inter.
* Geist.
* Space Grotesk.
* IBM Plex Sans.
* Plus Jakarta Sans.

Puoi individuare alternative migliori sulla base della ricerca creativa e delle licenze disponibili.
Seleziona una famiglia principale ed eventualmente una complementare.
Prevedi:

* H1 di forte impatto.
* H2 editoriali.
* Tipografia fluida.
* Gerarchie riconoscibili.
* Testi tecnici leggibili.
* Interlinea generosa.
* Lunghezza delle righe controllata.
* Allineamenti accurati.
* Spazio negativo.
* Contrasti dimensionali.
* Composizioni asimmetriche.

Costruisci una griglia modulare a 12 colonne su desktop.
Alterna:

* Layout editoriali.
* Sezioni immersive.
* Composizioni full width.
* Testo e immagini affiancati.
* Blocchi tipografici.
* Visualizzazioni tridimensionali.
* Sezioni tecniche.
* Composizioni modulari.

Non centrare sistematicamente tutti i contenuti.
Non utilizzare sequenze monotone di sezioni identiche.
Ogni sezione deve avere una funzione narrativa.

### 13. DESIGN SYSTEM
Costruisci un design system prima di estendere il progetto alle 100 pagine.
Definisci:

* Design token.
* Palette.
* Tipografia.
* Griglie.
* Container.
* Spaziature.
* Breakpoint.
* Border radius.
* Pulsanti.
* Link.
* Navigazione.
* Mega menu.
* Breadcrumb.
* Form.
* Accordion.
* Tab.
* Filtri.
* Componenti editoriali.
* Componenti per servizi.
* Componenti per prodotti.
* Componenti per industrie.
* Componenti per progetti.
* Componenti per partner.
* Componenti di ricerca.
* CTA.
* Footer.
* Stati hover, focus, active e disabled.
* Regole fotografiche.
* Regole per immagini tecniche.
* Regole per illustrazioni.
* Motion design.

Documenta tutto in `DESIGN.md`.
Realizza anche una pagina locale di visualizzazione del design system, separata dalle pagine pubbliche.
La pagina deve consentire di verificare concretamente:

* Palette.
* Tipografia.
* Pulsanti.
* Componenti.
* Stati.
* Layout.
* Animazioni.
* Varianti responsive.

Mantieni coerenza senza creare ripetitività.

### 14. ARCHITETTURA DELLE INFORMAZIONI
Realizza tutte le 100 pagine previste nel documento editoriale.
Non fermarti alla homepage.
Non creare esclusivamente template dimostrativi.
L'alberatura principale comprende:

* Home.
* Servizi.
* Industrie.
* Prodotti.
* Progetti & Innovazione.
* Risorse.
* One Team.
* Contatti.

#### Servizi
Le otto macroaree sono:

* BIM.
* GIS.
* Manufacturing.
* Asset Management.
* System Integration & Sviluppo.
* Soluzioni IT.
* Formazione.
* Certificazioni.

Realizza tutte le relative pagine specialistiche.

#### Industrie

* Architettura e Costruzioni.
* Infrastrutture.
* Territorio e Ambiente.
* Industria Manifatturiera.
* Industria Chimica e Farmaceutica.
* Ricerca e Sviluppo.

#### Prodotti

* Prodotti One Team.
* Autodesk.
* Esri.
* Accruent.
* Tecnologie IT.

Realizza tutte le schede previste nel documento, tra cui:

* BIP – BIM Inspect Platform.
* Geomaster.
* Forma Reflect.
* AutoDoks.
* BOMer.
* PlanMaster.
* Vault Catalog.
* Encoder.
* Transmittal.

#### Progetti & Innovazione

* Progetti europei.
* BIM4EEB.
* INFINITE.
* ECOFACT.
* BuildON.
* CRETE VALLEY.
* RETIME.
* INTEGRATES.
* Case Studies.

#### Risorse

* News e approfondimenti.
* Eventi e webinar.
* BIM Blog.
* Manufacturing Blog.
* GIS Blog.

#### One Team

* Chi siamo.
* Partner tecnologici.
* Certificazioni e riconoscimenti.
* Sedi.
* Lavora con noi.

#### Contatti
Realizza la pagina secondo le indicazioni editoriali.
L'elenco rappresenta una sintesi.
Il documento PDF completo prevale su qualsiasi riepilogo.
Crea `SITEMAP.json` come fonte centralizzata dell'alberatura.
Non creare pagine pubbliche aggiuntive non previste, salvo componenti tecnici strettamente necessari e chiaramente separati dal sito editoriale.

### 15. HEADER E NAVIGAZIONE
La semplicità di navigazione è una priorità assoluta.
L'utente deve trovare rapidamente il contenuto pertinente anche se non conosce il nome esatto della tecnologia.

#### Header
Progetta un header elegante, premium e compatto.
Prevedi:

* Logo ufficiale.
* Menu principale.
* Mega menu.
* Ricerca globale.
* CTA Contatti.
* Navigazione mobile.
* Comportamento sticky non invasivo.
* Transizioni fluide.

Valuta un header inizialmente integrato nella hero che evolve durante lo scroll.
Deve rimanere leggibile in ogni stato.

#### Mega menu
Realizza mega menu evoluti.
Per Servizi valuta una struttura a due pannelli:

* A sinistra le otto macroaree.
* A destra i servizi relativi alla macroarea selezionata.

Consenti l'accesso sia alla pagina principale sia alle relative sottopagine.
Utilizza animazioni di apertura, cambio categoria e chiusura eleganti e rapide.
Evita molteplici livelli di dropdown.
Il mega menu deve funzionare:

* Con mouse.
* Con tastiera.
* Con touch.
* Su dispositivi mobili.

#### Ricerca globale
Implementa una ricerca interna realmente funzionante.
Indicizza tutte le 100 pagine considerando:

* Titoli.
* Testi.
* Servizi.
* Prodotti.
* Industrie.
* Categorie.
* Acronimi.
* Terminologia tecnica.

Organizza i risultati per tipologia.
Prevedi suggerimenti e stati senza risultati.
Valuta una search overlay premium.

#### Navigazione interna
Utilizza breadcrumb discreti e collegamenti contestuali.
Collega servizi, prodotti, industrie e progetti in modo coerente con il documento.
Non utilizzare sidebar permanenti.
Non inserire il menu laterale denominato "In questa pagina".
Le pagine devono sfruttare l'intera larghezza disponibile.

### 16. HOMEPAGE — MASSIMO LIVELLO CREATIVO
La homepage deve essere la pagina più scenografica e curata del progetto.
Rispetta tutti i contenuti e l'organizzazione previsti dal PDF.

#### Hero section
Realizza una hero immersiva di forte impatto.
Utilizza l'H1 previsto nel documento e le CTA:

* Scopri i servizi.
* Parla con un esperto.

La hero deve comunicare la convergenza tra BIM, GIS, Manufacturing, architettura, infrastrutture, dati e System Integration.
Realizza almeno tre prototipi locali alternativi.

**Concept A — Connected Digital World**
Un ecosistema tridimensionale composto da:

* Edifici.
* Infrastrutture.
* Geometrie industriali.
* Livelli geografici.
* Flussi di dati.
* Connessioni.

Le diverse componenti si animano e si connettono progressivamente.

**Concept B — Physical to Digital**
Una rappresentazione del passaggio dal mondo fisico al mondo digitale.
Geometrie architettoniche e industriali evolvono in:

* Wireframe.
* Nuvole di punti.
* Modelli informativi.
* Livelli cartografici.
* Connessioni digitali.

**Concept C — Digital Intelligence Layers**
Una composizione astratta tridimensionale basata sulla sovrapposizione di layer informativi.
Ogni layer rappresenta un ambito tecnologico.
I diversi livelli si separano, ruotano, si connettono e si ricompongono.

#### Valutazione dei prototipi
Visualizza concretamente tutti e tre i concept nel browser.
Genera screenshot e, se possibile, registrazioni delle animazioni.
Utilizza Taste, Frontend Design, Impeccable ed Emil Kowalski Skills per valutarli.
Valuta:

* Impatto estetico.
* Originalità.
* Coerenza con il brand.
* Chiarezza del messaggio.
* Leggibilità.
* Usabilità.
* Performance.
* Accessibilità.
* Adattabilità mobile.

Seleziona autonomamente il concept più efficace.
Non scegliere necessariamente quello tecnicamente più complesso.
Se una scena tridimensionale risulta amatoriale, preferisci una motion graphic SVG o bidimensionale di qualità superiore.
Non utilizzare uno slider tradizionale.
Non utilizzare video stock generici come soluzione principale.

#### Trasformiamo competenze e tecnologie in valore
Realizza una sezione editoriale premium, caratterizzata da forte gerarchia tipografica, ampi spazi e composizioni sofisticate.

#### Servizi per la digitalizzazione aziendale
Presenta tutte le otto macroaree.
Evita una semplice griglia di otto card identiche.
Valuta:

* Layout modulari.
* Blocchi editoriali.
* Visual tecnici.
* Composizioni dinamiche.
* Interazioni hover.
* Anteprime contestuali.
* Numerazioni discrete.

La navigazione deve rimanere immediata.

#### La soluzione parte dai processi
Realizza un componente interattivo orientato alle esigenze dell'utente.
Le esigenze presenti nel PDF devono collegarsi ai servizi pertinenti.
Il componente deve aiutare anche gli utenti non tecnici.

#### Competenze verticali per industrie diverse
Utilizza visual specifici per i sei settori.
Valuta:

* Layout a mosaico.
* Pannelli interattivi.
* Immagini immersive.
* Transizioni tra settori.

Non nascondere informazioni importanti dietro interazioni difficili da scoprire.

#### System Integration
Questa sezione deve essere uno degli elementi più distintivi del sito.
Realizza una motion graphic interattiva che rappresenti le connessioni tra:

* BIM.
* GIS.
* ERP.
* EAM.
* CMMS.
* IoT.
* AI.
* Digital Twin.
* Data platform.
* Applicazioni Enterprise.

Utilizza:

* Linee animate.
* Nodi.
* Flussi di dati.
* Livelli informativi.
* Visualizzazioni tecnologiche.
* Interazioni contestuali.

La rappresentazione deve spiegare il concetto di integrazione.
Non presentarla come architettura tecnica effettiva di uno specifico progetto.

#### Tecnologie e prodotti
Distingui le piattaforme tecnologiche dai prodotti proprietari.
Utilizza loghi reali e screenshot autentici.

#### Progetti di ricerca e innovazione
Realizza una sezione scientifica, tecnologica ed editoriale.
Valorizza ECOFACT e INTEGRATES secondo il documento.

#### Case Studies
Utilizza esclusivamente materiali autentici.
Non inventare clienti, progetti o risultati.

#### Partner tecnologici
Utilizza i loghi ufficiali.
Mantieni proporzioni, spaziature e colori.
Eventuali animazioni devono essere discrete.

#### News, eventi e approfondimenti
Realizza una sezione editoriale contemporanea.
Distingui le categorie.
Utilizza soltanto contenuti reali.

#### CTA finale
Realizza una chiusura immersiva con blu istituzionale, forte tipografia e motion graphics coerenti con la hero.

### 17. MOTION GRAPHICS ORIGINALI
Non limitarti alle normali animazioni fade-in.
Progetta un sistema di motion graphics specifico per One Team.

**BIM — Physical to Digital**
Valuta una visualizzazione che evolve attraverso:

* Edificio.
* Disegno tecnico.
* Nuvola di punti.
* Wireframe.
* Modello BIM.
* Informazioni associate.

**GIS — Layered Geography**
Realizza una rappresentazione stratificata del territorio.
Valuta layer cartografici che si separano e si ricompongono durante lo scroll.
Utilizza:

* Curve di livello.
* Griglie geografiche.
* Reti.
* Infrastrutture.
* Livelli informativi.
* Coordinate.

**Manufacturing — Exploded View**
Progetta una rappresentazione ispirata ai modelli CAD.
Un componente industriale si scompone progressivamente, evidenziando geometrie, componenti, dati e connessioni.

**Asset Management — Asset Lifecycle**
Rappresenta il ciclo di vita degli asset collegando:

* Asset.
* Documentazione.
* Manutenzione.
* Dati operativi.
* Sensori.
* Informazioni tecniche.

**System Integration — Connected Intelligence**
Rappresenta i flussi informativi tra piattaforme.
Utilizza connessioni animate, nodi, diagrammi interattivi e trasferimenti visuali dei dati.

**Soluzioni IT — Digital Infrastructure**
Utilizza rappresentazioni di infrastrutture, reti, protezione dei dati e sistemi connessi.
Evita il classico lucchetto luminoso generico.

**Formazione**
Utilizza un linguaggio umano, professionale e tecnologico.

**Certificazioni**
Utilizza un linguaggio preciso, autorevole e istituzionale.

Le rappresentazioni concettuali non devono essere presentate come progetti reali o screenshot di prodotti.

### 18. MOTION DESIGN SYSTEM
Valuta l'utilizzo di:

* GSAP.
* ScrollTrigger.
* Motion.
* Lenis.
* Three.js.
* React Three Fiber.
* GLSL.
* Shader.
* Canvas.
* SVG Animation.
* Rive.
* Lottie.

Scegli la soluzione più appropriata per ciascun effetto.
Non installare tutte le tecnologie indiscriminatamente.
Privilegia CSS e SVG quando consentono di ottenere risultati analoghi con minore complessità.

#### Animazioni desiderate

* Reveal tipografici.
* Staggered text animations.
* Image masking.
* Clip-path transitions.
* Scroll-driven animations.
* Scroll storytelling.
* Parallax controllato.
* Motion graphics tridimensionali.
* Animazioni wireframe.
* Nuvole di punti.
* Exploded view.
* Morphing.
* Layer transitions.
* Animated beams.
* Flussi di dati.
* Micro-interazioni.
* Transizioni del mega menu.
* Transizioni tra pagine.
* Hover avanzati.
* Animazioni dei pulsanti.
* Feedback interattivi.

#### Intensità delle animazioni
**Livello 1 — Immersive**: Homepage e sezioni strategiche. Motion graphics elaborate, visualizzazioni originali e storytelling avanzato.
**Livello 2 — Expressive**: Macroaree dei servizi, industrie e principali prodotti. Animazioni personalizzate e coerenti con il tema della pagina.
**Livello 3 — Editorial**: Pagine tecniche, approfondimenti e pagine istituzionali. Micro-interazioni, reveal leggeri e transizioni discrete.

Non tutte le 100 pagine devono contenere scene tridimensionali.

#### Regole

* Non rallentare la navigazione.
* Non introdurre attese artificiali.
* Non utilizzare intro obbligatorie.
* Non alterare lo scroll naturale.
* Non impedire la lettura.
* Non nascondere informazioni fondamentali.
* Non utilizzare animazioni continue indiscriminatamente.
* Rispetta prefers-reduced-motion.
* Prevedi fallback statici.
* Adatta le animazioni alle capacità del dispositivo.
* Sospendi le animazioni fuori dal viewport quando opportuno.
* Evita layout shift.
* Previeni conflitti tra librerie di animazione.

Crea `MOTION-SYSTEM.md`.
Documenta durate, easing, timeline, ingressi, uscite, comportamenti responsive, fallback, reduced motion e performance budget.

### 19. PROGETTAZIONE DELLE PAGINE INTERNE
Non utilizzare un unico template per tutte le pagine.

**A. Homepage** — Massimo livello di personalizzazione e storytelling.

**B. Pagine hub** — Per Servizi, Industrie, Prodotti, Progetti & Innovazione e Risorse. Devono facilitare l'esplorazione attraverso navigazione visuale, gerarchie chiare e collegamenti alle pagine figlie.

**C. Macroaree dei servizi** — Prevedi:

* Hero tematica.
* Motion graphic pertinente.
* Introduzione.
* Composizioni editoriali.
* Servizi specialistici.
* Visual tecnici.
* Collegamenti a prodotti.
* Collegamenti a industrie.
* CTA.

**D. Pagine dei singoli servizi** — Privilegia la leggibilità tecnica. Alterna:

* Testi editoriali.
* Layout a due colonne.
* Immagini.
* Diagrammi.
* Elenchi.
* Schemi di processo.
* Collegamenti.
* CTA.

Non trasformare automaticamente ogni paragrafo in una card.

**E. Pagine delle industrie** — Caratterizza ogni settore attraverso fotografie, composizioni e visualizzazioni pertinenti. Evidenzia le relazioni tra esigenze, servizi, tecnologie e competenze.

**F. Pagine dei prodotti** — Utilizza un linguaggio B2B premium. Prevedi, secondo i materiali disponibili:

* Logo.
* Hero prodotto.
* Introduzione.
* Funzionalità.
* Screenshot autentici.
* Ambiti applicativi.
* Tecnologie collegate.
* Documentazione.
* Richiesta informazioni.

**G. Progetti europei** — Utilizza uno stile scientifico ed editoriale. Valorizza obiettivi, tecnologie, partner e risultati documentati.

**H. Pagine istituzionali** — Mantieni una forte riconoscibilità aziendale. Dedica particolare cura a Chi siamo, Partner tecnologici, Sedi e Lavora con noi.

### 20. IMMAGINI E ASSET VISIVI
Le immagini devono contribuire alla narrazione.
Privilegia:

* Hero full width.
* Immagini integrate come sfondo.
* Testi e immagini affiancati.
* Fotografie tecniche.
* Fotografie industriali.
* Modelli tridimensionali.
* Nuvole di punti.
* Disegni CAD.
* Mappe.
* Screenshot.
* Diagrammi.
* Visualizzazioni originali.

Non utilizzare immagini semplicemente per occupare spazio.
Non creare sezioni fotografiche prive di contenuto o funzione.
Non utilizzare:

* Placeholder.
* Rettangoli vuoti.
* Immagini rotte.
* Dicitura Image here.
* Fotografie generiche di persone davanti a computer con ologrammi.

Se manca un'immagine adeguata:

1. Valuta una visualizzazione originale.
2. Valuta un diagramma SVG.
3. Valuta una composizione tipografica completa.
4. Predisponi la possibilità di inserire successivamente un'immagine.

Ogni sezione deve risultare graficamente completa anche senza fotografie.
Predisponi un sistema centralizzato per sostituire facilmente gli asset.

### 21. CONFIGURATORE DELLE ESIGENZE
Implementa il configuratore previsto dal documento.
Il percorso deve aiutare l'utente a descrivere:

* Il processo da migliorare.
* Le tecnologie utilizzate.
* Il settore, quando pertinente.
* L'obiettivo del progetto.

Realizza un'interfaccia moderna, semplice e interattiva.
Il risultato deve suggerire servizi realmente presenti nel sito.
Costruisci una logica di associazione esplicita, verificabile e facilmente modificabile.
Non simulare un'intelligenza artificiale inesistente.
Non inventare servizi.
Mantieni la logica di raccomandazione separata dalla presentazione grafica.
Consenti di contattare One Team conservando il contesto delle risposte.

### 22. CONTATTI E CONVERSIONI
Utilizza le CTA previste dal PDF.
Quando l'utente accede al modulo da un servizio, prodotto o industria, conserva il contesto di provenienza.
Realizza i form rispettando campi, obbligatorietà, opzioni e consensi previsti nel documento.
Prevedi:

* Validazione.
* Stati di errore.
* Stati di caricamento.
* Feedback.
* Accessibilità.
* Consensi privacy.
* Gestione degli errori.

Se non sono disponibili backend o credenziali, completa l'interfaccia e la validazione locale.
Documenta l'integrazione necessaria.
Non simulare l'avvenuto invio di richieste reali.

### 23. ARCHITETTURA TECNICA
Analizza lo stack esistente.
Se il progetto parte da zero, valuta una soluzione moderna basata su:

* Next.js.
* React.
* TypeScript.
* CSS moderno o Tailwind CSS.
* Componenti modulari.
* Rendering statico o server-side.
* GSAP.
* Motion.
* Three.js dove necessario.

Puoi scegliere uno stack alternativo se dimostri che è più appropriato.
Il progetto potrebbe essere successivamente integrato o ricostruito in WordPress ed Elementor.
Mantieni una rigorosa separazione tra:

* Contenuti.
* Design token.
* Componenti.
* Layout.
* Asset.
* Animazioni.
* Navigazione.
* Logica applicativa.

Non inserire direttamente i testi delle 100 pagine nei componenti grafici.
Utilizza JSON, Markdown, MDX o un modello dati appropriato.
Ogni pagina deve avere:

* ID.
* Titolo.
* Slug.
* Percorso.
* Categoria.
* Pagina genitore.
* Template.
* Blocchi di contenuto.
* H1.
* H2.
* H3.
* CTA.
* Collegamenti correlati.
* Asset.
* Metadati SEO.
* Riferimento alla pagina del PDF.

Crea URL realmente navigabili e funzionanti anche tramite accesso diretto e refresh.
Non simulare le pagine attraverso cambiamenti di stato di una sola homepage.
Mantieni il codice leggibile, documentato e facilmente modificabile.

### 24. SEO E GEO
Preserva integralmente l'impostazione editoriale.
Implementa:

* HTML semantico.
* Un solo H1 per pagina.
* Gerarchie H2 e H3 coerenti.
* Title tag univoci.
* Meta description pertinenti.
* URL parlanti.
* Breadcrumb.
* Internal linking.
* Canonical.
* Sitemap XML.
* Robots.txt.
* Open Graph.
* Alt text.
* Dati strutturati appropriati.

Valuta:

* Organization.
* WebSite.
* BreadcrumbList.
* Service.
* Product.
* Article.
* Event.
* JobPosting, esclusivamente per annunci reali.

Non inventare dati strutturati.
Rendi i contenuti principali disponibili nell'HTML.
Non far dipendere la leggibilità dei contenuti dall'esecuzione delle animazioni.
Favorisci la comprensione delle relazioni tra servizi, prodotti, industrie, progetti e competenze da parte dei motori di ricerca e dei sistemi generativi.
Analizza gli URL del sito attuale.
Predisponi una mappatura preliminare dei redirect 301.
Non applicare modifiche al sito pubblico.
Mantieni eventuali ambienti di staging non indicizzabili fino all'approvazione per la pubblicazione.

### 25. RESPONSIVE DESIGN
Progetta specificamente l'esperienza mobile.
Non limitarti a ridimensionare il desktop.
Verifica almeno:

* 360 px.
* 390 px.
* 768 px.
* 1024 px.
* 1280 px.
* 1440 px.
* 1920 px.

Adatta:

* Tipografia.
* Layout.
* Navigazione.
* Mega menu.
* Ricerca.
* Componenti.
* Immagini.
* Animazioni.
* Motion graphics.
* Form.
* CTA.

Le motion graphics mobile devono mantenere un elevato livello estetico.
Semplifica le scene quando necessario.
Prevedi fallback per dispositivi meno performanti.
Non devono esserci overflow orizzontali.

### 26. ACCESSIBILITÀ E PERFORMANCE
Punta alla conformità WCAG 2.2 AA.
Verifica:

* Contrasti.
* Leggibilità.
* Navigazione da tastiera.
* Focus visibile.
* Dimensione delle aree interattive.
* Compatibilità con tecnologie assistive.
* Reduced motion.
* Form.
* Menu.
* Alternative alle visualizzazioni complesse.

Implementa:

* Immagini responsive.
* WebP e AVIF.
* Lazy loading.
* Ottimizzazione dei font.
* Code splitting.
* Riduzione del JavaScript.
* Prevenzione dei layout shift.
* Caricamento differito delle librerie 3D.
* Ottimizzazione delle geometrie.
* Ottimizzazione delle texture.
* Fallback statici.

Definisci un performance budget.
Utilizza come obiettivi:

* LCP entro 2,5 secondi.
* CLS non superiore a 0,1.
* INP entro 200 ms, quando misurabile sul campo.
* Lighthouse Performance: 90+.
* Lighthouse Accessibility: 95+.
* Lighthouse SEO: 95+.

Questi sono obiettivi, non risultati da dichiarare senza misurazione.
Esegui test Lighthouse effettivi quando disponibili.
Distingui i risultati di laboratorio dalle metriche reali sul campo.
Se una motion graphic peggiora significativamente l'esperienza, ottimizzala o sostituiscila.

### 27. ANTI-PATTERN VIETATI
Non voglio:

* Estetica generica da sito AI.
* Template SaaS standard.
* Card identiche ovunque.
* Bento grid utilizzate indiscriminatamente.
* Angoli eccessivamente arrotondati.
* Ombre diffuse.
* Badge decorativi.
* Icone senza funzione.
* Gradienti casuali.
* Effetti neon generici.
* Titoli sistematicamente centrati.
* Sezioni senza funzione.
* Placeholder.
* Immagini rotte.
* Sidebar In questa pagina.
* Menu inutilmente complessi.
* Carousel che nascondono contenuti.
* Scroll hijacking.
* Animazioni invasive.
* Intro obbligatorie.
* Visualizzazioni tridimensionali amatoriali.
* Contenuti inventati.
* Metriche non documentate.
* Pagine interne tutte uguali.
* Assemblaggio indiscriminato di componenti.

La qualità deve emergere da art direction, tipografia, composizione, proporzioni, dettagli e coerenza.

### 28. WORKFLOW OPERATIVO COMPLETO

**Fase 1 — Setup**

* Analizza l'ambiente.
* Predisponi il progetto.
* Crea i file permanenti.
* Verifica le skill.
* Installa quelle mancanti.
* Configura gli strumenti.
* Configura Playwright.
* Predisponi gli agenti specializzati.
* Inizializza Git locale, se appropriato.

**Fase 2 — Analisi dei materiali**

* Leggi integralmente il PDF.
* Identifica tutte le 100 pagine.
* Estrai i contenuti.
* Ricostruisci l'alberatura.
* Mappa CTA e collegamenti.
* Analizza il sito attuale.
* Recupera loghi e materiali.
* Organizza gli asset.

Produci: CONTENT-INVENTORY.md. SITEMAP.json. ASSET-INVENTORY.md. INTERNAL-LINKING.json.

**Fase 3 — Creative research**

* Analizza le reference.
* Seleziona almeno 15 progetti.
* Acquisisci screenshot.
* Analizza layout e animazioni.
* Studia possibili implementazioni.
* Costruisci la moodboard.
* Definisci la direzione artistica.

Produci CREATIVE-RESEARCH.md.

**Fase 4 — Design system**
Definisci: Palette. Tipografia. Griglie. Layout. Componenti. Regole fotografiche. Motion graphics. Animazioni. Responsive. Accessibilità.
Produci DESIGN.md e MOTION-SYSTEM.md.

**Fase 5 — Prototipazione hero**
Realizza almeno tre concept alternativi.
Aprili nel browser.
Confrontali attraverso le skill.
Seleziona il migliore.
Miglioralo attraverso successive iterazioni.

**Fase 6 — Pagine rappresentative**
Sviluppa inizialmente:

* Homepage.
* Servizi.
* BIM.
* Un servizio BIM di dettaglio.
* GIS.
* Manufacturing.
* System Integration & Sviluppo.
* Un'industria.
* Un prodotto proprietario.
* Un progetto europeo.
* Contatti.

Queste pagine devono consolidare il design system.
Aprile nel browser.
Genera screenshot.
Sottoponile a revisione estetica.
Correggi i difetti prima di estendere il sistema al resto del sito.

**Fase 7 — Sviluppo completo**

* Sviluppa tutte le 100 pagine.
* Inserisci tutti i contenuti.
* Completa i componenti.
* Implementa i mega menu.
* Implementa la ricerca.
* Implementa il configuratore.
* Implementa le animazioni.
* Collega le CTA.
* Ottimizza il responsive.
* Completa SEO e GEO.

Non fermarti ai template dimostrativi.

**Fase 8 — Revisione estetica avanzata**
Genera screenshot reali attraverso Playwright.
Utilizza Impeccable, Taste, Frontend Design ed Emil Kowalski Skills.
Verifica: Originalità. Tipografia. Composizione. Ritmo. Gerarchie. Allineamenti. Spaziature. Contrasti. Qualità delle immagini. Qualità dei visual. Qualità delle animazioni. Coerenza cromatica. Qualità percepita. Facilità di navigazione.
Esegui almeno tre cicli di revisione estetica sulle principali tipologie di pagina, oppure documenta eventuali impedimenti.
Per ogni ciclo:

1. Acquisisci screenshot.
2. Analizza il risultato.
3. Identifica i difetti.
4. Modifica il codice.
5. Acquisisci nuovi screenshot.
6. Confronta il prima e il dopo.
7. Verifica il miglioramento.

Non limitarti a descrivere i problemi.
Se il design appare generico, prevedibile o mediocre, riprogetta le sezioni interessate.

**Fase 9 — Test funzionali**
Verifica tutte le pagine.
Controlla: Completezza dell'alberatura. Completezza dei testi. Corrispondenza con il PDF. Collegamenti interni. CTA. Navigazione. Mega menu. Ricerca. Configuratore. Form. Immagini. Animazioni. Responsive. Errori JavaScript. Compilazione. Accessibilità. SEO. Performance.
Confronta programmaticamente l'inventario delle pagine sorgenti con le pagine sviluppate.
Verifica la corrispondenza dei contenuti con il PDF, ignorando esclusivamente le indicazioni editoriali e le differenze di formattazione.

**Fase 10 — Correzione autonoma**
Per ogni problema:

1. Identifica la causa.
2. Definisci la correzione.
3. Modifica il codice.
4. Ripeti il test.
5. Verifica il risultato.

Non considerare concluso il lavoro alla prima implementazione.
Non interrompere il progetto per un errore risolvibile.

### 29. REGOLE DECISIONALI AUTONOME
Applica le seguenti direttive durante tutto il progetto.

* Se manca una skill: consulta la documentazione ufficiale e prova a installarla in sicurezza.
* Se non puoi installarla: documenta il problema e utilizza le alternative disponibili.
* Se manca un MCP: verifica le alternative locali o gli strumenti equivalenti.
* Se manca Figma: procedi attraverso prototipi nel browser.
* Se una reference non è accessibile: continua con le altre.
* Se il PDF contiene un testo: utilizzalo senza riscriverlo.
* Se il sito attuale contiene testi differenti: prevale il PDF.
* Se manca un'immagine: crea una composizione completa senza placeholder.
* Se manca un logo: non ricostruirlo artificialmente.
* Se un'immagine è obsoleta: non utilizzarla.
* Se una destinazione è incerta: documenta il collegamento da verificare.
* Se una sezione è troppo densa: migliora la composizione senza eliminare contenuti.
* Se il layout è ripetitivo: introduci una variante coerente.
* Se un'animazione è poco fluida: ottimizzala.
* Se una scena 3D è amatoriale: sostituiscila.
* Se un'animazione peggiora la navigazione: semplificala.
* Se un componente richiede una tecnologia inutilmente complessa: scegli un'alternativa efficiente.
* Se un servizio esterno richiede credenziali: completa tutto ciò che è possibile localmente.
* Se un test fallisce: correggi il problema e ripeti il test.
* Se una decisione è estetica, tecnica, reversibile e coerente: prendila autonomamente.
* Se il contesto della sessione si riduce: aggiorna PROJECT-STATUS.md e riprendi dai file permanenti.
* Se una fase incontra un impedimento: continua con le attività indipendenti.
* Se il risultato estetico è mediocre: non accettarlo come definitivo.

Non richiedere approvazioni intermedie non necessarie.
Non modificare il sito pubblico.
Non pubblicare il progetto.
Non acquistare servizi senza autorizzazione.
Non aggirare protezioni o permessi.

### 30. CRITERI DI VALUTAZIONE FINALE
Valuta il progetto con una griglia interna da 1 a 10 per:

* Direzione artistica.
* Originalità.
* Qualità tipografica.
* Composizione.
* Motion graphics.
* Fluidità delle animazioni.
* Qualità dei dettagli.
* Coerenza del brand.
* Facilità di navigazione.
* Comprensione dell'offerta.
* Completezza dei contenuti.
* Responsive.
* Accessibilità.
* Performance.
* Qualità tecnica.

Utilizza come obiettivo progettuale almeno 9/10 per direzione artistica, qualità estetica, composizione e navigazione.
Questi punteggi rappresentano giudizi interni, non valutazioni oggettive o certificazioni.
Motiva ogni valutazione attraverso evidenze, screenshot e test.
Se un'area è significativamente inferiore al livello desiderato, intervieni.
Non assegnare punteggi elevati per giustificare artificialmente un risultato mediocre.

### 31. DELIVERABLE FINALI
Al termine devono essere disponibili:

* Sito completo.
* Tutte le 100 pagine.
* Navigazione funzionante.
* Mega menu.
* Ricerca globale.
* Configuratore.
* Form.
* Design system.
* Motion design system.
* Motion graphics personalizzate.
* Componenti riutilizzabili.
* Contenuti strutturati.
* Asset organizzati.
* Responsive design.
* SEO tecnica.
* Sitemap.
* Internal linking.
* Mappatura dei redirect.
* Codice sorgente.
* Screenshot.
* Test.
* Istruzioni di avvio locale.

Produci automaticamente:

* CLAUDE.md.
* PROJECT-BRIEF.md.
* PROJECT-STATUS.md.
* README.md.
* SKILLS-SETUP.md.
* CREATIVE-RESEARCH.md.
* DESIGN.md.
* MOTION-SYSTEM.md.
* CONTENT-INVENTORY.md.
* SITEMAP.json.
* ASSET-INVENTORY.md.
* INTERNAL-LINKING.json.
* CONTENT-VALIDATION.md.
* QA-REPORT.md.
* SEO-REPORT.md.
* PERFORMANCE-REPORT.md.
* REDIRECT-MAPPING.csv.
* FINAL-REVIEW.md.

Il report finale deve distinguere:

* Attività completate.
* Attività effettivamente testate.
* Risultati verificati.
* Skill utilizzate.
* Reference analizzate.
* Decisioni creative.
* Decisioni tecniche.
* Eventuali problemi residui.
* Materiali mancanti.
* Integrazioni esterne.
* Eventuali azioni richieste all'utente.

### 32. CONSEGNA LOCALE
Al termine delle attività:

1. Verifica che il progetto compili correttamente.
2. Verifica che il server locale si avvii.
3. Avvia il sito localmente, se l'ambiente lo consente.
4. Apri la homepage nel browser.
5. Verifica le principali pagine interne.
6. Controlla che tutti i collegamenti funzionino.
7. Esegui i test finali.
8. Genera gli screenshot di consegna.
9. Aggiorna PROJECT-STATUS.md.
10. Indica l'indirizzo locale effettivo del sito.
11. Fornisci il comando esatto per riavviare il progetto.
12. Presenta un riepilogo delle eventuali attività mancanti.

Non dichiarare che il progetto è completo se mancano pagine, contenuti o funzionalità fondamentali.

### 33. PRIORITÀ PROGETTUALI
Le priorità sono:

1. Direzione artistica originale e di fascia alta.
2. Facilità di navigazione.
3. Completezza e fedeltà dei contenuti.
4. Qualità delle motion graphics.
5. Coerenza del brand One Team.
6. Qualità tipografica e compositiva.
7. Esperienza utente.
8. Qualità tecnica.
9. Accessibilità.
10. Performance e SEO.

Queste priorità non autorizzano a sacrificare accessibilità, correttezza dei contenuti o funzionalità per ottenere un effetto estetico.

### 34. ISTRUZIONE FINALE DI ESECUZIONE
Questo non è un incarico di consulenza.
Non rispondere soltanto con un piano.
Non chiedermi di preparare manualmente l'ambiente.
Non limitarti a suggerire le skill.
Non fermarti alla ricerca creativa.
Non fermarti al design system.
Non fermarti alla homepage.
Non fermarti alle pagine dimostrative.
Utilizza concretamente tutti gli strumenti disponibili per preparare, progettare, sviluppare, eseguire, verificare e migliorare il progetto.
Organizza il lavoro attraverso agenti specializzati se disponibili.
Parallelizza le attività indipendenti.
Mantieni una regia centrale.
Gestisci autonomamente le decisioni reversibili.
Salva periodicamente lo stato di avanzamento.
Procedi attraverso successive iterazioni di sviluppo e revisione.
L'obiettivo è consegnare al team LU3G un sito locale completo, visivamente eccellente, tecnologicamente evoluto, facilmente navigabile e pronto per la revisione finale.
Voglio dovermi occupare soltanto della revisione creativa finale, delle eventuali personalizzazioni e delle decisioni che richiedono necessariamente la mia approvazione.
Inizia immediatamente dalla preparazione automatica dell'ambiente, dall'analisi delle skill, dall'individuazione del documento PDF e dalla verifica degli strumenti disponibili.
Successivamente procedi concretamente attraverso tutte le fasi fino alla consegna finale.
