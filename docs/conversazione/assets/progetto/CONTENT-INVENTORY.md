# CONTENT-INVENTORY — 100 pagine web

Fonte: `materials/One-Team-Testi-del-sito-unificati.pdf` (145 pagine editoriali). Generato da `tools/inventory.mjs`
dopo `tools/extract-pdf.mjs` → `tools/parse-content.mjs` → `tools/build-links.mjs`.

## Regole di estrazione
- Rimossi: intestazione "ONE TEAM / TESTI PER IL SITO", piè di pagina "LU3G · NOVEMBRE 2026 n", indice editoriale (pagine 1-6).
- Le diciture (h1), (h2), (h3), (bottone), (componente) diventano tipi di blocco e non compaiono come testo.
- I testi non sono stati riscritti né sintetizzati. Le righe a capo tipografiche sono ricomposte; gli a capo brevi
  (indirizzi, elenchi di campi) sono conservati.
- **H1 e title tag**: nel PDF ogni H1 termina con "| One Team" (es. "System Integrator e Digitalizzazione Aziendale | One Team").
  La stringa completa è usata come `<title>`; l'H1 visibile usa la parte prima di " | ". Decisione reversibile, da confermare con LU3G.
- I blocchi (componente) sono indicazioni progettuali: vengono realizzati come componenti, non stampati.

## Riepilogo
- Pagine: 100 · H1: 100 · H2: 350 · H3: 301 · Bottoni: 464 · Componenti: 29
- Template: home 1 · hub 5 · service-area 8 · service 42 · certification 4 · industry 6 · listing 2 · technology 4 · product 9 · eu-project 7 · archive 6 · institutional 5 · contact 1

