# SKILLS-SETUP — verifica e installazione delle skill

Data: 27/11/2026. Ambiente: Claude Code (app desktop), macOS arm64.
Vincolo d'ambiente: su questo Mac non sono installati Node (di sistema), git e Python. I comandi ufficiali
`npx …` e `/plugin …` non sono quindi eseguibili così come documentati; dove serviva ho usato il metodo
"manual copy" documentato dai rispettivi README (download dell'archivio GitHub ufficiale, ispezione dei file,
copia della cartella della skill). Nessuno script di installazione è stato eseguito.
Node 26.13.1 è stato poi scaricato da nodejs.org (checksum SHA-256 verificato) in `~/.local/node` per lo sviluppo.

## Skill obbligatorie

| Skill | Fonte | Metodo | Ambito | Stato | Note |
|---|---|---|---|---|---|
| Impeccable 4.11.1 | github.com/pbakaus/impeccable | copia manuale di `.claude/skills/impeccable` | utente (`~/.claude/skills/impeccable`) | Installata, disponibile in sessione | Senza design hook (richiede `npx impeccable install`). Comandi supportati dalla versione: shape, audit, critique, animate, bolder, colorize, delight, layout, overdrive, quieter, typeset, adapt, clarify, distill, harden, onboard, optimize, polish, init, document, extract, live, generate. Il motore scarica un binario in `~/.impeccable/bin` al primo uso. |
| Frontend Design (Anthropic) | catalogo plugin Anthropic (anthropics/claude-plugins-official › plugins/frontend-design) | installazione plugin dall'app (scheda di installazione) | account utente | Plugin attivo sull'account | La skill `frontend-design` verrà caricata dalla prossima sessione; in questa sessione ne applico le linee guida leggendo il SKILL.md ufficiale. |
| UI UX Pro Max 2.15.0 | github.com/nextlevelbuilder/ui-ux-pro-max-skill | copia manuale di `.claude/skills/ui-ux-pro-max` | utente | Installata, disponibile in sessione | Gli script di ricerca richiedono Python 3 (assente): le linee guida si leggono, la ricerca nel database no. Non installate le skill accessorie del plugin (design, brand, slides, …). |
| Taste Skill 2.5.1 | github.com/Leonxlnx/taste-skill | copia manuale di `skills/taste-skill` | utente (`design-taste-frontend`) | Installata, disponibile in sessione | Gli script di verifica richiedono Node 22+ e Chrome: ora entrambi presenti. |
| Taste Skill Classics › high-end-visual-design | github.com/Leonxlnx/taste-skill-classics | copia manuale di `skills/soft-skill` | progetto (`.claude/skills/high-end-visual-design`) | Installata | Disponibile dalla prossima sessione (le skill di progetto si caricano all'avvio). Le altre classics (brutalist, minimalist, stitch, v1, v2) non sono pertinenti. |
| Emil Kowalski Skills | github.com/emilkowalski/skills | copia manuale delle 20 skill | utente | Installate | animate, choreograph, gestures, emil-design-eng, apple-design, review-animations, improve-animations, find-animation-opportunities, remove-animations, animation-performance, animation-vocabulary, break-ui, mobile-native e altre. |
| Web Animation Skills | github.com/iart-ai/web-animation-skills | copia manuale | progetto (`.claude/skills/`) | Installate: 60fps-animation, accessible-animation, gsap-web, micro-interaction, page-transition-animation, svg-animation | Escluse: glassmorphism (vietato dal brief come uso indiscriminato), ascii-animation (non pertinente), lottie-animation (non previsto Lottie). Disponibili dalla prossima sessione. |

## Skill aggiuntive già presenti
- freshtechbro/claudedesignskills (utente): gsap-scrolltrigger, motion-framer, animejs, lottie-animations,
  react-spring-physics, scroll-reveal-libraries, locomotive-scroll, barba-js, animated-component-libraries,
  rive-interactive. Installate in precedenza come "Web Animation Skills" prima di conoscere il repository corretto.
  Si sovrappongono in parte a iart-ai: per il progetto uso `gsap-web` e `gsap-scrolltrigger`; le altre non sono necessarie.
  Rimozione da decidere con l'utente.
- Plugin "Design" (Anthropic): accessibility-review, design-critique, design-system, ux-copy.

## Ricerca su skills.sh
Non sono state aggiunte altre skill: GSAP, SVG, accessibilità e performance sono già coperte; Three.js/R3F non è
necessario se la hero viene realizzata in SVG/Canvas (decisione in DESIGN.md).

## MCP e strumenti
| Strumento | Stato |
|---|---|
| Browser integrato (Claude Browser) | Disponibile: screenshot, interazioni, viewport |
| Claude in Chrome | Disponibile (non usato salvo necessità) |
| Playwright | Da installare nel progetto con npm (Chrome di sistema presente) |
| Figma MCP | Configurato ma richiede autorizzazione (/mcp): non bloccante, si procede con prototipi nel browser |
| GitHub MCP | Connessione non riuscita: non necessario (nessun push remoto previsto) |
| Lighthouse | Da eseguire via npm (`lighthouse`) con Chrome di sistema |
