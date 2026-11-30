# AI Context Handoff — Nuovo sito One Team (LU3G)

[← Torna al README](README.md)

Scopo: permettere a un'altra IA (o a una nuova sessione) di riprendere il lavoro **senza ripetere nulla**.
Legenda: ✅ **fatto confermato** (verificato nella conversazione o nei file) · ❓ **ipotesi / da verificare**.

## 1. Contesto

- ✅ Cliente: **One Team S.p.A.**, system integrator italiano (BIM, GIS, Manufacturing, Asset Management, System
  Integration & Sviluppo, Soluzioni IT, Formazione, Certificazioni). Agenzia: **LU3G**, che rivede il lavoro creativo.
- ✅ Progetto: nuovo sito istituzionale **locale** in `/Users/giuliagrandi/Documents/one-team-website` (Astro 7 statico).
- ✅ Istruzioni vincolanti: `PROJECT-BRIEF.md` (Master Prompt integrale, 34 sezioni) e `CLAUDE.md`. Vanno lette integralmente.
- ✅ Fonte dei testi e dell'alberatura: `materials/One-Team-Testi-del-sito-unificati.pdf` → `content/pages.json`.
- ✅ Utente principale del sito: responsabili tecnici e IT.

## 2. Obiettivi

1. ✅ Sito completo di 100 pagine: **raggiunto** al turno 6, con tutte le verifiche superate.
2. In corso: **revisione di layout guidata dall'utente**. Completata nella Home fino alla sezione News compresa.
3. Da fare: estendere la revisione a chiusura e footer della Home, poi alle pagine interne; rieseguire la QA completa.

## 3. Preferenze dell'utente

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

## 4. Decisioni approvate (non rimettere in discussione)

✅ Stack Astro · cartella Documenti · H1 senza " | One Team" · hero Concept A · navy `#041E42` · Mona Sans · Canvas 2D senza Three.js.

Decisioni della revisione Home (turni 10–42, dettagli in [README §5](README.md#5-decisioni-definitive)):
- carosello processi;
- immagine `service.bim.cde` per Architettura;
- System Integration con layout C;
- Tecnologie con layout A;
- ricerca con globo e senza schede progetto;
- partner in marquee su bianco;
- News senza bottone.

## 5. Soluzioni scartate e perché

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

## 6. Vincoli (dal brief, vincolanti)

- ✅ **Non pubblicare** il sito e **non modificare** oneteam.it. Non modificare altri progetti sul computer.
- ✅ Non cancellare file preesistenti senza verificarne la funzione.
- ✅ Testi **solo dal PDF**:
  - niente riscritture, sintesi, testi inventati, placeholder o metriche inventate;
  - i testi vivono solo in `content/pages.json`, mai nei componenti.
- ✅ Credenziali, permessi di sistema, servizi a pagamento: **non aggirare**; documentare e proseguire con il resto.
- ✅ Prima di dichiarare completata una fase: **verifica concreta nel browser**. Mantenere aggiornato `PROJECT-STATUS.md`.
- ✅ Anti-pattern vietati: template SaaS, card identiche, bento, eyebrow, scroll hijacking, viola/neon, glass decorativo.

## 7. Stato effettivo (30/11/2026)

- ✅ Il sito compila e gira in sviluppo. Le modifiche della revisione sono in:
  - `src/pages/index.astro`, `src/styles/home.css`, `src/motion/home.ts`;
  - `src/motion/scenes/research.ts`, `src/styles/tokens.css`, `src/lib/visuals.ts`;
  - `tools/trim-logos.mjs` e `public/assets/partners/marquee/`.
- ✅ Ogni modifica è stata verificata con screenshot Playwright a 1440 e 390 px, senza overflow orizzontale né errori JS (`reports/screens/r5…r27`).
- ❓ **Non rieseguiti dopo la revisione**: `npm run build`, `validate-content`, `qa-browser`, `tests/functional.mjs`, Lighthouse.
  È probabile che passino tutti tranne il test delle tab esigenze, che è obsoleto.
- ✅ `PROJECT-STATUS.md`: aggiornato con la sezione sulla revisione di layout. `FINAL-REVIEW.md` e `QA-REPORT.md`: fermi al turno 6.

## 8. Informazioni utili per non ripetere lavoro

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

## 9. Da dove ripartire

1. Aprire l'anteprima (server via Bash, poi `localhost:4321`) e chiedere all'utente se proseguire con:
   - la **chiusura CTA della Home** ("Trasformiamo insieme…");
   - il **footer**;
   - le **pagine interne** (suggerito: `/servizi`, poi una macroarea come `/servizi/bim`).
2. Applicare le modifiche una alla volta con la stessa metodologia (§10).
3. A fine blocco:
   - rieseguire la QA completa, aggiornando il test funzionale delle esigenze per il carosello;
   - aggiornare `QA-REPORT.md`, `PERFORMANCE-REPORT.md`, `FINAL-REVIEW.md`, `PROJECT-STATUS.md`.

## 10. Istruzioni operative

- Leggere `PROJECT-BRIEF.md`, `CLAUDE.md`, `PROJECT-STATUS.md` e questo file prima di agire.
- Per ogni richiesta di layout:
  - modificare markup e CSS (mai i testi);
  - verificare con screenshot desktop (1440) e mobile (390), controllando overflow ed errori di console;
  - riferire in breve in italiano cosa è cambiato, con i valori in px.
- Se la richiesta è ambigua o comporta una scelta estetica rilevante, **chiedere** con opzioni concrete.
- Non introdurre testi nuovi; segnalare quando una richiesta rimuove contenuti richiesti dal brief (come al turno 35), poi rispettare la scelta dell'utente.
- Non pubblicare, non fare deploy, non usare servizi esterni con dati dell'utente.