## Inventario
| ID | Titolo (indice PDF) | Route | Template | Genitore | Pag. PDF | H2 | H3 | Bottoni | Comp. | Parole |
|---|---|---|---|---|---|---|---|---|---|---|
| p001 | Home | `/` | home | — | 7, 8, 9, 10 | 10 | 14 | 30 | 0 | 797 |
| p002 | Servizi | `/servizi` | hub | — | 11, 12, 13 | 5 | 9 | 14 | 1 | 645 |
| p003 | Servizi BIM e BIM Management | `/servizi/bim` | service-area | `/servizi` | 14, 15 | 3 | 5 | 16 | 0 | 494 |
| p004 | BIM Implementation | `/servizi/bim/bim-implementation` | service | `/servizi/bim` | 16 | 3 | 2 | 2 | 0 | 258 |
| p005 | Project Coaching e Training on the Job BIM | `/servizi/bim/project-coaching-e-training-on-the-job-bim` | service | `/servizi/bim` | 17 | 3 | 0 | 2 | 0 | 237 |
| p006 | Modellazione BIM per edifici e infrastrutture | `/servizi/bim/modellazione-bim-per-edifici-e-infrastrutture` | service | `/servizi/bim` | 18 | 2 | 2 | 4 | 0 | 242 |
| p007 | Scan to BIM | `/servizi/bim/scan-to-bim` | service | `/servizi/bim` | 19 | 3 | 0 | 3 | 0 | 283 |
| p008 | Model Checking BIM e Data Validation | `/servizi/bim/model-checking-bim-e-data-validation` | service | `/servizi/bim` | 20 | 2 | 2 | 3 | 0 | 296 |
| p009 | BIM Document Management | `/servizi/bim/bim-document-management` | service | `/servizi/bim` | 21 | 2 | 0 | 3 | 0 | 245 |
| p010 | Consulenza per bandi di gara BIM | `/servizi/bim/consulenza-per-bandi-di-gara-bim` | service | `/servizi/bim` | 22 | 3 | 0 | 2 | 0 | 226 |
| p011 | BIM Management e CDE | `/servizi/bim/bim-management-e-cde` | service | `/servizi/bim` | 23 | 3 | 1 | 3 | 0 | 273 |
| p012 | Integrazione BIM-GIS | `/servizi/bim/integrazione-bim-gis` | service | `/servizi/bim` | 24 | 3 | 0 | 4 | 0 | 377 |
| p013 | Automation Engineering per il BIM | `/servizi/bim/automation-engineering-per-il-bim` | service | `/servizi/bim` | 25 | 2 | 2 | 2 | 0 | 243 |
| p014 | Realtà virtuale e XR per il BIM | `/servizi/bim/realta-virtuale-e-xr-per-il-bim` | service | `/servizi/bim` | 26 | 3 | 0 | 2 | 0 | 259 |
| p015 | GIS | `/servizi/gis` | service-area | `/servizi` | 27, 28 | 5 | 8 | 13 | 0 | 598 |
| p016 | Analisi dei processi e dei sistemi GIS | `/servizi/gis/analisi-dei-processi-e-dei-sistemi-gis` | service | `/servizi/gis` | 29 | 3 | 0 | 4 | 0 | 272 |
| p017 | Progettazione di banche dati GIS | `/servizi/gis/progettazione-di-banche-dati-gis` | service | `/servizi/gis` | 30 | 3 | 3 | 3 | 0 | 312 |
| p018 | WebGIS e geoportali | `/servizi/gis/webgis-e-geoportali` | service | `/servizi/gis` | 31 | 4 | 3 | 4 | 0 | 390 |
| p019 | Consulenza per le Field Operations | `/servizi/gis/consulenza-per-le-field-operations` | service | `/servizi/gis` | 32 | 4 | 0 | 4 | 0 | 315 |
| p020 | Sviluppo di soluzioni GIS personalizzate | `/servizi/gis/sviluppo-di-soluzioni-gis-personalizzate` | service | `/servizi/gis` | 33 | 3 | 3 | 4 | 0 | 301 |
| p021 | GIS per utilities, SINFI e Utility Network | `/servizi/gis/gis-per-utilities-sinfi-e-utility-network` | service | `/servizi/gis` | 34 | 3 | 2 | 4 | 0 | 357 |
| p022 | Manufacturing | `/servizi/manufacturing` | service-area | `/servizi` | 35, 36 | 5 | 8 | 14 | 0 | 478 |
| p023 | Formazione e assistenza CAD | `/servizi/manufacturing/formazione-e-assistenza-cad` | service | `/servizi/manufacturing` | 37 | 3 | 0 | 2 | 0 | 341 |
| p024 | Implementazione PDM | `/servizi/manufacturing/implementazione-pdm` | service | `/servizi/manufacturing` | 38 | 3 | 3 | 4 | 0 | 310 |
| p025 | Implementazione PLM | `/servizi/manufacturing/implementazione-plm` | service | `/servizi/manufacturing` | 39 | 3 | 0 | 4 | 0 | 312 |
| p026 | Analisi FEM | `/servizi/manufacturing/analisi-fem` | service | `/servizi/manufacturing` | 40 | 3 | 0 | 3 | 0 | 301 |
| p027 | Formazione CAM | `/servizi/manufacturing/formazione-cam` | service | `/servizi/manufacturing` | 41 | 3 | 2 | 2 | 0 | 276 |
| p028 | Sviluppo di post processor | `/servizi/manufacturing/sviluppo-di-post-processor` | service | `/servizi/manufacturing` | 42 | 2 | 0 | 2 | 0 | 216 |
| p029 | BIM for Manufacturing | `/servizi/manufacturing/bim-for-manufacturing` | service | `/servizi/manufacturing` | 43 | 2 | 0 | 2 | 0 | 244 |
| p030 | Gestione della manualistica e Spare Parts | `/servizi/manufacturing/gestione-della-manualistica-e-spare-parts` | service | `/servizi/manufacturing` | 44 | 3 | 0 | 3 | 0 | 369 |
| p031 | Stampa 3D | `/servizi/manufacturing/stampa-3d` | service | `/servizi/manufacturing` | 45 | 3 | 0 | 2 | 0 | 254 |
| p032 | Implementazione Fusion Operations e FlexSim | `/servizi/manufacturing/implementazione-fusion-operations-e-flexsim` | service | `/servizi/manufacturing` | 46 | 3 | 0 | 3 | 0 | 295 |
| p033 | Asset Management | `/servizi/asset-management` | service-area | `/servizi` | 47, 48 | 3 | 3 | 7 | 0 | 431 |
| p034 | Gestione della manutenzione degli asset (CMMS/EAM) | `/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam` | service | `/servizi/asset-management` | 49 | 3 | 2 | 3 | 0 | 364 |
| p035 | Gestione della documentazione tecnica | `/servizi/asset-management/gestione-della-documentazione-tecnica` | service | `/servizi/asset-management` | 50 | 3 | 2 | 5 | 0 | 410 |
| p036 | Consulenza e integrazione dei sistemi | `/servizi/asset-management/consulenza-e-integrazione-dei-sistemi` | service | `/servizi/asset-management` | 51 | 3 | 1 | 2 | 0 | 345 |
| p037 | System Integration & Sviluppo | `/servizi/system-integration-sviluppo` | service-area | `/servizi` | 52, 53 | 6 | 9 | 8 | 0 | 841 |
| p038 | Digital Twin | `/servizi/system-integration-sviluppo/digital-twin` | service | `/servizi/system-integration-sviluppo` | 54, 55 | 3 | 4 | 6 | 0 | 476 |
| p039 | Applicazioni Web Enterprise | `/servizi/system-integration-sviluppo/applicazioni-web-enterprise` | service | `/servizi/system-integration-sviluppo` | 56, 57 | 3 | 4 | 5 | 0 | 450 |
| p040 | AI e MCP Server | `/servizi/system-integration-sviluppo/ai-e-mcp-server` | service | `/servizi/system-integration-sviluppo` | 58, 59 | 4 | 4 | 3 | 0 | 498 |
| p041 | Soluzioni IT | `/servizi/soluzioni-it` | service-area | `/servizi` | 60, 61, 62 | 8 | 17 | 5 | 0 | 830 |
| p042 | Protezione del dato | `/servizi/soluzioni-it/protezione-del-dato` | service | `/servizi/soluzioni-it` | 63, 64, 65, 66 | 9 | 17 | 8 | 0 | 958 |
| p043 | Cybersecurity | `/servizi/soluzioni-it/cybersecurity` | service | `/servizi/soluzioni-it` | 67, 68, 69, 70 | 10 | 16 | 8 | 0 | 886 |
| p044 | Sicurezza perimetrale | `/servizi/soluzioni-it/sicurezza-perimetrale` | service | `/servizi/soluzioni-it` | 71, 72, 73 | 9 | 16 | 7 | 0 | 803 |
| p045 | Assistenza IT | `/servizi/soluzioni-it/assistenza-it` | service | `/servizi/soluzioni-it` | 74, 75, 76 | 10 | 16 | 6 | 0 | 827 |
| p046 | Formazione | `/servizi/formazione` | service-area | `/servizi` | 77 | 3 | 4 | 6 | 0 | 316 |
| p047 | Formazione per il BIM Management | `/servizi/formazione/formazione-per-il-bim-management` | service | `/servizi/formazione` | 78 | 2 | 0 | 2 | 0 | 192 |
| p048 | Formazione Autodesk per il Building e le Infrastrutture | `/servizi/formazione/formazione-autodesk-per-il-building-e-le-infrastrutture` | service | `/servizi/formazione` | 79 | 3 | 0 | 1 | 0 | 190 |
| p049 | Formazione Autodesk per la progettazione meccanica e la produzione | `/servizi/formazione/formazione-autodesk-per-la-progettazione-meccanica-e-la-produzione` | service | `/servizi/formazione` | 80 | 2 | 0 | 2 | 0 | 170 |
| p050 | Formazione Esri per il GIS | `/servizi/formazione/formazione-esri-per-il-gis` | service | `/servizi/formazione` | 81 | 2 | 0 | 2 | 0 | 175 |
| p051 | Certificazioni | `/servizi/certificazioni` | service-area | `/servizi` | 82 | 3 | 0 | 3 | 0 | 234 |
| p052 | Certificazioni BIM | `/servizi/certificazioni/certificazioni-bim` | service | `/servizi/certificazioni` | 83 | 2 | 4 | 5 | 0 | 170 |
| p053 | BIM Manager | `/servizi/certificazioni/bim-manager` | certification | `/servizi/certificazioni` | 84 | 2 | 0 | 2 | 0 | 130 |
| p054 | BIM Coordinator | `/servizi/certificazioni/bim-coordinator` | certification | `/servizi/certificazioni` | 85 | 2 | 0 | 2 | 0 | 114 |
| p055 | CDE Manager | `/servizi/certificazioni/cde-manager` | certification | `/servizi/certificazioni` | 86 | 2 | 0 | 2 | 0 | 122 |
| p056 | BIM Specialist | `/servizi/certificazioni/bim-specialist` | certification | `/servizi/certificazioni` | 87 | 2 | 0 | 2 | 0 | 114 |
| p057 | Industrie | `/industrie` | hub | — | 88, 89 | 2 | 6 | 9 | 0 | 367 |
| p058 | Architettura e Costruzioni | `/industrie/architettura-e-costruzioni` | industry | `/industrie` | 90, 91 | 5 | 0 | 7 | 1 | 499 |
| p059 | Infrastrutture | `/industrie/infrastrutture` | industry | `/industrie` | 92 | 3 | 0 | 4 | 1 | 348 |
| p060 | Territorio e Ambiente | `/industrie/territorio-e-ambiente` | industry | `/industrie` | 93 | 3 | 0 | 4 | 1 | 337 |
| p061 | Industria Manifatturiera | `/industrie/industria-manifatturiera` | industry | `/industrie` | 94 | 4 | 0 | 5 | 1 | 430 |
| p062 | Industria Chimica e Farmaceutica | `/industrie/industria-chimica-e-farmaceutica` | industry | `/industrie` | 95 | 4 | 0 | 4 | 1 | 386 |
| p063 | Ricerca e Sviluppo | `/industrie/ricerca-e-sviluppo` | industry | `/industrie` | 96 | 4 | 0 | 2 | 1 | 362 |
| p064 | Prodotti | `/prodotti` | hub | — | 97, 98 | 3 | 5 | 10 | 0 | 423 |
| p065 | Prodotti One Team | `/prodotti/one-team` | listing | `/prodotti` | 99, 100, 101 | 5 | 17 | 13 | 0 | 656 |
| p066 | Autodesk | `/prodotti/autodesk` | technology | `/prodotti` | 102, 103, 104, 105 | 9 | 17 | 16 | 0 | 985 |
| p067 | Esri | `/prodotti/esri` | technology | `/prodotti` | 106, 107 | 4 | 6 | 10 | 0 | 535 |
| p068 | Accruent | `/prodotti/accruent` | technology | `/prodotti` | 108, 109 | 5 | 3 | 9 | 0 | 436 |
| p069 | Tecnologie IT | `/prodotti/tecnologie-it` | technology | `/prodotti` | 110 | 3 | 4 | 4 | 0 | 293 |
| p070 | BIP – BIM Inspect Platform | `/prodotti/one-team/bip` | product | `/prodotti/one-team` | 111 | 4 | 3 | 3 | 1 | 354 |
| p071 | Geomaster | `/prodotti/one-team/geomaster` | product | `/prodotti/one-team` | 112 | 4 | 3 | 4 | 1 | 341 |
| p072 | Forma Reflect | `/prodotti/one-team/forma-reflect` | product | `/prodotti/one-team` | 113 | 4 | 0 | 4 | 1 | 287 |
| p073 | AutoDoks | `/prodotti/one-team/autodoks` | product | `/prodotti/one-team` | 114 | 4 | 0 | 3 | 1 | 292 |
| p074 | BOMer | `/prodotti/one-team/bomer` | product | `/prodotti/one-team` | 115 | 3 | 3 | 4 | 1 | 294 |
| p075 | PlanMaster | `/prodotti/one-team/planmaster` | product | `/prodotti/one-team` | 116 | 5 | 0 | 3 | 1 | 293 |
| p076 | Vault Catalog | `/prodotti/one-team/vault-catalog` | product | `/prodotti/one-team` | 117 | 3 | 2 | 4 | 1 | 254 |
| p077 | Encoder | `/prodotti/one-team/encoder` | product | `/prodotti/one-team` | 118 | 3 | 0 | 4 | 1 | 221 |
| p078 | Transmittal | `/prodotti/one-team/transmittal` | product | `/prodotti/one-team` | 119 | 4 | 0 | 4 | 1 | 267 |
| p079 | Progetti & Innovazione | `/progetti-innovazione` | hub | — | 120 | 2 | 0 | 2 | 0 | 143 |
| p080 | Progetti europei | `/progetti-innovazione/progetti-europei` | listing | `/progetti-innovazione` | 121 | 2 | 7 | 8 | 0 | 316 |
| p081 | BIM4EEB | `/progetti-innovazione/progetti-europei/bim4eeb` | eu-project | `/progetti-innovazione/progetti-europei` | 122 | 3 | 0 | 2 | 0 | 236 |
| p082 | INFINITE | `/progetti-innovazione/progetti-europei/infinite` | eu-project | `/progetti-innovazione/progetti-europei` | 123 | 4 | 0 | 2 | 0 | 259 |
| p083 | ECOFACT | `/progetti-innovazione/progetti-europei/ecofact` | eu-project | `/progetti-innovazione/progetti-europei` | 124 | 3 | 0 | 2 | 0 | 247 |
| p084 | BuildON | `/progetti-innovazione/progetti-europei/buildon` | eu-project | `/progetti-innovazione/progetti-europei` | 125 | 3 | 0 | 2 | 0 | 219 |
| p085 | CRETE VALLEY | `/progetti-innovazione/progetti-europei/crete-valley` | eu-project | `/progetti-innovazione/progetti-europei` | 126 | 3 | 0 | 2 | 0 | 210 |
| p086 | RETIME | `/progetti-innovazione/progetti-europei/retime` | eu-project | `/progetti-innovazione/progetti-europei` | 127 | 3 | 0 | 2 | 0 | 217 |
| p087 | INTEGRATES | `/progetti-innovazione/progetti-europei/integrates` | eu-project | `/progetti-innovazione/progetti-europei` | 128 | 3 | 0 | 2 | 0 | 212 |
| p088 | Case Studies | `/progetti-innovazione/case-studies` | archive | `/progetti-innovazione` | 129 | 2 | 0 | 1 | 1 | 118 |
| p089 | Risorse | `/risorse` | hub | — | 130 | 2 | 0 | 5 | 0 | 49 |
| p090 | News e approfondimenti | `/risorse/news` | archive | `/risorse` | 131 | 2 | 0 | 3 | 2 | 103 |
| p091 | Eventi e webinar | `/risorse/eventi` | archive | `/risorse` | 132 | 2 | 0 | 0 | 2 | 60 |
| p092 | BIM Blog | `/risorse/bim-blog` | archive | `/risorse` | 133 | 1 | 0 | 1 | 2 | 86 |
| p093 | Manufacturing Blog | `/risorse/manufacturing-blog` | archive | `/risorse` | 134 | 1 | 0 | 1 | 2 | 85 |
| p094 | GIS Blog | `/risorse/gis-blog` | archive | `/risorse` | 135 | 1 | 0 | 1 | 2 | 84 |
| p095 | Chi siamo | `/one-team/chi-siamo` | institutional | — | 136 | 4 | 3 | 5 | 0 | 305 |
| p096 | Partner tecnologici | `/one-team/partner-tecnologici` | institutional | — | 137, 138 | 4 | 12 | 6 | 0 | 415 |
| p097 | Certificazioni e riconoscimenti | `/one-team/certificazioni-riconoscimenti` | institutional | — | 139, 140 | 4 | 9 | 6 | 0 | 480 |
| p098 | Sedi | `/one-team/sedi` | institutional | — | 141, 142 | 2 | 12 | 6 | 0 | 249 |
| p099 | Lavora con noi | `/one-team/lavora-con-noi` | institutional | — | 143 | 3 | 1 | 3 | 1 | 217 |
| p100 | Contatti | `/contatti` | contact | — | 144, 145 | 4 | 0 | 3 | 1 | 225 |

