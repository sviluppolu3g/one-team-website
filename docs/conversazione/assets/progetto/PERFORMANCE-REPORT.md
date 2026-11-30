# PERFORMANCE-REPORT

Risultati **di laboratorio** (Lighthouse 12, Chrome di sistema headless, build statica servita in locale; profilo
mobile = throttling simulato Moto G / 4G lento). Non sono metriche reali sul campo (CrUX/RUM): INP non misurabile
senza traffico reale. File: `reports/lighthouse/*.json`.

| Pagina | Profilo | Performance | Accessibilità | Best practice | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | mobile | **98** | 100 | 100 | 2,0 s | 0 | 0 ms |
| Home | desktop | **100** | 100 | 100 | 0,4 s | 0 | 0 ms |
| Servizi BIM | mobile | **100** | 100 | 100 | 1,4 s | 0 | 0 ms |
| Servizi BIM | desktop | **100** | 100 | 100 | 0,3 s | 0 | 0 ms |
| Scan to BIM | mobile | **100** | 100 | 100 | 1,4 s | 0 | 0 ms |
| Scan to BIM | desktop | **100** | 100 | 100 | 0,3 s | 0 | 0 ms |
| Contatti | mobile | **100** | 100 | 100 | 1,4 s | 0 | 0 ms |
| Contatti | desktop | **100** | 100 | 100 | 0,3 s | 0 | 0 ms |

Obiettivi del brief (LCP ≤ 2,5 s, CLS ≤ 0,1, Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95) **raggiunti in
laboratorio** sulle pagine misurate; SEO 100 misurata sulla build di produzione (SEO-REPORT.md).

## Intervento eseguito
Prima misura Home mobile: Performance 86, TBT 470 ms (la scena della hero disegnava ogni linea con uno stroke
separato). Correzioni: linee raggruppate per stile in un unico tracciato per frame (`engine.ts › flush`) e avvio
della scena dopo l'evento `load` in idle. Seconda misura: **98, TBT 0 ms**, resa visiva invariata.

## Peso
- **JavaScript totale del sito: 22,5 KB gzip** suddiviso in moduli caricati a richiesta (motore Canvas 2 KB, ogni
  scena 0,6–1,8 KB, ricerca 3 KB, configuratore 3,1 KB, modulo contatti 2 KB). Nessun framework client.
- Font: un solo file variabile precaricato (Mona Sans latin 96 KB) + latin-ext e mono su richiesta.
- CSS inlined/auto da Astro.
- Immagini: WebP accanto agli originali con `<picture>`, dimensioni esplicite, lazy sotto la piega.
  **Da ottimizzare prima della pubblicazione**: gli originali in `public/assets` pesano 86 MB (alcuni PNG/JPG molto
  grandi); servono varianti ridimensionate (es. 640/1280/1920) e AVIF. Le pagine usano già i WebP (q82, max 2400 px).

## Budget e regole
Vedi MOTION-SYSTEM.md › Performance budget: scene caricate solo in viewport, ferme a riposo, sospese fuori schermo;
nessuna libreria 3D; nessuno smooth scroll.
