# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Astro (statico, TypeScript), confermato da LU3G il 27/11/2026. 100 pagine HTML generate da `content/pages.json`;
JavaScript solo per motion graphics, mega menu, ricerca e configuratore (GSAP dove serve, CSS/SVG/Canvas preferiti).
Il sito potrebbe essere ricostruito in WordPress/Elementor: contenuti, token, componenti e animazioni restano separati.

## Users
Primari (confermato): responsabili tecnici e IT di aziende e organizzazioni — BIM manager, uffici tecnici di
progettazione, responsabili IT, manutenzione, produzione e sistemi informativi territoriali — che cercano competenze,
servizi o tecnologie specifiche e spesso conoscono il problema prima del nome della soluzione.
Secondari: direzione aziendale che valuta un partner per la digitalizzazione; enti e partner di ricerca; candidati.

## Product Purpose
Sito istituzionale di One Team S.p.A.: rendere comprensibile e navigabile un'offerta ampia (8 macroaree di servizi,
6 industrie, prodotti proprietari e piattaforme partner, progetti europei) e portare il visitatore al contatto con lo
specialista giusto. Successo: l'utente trova il contenuto pertinente in pochi passaggi e contatta One Team con il
contesto della propria esigenza.

## Positioning
System Integrator che opera sulle principali piattaforme di progettazione, costruzione, territorio e industria
(Autodesk, Esri, Accruent, tecnologie IT) e le collega con sviluppo software proprietario, Digital Twin e AI.
Il valore dichiarato nel PDF: far fluire le informazioni tra BIM, GIS, ERP, EAM, CMMS, sistemi documentali, IoT e
data platform, superando i silos informativi.

## Operating Context
Visite da desktop in ufficio durante la valutazione di fornitori e tecnologie; ritorni frequenti da mobile per sedi,
eventi e contatti. Terminologia tecnica densa (CDE, Model Checking, PDM/PLM, CMMS/EAM, SINFI, Utility Network, MCP).

## Capabilities and Constraints
- Fonte vincolante dei testi e dell'alberatura: `materials/One-Team-Testi-del-sito-unificati.pdf` (100 pagine web).
  Nessun testo riscritto, sintetizzato o inventato.
- H1 visibile = testo del PDF prima di " | One Team"; la stringa completa è il title tag (confermato).
- Form contatti senza backend: validazione e interfaccia complete, invio da integrare.
- Ricerca interna e configuratore delle esigenze funzionanti lato client, con logica esplicita.
- Non pubblicare, non modificare il sito attuale oneteam.it.

## Brand Commitments
Nome "One Team"; logo ufficiale dal sito attuale (non ricostruito); universo cromatico blu (brief §11); loghi partner
nei colori ufficiali; posizionamento B2B autorevole. Concept interno "Connected Intelligence — Engineering the Digital
World": guida progettuale, non claim pubblico.

## Evidence on Hand
Testi del PDF; asset del sito attuale in `public/assets/` (vedi ASSET-INVENTORY.md); news/eventi reali in
`content/dynamic.json`. Non esistono metriche, clienti o risultati documentati oltre a quanto presente nel PDF e nel
sito attuale: non vanno inventati. Gli screenshot di prodotto si usano solo se autentici.

## Product Principles
1. Dal problema alla soluzione: chi non conosce il nome della tecnologia deve comunque arrivare al servizio giusto.
2. Le connessioni sono il messaggio: servizi, prodotti, industrie e progetti sono sempre collegati tra loro.
3. Precisione tecnica prima dell'effetto: la creatività serve la comprensione.
4. Ogni contenuto è reale e verificabile.

## Accessibility & Inclusion
WCAG 2.2 AA; prefers-reduced-motion rispettato; contenuti leggibili senza JavaScript e senza animazioni.