## Indicazioni (componente) presenti nel PDF
- **p002 Servizi**: Voci per esigenza collegate al servizio pertinente e, dove disponibile, al percorso di formazione associato. Le destinazioni sono riportate nel report.
- **p058 Architettura e Costruzioni**: Servizi per il settore. Presentare i servizi e i sottoservizi associati a questa industria nelle matrici, con accesso alle schede pertinenti. I prodotti correlati aprono le relative schede di catalogo.
- **p059 Infrastrutture**: Servizi per il settore. Presentare i servizi e i sottoservizi associati a questa industria nelle matrici, con accesso alle schede pertinenti. I prodotti correlati aprono le relative schede di catalogo.
- **p060 Territorio e Ambiente**: Servizi per il settore. Presentare i servizi e i sottoservizi associati a questa industria nelle matrici, con accesso alle schede pertinenti. I prodotti correlati aprono le relative schede di catalogo.
- **p061 Industria Manifatturiera**: Servizi per il settore. Presentare i servizi e i sottoservizi associati a questa industria nelle matrici, con accesso alle schede pertinenti. I prodotti correlati aprono le relative schede di catalogo.
- **p062 Industria Chimica e Farmaceutica**: Servizi per il settore. Presentare i servizi e i sottoservizi associati a questa industria nelle matrici, con accesso alle schede pertinenti. I prodotti correlati aprono le relative schede di catalogo.
- **p063 Ricerca e Sviluppo**: Progetti europei correlati. Utilizzare le stesse schede dell’archivio Progetti europei, con un solo indirizzo per ciascun progetto.
- **p070 BIP – BIM Inspect Platform**: Industrie correlate secondo le matrici. Architettura e Costruzioni, Infrastrutture.
- **p071 Geomaster**: Industrie correlate secondo le matrici. Territorio e Ambiente.
- **p072 Forma Reflect**: Industrie correlate secondo le matrici. Architettura e Costruzioni, Infrastrutture.
- **p073 AutoDoks**: Industrie correlate secondo le matrici. Industria Manifatturiera, Industria Chimica e Farmaceutica.
- **p074 BOMer**: Industrie correlate secondo le matrici. Industria Manifatturiera, Industria Chimica e Farmaceutica.
- **p075 PlanMaster**: Industrie correlate secondo le matrici. Industria Manifatturiera, Industria Chimica e Farmaceutica.
- **p076 Vault Catalog**: Industrie correlate secondo le matrici. Industria Manifatturiera, Industria Chimica e Farmaceutica.
- **p077 Encoder**: Industrie correlate secondo le matrici. Industria Manifatturiera, Industria Chimica e Farmaceutica.
- **p078 Transmittal**: Industrie correlate secondo le matrici. Industria Manifatturiera, Industria Chimica e Farmaceutica.
- **p088 Case Studies**: Archivio dinamico dei Case Study. Filtri per industria e servizio secondo le associazioni delle schede pubblicate. Mostrare soltanto i valori con risultati disponibili. Ogni scheda porta al relativo Case Study.
- **p090 News e approfondimenti**: Archivio unico degli articoli. Mostrare titolo, data, argomento e sintesi, con filtri per industria e servizio quando associati. Collegare all’articolo originale, anche quando appare in un blog tematico.
- **p090 News e approfondimenti**: Ogni articolo rinvia all’industria e al servizio associati e, quando pertinente, a un prodotto. La scheda è condivisa tra l’archivio generale e i blog tematici.
- **p091 Eventi e webinar**: Elenco dinamico degli eventi futuri, con data, modalità di partecipazione, argomento e accesso alla scheda di iscrizione quando disponibile.
- **p091 Eventi e webinar**: Archivio degli appuntamenti conclusi. Mostrare registrazioni o materiali soltanto nelle schede che li rendono disponibili.
- **p092 BIM Blog**: Vista dell’archivio articoli filtrata sul tema BIM. Ogni scheda mostra titolo, sintesi e data e rimanda allo stesso articolo presente in News e approfondimenti.
- **p092 BIM Blog**: Ogni articolo rinvia all’industria e al servizio associati e, quando pertinente, a un prodotto. La scheda è condivisa tra l’archivio generale e i blog tematici.
- **p093 Manufacturing Blog**: Vista dell’archivio articoli filtrata sul tema Manufacturing. Ogni scheda mostra titolo, sintesi e data e rimanda allo stesso articolo presente in News e approfondimenti.
- **p093 Manufacturing Blog**: Ogni articolo rinvia all’industria e al servizio associati e, quando pertinente, a un prodotto. La scheda è condivisa tra l’archivio generale e i blog tematici.
- **p094 GIS Blog**: Vista dell’archivio articoli filtrata sul tema GIS. Ogni scheda mostra titolo, sintesi e data e rimanda allo stesso articolo presente in News e approfondimenti.
- **p094 GIS Blog**: Ogni articolo rinvia all’industria e al servizio associati e, quando pertinente, a un prodotto. La scheda è condivisa tra l’archivio generale e i blog tematici.
- **p099 Lavora con noi**: Elenco dinamico delle posizioni aperte con collegamento alla scheda della selezione. In assenza di annunci, mostrare il collegamento alla candidatura spontanea.
- **p100 Contatti**: Modulo contatti. I campi contrassegnati con * sono obbligatori.

## Collegamenti
Ogni bottone ha una destinazione risolta in `INTERNAL-LINKING.json` (regole in `tools/build-links.mjs`).
Collegamenti da verificare con One Team: schede CORDIS dei progetti europei (URL), documenti Modello 231 / Codice Etico /
canale di segnalazione, prodotti di terze parti senza pagina dedicata (portano alla sezione della pagina tecnologia).
