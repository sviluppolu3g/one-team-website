# MOTION-SYSTEM — Sistema di movimento One Team

Principio: **il movimento traccia, non decora**. Ogni animazione disegna o collega qualcosa (linee che si tracciano,
punti rilevati, livelli che si separano, dati che fluiscono). Il contenuto è sempre visibile e leggibile senza
JavaScript e senza animazioni.

## Tecnologie scelte

| Effetto | Tecnologia | Perché |
|---|---|---|
| Motion graphic 3D (hero, aree) | **Canvas 2D + mini motore di proiezione** (`src/motion/engine.ts`, ~4 KB) | Linee e punti in prospettiva bastano al linguaggio CAD/BIM/GIS; Three.js (~600 KB) non necessario. Nessuna scena "amatoriale": solo tratto, riempimenti traslucidi, nuvole di punti |
| Diagramma System Integration | **SVG + CSS** (`stroke-dashoffset`) | Accessibile, nitido, leggero |
| Reveal editoriali | **CSS + IntersectionObserver** (`motion/reveal.ts`) | Nessuna libreria |
| Mega menu, ricerca, tab, configuratore | **CSS transitions + keyframes** | Micro-interazioni sotto i 420 ms |
| GSAP | Installato ma **non usato** nelle pagine | Nessun effetto ne aveva bisogno: rimovibile (`npm rm gsap`) o pronto per evoluzioni scroll-driven |

Nessun Lenis/smooth scroll: lo scroll resta nativo.

## Durate ed easing (token in `tokens.css`)

| Token | Valore | Uso |
|---|---|---|
| `--dur-1` | 120 ms | hover, press, colore |
| `--dur-2` | 220 ms | apertura mega menu, cambio pannello, tab |
| `--dur-3` | 420 ms | overlay ricerca, pannelli, header nascosto |
| `--dur-4` | 900 ms | reveal editoriali |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | ingressi (expo out) |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | cambi di stato |
| `--ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` | uscite |

## Livelli di intensità

| Livello | Dove | Cosa |
|---|---|---|
| 1 — Immersive | Home: hero, indice servizi con anteprima, System Integration, CTA finale | Scena hero (Concept A) ~4 s di tracciamento + flussi fino a 16 s; diagramma interattivo; linee della CTA che si disegnano |
| 2 — Expressive | Macroaree, hub, industrie, tecnologie, prodotti | Motion graphic d'area nell'hero (scene sotto) |
| 3 — Editorial | Servizi di dettaglio, archivi, istituzionali | Motion graphic d'area in versione editoriale, reveal leggeri, micro-interazioni |

## Motion graphic d'area (`src/motion/scenes/`)

| Area | Scena | Timeline |
|---|---|---|
| BIM | Physical to Digital: piano di scansione → nuvola di punti → wireframe → modello con solai e richiamo "Modello BIM" | 0–2,4 s scansione; 2–3,6 s spigoli; 3,4–4,6 s superfici |
| GIS | Layered Geography: urbanistica, territorio (curve di livello), infrastrutture, reti; i livelli si separano seguendo lo scroll | 0–1,4 s ingresso; separazione legata alla posizione nel viewport (ridisegno solo allo scroll) |
| Manufacturing | Exploded View: flangia, cuscinetto, albero, coperchio si scompongono lungo l'asse con richiami e quota | 0–1,6 s; 1,4–3,4 s esplosione |
| Asset Management | Asset Lifecycle: asset al centro, ciclo con Documentazione, Manutenzione, Dati operativi, Sensori, Informazioni tecniche | impulso sul ciclo dopo 2,6 s |
| System Integration | Connected Intelligence: due livelli di piattaforme collegati a un nodo di integrazione, pacchetti in transito | flussi fino a 14 s |
| Soluzioni IT | Digital Infrastructure: rack, postazioni, perimetro tratteggiato, replica di backup (nessun lucchetto) | 0–2,8 s |
| Formazione | Livelli di competenza sfalsati, percorsi Autodesk / Esri / BIM Management | 0–2,6 s |
| Certificazioni | Quattro profili BIM come pilastri di requisiti verificati in sequenza | 0–3,4 s, poi statica |

Le scene sono **rappresentazioni concettuali** (dichiarato nel testo alternativo), non progetti o prodotti reali.

## Regole di esecuzione

- **Visibile di default**: i reveal "armano" solo gli elementi sotto la piega al caricamento.
- **Caricamento differito**: ogni scena è un modulo separato, importato solo quando entra in viewport (rootMargin 200px).
  La scena della hero parte dopo il primo paint (`requestIdleCallback`): il testo della hero è l'LCP.
- **Niente animazioni continue**: ogni ciclo si ferma dopo la sua durata e riparte solo per il parallasse del
  puntatore (mouse); si sospende fuori dal viewport e con la scheda nascosta.
- **prefers-reduced-motion**: scene disegnate direttamente nello stato finale, nessun flusso, nessun reveal,
  transizioni CSS azzerate (`base.css`).
- **Mobile**: la scena della hero passa sotto il testo, più compatta, senza etichette secondarie; puntatore touch
  ignorato (nessun parallasse).
- **Nessun layout shift**: canvas in contenitori dimensionati; messaggi di errore con spazio riservato.
- **Conflitti tra librerie**: una sola tecnica per effetto; nessuna libreria di animazione globale.

## Performance budget

| Voce | Budget | Stato |
|---|---|---|
| JS per pagina interna (gz) | ≤ 25 KB | header + ricerca + scena area caricata a richiesta |
| JS Home (gz) | ≤ 40 KB | vedi PERFORMANCE-REPORT.md |
| Font | 1 preload (Mona Sans latin, 96 KB woff2 variabile) | ✓ |
| LCP | ≤ 2,5 s (laboratorio, mobile) | misurato in PERFORMANCE-REPORT.md |
| CLS | ≤ 0,1 | misurato |
| Frame | 60 fps su desktop; scene leggere (≤ ~3.000 primitive) | — |
