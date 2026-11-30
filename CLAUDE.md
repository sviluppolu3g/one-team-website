# One Team — nuovo sito istituzionale (LU3G)

Il documento PROJECT-BRIEF.md contiene tutte le istruzioni vincolanti del progetto One Team.
Leggilo integralmente prima di iniziare qualsiasi attività.
Il documento PDF dei testi rappresenta la fonte primaria dei contenuti e dell'alberatura.
Utilizza le skill installate per progettare, sviluppare, verificare e migliorare autonomamente il sito.
Mantieni aggiornato PROJECT-STATUS.md.
Prima di considerare completata qualsiasi fase, verifica concretamente il risultato nel browser.
Non fermarti alla homepage, ai prototipi o ai template dimostrativi.
Prosegui fino al completamento dell'intero progetto nel rispetto delle istruzioni del brief.

## Note operative dell'ambiente
- Node non è installato a livello di sistema: usa la copia portatile ufficiale in `~/.local/node/bin`
  (`export PATH=~/.local/node/bin:$PATH` all'inizio di ogni comando).
- Git e Python non sono disponibili (mancano i Command Line Tools di Apple). Vedi PROJECT-STATUS.md › Impedimenti.
- PDF sorgente: `materials/One-Team-Testi-del-sito-unificati.pdf`.
  Estrazione: `node tools/extract-pdf.mjs materials/One-Team-Testi-del-sito-unificati.pdf research/pdf`
  Parsing: `node tools/parse-content.mjs` → `content/pages.json` + `SITEMAP.json`.
- I testi delle pagine vivono solo in `content/pages.json` (generato dal PDF). Non scrivere testi nei componenti.

## Lavoro da qualsiasi computer (dal 30/11/2026)
- La versione ufficiale è il repository GitHub privato `sviluppolu3g/one-team-website`, ramo `main`.
  La cartella sul Mac non è più la fonte: se si lavora lì, prima fare un clone/pull del repository.
- Sessioni Claude nel cloud: Node e git sono disponibili normalmente (le note sopra su `~/.local/node` valgono solo per il Mac).
  All'inizio `git pull`; dopo ogni modifica verificata, commit e push su `main`, così ogni computer vede l'ultima versione.
- Anteprima per l'utente: GitHub Codespaces (`.devcontainer/`). All'apertura installa le dipendenze, aggiorna da `main`
  e avvia `astro dev` sulla porta 4321 (porta privata, visibile solo all'utente). Non è una pubblicazione del sito.
  `.devcontainer/sync.sh` scarica da `main` ogni 15 s (solo se non ci sono modifiche locali): quindi fare sempre push su `main`.
