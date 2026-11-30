# SEO-REPORT

## Implementato (verificato sull'HTML generato)
- **HTML semantico**: header/nav/main/section/footer, un solo H1 per pagina (100/100), H2/H3 nell'ordine del PDF.
- **Title**: la stringa H1 completa del PDF ("… | One Team"), univoca su tutte le pagine (0 duplicati).
- **Meta description**: per ogni pagina, dal primo paragrafo del PDF, troncata a ~155 caratteri senza riscrivere.
  Da far rivedere a LU3G: alcune descrizioni sono un taglio del primo paragrafo.
- **URL parlanti** gerarchici (`/servizi/bim/scan-to-bim`), accesso diretto e refresh funzionanti.
- **Canonical** assoluti sul dominio previsto (`https://www.oneteam.it`), **Open Graph** e Twitter card.
- **Breadcrumb** visibili + `BreadcrumbList` JSON-LD su tutte le pagine interne.
- **Dati strutturati** solo dove i dati esistono: `Organization` (indirizzo, telefono, email dal PDF) e `WebSite` con
  `SearchAction` (la ricerca si apre con `?cerca=`) in Home; `Service` sulle pagine servizio; `SoftwareApplication` sui
  prodotti One Team. **Non** inseriti: `Event`/`Article` (gli articoli e gli eventi vivono su siti esterni e sono
  collegati, non pubblicati qui), `JobPosting` (gli annunci reali rimandano al sito attuale: da aggiungere quando le
  schede saranno pubblicate sul nuovo sito), `Product` con offerte o recensioni (dati inesistenti).
- **Internal linking**: 464 bottoni del PDF risolti (INTERNAL-LINKING.json), navigazione locale verso figli e pagine
  sorelle, matrici industria → servizi/prodotti, breadcrumb, footer con alberatura completa.
- **Sitemap XML** `/sitemap.xml` (100 URL) e **robots.txt**.
- **Contenuti indipendenti dalle animazioni**: tutto il testo è nell'HTML statico; le scene Canvas sono decorative.
- **GEO**: relazioni esplicite tra servizi, prodotti, industrie e progetti tramite link testuali e dati strutturati;
  terminologia tecnica e acronimi del PDF presenti nel testo.

## Ambiente di revisione non indicizzabile
Di default `PUBLIC_STAGING` ≠ `false` → `<meta name="robots" content="noindex, nofollow">` e robots.txt `Disallow: /`.
Per la pubblicazione: `PUBLIC_STAGING=false npm run build`.

## Misure (Lighthouse, laboratorio)
| Build | Pagina | SEO |
|---|---|---|
| Revisione (noindex) | tutte | 69 (atteso: penalizzato solo dal noindex) |
| Produzione (`PUBLIC_STAGING=false`) | `/` | **100** |
| Produzione | `/servizi/gis` | **100** |

## Redirect 301
`REDIRECT-MAPPING.csv`: 212 URL del sito attuale → route del nuovo sito (80 confidenza alta, 73 media, 59 bassa),
tutti da applicare solo dopo approvazione. Da verificare in particolare: pagine legali (privacy, cookie) che non
esistono nell'alberatura del PDF e oggi puntano a `/contatti`, eventi passati, prodotti hardware/e-commerce.

## Raccomandazioni
- Aggiungere le pagine legali (privacy, cookie, note legali): **non previste dal PDF**, necessarie per la pubblicazione.
- Immagine Open Graph dedicata 1200×630 (oggi si usa il logo).
- Hreflang se si manterrà la versione inglese (`/en/` del sito attuale non mappata).
