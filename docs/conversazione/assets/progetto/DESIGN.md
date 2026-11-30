---
name: One Team — Connected Intelligence
mode: persuade (Home), read/operate (pagine interne)
tokens: src/styles/tokens.css
---

# DESIGN — Design system One Team

Sistema visivo del nuovo sito One Team. Le regole sono descritte dal sistema **costruito** (token in
`src/styles/tokens.css`, componenti in `src/components/`); la pagina di consultazione è `/design-system`
(noindex, fuori sitemap).

## 1. Direzione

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

## 2. Colore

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

## 3. Tipografia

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

## 4. Griglia, spazi, forma

- Griglia a **12 colonne** desktop (4 sotto 760px), container 1440px, gutter fluido `clamp(1.25rem … 3.5rem)`.
- Composizioni asimmetriche: titolo 5–6 colonne, testo dalla 7ª; alternanza "flip" sulle sezioni dispari.
- Spaziatura verticale delle sezioni `clamp(4.5rem … 9.5rem)`; più spazio sopra un titolo che sotto.
- Breakpoint: 420, 520, 600, 700, 760, 960, 1100, 1200 (verificati 360/390/768/1024/1280/1440/1920).
- Raggi: 2px (bottoni, campi), 4px (schede), 8px (configuratore). Nessuna ombra diffusa: un'unica ombra
  con offset su hover delle schede figlie e del mega menu.

## 5. Componenti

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

## 6. Compositore delle sezioni (100 pagine senza template unico)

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

## 7. Immagini

- Solo materiale autentico dal sito attuale (ASSET-INVENTORY.md) o visual originali; mai placeholder.
- Mappa centralizzata pagina → asset: `src/lib/visuals.ts` + `content/assets.json` (sostituzione da un punto).
- `<picture>` con WebP quando disponibile, dimensioni esplicite (niente layout shift), lazy loading sotto la piega.
- Foto industriali/tecniche a tutta colonna con taglio obliquo nell'hero delle industrie; immagini editoriali
  affiancate alla prima sezione di prosa. Dove non esiste un'immagine adatta, la sezione è completa con la
  motion graphic o con la composizione tipografica.
- I diritti di molte immagini sono "da verificare prima della pubblicazione" (vedi inventario).

## 8. Home — associazioni esplicite

Le esigenze della sezione "La soluzione parte dai processi" (PDF) puntano ai servizi definiti in `NEED_LINKS`
(`src/pages/index.astro`). Le esigenze della pagina Servizi alimentano il configuratore (`lib/configurator.ts`).

## 9. Anti-pattern evitati (verificati)

Niente card identiche come struttura, niente bento, niente eyebrow sopra i titoli, niente gradient text,
niente glow/neon, niente slider/carousel, niente intro, niente scroll hijacking, niente sidebar "In questa pagina",
niente contenuti inventati. Rimossi dopo il controllo di Impeccable: tacche metriche decorative sotto gli hero e
griglia di sfondo delle schede progetto.
