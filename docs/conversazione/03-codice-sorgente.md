# Codice sorgente completo (versione definitiva al 2026-11-30)

[← Torna al README](README.md)

Tutti i file di codice del progetto `one-team-website`, integrali. Non inclusi: dipendenze (`node_modules`), file generati (`dist/`), dati di contenuto voluminosi (`content/*.json`, descritti in [02-documentazione-tecnica.md](02-documentazione-tecnica.md)) e asset binari.

## Indice dei file (93)

1. [`astro.config.mjs`](#f1)
2. [`package.json`](#f2)
3. [`tsconfig.json`](#f3)
4. [`.claude/launch.json`](#f4)
5. [`src/components/AreaGraphic.astro`](#f5)
6. [`src/components/ArticleList.astro`](#f6)
7. [`src/components/Breadcrumb.astro`](#f7)
8. [`src/components/Button.astro`](#f8)
9. [`src/components/CaseStudies.astro`](#f9)
10. [`src/components/ChildIndex.astro`](#f10)
11. [`src/components/ClosingBand.astro`](#f11)
12. [`src/components/ComponentBlock.astro`](#f12)
13. [`src/components/ContactForm.astro`](#f13)
14. [`src/components/EventList.astro`](#f14)
15. [`src/components/Flow.astro`](#f15)
16. [`src/components/Footer.astro`](#f16)
17. [`src/components/Header.astro`](#f17)
18. [`src/components/Icon.astro`](#f18)
19. [`src/components/Img.astro`](#f19)
20. [`src/components/LocalNav.astro`](#f20)
21. [`src/components/Needs.astro`](#f21)
22. [`src/components/PageHero.astro`](#f22)
23. [`src/components/SearchOverlay.astro`](#f23)
24. [`src/components/Section.astro`](#f24)
25. [`src/components/SiDiagram.astro`](#f25)
26. [`src/layouts/Base.astro`](#f26)
27. [`src/lib/compose.ts`](#f27)
28. [`src/lib/configurator.ts`](#f28)
29. [`src/lib/content.ts`](#f29)
30. [`src/lib/matrix.ts`](#f30)
31. [`src/lib/search-core.ts`](#f31)
32. [`src/lib/visuals.ts`](#f32)
33. [`src/motion/area-graphics.ts`](#f33)
34. [`src/motion/configurator.ts`](#f34)
35. [`src/motion/contact-form.ts`](#f35)
36. [`src/motion/engine.ts`](#f36)
37. [`src/motion/filters.ts`](#f37)
38. [`src/motion/header.ts`](#f38)
39. [`src/motion/home.ts`](#f39)
40. [`src/motion/reveal.ts`](#f40)
41. [`src/motion/scenes/asset.ts`](#f41)
42. [`src/motion/scenes/bim.ts`](#f42)
43. [`src/motion/scenes/certification.ts`](#f43)
44. [`src/motion/scenes/gis.ts`](#f44)
45. [`src/motion/scenes/hero.ts`](#f45)
46. [`src/motion/scenes/integration.ts`](#f46)
47. [`src/motion/scenes/it.ts`](#f47)
48. [`src/motion/scenes/manufacturing.ts`](#f48)
49. [`src/motion/scenes/research.ts`](#f49)
50. [`src/motion/scenes/training.ts`](#f50)
51. [`src/motion/search.ts`](#f51)
52. [`src/motion/si-diagram.ts`](#f52)
53. [`src/pages/[...slug].astro`](#f53)
54. [`src/pages/design-system.astro`](#f54)
55. [`src/pages/index.astro`](#f55)
56. [`src/pages/robots.txt.ts`](#f56)
57. [`src/pages/search-index.json.ts`](#f57)
58. [`src/pages/sitemap.xml.ts`](#f58)
59. [`src/styles/base.css`](#f59)
60. [`src/styles/components.css`](#f60)
61. [`src/styles/home.css`](#f61)
62. [`src/styles/sections.css`](#f62)
63. [`src/styles/tokens.css`](#f63)
64. [`src/templates/Interior.astro`](#f64)
65. [`tools/analyze.mjs`](#f65)
66. [`tools/build-links.mjs`](#f66)
67. [`tools/build-moodboard.mjs`](#f67)
68. [`tools/bundle-sniff.mjs`](#f68)
69. [`tools/contact.mjs`](#f69)
70. [`tools/export-conversation.mjs`](#f70)
71. [`tools/export-source.mjs`](#f71)
72. [`tools/extract-pdf.mjs`](#f72)
73. [`tools/gallery.mjs`](#f73)
74. [`tools/ibm-shot.mjs`](#f74)
75. [`tools/inventory.mjs`](#f75)
76. [`tools/megamenu.mjs`](#f76)
77. [`tools/package-lock.json`](#f77)
78. [`tools/package.json`](#f78)
79. [`tools/parse-content.mjs`](#f79)
80. [`tools/qa-browser.mjs`](#f80)
81. [`tools/shot.mjs`](#f81)
82. [`tools/static-server.mjs`](#f82)
83. [`tools/trim-logos.mjs`](#f83)
84. [`tools/validate-content.mjs`](#f84)
85. [`tests/functional.mjs`](#f85)
86. [`prototypes/engine.js`](#f86)
87. [`prototypes/hero-a.html`](#f87)
88. [`prototypes/hero-b.html`](#f88)
89. [`prototypes/hero-c.html`](#f89)
90. [`prototypes/hero.css`](#f90)
91. [`prototypes/scene-a.js`](#f91)
92. [`prototypes/scene-b.js`](#f92)
93. [`prototypes/scene-c.js`](#f93)

<a id="f1"></a>
### 1. `astro.config.mjs`

18 righe

```js
import { defineConfig } from 'astro/config';

// Sito statico: ogni pagina del PDF diventa un file HTML reale (accesso diretto e refresh funzionano).
// `site` è il dominio di produzione previsto: serve per canonical, sitemap e Open Graph.
export default defineConfig({
  site: 'https://www.oneteam.it',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
  vite: {
    server: {
      fs: { allow: ['.'] },
      // non sorvegliare cartelle di lavoro pesanti (screenshot, build, ricerca): avvio rapido del server di sviluppo
      watch: { ignored: ['**/dist/**', '**/dist-prod/**', '**/research/**', '**/reports/**', '**/tools/**', '**/prototypes/**', '**/materials/**', '**/docs/**', '**/tests/**', '**/public/assets/**'] },
    },
  },
});
```

<a id="f2"></a>
### 2. `package.json`

21 righe

```json
{
  "name": "one-team-website",
  "private": true,
  "type": "module",
  "version": "0.1.0",
  "scripts": {
    "content": "node tools/parse-content.mjs",
    "dev": "astro dev --port 4321",
    "build": "astro build",
    "preview": "astro preview --port 4321"
  },
  "dependencies": {
    "astro": "^7.4.13",
    "gsap": "^3.15.1"
  },
  "devDependencies": {
    "playwright-core": "^1.65.1",
    "typescript": "^7.0.2"
  }
}
```

<a id="f3"></a>
### 3. `tsconfig.json`

2 righe

```json
{ "extends": "astro/tsconfigs/strict", "compilerOptions": { "resolveJsonModule": true, "noImplicitAny": false }, "include": ["src", ".astro/types.d.ts"], "exclude": ["dist", "prototypes", "tools"] }
```

<a id="f4"></a>
### 4. `.claude/launch.json`

8 righe

```json
{
  "version": "0.0.1",
  "configurations": [
    { "name": "sito", "runtimeExecutable": "/bin/sh", "runtimeArgs": ["-c", "cd \"$HOME/Documents/one-team-website\" && PATH=$HOME/.local/node/bin:$PATH exec npm run dev"], "port": 4321 },
    { "name": "prototipi", "runtimeExecutable": "/bin/sh", "runtimeArgs": ["-c", "cd \"$HOME/Documents/one-team-website\" && exec $HOME/.local/node/bin/node tools/static-server.mjs 4400"], "port": 4400 }
  ]
}
```

<a id="f5"></a>
### 5. `src/components/AreaGraphic.astro`

25 righe

```astro
---
// Motion graphic tematica per area (brief §17). Canvas animato con fallback statico (primo frame finale)
// e descrizione testuale per le tecnologie assistive. Le rappresentazioni sono concettuali.
interface Props { area: string; level?: 'expressive' | 'editorial'; class?: string }
const { area, level = 'expressive', class: cls = '' } = Astro.props;
const LABEL: Record<string, string> = {
  bim: 'Rappresentazione concettuale: un edificio passa dal rilievo a nuvola di punti al wireframe e al modello informativo.',
  gis: 'Rappresentazione concettuale: livelli cartografici del territorio che si separano e si ricompongono.',
  manufacturing: 'Rappresentazione concettuale: un componente meccanico in vista esplosa.',
  asset: 'Rappresentazione concettuale: il ciclo di vita di un asset collegato a documenti, manutenzione e sensori.',
  integration: 'Rappresentazione concettuale: piattaforme diverse collegate da flussi di dati.',
  it: 'Rappresentazione concettuale: un’infrastruttura di rete con dati protetti.',
  training: 'Rappresentazione concettuale: percorsi di competenza che si sviluppano per livelli.',
  certification: 'Rappresentazione concettuale: profili professionali verificati secondo requisiti.',
};
---
<figure class:list={['area-graphic', `area-${area}`, `level-${level}`, cls]} data-area-graphic={area} data-level={level}>
  <canvas aria-hidden="true"></canvas>
  <figcaption class="sr-only">{LABEL[area] ?? LABEL.integration}</figcaption>
</figure>
<script>
  import { mountAreaGraphics } from '../motion/area-graphics';
  mountAreaGraphics();
</script>
```

<a id="f6"></a>
### 6. `src/components/ArticleList.astro`

40 righe

```astro
---
// Archivio articoli (contenuti reali dai blog One Team). Filtri per argomento con stato vuoto.
import Icon from './Icon.astro';
import Img from './Img.astro';
interface Props { items: any[]; filters?: boolean; limit?: number }
const { items, filters = false, limit } = Astro.props;
const list = [...items].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).slice(0, limit ?? items.length);
const topics = [...new Set(list.map((n) => n.category).filter(Boolean))];
const fmt = (d: string) => d ? new Date(d).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const uid = 'art-' + Math.random().toString(36).slice(2, 7);
---
<div class="articles" data-filter-root={uid}>
  {filters && topics.length > 1 && (
    <div class="filters" role="group" aria-label="Filtra per argomento">
      <button type="button" class="chip" aria-pressed="true" data-filter="*">Tutti</button>
      {topics.map((t) => (<button type="button" class="chip" aria-pressed="false" data-filter={t}>{t}</button>))}
    </div>
  )}
  {list.length ? (
    <ul class="article-list" role="list" data-reveal="stagger">
      {list.map((n) => (
        <li class="article" data-topic={n.category}>
          <a href={n.url} target="_blank" rel="noopener" class="article-link">
            {n.image && <Img src={n.image} alt="" width={480} height={300} class="article-img" />}
            <span class="article-meta"><span class="article-topic">{n.category}</span>{n.date && <time datetime={n.date}>{fmt(n.date)}</time>}</span>
            <span class="article-title">{n.title}</span>
            {n.excerpt && <span class="article-excerpt">{n.excerpt}</span>}
            <span class="article-source">{n.source}<Icon name="external" size={14} /></span>
          </a>
        </li>
      ))}
    </ul>
  ) : (<p class="empty">Al momento non sono presenti articoli su questo tema.</p>)}
  <p class="empty" data-empty hidden>Nessun articolo per l’argomento selezionato.</p>
</div>
<script>
  import { initFilters } from '../motion/filters';
  initFilters();
</script>
```

<a id="f7"></a>
### 7. `src/components/Breadcrumb.astro`

11 righe

```astro
---
import { breadcrumb, type Page } from '../lib/content';
interface Props { page: Page }
const trail = breadcrumb(Astro.props.page);
---
<nav class="breadcrumb" aria-label="Percorso">
  <ol>
    {trail.map((c, i) => (<li>{i === trail.length - 1 ? <span aria-current="page">{c.label}</span> : <a href={c.href}>{c.label}</a>}</li>))}
  </ol>
</nav>
```

<a id="f8"></a>
### 8. `src/components/Button.astro`

22 righe

```astro
---
// Bottone/link d'azione. Le destinazioni arrivano da INTERNAL-LINKING (blocchi "button" del PDF).
import Icon from './Icon.astro';
interface Props { href?: string | null; label: string; variant?: 'primary' | 'secondary' | 'link' | 'on-dark'; linkType?: string; context?: string; class?: string; type?: 'button' | 'submit' }
const { href, label, variant = 'secondary', linkType = 'internal', context, class: cls = '', type } = Astro.props;
let url = href ?? undefined;
const external = linkType === 'external' || linkType === 'external-maps' || (url?.startsWith('http') ?? false);
// i bottoni "contatto" portano il titolo della pagina di provenienza
if (url && linkType === 'contact' && context) url = `/contatti?da=${encodeURIComponent(context)}&richiesta=${encodeURIComponent(label)}&p=${encodeURIComponent(Astro.url.pathname.replace(/\/$/, '') || '/')}`;
const isDoc = linkType === 'document';
---
{type ? (
  <button type={type} class={`btn btn-${variant} ${cls}`}><span>{label}</span><Icon name="arrow" /></button>
) : isDoc || !url ? (
  <span class={`btn btn-${variant} btn-pending ${cls}`} aria-disabled="true" title="Collegamento da fornire">{label}</span>
) : (
  <a class={`btn btn-${variant} ${cls}`} href={url} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
    <span>{label}</span>{external ? <Icon name="external" /> : <Icon name="arrow" />}
    {external && <span class="sr-only"> (si apre in una nuova finestra)</span>}
  </a>
)}
```

<a id="f9"></a>
### 9. `src/components/CaseStudies.astro`

35 righe

```astro
---
// Archivio Case Study reali. Filtri solo sui valori che hanno risultati (indicazione del PDF).
import Icon from './Icon.astro';
import Img from './Img.astro';
interface Props { items: any[]; limit?: number; filters?: boolean }
const { items, limit, filters = true } = Astro.props;
const list = [...items].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).slice(0, limit ?? items.length);
const cats = [...new Set(list.map((c) => c.category).filter(Boolean))];
---
<div class="cases" data-filter-root="cases">
  {filters && cats.length > 1 && (
    <div class="filters" role="group" aria-label="Filtra per ambito">
      <button type="button" class="chip" aria-pressed="true" data-filter="*">Tutti</button>
      {cats.map((c) => (<button type="button" class="chip" aria-pressed="false" data-filter={c}>{c}</button>))}
    </div>
  )}
  <ul class="case-list" role="list" data-reveal="stagger">
    {list.map((c) => (
      <li class="case" data-topic={c.category}>
        <a class="case-link" href={c.url} target="_blank" rel="noopener">
          {c.image ? <Img src={c.image} alt="" width={640} height={400} class="case-img" /> : <span class="case-img case-img-empty" aria-hidden="true"></span>}
          <span class="case-meta">{c.category}{c.date && <> · <time datetime={c.date}>{new Date(c.date).getFullYear()}</time></>}</span>
          <span class="case-title">{c.title}</span>
          <span class="case-go" aria-hidden="true"><Icon name="external" size={16} /></span>
        </a>
      </li>
    ))}
  </ul>
  <p class="empty" data-empty hidden>Nessun case study per l’ambito selezionato.</p>
</div>
<script>
  import { initFilters } from '../motion/filters';
  initFilters();
</script>
```

<a id="f10"></a>
### 10. `src/components/ChildIndex.astro`

34 righe

```astro
---
// Indice visuale delle pagine figlie per le pagine elenco (Prodotti One Team, Progetti europei).
// Usa loghi/icone reali quando esistono; altrimenti una composizione tipografica (nessun placeholder).
import Icon from './Icon.astro';
import { byRoute, asset, type Page } from '../lib/content';
interface Props { page: Page }
const { page } = Astro.props;
const kids = page.children.map((r) => byRoute[r]).filter(Boolean);
const ICON: Record<string, string> = {
  bip: 'product.bip.icon', geomaster: 'product.geomaster.icon', 'forma-reflect': 'product.formaReflect.icon', planmaster: 'product.planmaster.icon',
  'vault-catalog': 'product.vaultCatalog.icon', transmittal: 'product.transmittal.icon', 'crete-valley': 'project.creteValley.logo',
};
---
<section class="child-index surface-alt" aria-label={page.navLabel}>
  <div class="container">
    <ul role="list" class="child-grid" data-reveal="stagger">
      {kids.map((k) => {
        const ic = ICON[k.slug] ? asset(ICON[k.slug]) : undefined;
        const [name, claim] = k.h1.split(' – ');
        return (
          <li>
            <a class="child-card" href={k.route}>
              <span class="child-mark">{ic ? <img src={ic.src} alt="" width="56" height="56" loading="lazy" /> : <span class="child-mono" aria-hidden="true">{name.slice(0, 2)}</span>}</span>
              <span class="child-name">{name}</span>
              {claim && <span class="child-claim">{claim}</span>}
              <Icon name="arrow" size={18} class="child-go" />
            </a>
          </li>
        );
      })}
    </ul>
  </div>
</section>
```

<a id="f11"></a>
### 11. `src/components/ClosingBand.astro`

30 righe

```astro
---
// Chiusura di pagina in blu istituzionale: usa la CTA di contatto della pagina (testo del PDF) e i recapiti
// della pagina Contatti. Nessun testo nuovo. Le pagine che chiudono già con una CTA nel PDF non la duplicano.
import Icon from './Icon.astro';
import Button from './Button.astro';
import type { Page } from '../lib/content';
interface Props { page: Page }
const { page } = Astro.props;
if (page.template === 'contact') return;
const contact = (page.blocks.find((b: any) => b.type === 'button' && b.linkType === 'contact') as any) ?? { text: 'Parla con un esperto', href: '/contatti', linkType: 'contact' };
---
<aside class="closing surface-dark surface-deep" aria-label="Contatti">
  <div class="container closing-grid">
    <div class="closing-lines" aria-hidden="true">
      <svg viewBox="0 0 600 200" preserveAspectRatio="none"><g fill="none" stroke="currentColor" stroke-width="1">
        <path d="M0 150 C 120 150, 160 60, 300 60 S 480 150, 600 150" /><path d="M0 170 C 140 170, 180 90, 300 90 S 460 170, 600 170" opacity=".5" />
        <path d="M0 120 C 100 120, 170 30, 300 30 S 500 120, 600 120" opacity=".35" />
        <circle cx="300" cy="60" r="3.5" fill="currentColor" /><circle cx="300" cy="30" r="2.5" fill="currentColor" opacity=".6" /></g></svg>
    </div>
    <div class="closing-cta">
      <Button href={contact.href ?? '/contatti'} label={contact.text} linkType="contact" context={page.title} variant="on-dark" />
    </div>
    <dl class="closing-contacts">
      <div><dt>Telefono</dt><dd><a class="tnum" href="tel:+390247719331">02 47719331</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:oneteam@oneteam.it">oneteam@oneteam.it</a></dd></div>
      <div><dt>Sedi</dt><dd><a href="/one-team/sedi">Milano, Torino, Brescia, Reggio Emilia, Roma e One Team Point<Icon name="arrow" size={14} /></a></dd></div>
    </dl>
  </div>
</aside>
```

<a id="f12"></a>
### 12. `src/components/ComponentBlock.astro`

85 righe

```astro
---
// Realizza i blocchi "(componente)" del PDF: indicazioni progettuali che diventano componenti, non testo.
import { dynamic, byRoute, type Page } from '../lib/content';
import { industryMatrix, industryByName, euProjects } from '../lib/matrix';
import { namesFromComponent } from '../lib/compose';
import Icon from './Icon.astro';
import ArticleList from './ArticleList.astro';
import EventList from './EventList.astro';
import CaseStudies from './CaseStudies.astro';
import ContactForm from './ContactForm.astro';
import Needs from './Needs.astro';
interface Props { text: string; page: Page }
const { text, page } = Astro.props;
const kind =
  /^Servizi per il settore/.test(text) ? 'industry-services' :
  /^Industrie correlate/.test(text) ? 'related-industries' :
  /^Progetti europei correlati/.test(text) ? 'eu-projects' :
  /^Archivio dinamico dei Case Study/.test(text) ? 'case-studies' :
  /^Archivio unico degli articoli/.test(text) ? 'articles-all' :
  /^Vista dell.archivio articoli filtrata sul tema (\w+)/.test(text) ? 'articles-topic' :
  /^Elenco dinamico degli eventi futuri/.test(text) ? 'events-future' :
  /^Archivio degli appuntamenti conclusi/.test(text) ? 'events-past' :
  /^Elenco dinamico delle posizioni aperte/.test(text) ? 'jobs' :
  /^Modulo contatti/.test(text) ? 'contact-form' :
  /^Voci per esigenza/.test(text) ? 'needs' : 'rule';
const topic = text.match(/filtrata sul tema (\w+)/)?.[1];
const matrix = kind === 'industry-services' ? industryMatrix(page) : null;
const related = kind === 'related-industries' ? namesFromComponent(text).map(industryByName).filter(Boolean) as Page[] : [];
const jobs = dynamic.jobs ?? [];
---
{kind === 'industry-services' && matrix && (
  <div class="matrix" data-reveal>
    <h3 class="t-h3 matrix-title">Servizi per il settore</h3>
    <div class="matrix-grid">
      {matrix.groups.map((g) => (
        <div class="matrix-col">
          <a class="matrix-area" href={g.area.route}>{g.area.navLabel}<Icon name="arrow" size={16} /></a>
          {g.services.length > 0 && <ul role="list">{g.services.map((s) => (<li><a href={s.route}>{s.navLabel}</a></li>))}</ul>}
        </div>
      ))}
      {(matrix.products.length > 0 || matrix.technologies.length > 0) && (
        <div class="matrix-col matrix-col-products">
          <span class="matrix-area matrix-area-static">Prodotti e tecnologie</span>
          <ul role="list">{[...matrix.products, ...matrix.technologies].map((s) => (<li><a href={s.route}>{s.title.split(' – ')[0]}</a></li>))}</ul>
        </div>
      )}
    </div>
  </div>
)}

{kind === 'related-industries' && related.length > 0 && (
  <nav class="related-ind" aria-label="Industrie correlate" data-reveal>
    <h3 class="t-h3">Industrie correlate</h3>
    <ul role="list">{related.map((p) => (<li><a href={p.route} class="related-ind-link"><span>{p.navLabel}</span><Icon name="arrow" /></a></li>))}</ul>
  </nav>
)}

{kind === 'eu-projects' && (
  <ul class="eu-mini" role="list" data-reveal="stagger">
    {euProjects().map((p) => (<li><a href={p.route}><strong>{p.title}</strong><span>{p.h1.split(' – ')[1] ?? ''}</span><Icon name="arrow" /></a></li>))}
  </ul>
)}

{kind === 'case-studies' && <CaseStudies items={dynamic.caseStudies} />}
{kind === 'articles-all' && <ArticleList items={dynamic.news} filters />}
{kind === 'articles-topic' && <ArticleList items={dynamic.news.filter((n: any) => (n.category === topic) || (n.tags ?? []).includes(topic))} />}
{kind === 'events-future' && <EventList items={dynamic.events} when="future" />}
{kind === 'events-past' && <EventList items={dynamic.events} when="past" />}
{kind === 'jobs' && (
  jobs.length ? (
    <ul class="jobs" role="list" data-reveal="stagger">
      {jobs.map((j: any) => (
        <li class="job">
          <h3 class="t-h3">{j.title}</h3>
          <p class="t-small t-muted"><Icon name="pin" size={15} /> {j.location}</p>
          {j.excerpt && <p>{j.excerpt}</p>}
          <a class="btn btn-link" href={j.url} target="_blank" rel="noopener"><span>Scheda della selezione</span><Icon name="external" /></a>
        </li>
      ))}
    </ul>
  ) : (<p><a href="#candidatura-spontanea">Candidatura spontanea</a></p>)
)}
{kind === 'contact-form' && <ContactForm />}
{kind === 'needs' && <Needs />}
```

<a id="f13"></a>
### 13. `src/components/ContactForm.astro`

51 righe

```astro
---
// Modulo contatti con i campi, le opzioni e i consensi del PDF (p. 144).
// Conserva il contesto di provenienza (?da=, ?richiesta=, risultato del configuratore).
// Nessun backend configurato: la validazione è completa, l'invio reale va integrato (vedi README › Integrazioni).
import Icon from './Icon.astro';
const areas = ['BIM', 'GIS', 'Manufacturing', 'Asset Management', 'System Integration & Sviluppo', 'Soluzioni IT', 'Formazione', 'Certificazioni', 'Ricerca e Sviluppo / Innovazione', 'Altro'];
const helps = ['Vorrei informazioni su una soluzione o un prodotto', 'Vorrei parlare di un progetto', 'Ho bisogno di consulenza', 'Vorrei proporre una collaborazione o un progetto di Ricerca & Innovazione', 'Sono già cliente e ho bisogno di assistenza', 'Altro'];
const endpoint = import.meta.env.PUBLIC_FORM_ENDPOINT ?? '';
---
<form class="cform" data-cform data-endpoint={endpoint} novalidate aria-describedby="cform-note">
  <p id="cform-note" class="t-small t-muted cform-note">I campi contrassegnati con * sono obbligatori.</p>
  <div class="cform-context" data-context hidden>
    <span class="cform-context-label">Richiesta da</span>
    <strong data-context-text></strong>
    <input type="hidden" name="contesto" />
  </div>
  <div class="cform-grid">
    <div class="field"><label for="f-nome">Nome*</label><input id="f-nome" name="nome" autocomplete="given-name" required /><p class="field-err" id="e-nome" hidden></p></div>
    <div class="field"><label for="f-cognome">Cognome*</label><input id="f-cognome" name="cognome" autocomplete="family-name" required /><p class="field-err" id="e-cognome" hidden></p></div>
    <div class="field"><label for="f-azienda">Azienda*</label><input id="f-azienda" name="azienda" autocomplete="organization" required /><p class="field-err" id="e-azienda" hidden></p></div>
    <div class="field"><label for="f-ruolo">Ruolo</label><input id="f-ruolo" name="ruolo" autocomplete="organization-title" /></div>
    <div class="field"><label for="f-email">Email aziendale*</label><input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required /><p class="field-err" id="e-email" hidden></p></div>
    <div class="field"><label for="f-tel">Telefono</label><input id="f-tel" name="telefono" type="tel" autocomplete="tel" inputmode="tel" /><p class="field-err" id="e-tel" hidden></p></div>
  </div>
  <fieldset class="field field-choices" aria-describedby="e-area">
    <legend>Area di interesse*</legend>
    <div class="choices">{areas.map((a, i) => (<label class="choice"><input type="radio" name="area" value={a} required={i === 0} /><span>{a}</span></label>))}</div>
    <p class="field-err" id="e-area" hidden></p>
  </fieldset>
  <fieldset class="field field-choices" aria-describedby="e-aiuto">
    <legend>Come possiamo aiutarti?*</legend>
    <div class="choices choices-wide">{helps.map((a, i) => (<label class="choice"><input type="radio" name="aiuto" value={a} required={i === 0} /><span>{a}</span></label>))}</div>
    <p class="field-err" id="e-aiuto" hidden></p>
  </fieldset>
  <div class="field"><label for="f-msg">Messaggio*</label><textarea id="f-msg" name="messaggio" rows="6" required></textarea><p class="field-err" id="e-msg" hidden></p></div>
  <div class="consents">
    <label class="check"><input type="checkbox" name="privacy" required /><span>Consenso Privacy*</span></label>
    <p class="field-err" id="e-privacy" hidden></p>
    <label class="check"><input type="checkbox" name="marketing" /><span>Consenso marketing</span></label>
    <label class="check"><input type="checkbox" name="terzi" /><span>Consenso a terzi</span></label>
  </div>
  <div class="cform-actions">
    <button type="submit" class="btn btn-primary"><span data-label>Invia la richiesta</span><Icon name="arrow" /></button>
    <p class="cform-status" role="status" aria-live="polite" data-status></p>
  </div>
</form>
<script>
  import { initContactForm } from '../motion/contact-form';
  initContactForm();
</script>
```

<a id="f14"></a>
### 14. `src/components/EventList.astro`

28 righe

```astro
---
// Eventi reali (sito attuale). Futuri: data, modalità, argomento, iscrizione. Conclusi: archivio compatto.
import Icon from './Icon.astro';
interface Props { items: any[]; when: 'future' | 'past'; limit?: number }
const { items, when, limit } = Astro.props;
const today = new Date().toISOString().slice(0, 10);
const list = items.filter((e) => e.date && (when === 'future' ? e.date >= today : e.date < today))
  .sort((a, b) => (when === 'future' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))).slice(0, limit ?? 99);
const day = (d: string) => new Date(d).toLocaleDateString('it-IT', { day: '2-digit' });
const mon = (d: string) => new Date(d).toLocaleDateString('it-IT', { month: 'short', year: 'numeric' });
---
{list.length ? (
  <ul class:list={['events', `events-${when}`]} role="list" data-reveal="stagger">
    {list.map((e) => (
      <li class="event">
        <time class="event-date tnum" datetime={e.date}><span class="event-day">{day(e.date)}</span><span class="event-mon">{mon(e.date)}</span></time>
        <div class="event-body">
          <h3 class="event-title">{e.title}</h3>
          <p class="event-meta t-small">{[e.mode, e.location].filter(Boolean).join(' · ')}</p>
        </div>
        <a class="btn btn-link event-link" href={e.url} target="_blank" rel="noopener"><span>{when === 'future' ? 'Scheda e iscrizione' : 'Scheda evento'}</span><Icon name="external" /></a>
      </li>
    ))}
  </ul>
) : (
  <p class="empty">{when === 'future' ? 'Non ci sono eventi in programma in questo momento.' : 'Nessun appuntamento in archivio.'}</p>
)}
```

<a id="f15"></a>
### 15. `src/components/Flow.astro`

42 righe

```astro
---
// Rende una sequenza di blocchi "di testo" (paragrafi, elenchi, H3 interni, bottoni) senza card.
// Elenchi: con descrizione → righe definite; brevi → elenco a nodi su più colonne.
import Button from './Button.astro';
import type { Block } from '../lib/content';
interface Props { blocks: Block[]; context?: string; lead?: boolean; buttonsAs?: 'row' | 'links'; headingLevel?: 'h3' | 'h4' }
const { blocks, context, lead = false, buttonsAs = 'row', headingLevel = 'h3' } = Astro.props;
const buttons = blocks.filter((b) => b.type === 'button') as any[];
const rest = blocks.filter((b) => b.type !== 'button' && b.type !== 'component');
const H = headingLevel;
let firstP = true;
---
<div class="flow prose">
  {rest.map((b: any) => {
    if (b.type === 'p') { const isLead = lead && firstP; firstP = false; return <p class:list={{ 't-lead': isLead }}>{b.text}</p>; }
    if (b.type === 'h3') return <H class="t-h3 flow-h">{b.text}</H>;
    if (b.type === 'list') {
      const rich = b.items.some((i: any) => i.desc?.length);
      const short = !rich && b.items.every((i: any) => i.text.length < 70);
      return rich ? (
        <dl class="def-list">
          {b.items.map((i: any) => (<div class="def-row"><dt>{i.text}</dt><dd>{(i.desc ?? []).map((d: string, k: number) => <p class:list={{ 'def-sub': k === 0 && i.desc.length > 1 && d.length < 60 }}>{d}</p>)}</dd></div>))}
        </dl>
      ) : (
        <ul class:list={['node-list', { 'node-list-cols': short && b.items.length > 4 }]} role="list">
          {b.items.map((i: any) => (<li>{i.text}</li>))}
        </ul>
      );
    }
    return null;
  })}
  {buttons.length > 0 && (buttonsAs === 'links' || buttons.length > 2 ? (
    <ul class="link-list" role="list">
      {buttons.map((b) => (<li><Button href={b.href} label={b.text} linkType={b.linkType} context={context} variant="link" /></li>))}
    </ul>
  ) : (
    <div class="btn-row flow-btns">
      {buttons.map((b, k) => (<Button href={b.href} label={b.text} linkType={b.linkType} context={context} variant={b.linkType === 'contact' ? 'primary' : 'secondary'} />))}
    </div>
  ))}
</div>
```

<a id="f16"></a>
### 16. `src/components/Footer.astro`

42 righe

```astro
---
// Footer: contatti dalla pagina Contatti del PDF (p100) e alberatura completa.
import { navigation, asset } from '../lib/content';
import Icon from './Icon.astro';
const nav = navigation();
const logo = asset('brand.logoWhite') ?? asset('brand.logo') ?? { src: '/assets/brand/one-team-logo.png' };
const isWhite = !!asset('brand.logoWhite');
const year = new Date().getFullYear();
---
<footer class="site-footer surface-dark surface-deep" aria-labelledby="footer-title">
  <h2 id="footer-title" class="sr-only">Informazioni su One Team</h2>
  <div class="container footer-top">
    <div class="footer-id">
      <a href="/" class="footer-logo" aria-label="One Team — Home"><img src={logo.src} alt="One Team" width="170" height="48" class:list={{ 'logo-invert': !isWhite }} loading="lazy" /></a>
      <address class="footer-address">
        <strong>One Team S.p.A.</strong><br />
        Via Winckelmann, 1<br />20146 Milano<br />
        <a href="tel:+390247719331" class="tnum">Tel. 02 47719331</a><br />
        <a href="mailto:oneteam@oneteam.it">oneteam@oneteam.it</a>
      </address>
      <div class="footer-ctas">
        <a class="btn btn-on-dark" href="/contatti"><span>Contatti</span><Icon name="arrow" /></a>
        <a class="footer-textlink" href="/one-team/sedi">Sedi e One Team Point<Icon name="arrow" size={16} /></a>
      </div>
    </div>
    <nav class="footer-nav" aria-label="Mappa del sito">
      {nav.map((g) => (
        <div class="footer-col">
          <h3 class="footer-col-head"><a href={g.href}>{g.label}</a></h3>
          <ul role="list">
            {g.children.map((c) => (<li><a href={c.href}>{c.label}</a></li>))}
          </ul>
        </div>
      ))}
    </nav>
  </div>
  <div class="container footer-bottom">
    <p>© {year} One Team S.p.A.</p>
    <p class="footer-note">Ambiente di revisione LU3G — non indicizzato.</p>
  </div>
</footer>
```

<a id="f17"></a>
### 17. `src/components/Header.astro`

135 righe

```astro
---
// Header compatto con mega menu. Servizi: due pannelli (macroaree a sinistra, servizi a destra).
// Funziona con mouse (hover intent), tastiera (frecce, Esc, Tab), touch (tap) e su mobile (drawer a livelli).
import { navigation, asset } from '../lib/content';
import Icon from './Icon.astro';
interface Props { current: string; overHero?: boolean }
const { current, overHero = false } = Astro.props;
const nav = navigation();
const logo = asset('brand.logo') ?? { src: '/assets/brand/one-team-logo.png', alt: 'One Team', width: 600, height: 170 };
const isIn = (href: string) => current === href || current.startsWith(href + '/') || (href === '/one-team/chi-siamo' && current.startsWith('/one-team'));
const servizi = nav[0];
---
<header class:list={['site-header', { 'over-hero': overHero }]} data-header>
  <div class="hdr-bar container">
    <a class="hdr-logo" href="/" aria-label="One Team — Home">
      <img src={logo.src} alt="One Team" width="150" height="42" decoding="async" fetchpriority="high" />
    </a>

    <nav class="hdr-nav" aria-label="Menu principale">
      <ul role="list" class="hdr-menu">
        {nav.map((g, gi) => (
          <li class="hdr-item">
            <button class:list={['hdr-trigger', { 'is-current': isIn(g.href) }]} type="button" aria-expanded="false" aria-controls={`mega-${gi}`} data-trigger={gi}>
              {g.label}<Icon name="chevron" size={14} />
            </button>
          </li>
        ))}
      </ul>
    </nav>

    <div class="hdr-actions">
      <button class="hdr-search" type="button" data-search-open aria-label="Cerca nel sito" aria-haspopup="dialog">
        <Icon name="search" size={20} /><span class="hdr-search-label">Cerca</span><kbd class="hdr-kbd" aria-hidden="true">/</kbd>
      </button>
      <a class="btn btn-primary btn-compact hdr-cta" href="/contatti">Contatti</a>
      <button class="hdr-burger" type="button" aria-expanded="false" aria-controls="mobile-nav" data-burger aria-label="Apri il menu">
        <Icon name="menu" size={24} />
      </button>
    </div>
  </div>

  <!-- Pannelli mega menu (desktop) -->
  <div class="mega-wrap" data-mega-wrap>
    {nav.map((g, gi) => (
      <div class="mega" id={`mega-${gi}`} data-panel={gi} hidden>
        <div class="container mega-inner">
          {gi === 0 ? (
            <div class="mega-services" data-services>
              <ul role="list" class="mega-areas" aria-label="Macroaree dei servizi">
                {servizi.children.map((m, mi) => (
                  <li>
                    <a href={m.href} class="mega-area" data-area={mi} aria-current={isIn(m.href) ? 'page' : undefined}>
                      <span>{m.label}</span><Icon name="arrow" size={16} />
                    </a>
                  </li>
                ))}
                <li class="mega-areas-all"><a href="/servizi" class="mega-link-strong">Tutti i servizi<Icon name="arrow" size={16} /></a></li>
              </ul>
              <div class="mega-detail">
                {servizi.children.map((m, mi) => (
                  <div class="mega-sub" data-sub={mi} hidden={mi !== 0}>
                    <a class="mega-sub-head" href={m.href}>{m.label}<Icon name="arrow" size={18} /></a>
                    <ul role="list" class="mega-sub-list" data-count={m.children?.length}>
                      {m.children?.map((c) => (<li><a href={c.href} aria-current={current === c.href ? 'page' : undefined}>{c.label}</a></li>))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div class="mega-cols" data-cols={g.children.filter((c) => c.children?.length).length ? 'grouped' : 'flat'}>
              <a class="mega-hub" href={g.href}><span>{g.label}</span><Icon name="arrow" size={18} /></a>
              <div class="mega-groups">
                {g.children.some((c) => c.children?.length) ? (
                  <>
                    {g.children.filter((c) => c.children?.length).map((c) => (
                      <div class="mega-group">
                        <a class="mega-group-head" href={c.href}>{c.label}</a>
                        <ul role="list" class="mega-list mega-list-2">{c.children!.map((k) => (<li><a href={k.href} aria-current={current === k.href ? 'page' : undefined}>{k.label}</a></li>))}</ul>
                      </div>
                    ))}
                    <div class="mega-group">
                      <ul role="list" class="mega-list mega-list-strong">{g.children.filter((c) => !c.children?.length).map((k) => (<li><a href={k.href} aria-current={current === k.href ? 'page' : undefined}>{k.label}</a></li>))}</ul>
                    </div>
                  </>
                ) : (
                  <ul role="list" class="mega-list mega-list-strong mega-list-grid">{g.children.map((k) => (<li><a href={k.href} aria-current={current === k.href ? 'page' : undefined}>{k.label}<Icon name="arrow" size={16} /></a></li>))}</ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    ))}
  </div>

  <!-- Navigazione mobile: drawer a livelli -->
  <div class="mnav" id="mobile-nav" data-mnav hidden>
    <div class="mnav-level" data-level="root">
      <ul role="list" class="mnav-list">
        {nav.map((g, gi) => (
          <li><button type="button" class="mnav-row" data-open-level={`l-${gi}`}>{g.label}<Icon name="arrow" size={18} /></button></li>
        ))}
        <li><a class="mnav-row" href="/contatti">Contatti<Icon name="arrow" size={18} /></a></li>
      </ul>
      <button class="mnav-search" type="button" data-search-open><Icon name="search" size={20} />Cerca nel sito</button>
    </div>
    {nav.map((g, gi) => (
      <div class="mnav-level" data-level={`l-${gi}`} hidden>
        <button type="button" class="mnav-back" data-back="root"><Icon name="back" size={18} />Menu</button>
        <a class="mnav-title" href={g.href}>{g.label}<Icon name="arrow" size={20} /></a>
        <ul role="list" class="mnav-list">
          {g.children.map((c, ci) => (
            <li>{c.children?.length ? (
              <button type="button" class="mnav-row" data-open-level={`l-${gi}-${ci}`}>{c.label}<Icon name="arrow" size={18} /></button>
            ) : (<a class="mnav-row" href={c.href}>{c.label}</a>)}</li>
          ))}
        </ul>
      </div>
    ))}
    {nav.map((g, gi) => g.children.map((c, ci) => c.children?.length ? (
      <div class="mnav-level" data-level={`l-${gi}-${ci}`} hidden>
        <button type="button" class="mnav-back" data-back={`l-${gi}`}><Icon name="back" size={18} />{g.label}</button>
        <a class="mnav-title" href={c.href}>{c.label}<Icon name="arrow" size={20} /></a>
        <ul role="list" class="mnav-list">{c.children.map((k) => (<li><a class="mnav-row" href={k.href}>{k.label}</a></li>))}</ul>
      </div>
    ) : null))}
  </div>
</header>

<script>
  import { initHeader } from '../motion/header';
  initHeader();
</script>
```

<a id="f18"></a>
### 18. `src/components/Icon.astro`

19 righe

```astro
---
// Icone disegnate a mano, tratto 1.5 coerente. La freccia termina con un nodo (dal simbolo del logo).
interface Props { name: 'arrow' | 'arrow-down' | 'search' | 'close' | 'menu' | 'chevron' | 'external' | 'pin' | 'phone' | 'mail' | 'back'; size?: number; class?: string }
const { name, size = 18, class: cls = '' } = Astro.props;
---
<svg class={`icon icon-${name} ${cls}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  {name === 'arrow' && (<><path d="M3 12h15" /><path d="M13 6.5 18.5 12 13 17.5" /><circle cx="3" cy="12" r="1.6" fill="currentColor" stroke="none" /></>)}
  {name === 'back' && (<><path d="M21 12H6" /><path d="M11 6.5 5.5 12 11 17.5" /></>)}
  {name === 'arrow-down' && (<><path d="M12 4v15" /><path d="M6.5 13.5 12 19l5.5-5.5" /></>)}
  {name === 'search' && (<><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>)}
  {name === 'close' && (<><path d="M5 5l14 14" /><path d="M19 5 5 19" /></>)}
  {name === 'menu' && (<><path d="M3 7h18" /><path d="M3 12h18" /><path d="M3 17h12" /></>)}
  {name === 'chevron' && (<path d="m7 10 5 5 5-5" />)}
  {name === 'external' && (<><path d="M14 4h6v6" /><path d="M20 4 10.5 13.5" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>)}
  {name === 'pin' && (<><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></>)}
  {name === 'phone' && (<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />)}
  {name === 'mail' && (<><rect x="3" y="5.5" width="18" height="13" rx="1" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>)}
</svg>
```

<a id="f19"></a>
### 19. `src/components/Img.astro`

18 righe

```astro
---
// Immagine con sorgente WebP quando disponibile accanto all'originale (generata da tools/ in fase di build degli asset).
import fs from 'node:fs';
import path from 'node:path';
interface Props { src: string; alt: string; width?: number; height?: number; class?: string; loading?: 'lazy' | 'eager'; sizes?: string; fetchpriority?: 'high' | 'low' | 'auto' }
const { src, alt, width, height, class: cls, loading = 'lazy', sizes, fetchpriority } = Astro.props;
const pub = (p: string) => path.join(process.cwd(), 'public', p);
const webp = src.replace(/\.(png|jpe?g)$/i, '.webp');
const hasWebp = webp !== src && fs.existsSync(pub(webp));
const exists = fs.existsSync(pub(src));
---
{exists && (
  <picture class={cls}>
    {hasWebp && <source type="image/webp" srcset={webp} />}
    <img src={src} alt={alt} width={width} height={height} loading={loading} decoding="async" sizes={sizes} fetchpriority={fetchpriority} />
  </picture>
)}
```

<a id="f20"></a>
### 20. `src/components/LocalNav.astro`

27 righe

```astro
---
// Navigazione locale orizzontale (non una sidebar): figli di una pagina o pagine sorelle.
import Icon from './Icon.astro';
import { byRoute, type Page } from '../lib/content';
interface Props { page: Page; current?: string; variant?: 'children' | 'siblings' }
const { page, current, variant = 'children' } = Astro.props;
const items = page.children.map((r) => byRoute[r]).filter(Boolean);
---
{variant === 'children' ? (
  <nav class="localnav" aria-label={`Pagine di ${page.navLabel}`}>
    <div class="container">
      <ul role="list" class="localnav-list">
        {items.map((p) => (<li><a href={p.route}>{p.title.split(' – ')[0]}</a></li>))}
      </ul>
    </div>
  </nav>
) : (
  <nav class="siblings surface-alt" aria-labelledby="siblings-h">
    <div class="container siblings-grid">
      <h2 id="siblings-h" class="siblings-head"><a href={page.route}>{page.navLabel}<Icon name="arrow" size={20} /></a></h2>
      <ul role="list" class="siblings-list">
        {items.map((p) => (<li><a href={p.route} aria-current={p.route === current ? 'page' : undefined}>{p.title.split(' – ')[0]}</a></li>))}
      </ul>
    </div>
  </nav>
)}
```

<a id="f21"></a>
### 21. `src/components/Needs.astro`

68 righe

```astro
---
// Voci per esigenza + configuratore. Senza JS: ogni esigenza è un collegamento al servizio principale.
// Con JS: percorso in 4 passi (processo, tecnologie, settore, obiettivo) → servizi suggeriti con motivazione.
import { NEEDS, TECHS, SECTORS, GOALS } from '../lib/configurator';
import { byRoute } from '../lib/content';
import Icon from './Icon.astro';
interface Props { compact?: boolean }
const { compact = false } = Astro.props;
const primary = (n: (typeof NEEDS)[number]) => Object.entries(n.services).sort((a, b) => b[1] - a[1])[0][0];
const titles = Object.fromEntries(Object.values(byRoute).map((p) => [p.route, p.title.split(' – ')[0]]));
const opts = {
  needs: NEEDS.map((n) => ({ id: n.id, label: n.label })), techs: TECHS.map((t) => ({ id: t.id, label: t.label })),
  sectors: SECTORS.map((s) => ({ id: s.id, label: s.label })), goals: GOALS.map((g) => ({ id: g.id, label: g.label })),
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
---
<div class:list={['cfg', { 'cfg-compact': compact }]} id="configuratore" data-cfg data-titles={JSON.stringify(titles)}>
  <ol class="cfg-steps" aria-label="Passaggi del configuratore" hidden data-cfg-steps>
    <li data-step-dot="0">Processo</li><li data-step-dot="1">Tecnologie</li><li data-step-dot="2">Settore</li><li data-step-dot="3">Obiettivo</li>
  </ol>

  <!-- Passo 1 (visibile anche senza JS come elenco di esigenze collegate) -->
  <fieldset class="cfg-step" data-step="0">
    <legend class="cfg-q">Il processo da migliorare</legend>
    <p class="cfg-hint t-small t-muted" data-js-only hidden>Puoi indicare più esigenze.</p>
    <ul class="cfg-options cfg-needs" role="list">
      {NEEDS.map((n) => (
        <li>
          <a class="cfg-need-link" href={primary(n)} data-nojs><span>{cap(n.label)}</span><Icon name="arrow" size={16} /></a>
          <label class="cfg-opt" hidden data-js-only><input type="checkbox" name="needs" value={n.id} /><span>{cap(n.label)}</span></label>
        </li>
      ))}
    </ul>
  </fieldset>
  <fieldset class="cfg-step" data-step="1" hidden>
    <legend class="cfg-q">Le tecnologie che utilizzi</legend>
    <ul class="cfg-options cfg-chips" role="list">{TECHS.map((t) => (<li><label class="cfg-chip"><input type="checkbox" name="techs" value={t.id} /><span>{t.label}</span></label></li>))}</ul>
  </fieldset>
  <fieldset class="cfg-step" data-step="2" hidden>
    <legend class="cfg-q">Il settore</legend>
    <ul class="cfg-options cfg-chips" role="list">{SECTORS.map((s) => (<li><label class="cfg-chip"><input type="radio" name="sector" value={s.id} /><span>{s.label}</span></label></li>))}</ul>
  </fieldset>
  <fieldset class="cfg-step" data-step="3" hidden>
    <legend class="cfg-q">L’obiettivo del progetto</legend>
    <ul class="cfg-options cfg-chips" role="list">{GOALS.map((g) => (<li><label class="cfg-chip"><input type="radio" name="goal" value={g.id} /><span>{g.label}</span></label></li>))}</ul>
  </fieldset>

  <div class="cfg-nav" hidden data-cfg-nav>
    <button type="button" class="btn btn-link" data-cfg-back hidden><Icon name="back" /><span>Indietro</span></button>
    <p class="cfg-count t-small t-muted" aria-live="polite" data-cfg-count></p>
    <button type="button" class="btn btn-primary" data-cfg-next><span>Avanti</span><Icon name="arrow" /></button>
  </div>

  <div class="cfg-result" data-cfg-result hidden tabindex="-1" aria-live="polite">
    <h3 class="t-h3 cfg-result-title">Aree di competenza più pertinenti</h3>
    <ol class="cfg-recs" role="list" data-cfg-recs></ol>
    <p class="cfg-sector" data-cfg-sector hidden></p>
    <div class="btn-row">
      <a class="btn btn-primary" href="/contatti?configuratore=1" data-cfg-contact><span>Parla con un esperto</span><Icon name="arrow" /></a>
      <button type="button" class="btn btn-secondary" data-cfg-restart><span>Ricomincia</span></button>
    </div>
  </div>
</div>
<script>
  import { initConfigurator } from '../motion/configurator';
  initConfigurator();
</script>
```

<a id="f22"></a>
### 22. `src/components/PageHero.astro`

39 righe

```astro
---
// Hero delle pagine interne: breadcrumb, H1 (PDF), introduzione, CTA e visual tematico.
import Breadcrumb from './Breadcrumb.astro';
import Flow from './Flow.astro';
import Button from './Button.astro';
import AreaGraphic from './AreaGraphic.astro';
import Img from './Img.astro';
import { areaOf, asset, type Page, type Block } from '../lib/content';
interface Props { page: Page; intro: Block[]; visual?: 'graphic' | 'logo' | 'image' | 'none'; logoKey?: string; imageKey?: string }
const { page, intro, logoKey, imageKey } = Astro.props;
const area = areaOf(page);
const paragraphs = intro.filter((b) => b.type !== 'button');
const buttons = intro.filter((b) => b.type === 'button') as any[];
const logo = logoKey ? asset(logoKey) : undefined;
const image = imageKey ? asset(imageKey) : undefined;
const visual = Astro.props.visual ?? (image ? 'image' : 'graphic');
const level = ['service-area', 'hub', 'industry', 'technology', 'product'].includes(page.template) ? 'expressive' : 'editorial';
---
<header class:list={['phero', `phero-${page.template}`, `phero-${visual}`]}>
  <div class="container phero-grid">
    <div class="phero-copy">
      <Breadcrumb page={page} />
      {logo && <img class="phero-logo" src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />}
      <h1 class="t-h1 phero-title">{page.h1}</h1>
      <div class="phero-intro"><Flow blocks={paragraphs} context={page.title} lead /></div>
      {buttons.length > 0 && (
        <div class="btn-row phero-ctas">
          {buttons.map((b, i) => (<Button href={b.href} label={b.text} linkType={b.linkType} context={page.title} variant={i === 0 ? 'primary' : 'secondary'} />))}
        </div>
      )}
    </div>
    <div class="phero-visual" aria-hidden={visual === 'graphic' ? undefined : 'false'}>
      {visual === 'graphic' && <AreaGraphic area={area} level={level} />}
      {visual === 'image' && image && <Img src={image.src} alt={image.alt} width={image.width} height={image.height} class="phero-img" loading="eager" fetchpriority="high" />}
      {visual === 'logo' && logo && <div class="phero-logo-plate"><img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} /></div>}
    </div>
  </div>
</header>
```

<a id="f23"></a>
### 23. `src/components/SearchOverlay.astro`

34 righe

```astro
---
// Ricerca globale: overlay modale con indice statico di tutte le 100 pagine (/search-index.json).
import Icon from './Icon.astro';
const suggestions = ['Scan to BIM', 'Digital Twin', 'WebGIS', 'CMMS', 'PDM', 'Cybersecurity', 'Certificazione BIM Manager', 'Utility Network'];
---
<div class="search" data-search hidden>
  <div class="search-backdrop" data-search-close></div>
  <div class="search-panel" role="dialog" aria-modal="true" aria-labelledby="search-title">
    <div class="container search-head">
      <h2 id="search-title" class="sr-only">Cerca nel sito One Team</h2>
      <label class="search-field">
        <Icon name="search" size={24} />
        <span class="sr-only">Cerca servizi, prodotti, industrie, tecnologie</span>
        <input type="search" data-search-input autocomplete="off" spellcheck="false" placeholder="Cerca un servizio, una tecnologia o un problema da risolvere" aria-controls="search-results" aria-describedby="search-status" />
      </label>
      <button type="button" class="search-close" data-search-close aria-label="Chiudi la ricerca"><Icon name="close" size={22} /></button>
    </div>
    <div class="container search-body">
      <p id="search-status" class="search-status t-small" aria-live="polite"></p>
      <div class="search-suggest" data-search-suggest>
        <p class="search-suggest-title t-small t-muted">Ricerche frequenti</p>
        <ul role="list" class="search-chips">
          {suggestions.map((s) => (<li><button type="button" class="chip" data-suggest={s}>{s}</button></li>))}
        </ul>
      </div>
      <div id="search-results" class="search-results" data-search-results></div>
    </div>
  </div>
</div>
<script>
  import { initSearch } from '../motion/search';
  initSearch();
</script>
```

<a id="f24"></a>
### 24. `src/components/Section.astro`

164 righe

```astro
---
// Sezione H2 generica: il layout dipende dalla forma del contenuto (lib/compose.ts).
import Flow from './Flow.astro';
import Button from './Button.astro';
import ComponentBlock from './ComponentBlock.astro';
import Icon from './Icon.astro';
import Img from './Img.astro';
import { shapeOf, surfaceFor, buttonsOf, nonButtons } from '../lib/compose';
import type { Section, Page } from '../lib/content';
interface Props { section: Section; page: Page; index: number; total: number; surface?: 'light' | 'alt' | 'dark' | 'ice' | 'deep'; figure?: { src: string; alt: string; width?: number; height?: number } }
const { section, page, index, total, figure } = Astro.props;
const shape = shapeOf(section);
const surface = Astro.props.surface ?? surfaceFor(page, index, total, shape);
const ctx = page.title;
const lead = section.blocks.filter((b) => b.type !== 'h3');
const firstH3 = section.blocks.findIndex((b) => b.type === 'h3');
const before = firstH3 >= 0 ? section.blocks.slice(0, firstH3) : section.blocks;
const titled = shape.groups.filter((g) => g.heading);
const flip = index % 2 === 1;
const components = section.blocks.filter((b) => b.type === 'component');
// Scheda CORDIS: URL standard costruito dal Grant Agreement indicato nel PDF
const cordisUrl = (p: Page) => { const l = p.blocks.find((b) => b.type === 'list') as any; const ga = l?.items.find((i: any) => /^Grant Agreement/.test(i.text))?.text.split(' · ')[1]?.trim(); return ga ? `https://cordis.europa.eu/project/id/${ga}` : null; };
const fact = (t: string) => { const [k, ...v] = t.split(' · '); return [k, v.join(' · ')]; };
---
<section class:list={['sec', `surface-${surface}`, `sec-${shape.layout}`, { 'sec-flip': flip }]} id={section.id} aria-labelledby={`${section.id}-h`}>
  <div class="container">
    {shape.layout === 'statement' && (
      <div class="grid-12 sec-statement-grid" data-reveal>
        <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
        <div class="sec-statement-body"><Flow blocks={lead} context={ctx} lead /></div>
      </div>
    )}

    {shape.layout === 'editorial' && figure && (
      <div class="grid-12 sec-figure-grid" data-reveal>
        <div class="sec-figure-copy">
          <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
          <Flow blocks={section.blocks} context={ctx} lead={shape.paragraphs > 1} />
        </div>
        <figure class="sec-figure"><Img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} /></figure>
      </div>
    )}

    {shape.layout === 'editorial' && !figure && (
      <div class="grid-12 sec-editorial-grid" data-reveal>
        <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
        <div class="sec-body"><Flow blocks={section.blocks} context={ctx} lead={shape.paragraphs > 1} /></div>
      </div>
    )}

    {shape.layout === 'list-feature' && (
      <div class="grid-12 sec-editorial-grid" data-reveal>
        <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
        <div class="sec-body sec-body-wide"><Flow blocks={section.blocks} context={ctx} /></div>
      </div>
    )}

    {(shape.layout === 'index' || shape.layout === 'steps') && (
      <>
        <div class="grid-12 sec-head" data-reveal>
          <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
          {nonButtons(before).length > 0 && <div class="sec-intro"><Flow blocks={before} context={ctx} /></div>}
        </div>
        <ol class:list={['rows', { 'rows-steps': shape.layout === 'steps' }]} role="list" data-reveal="stagger">
          {titled.map((g, k) => (
            <li class="row">
              {shape.layout === 'steps' && <span class="row-step tnum" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>}
              <h3 class="t-h3 row-title">{g.heading}</h3>
              <div class="row-body"><Flow blocks={nonButtons(g.blocks)} context={ctx} /></div>
              {buttonsOf(g.blocks).length > 0 && (
                <ul class="row-links" role="list">
                  {buttonsOf(g.blocks).map((b) => (<li><Button href={b.href} label={b.text} linkType={b.linkType} context={ctx} variant="link" /></li>))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </>
    )}

    {shape.layout === 'pairs' && (
      <>
        <div class="grid-12 sec-head" data-reveal>
          <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
          {before.length > 0 && <div class="sec-intro"><Flow blocks={before} context={ctx} /></div>}
        </div>
        <div class="pairs" data-reveal="stagger">
          {titled.map((g) => (
            <div class="pair">
              <h3 class="t-h3 pair-title">{g.heading}</h3>
              <Flow blocks={g.blocks} context={ctx} buttonsAs="links" />
            </div>
          ))}
        </div>
      </>
    )}

    {shape.layout === 'facts' && (
      <div class="grid-12 sec-facts-grid" data-reveal>
        <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
        <div class="sec-body">
          <dl class="data-table">
            {(section.blocks.find((b) => b.type === 'list') as any).items.map((i: any) => { const [k, v] = fact(i.text); return (<div class="data-row"><dt>{k}</dt><dd>{v}</dd></div>); })}
          </dl>
          <div class="btn-row flow-btns">
            {buttonsOf(section.blocks).map((b) => (<Button href={b.linkType === 'external' && b.text.includes('CORDIS') ? cordisUrl(page) : b.href} label={b.text} linkType={b.linkType === 'external' && !cordisUrl(page) ? 'document' : b.linkType} context={ctx} />))}
          </div>
        </div>
      </div>
    )}

    {shape.layout === 'locations' && (
      <>
        <div class="grid-12 sec-head" data-reveal>
          <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
          {before.length > 0 && <div class="sec-intro"><Flow blocks={before} context={ctx} /></div>}
        </div>
        <ul class="locations" role="list" data-reveal="stagger">
          {titled.map((g) => {
            const lines = g.blocks.filter((b) => b.type === 'p').map((b: any) => b.text);
            const isSentence = (l: string) => l.length > 40 && /\.$/.test(l);
            const addr = lines.filter((l) => !/^(Tel\.|E-mail)/.test(l) && !isSentence(l));
            const tel = lines.find((l) => l.startsWith('Tel.'));
            const mail = lines.find((l) => l.startsWith('E-mail'));
            const note = lines.find((l) => isSentence(l) && !l.startsWith('Tel.') && !l.startsWith('E-mail'));
            const isCta = !addr.length;
            if (isCta) return (<li class="location location-cta"><h3 class="t-h3">{g.heading}</h3><Flow blocks={g.blocks} context={ctx} /></li>);
            const mapQ = encodeURIComponent(addr.filter((l) => !/S\.p\.A\./.test(l)).join(', '));
            return (
              <li class="location">
                <h3 class="t-h3 location-title">{g.heading}</h3>
                <address>{addr.map((l) => <span>{l}</span>)}</address>
                {tel && <a class="location-tel tnum" href={`tel:+39${tel.replace(/\D/g, '')}`}><Icon name="phone" size={16} />{tel}</a>}
                {mail && <a class="location-tel" href={`mailto:${mail.replace(/^E-mail:\s*/, '')}`}><Icon name="mail" size={16} />{mail}</a>}
                {note && <p class="t-small t-muted location-note">{note}</p>}
                {buttonsOf(g.blocks).map((b) => (<Button href={`https://www.google.com/maps/search/?api=1&query=${mapQ}`} label={b.text} linkType="external" variant="link" />))}
              </li>
            );
          })}
        </ul>
      </>
    )}

    {shape.layout === 'links' && (
      <div class="grid-12 sec-editorial-grid" data-reveal>
        <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
        <div class="sec-body"><Flow blocks={section.blocks} context={ctx} buttonsAs="links" /></div>
      </div>
    )}

    {shape.layout === 'component' && (
      <div class="grid-12 sec-head" data-reveal>
        <h2 id={`${section.id}-h`} class="t-h2 sec-title">{section.heading}</h2>
      </div>
    )}

    {components.map((c: any) => (<ComponentBlock text={c.text} page={page} />))}
    {shape.layout === 'component' && buttonsOf(section.blocks).length > 0 && (
      <div class="btn-row flow-btns">{buttonsOf(section.blocks).map((b) => (<Button href={b.href} label={b.text} linkType={b.linkType} context={ctx} />))}</div>
    )}
  </div>
</section>

```

<a id="f25"></a>
### 25. `src/components/SiDiagram.astro`

55 righe

```astro
---
// Motion graphic interattiva "Connected Intelligence" (brief §16): piattaforme collegate da un nodo di integrazione.
// Concettuale: non rappresenta l'architettura di un progetto specifico. Selezionando una piattaforma si
// accendono i suoi flussi. Nodi = bottoni reali (tastiera, touch); lo stato è annunciato a voce.
const NODES = [
  { id: 'bim', l: 'BIM', x: 16, y: 26 }, { id: 'gis', l: 'GIS', x: 9, y: 58 }, { id: 'iot', l: 'IoT', x: 21, y: 86 },
  { id: 'cmms', l: 'CMMS', x: 42, y: 92 }, { id: 'eam', l: 'EAM', x: 63, y: 90 }, { id: 'erp', l: 'ERP', x: 85, y: 82 },
  { id: 'data', l: 'Data platform', x: 91, y: 52 }, { id: 'apps', l: 'Applicazioni Enterprise', x: 82, y: 20 },
  { id: 'ai', l: 'AI', x: 60, y: 8 }, { id: 'twin', l: 'Digital Twin', x: 37, y: 9 },
];
const HUB = { x: 50, y: 50 };
const LINKS: [string, string][] = [['bim', 'gis'], ['bim', 'twin'], ['iot', 'twin'], ['iot', 'cmms'], ['cmms', 'eam'], ['eam', 'erp'], ['erp', 'data'], ['data', 'ai'], ['ai', 'apps'], ['apps', 'erp'], ['gis', 'eam'], ['twin', 'data']];
const W = 1000, H = 560;
const px = (n: { x: number; y: number }) => [(n.x / 100) * W, (n.y / 100) * H];
const curve = (a: number[], b: number[], bend = 0.18) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; const dx = b[0] - a[0], dy = b[1] - a[1]; return `M${a[0]} ${a[1]} Q${mx - dy * bend} ${my + dx * bend} ${b[0]} ${b[1]}`; };
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
---
<div class="sid" data-si-diagram>
  <svg class="sid-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
    <defs>
      <pattern id="sid-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" stroke-width=".5" opacity=".16" /></pattern>
    </defs>
    <rect width={W} height={H} fill="url(#sid-grid)" />
    <ellipse cx={W / 2} cy={H / 2} rx={W * 0.42} ry={H * 0.42} fill="none" stroke="currentColor" opacity=".12" stroke-dasharray="2 6" />
    <ellipse cx={W / 2} cy={H / 2} rx={W * 0.22} ry={H * 0.22} fill="none" stroke="currentColor" opacity=".1" />
    {NODES.map((n) => (
      <g class="sid-edge sid-edge-hub" data-a={n.id} data-b="hub">
        <path d={curve(px(n), px(HUB), 0.08)} class="sid-base" />
        <path d={curve(px(n), px(HUB), 0.08)} class="sid-flow" pathLength="100" />
      </g>
    ))}
    {LINKS.map(([a, b]) => (
      <g class="sid-edge" data-a={a} data-b={b}>
        <path d={curve(px(byId[a]), px(byId[b]))} class="sid-base" />
        <path d={curve(px(byId[a]), px(byId[b]))} class="sid-flow" pathLength="100" />
      </g>
    ))}
    {NODES.map((n) => (<g class="sid-dot" data-id={n.id}><circle cx={px(n)[0]} cy={px(n)[1]} r="16" class="sid-halo" /><circle cx={px(n)[0]} cy={px(n)[1]} r="5.5" class="sid-core" /></g>))}
    <g class="sid-hub"><circle cx={W / 2} cy={H / 2} r="58" class="sid-hub-ring" /><circle cx={W / 2} cy={H / 2} r="36" class="sid-hub-ring2" /><circle cx={W / 2} cy={H / 2} r="9" class="sid-hub-core" /></g>
  </svg>
  <span class="sid-hub-label" style={`left:${HUB.x}%;top:${HUB.y}%`}>System Integration</span>
  <ul role="list" class="sid-nodes" aria-label="Piattaforme integrate">
    {NODES.map((n) => (
      <li style={`left:${n.x}%;top:${n.y}%`}>
        <button type="button" class="sid-node" data-node={n.id} aria-pressed="false">{n.l}</button>
      </li>
    ))}
  </ul>
  <p class="sid-status t-small" aria-live="polite" data-si-status></p>
</div>
<script>
  import { initSiDiagram } from '../motion/si-diagram';
  initSiDiagram();
</script>
```

<a id="f26"></a>
### 26. `src/layouts/Base.astro`

78 righe

```astro
---
// Layout comune: metadati SEO, dati strutturati, header, footer, ricerca.
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import '../styles/sections.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import SearchOverlay from '../components/SearchOverlay.astro';
import { breadcrumb, asset, type Page } from '../lib/content';

interface Props { page?: Page; title?: string; description?: string; route?: string; overHero?: boolean; jsonld?: Record<string, unknown>[]; noindex?: boolean; bodyClass?: string }
const { page, overHero = false, jsonld = [], bodyClass = '' } = Astro.props;
const title = Astro.props.title ?? page?.seo.title ?? 'One Team';
const description = Astro.props.description ?? page?.seo.description ?? '';
const route = Astro.props.route ?? page?.route ?? '/';
const site = Astro.site!.origin;
const canonical = site + (route === '/' ? '/' : route);
// Ambiente di revisione: non indicizzabile finché LU3G e One Team non approvano la pubblicazione.
const STAGING = import.meta.env.PUBLIC_STAGING !== 'false';
const noindex = STAGING || Astro.props.noindex;
const logo = asset('brand.logo');
const ogImage = asset('brand.og') ?? logo;

const org = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': `${site}/#organization`,
  name: 'One Team S.p.A.', url: site + '/', ...(logo ? { logo: site + logo.src } : {}),
  email: 'oneteam@oneteam.it', telephone: '+39 02 47719331',
  address: { '@type': 'PostalAddress', streetAddress: 'Via Winckelmann, 1', postalCode: '20146', addressLocality: 'Milano', addressRegion: 'MI', addressCountry: 'IT' },
};
const website = {
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site}/#website`, url: site + '/', name: 'One Team', inLanguage: 'it-IT', publisher: { '@id': `${site}/#organization` },
  potentialAction: { '@type': 'SearchAction', target: `${site}/?cerca={search_term_string}`, 'query-input': 'required name=search_term_string' },
};
const crumbs = page && page.route !== '/' ? {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: breadcrumb(page).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: site + (c.href === '/' ? '/' : c.href) })),
} : null;
const structured = [route === '/' ? org : null, route === '/' ? website : null, crumbs, ...jsonld].filter(Boolean);
---
<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}</title>
  {description && <meta name="description" content={description} />}
  <link rel="canonical" href={canonical} />
  {noindex && <meta name="robots" content="noindex, nofollow" />}
  <meta name="theme-color" content="#041e42" />
  <link rel="icon" href={asset('brand.favicon32')?.src ?? '/favicon.png'} sizes="32x32" />
  <link rel="preload" href="/fonts/mona-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="it_IT" />
  <meta property="og:site_name" content="One Team" />
  <meta property="og:title" content={title} />
  {description && <meta property="og:description" content={description} />}
  <meta property="og:url" content={canonical} />
  {ogImage && <meta property="og:image" content={site + ogImage.src} />}
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="sitemap" href="/sitemap.xml" />
  {structured.map((s) => <script type="application/ld+json" set:html={JSON.stringify(s)} />)}
</head>
<body class={bodyClass}>
  <a class="skip-link" href="#contenuto">Vai al contenuto</a>
  <Header current={route} overHero={overHero} />
  <main id="contenuto" tabindex="-1">
    <slot />
  </main>
  <Footer />
  <SearchOverlay />
  <script>
    import { initReveal } from '../motion/reveal';
    initReveal();
  </script>
</body>
</html>
```

<a id="f27"></a>
### 27. `src/lib/compose.ts`

55 righe

```ts
// Compositore: analizza la forma di una sezione e sceglie il layout. Regole esplicite e documentate in DESIGN.md.
import { groupByH3, type Block, type Section, type Page } from './content';

export type Layout = 'statement' | 'editorial' | 'index' | 'pairs' | 'steps' | 'facts' | 'locations' | 'links' | 'list-feature' | 'component';
export type Shape = {
  layout: Layout;
  groups: ReturnType<typeof groupByH3>;
  paragraphs: number;
  chars: number;
};

const STEP_HINT = /\b(come avviene|come funziona|fasi|percorso|processo|metodo|dalla .* alla|dal .* al|passaggi|come lavoriamo|step)\b/i;

export function shapeOf(sec: Section): Shape {
  const groups = groupByH3(sec.blocks);
  const titled = groups.filter((g) => g.heading);
  const ps = sec.blocks.filter((b) => b.type === 'p') as { text: string }[];
  const lists = sec.blocks.filter((b) => b.type === 'list') as { items: { text: string; desc?: string[] }[] }[];
  const comps = sec.blocks.filter((b) => b.type === 'component');
  const btns = sec.blocks.filter((b) => b.type === 'button');
  const chars = ps.reduce((n, p) => n + p.text.length, 0);
  let layout: Layout = 'editorial';
  const isAddress = titled.length >= 2 && titled.every((g) => g.blocks.some((b) => b.type === 'p' && /^(Tel\.|Via |Viale |Piazza |Corso )/.test((b as any).text)));
  if (comps.length && !ps.length && !titled.length) layout = 'component';
  else if (isAddress) layout = 'locations';
  else if (lists.length && lists[0].items.length && lists[0].items.every((i) => / · /.test(i.text))) layout = 'facts';
  else if (titled.length >= 3 && STEP_HINT.test(sec.heading ?? '')) layout = 'steps';
  else if (titled.length >= 3) layout = 'index';
  else if (titled.length === 2) layout = 'pairs';
  else if (!ps.length && !lists.length && btns.length) layout = 'links';
  else if (lists.length && lists.some((l) => l.items.some((i) => i.desc?.length))) layout = 'list-feature';
  else if (ps.length === 1 && chars < 260 && !lists.length) layout = 'statement';
  return { layout, groups, paragraphs: ps.length, chars };
}

/** Superfici alternate per dare ritmo alla pagina senza sequenze monotone */
export function surfaceFor(p: Page, i: number, n: number, shape: Shape): 'light' | 'alt' | 'dark' | 'ice' {
  const darkAt = n >= 4 ? Math.floor(n / 2) : -1;
  const richTemplates = ['service-area', 'industry', 'product', 'technology', 'eu-project', 'hub', 'institutional'];
  if (i === darkAt && richTemplates.includes(p.template) && shape.layout !== 'locations' && shape.layout !== 'component') return 'dark';
  if (shape.layout === 'index' || shape.layout === 'steps' || shape.layout === 'facts') return i % 2 ? 'alt' : 'light';
  if (shape.layout === 'list-feature' && i % 2 === 0) return 'ice';
  return 'light';
}

/** Estrae i nomi delle industrie da un blocco componente "Industrie correlate secondo le matrici. A, B." */
export function namesFromComponent(text: string): string[] {
  const tail = text.split(/matrici\.\s*/)[1] ?? '';
  return tail.replace(/\.$/, '').split(/,\s*|\s+e\s+(?=Industria)/).map((s) => s.trim()).filter(Boolean);
}

/** Pulsanti finali di un gruppo/sezione */
export const buttonsOf = (blocks: Block[]) => blocks.filter((b) => b.type === 'button') as Extract<Block, { type: 'button' }>[];
export const nonButtons = (blocks: Block[]) => blocks.filter((b) => b.type !== 'button');
```

<a id="f28"></a>
### 28. `src/lib/configurator.ts`

75 righe

```ts
// Configuratore delle esigenze — LOGICA (separata dalla presentazione).
// Tutte le voci provengono dal PDF; le associazioni sono una tabella esplicita, verificabile e modificabile qui.
// Nessuna "intelligenza artificiale": punteggi deterministici sommati dalle risposte.

// Passo 1 — "Parti dal problema che vuoi risolvere" (pagina Servizi, PDF p. 12)
export const NEEDS = [
  { id: 'connect', label: 'collegare applicazioni che oggi non comunicano tra loro', services: { '/servizi/system-integration-sviluppo': 5, '/servizi/asset-management/consulenza-e-integrazione-dei-sistemi': 3, '/servizi/gis/analisi-dei-processi-e-dei-sistemi-gis': 2 } },
  { id: 'centralize', label: 'centralizzare dati e documentazione tecnica', services: { '/servizi/asset-management/gestione-della-documentazione-tecnica': 5, '/servizi/manufacturing/implementazione-pdm': 4, '/servizi/bim/bim-management-e-cde': 3, '/servizi/bim/bim-document-management': 2 } },
  { id: 'design', label: 'digitalizzare progettazione infrastrutturale, edile e meccanica', services: { '/servizi/bim/modellazione-bim-per-edifici-e-infrastrutture': 4, '/servizi/bim/bim-implementation': 3, '/servizi/manufacturing/formazione-e-assistenza-cad': 4, '/servizi/formazione/formazione-autodesk-per-il-building-e-le-infrastrutture': 2, '/servizi/formazione/formazione-autodesk-per-la-progettazione-meccanica-e-la-produzione': 2 } },
  { id: 'bim', label: 'introdurre o evolvere processi BIM', services: { '/servizi/bim/bim-implementation': 5, '/servizi/bim/project-coaching-e-training-on-the-job-bim': 4, '/servizi/bim/bim-management-e-cde': 3, '/servizi/formazione/formazione-per-il-bim-management': 2, '/servizi/certificazioni/certificazioni-bim': 1 } },
  { id: 'territory', label: 'gestire territorio, reti e asset geografici', services: { '/servizi/gis': 4, '/servizi/gis/webgis-e-geoportali': 4, '/servizi/gis/gis-per-utilities-sinfi-e-utility-network': 4, '/servizi/gis/progettazione-di-banche-dati-gis': 3, '/servizi/formazione/formazione-esri-per-il-gis': 1 } },
  { id: 'maintenance', label: 'organizzare manutenzione e gestione degli asset', services: { '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': 5, '/servizi/asset-management': 3, '/servizi/asset-management/consulenza-e-integrazione-dei-sistemi': 2 } },
  { id: 'apps', label: 'sviluppare applicazioni personalizzate', services: { '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': 5, '/servizi/gis/sviluppo-di-soluzioni-gis-personalizzate': 3, '/servizi/bim/automation-engineering-per-il-bim': 3 } },
  { id: 'twin', label: 'costruire Digital Twin', services: { '/servizi/system-integration-sviluppo/digital-twin': 6, '/servizi/system-integration-sviluppo': 2 } },
  { id: 'ai', label: 'integrare Intelligenza Artificiale e dati aziendali', services: { '/servizi/system-integration-sviluppo/ai-e-mcp-server': 6, '/servizi/system-integration-sviluppo': 2 } },
  { id: 'protect', label: 'proteggere infrastrutture e informazioni', services: { '/servizi/soluzioni-it/cybersecurity': 5, '/servizi/soluzioni-it/protezione-del-dato': 4, '/servizi/soluzioni-it/sicurezza-perimetrale': 3, '/servizi/soluzioni-it/assistenza-it': 1 } },
  { id: 'skills', label: 'sviluppare le competenze dei team', services: { '/servizi/formazione': 5, '/servizi/certificazioni': 3 } },
] as const;

// Passo 2 — tecnologie in uso (elenco della pagina Servizi: "BIM, GIS, ERP, EAM, CMMS, PDM, PLM, documentali, IoT e piattaforme enterprise")
export const TECHS = [
  { id: 'bim', label: 'BIM', services: { '/servizi/bim': 2, '/servizi/bim/integrazione-bim-gis': 1 } },
  { id: 'gis', label: 'GIS', services: { '/servizi/gis': 2, '/servizi/bim/integrazione-bim-gis': 1 } },
  { id: 'erp', label: 'ERP', services: { '/servizi/system-integration-sviluppo': 2, '/prodotti/one-team/bomer': 2 } },
  { id: 'eam', label: 'EAM', services: { '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': 2 } },
  { id: 'cmms', label: 'CMMS', services: { '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': 2 } },
  { id: 'pdm', label: 'PDM', services: { '/servizi/manufacturing/implementazione-pdm': 2, '/prodotti/one-team/vault-catalog': 1 } },
  { id: 'plm', label: 'PLM', services: { '/servizi/manufacturing/implementazione-plm': 3 } },
  { id: 'doc', label: 'Sistemi documentali', services: { '/servizi/asset-management/gestione-della-documentazione-tecnica': 2, '/prodotti/one-team/transmittal': 1 } },
  { id: 'iot', label: 'IoT', services: { '/servizi/system-integration-sviluppo/digital-twin': 2 } },
  { id: 'enterprise', label: 'Piattaforme enterprise', services: { '/servizi/system-integration-sviluppo': 2, '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': 1 } },
] as const;

// Passo 3 — settore (industrie del PDF)
export const SECTORS = [
  { id: 'aec', label: 'Architettura e Costruzioni', route: '/industrie/architettura-e-costruzioni', boost: ['/servizi/bim'] },
  { id: 'infra', label: 'Infrastrutture', route: '/industrie/infrastrutture', boost: ['/servizi/bim', '/servizi/gis'] },
  { id: 'territory', label: 'Territorio e Ambiente', route: '/industrie/territorio-e-ambiente', boost: ['/servizi/gis'] },
  { id: 'mfg', label: 'Industria Manifatturiera', route: '/industrie/industria-manifatturiera', boost: ['/servizi/manufacturing'] },
  { id: 'chem', label: 'Industria Chimica e Farmaceutica', route: '/industrie/industria-chimica-e-farmaceutica', boost: ['/servizi/manufacturing', '/servizi/asset-management'] },
  { id: 'rnd', label: 'Ricerca e Sviluppo', route: '/industrie/ricerca-e-sviluppo', boost: ['/servizi/system-integration-sviluppo'] },
] as const;

// Passo 4 — obiettivo / tipo di supporto (dalla Home: "Dalla consulenza all'implementazione, dalla formazione allo sviluppo software")
export const GOALS = [
  { id: 'consulting', label: 'Consulenza', match: (r: string) => /consulenza|analisi|implementation|management/.test(r), weight: 1.5 },
  { id: 'implementation', label: 'Implementazione', match: (r: string) => /implementazione|implementation|integrazione|gestione/.test(r), weight: 1.5 },
  { id: 'training', label: 'Formazione', match: (r: string) => r.startsWith('/servizi/formazione') || /coaching|formazione/.test(r), weight: 3 },
  { id: 'software', label: 'Sviluppo software', match: (r: string) => /applicazioni|sviluppo|automation|digital-twin|ai-e-mcp|\/prodotti\//.test(r), weight: 2.5 },
  { id: 'certification', label: 'Certificazione', match: (r: string) => r.startsWith('/servizi/certificazioni'), weight: 3 },
] as const;

export type Answers = { needs: string[]; techs: string[]; sector: string | null; goal: string | null };
export type Rec = { route: string; score: number; reasons: string[] };

export function recommend(a: Answers, titleOf: (r: string) => string | undefined, max = 4): { items: Rec[]; sector?: { label: string; route: string } } {
  const score = new Map<string, Rec>();
  const add = (route: string, pts: number, reason: string) => {
    if (!titleOf(route)) return; // solo servizi realmente presenti nel sito
    const r = score.get(route) ?? { route, score: 0, reasons: [] };
    r.score += pts; if (!r.reasons.includes(reason)) r.reasons.push(reason);
    score.set(route, r);
  };
  a.needs.forEach((id) => { const n = NEEDS.find((x) => x.id === id); if (n) Object.entries(n.services).forEach(([r, w]) => add(r, w, n.label)); });
  a.techs.forEach((id) => { const t = TECHS.find((x) => x.id === id); if (t) Object.entries(t.services).forEach(([r, w]) => add(r, w, `usi ${t.label}`)); });
  const sector = SECTORS.find((s) => s.id === a.sector);
  if (sector) score.forEach((r) => { if (sector.boost.some((b) => r.route.startsWith(b))) { r.score += 1.5; r.reasons.push(sector.label); } });
  const goal = GOALS.find((g) => g.id === a.goal);
  if (goal) score.forEach((r) => { if (goal.match(r.route)) { r.score *= goal.weight; r.reasons.push(goal.label); } });
  if (goal?.id === 'training' && ![...score.keys()].some((k) => k.startsWith('/servizi/formazione'))) add('/servizi/formazione', 4, 'Formazione');
  if (goal?.id === 'certification' && ![...score.keys()].some((k) => k.startsWith('/servizi/certificazioni'))) add('/servizi/certificazioni', 4, 'Certificazione');
  const items = [...score.values()].sort((x, y) => y.score - x.score).slice(0, max);
  return { items, sector: sector ? { label: sector.label, route: sector.route } : undefined };
}
```

<a id="f29"></a>
### 29. `src/lib/content.ts`

148 righe

```ts
// Modello dati del sito: legge i contenuti generati dal PDF e li organizza per i template.
// Nessun testo editoriale vive nei componenti: tutto arriva da content/pages.json.
import pagesJson from '../../content/pages.json';
import linking from '../../INTERNAL-LINKING.json';
import fs from 'node:fs';
import path from 'node:path';
// percorsi risolti dalla radice del progetto (valido sia in sviluppo sia nella build statica)
const ROOT = process.cwd();

export type Item = { text: string; desc?: string[] };
export type Block =
  | { type: 'h1' | 'h2' | 'h3' | 'p' | 'component'; text: string }
  | { type: 'button'; text: string; href: string | null; linkType: string }
  | { type: 'list'; items: Item[] };
export type Page = {
  id: string; title: string; navLabel: string; slug: string; route: string; section: string; macro: string | null;
  category: string; parent: string | null; template: string; h1: string; seo: { title: string; description: string };
  pdfPage: number; pdfPages: number[]; blocks: Block[]; children: string[];
};
export type Section = { heading: string | null; id: string; blocks: Block[] };

export const pages = pagesJson as unknown as Page[];
export const byRoute: Record<string, Page> = Object.fromEntries(pages.map((p) => [p.route, p]));
export const byId: Record<string, Page> = Object.fromEntries(pages.map((p) => [p.id, p]));
export const page = (route: string) => byRoute[route];

const readJson = (file: string, fallback: any) => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')); } catch { return fallback; }
};
/** Mappa centralizzata degli asset (content/assets.json): chiave → { src, alt, width, height, ... } */
export const assets: Record<string, { src: string; alt: string; width?: number; height?: number; credit?: string; rights?: string }> =
  readJson('content/assets.json', {});
export const asset = (key: string) => (assets[key] && fs.existsSync(path.join(ROOT, 'public', assets[key].src)) ? assets[key] : undefined);
/** Contenuti dinamici reali (news, eventi, case study, posizioni) recuperati dal sito attuale */
export const dynamic: { news: any[]; events: any[]; caseStudies: any[]; jobs: any[] } =
  Object.assign({ news: [], events: [], caseStudies: [], jobs: [] }, readJson('content/dynamic.json', {}));

export const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/&/g, ' ').replace(/['’]/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Divide i blocchi in introduzione (H1, paragrafi, CTA) e sezioni guidate dagli H2 */
export function splitSections(p: Page): { intro: Block[]; sections: Section[] } {
  const intro: Block[] = [];
  const sections: Section[] = [];
  let cur: Section | null = null;
  const used = new Set<string>();
  for (const b of p.blocks) {
    if (b.type === 'h1') continue;
    if (b.type === 'h2') {
      let id = slugify(b.text) || 'sezione';
      while (used.has(id)) id += '-2';
      used.add(id);
      cur = { heading: b.text, id, blocks: [] };
      sections.push(cur);
      continue;
    }
    // Un H3 prima del primo H2 apre una sezione senza titolo H2 (es. chiusure con H3)
    if (!cur) { intro.push(b); continue; }
    cur.blocks.push(b);
  }
  return { intro, sections };
}

/** Raggruppa i blocchi di una sezione per H3: [{ heading, blocks }] (il primo gruppo può non avere titolo) */
export function groupByH3(blocks: Block[]) {
  const groups: { heading: string | null; blocks: Block[] }[] = [];
  let cur: { heading: string | null; blocks: Block[] } = { heading: null, blocks: [] };
  for (const b of blocks) {
    if (b.type === 'h3') { if (cur.heading || cur.blocks.length) groups.push(cur); cur = { heading: b.text, blocks: [] }; }
    else cur.blocks.push(b);
  }
  if (cur.heading || cur.blocks.length) groups.push(cur);
  return groups;
}

/** Breadcrumb dalla gerarchia */
export function breadcrumb(p: Page) {
  const trail: { label: string; href: string }[] = [];
  let cur: Page | undefined = p;
  while (cur) { trail.unshift({ label: cur.navLabel, href: cur.route }); cur = cur.parent ? byRoute[cur.parent] : undefined; }
  const sectionHub: Record<string, string> = { 'One Team': '/one-team/chi-siamo' };
  if (p.section === 'One Team' && p.route !== '/one-team/chi-siamo') trail.unshift({ label: 'One Team', href: sectionHub['One Team'] });
  if (p.route !== '/') trail.unshift({ label: 'Home', href: '/' });
  return trail;
}

/** Pagine collegate dai bottoni (INTERNAL-LINKING.json) */
export const relatedRoutes = (route: string): string[] => ((linking as any).related?.[route] ?? []) as string[];

/** Chiave tematica della pagina, usata per motion graphic e visual */
export const AREA_KEYS: Record<string, string> = {
  BIM: 'bim', GIS: 'gis', Manufacturing: 'manufacturing', 'Asset Management': 'asset', 'System Integration & Sviluppo': 'integration',
  'Soluzioni IT': 'it', Formazione: 'training', Certificazioni: 'certification',
};
export function areaOf(p: Page): string {
  if (p.macro) return AREA_KEYS[p.macro] ?? 'integration';
  const m: Record<string, string> = {
    '/industrie/architettura-e-costruzioni': 'bim', '/industrie/infrastrutture': 'gis', '/industrie/territorio-e-ambiente': 'gis',
    '/industrie/industria-manifatturiera': 'manufacturing', '/industrie/industria-chimica-e-farmaceutica': 'manufacturing', '/industrie/ricerca-e-sviluppo': 'integration',
    '/prodotti/autodesk': 'bim', '/prodotti/esri': 'gis', '/prodotti/accruent': 'asset', '/prodotti/tecnologie-it': 'it',
  };
  if (m[p.route]) return m[p.route];
  if (p.template === 'product') {
    const map: Record<string, string> = { bip: 'bim', geomaster: 'gis', 'forma-reflect': 'bim', autodoks: 'manufacturing', bomer: 'manufacturing', planmaster: 'manufacturing', 'vault-catalog': 'manufacturing', encoder: 'manufacturing', transmittal: 'asset' };
    return map[p.slug] ?? 'integration';
  }
  return 'integration';
}

/** Struttura del menu principale (dall'alberatura del PDF) */
export type NavGroup = { label: string; href: string; intro?: string; children: { label: string; href: string; children?: { label: string; href: string }[] }[] };
const kids = (route: string) => (byRoute[route]?.children ?? []).map((r) => byRoute[r]);
const short = (p: Page) => p.navLabel;
export function navigation(): NavGroup[] {
  const servizi = byRoute['/servizi'];
  return [
    {
      label: 'Servizi', href: '/servizi',
      children: kids('/servizi').map((m) => ({ label: short(m), href: m.route, children: kids(m.route).map((c) => ({ label: short(c), href: c.route })) })),
    },
    { label: 'Industrie', href: '/industrie', children: kids('/industrie').map((p) => ({ label: short(p), href: p.route })) },
    {
      label: 'Prodotti', href: '/prodotti',
      children: [
        { label: 'Prodotti One Team', href: '/prodotti/one-team', children: kids('/prodotti/one-team').map((p) => ({ label: short(p), href: p.route })) },
        ...['/prodotti/autodesk', '/prodotti/esri', '/prodotti/accruent', '/prodotti/tecnologie-it'].map((r) => ({ label: short(byRoute[r]), href: r })),
      ],
    },
    {
      label: 'Progetti & Innovazione', href: '/progetti-innovazione',
      children: [
        { label: 'Progetti europei', href: '/progetti-innovazione/progetti-europei', children: kids('/progetti-innovazione/progetti-europei').map((p) => ({ label: short(p), href: p.route })) },
        { label: short(byRoute['/progetti-innovazione/case-studies']), href: '/progetti-innovazione/case-studies' },
      ],
    },
    { label: 'Risorse', href: '/risorse', children: kids('/risorse').map((p) => ({ label: short(p), href: p.route })) },
    { label: 'One Team', href: '/one-team/chi-siamo', children: pages.filter((p) => p.section === 'One Team').map((p) => ({ label: short(p), href: p.route })) },
  ].map((g) => ({ ...g, intro: undefined })) as NavGroup[];
  void servizi;
}

/** Testo semplice di un blocco (per ricerca e meta) */
export const blockText = (b: Block): string =>
  b.type === 'list' ? b.items.map((i) => [i.text, ...(i.desc ?? [])].join(' ')).join(' ') : (b as any).text ?? '';

/** Nome breve per elementi di navigazione compatti (es. "BIP – BIM Inspect Platform" → "BIP") */
export const shortName = (p: Page) => p.title.split(' – ')[0];
```

<a id="f30"></a>
### 30. `src/lib/matrix.ts`

51 righe

```ts
// Matrici di relazione tra industrie, servizi e prodotti.
// Il PDF indica "Servizi per il settore ... secondo le matrici" senza riportarle: le ricaviamo in modo verificabile
// dai collegamenti e dalle citazioni presenti nel testo di ciascuna pagina industria (vedi INTERNAL-LINKING.json).
import { pages, byRoute, blockText, type Page } from './content';
import linking from '../../INTERNAL-LINKING.json';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
// termini con cui un servizio/prodotto viene citato nel testo
const ALIASES: Record<string, string[]> = {
  '/servizi/bim/scan-to-bim': ['scan to bim', 'nuvole di punti'], '/servizi/bim/model-checking-bim-e-data-validation': ['model checking'],
  '/servizi/bim/bim-management-e-cde': ['common data environment', 'cde'], '/servizi/bim/integrazione-bim-gis': ['bim-gis', 'bim e gis'],
  '/servizi/bim/bim-implementation': ['bim implementation'], '/servizi/bim/project-coaching-e-training-on-the-job-bim': ['project coaching'],
  '/servizi/gis/webgis-e-geoportali': ['webgis', 'geoportal'], '/servizi/gis/gis-per-utilities-sinfi-e-utility-network': ['sinfi', 'utility network'],
  '/servizi/gis/consulenza-per-le-field-operations': ['field operations', 'attivita sul campo', 'field maps'],
  '/servizi/manufacturing/implementazione-pdm': ['pdm'], '/servizi/manufacturing/implementazione-plm': ['plm'], '/servizi/manufacturing/analisi-fem': ['fem'],
  '/servizi/manufacturing/formazione-cam': ['cam'], '/servizi/manufacturing/bim-for-manufacturing': ['bim for manufacturing'],
  '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts': ['spare parts', 'manualistica'], '/servizi/manufacturing/stampa-3d': ['stampa 3d', 'additive'],
  '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim': ['flexsim', 'fusion operations'],
  '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': ['cmms', 'eam', 'manutenzione'],
  '/servizi/asset-management/gestione-della-documentazione-tecnica': ['documentazione tecnica', 'engineering document'],
  '/servizi/system-integration-sviluppo/digital-twin': ['digital twin'], '/servizi/system-integration-sviluppo/ai-e-mcp-server': ['mcp', 'intelligenza artificiale'],
  '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': ['applicazioni web'],
};
const own = (p: Page) => [norm(p.title.split(' – ')[0]), ...(ALIASES[p.route] ?? [])];

export function linkedFrom(route: string): string[] {
  return ((linking as any).buttons as any[]).filter((b) => b.from === route && b.type?.startsWith('internal')).map((b) => b.target.split('#')[0]);
}

/** Servizi (macroaree e sottoservizi) e prodotti associati a un'industria */
export function industryMatrix(ind: Page) {
  const text = norm(ind.blocks.map(blockText).join(' '));
  const linked = new Set(linkedFrom(ind.route));
  const mentions = (p: Page) => own(p).some((a) => a.length > 2 && new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text));
  const services = pages.filter((p) => (p.template === 'service' || p.template === 'certification') && (linked.has(p.route) || mentions(p)));
  const areas = pages.filter((p) => p.template === 'service-area' && (linked.has(p.route) || services.some((s) => s.parent === p.route)));
  const products = pages.filter((p) => p.template === 'product' && (linked.has(p.route) || mentions(p)));
  const technologies = pages.filter((p) => p.template === 'technology' && (linked.has(p.route) || mentions(p)));
  return {
    groups: areas.map((a) => ({ area: a, services: services.filter((s) => s.parent === a.route) })),
    products, technologies,
  };
}

/** Industrie per nome (dai blocchi componente) */
export const industryByName = (name: string) => pages.find((p) => p.template === 'industry' && norm(p.title) === norm(name));
export const industries = () => pages.filter((p) => p.template === 'industry');
export const euProjects = () => pages.filter((p) => p.template === 'eu-project');
export const productsOneTeam = () => pages.filter((p) => p.template === 'product');
export { byRoute };
```

<a id="f31"></a>
### 31. `src/lib/search-core.ts`

82 righe

```ts
// Motore di ricerca client-side, separato dall'interfaccia (testabile in Node).
export type Doc = { r: string; t: string; h: string; k: string; c: string; hd: string; x: string };
export type Hit = { doc: Doc; score: number; snippet: string };

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`]/g, ' ');

// Sinonimi e acronimi: chi non conosce il nome della tecnologia arriva comunque al servizio giusto.
// Chiave = termine digitato (normalizzato); valori = termini da cercare in aggiunta.
export const SYNONYMS: Record<string, string[]> = {
  manutenzione: ['cmms', 'eam', 'asset'], cmms: ['manutenzione'], eam: ['manutenzione', 'asset'],
  mappe: ['gis', 'webgis', 'cartografia'], mappa: ['gis', 'webgis'], territorio: ['gis'], cartografia: ['gis'], geoportale: ['webgis', 'geoportali'],
  rilievo: ['scan', 'nuvola', 'laser'], laser: ['scan to bim', 'nuvola'], nuvola: ['scan to bim'], scanner: ['scan to bim'],
  gemello: ['digital twin'], twin: ['digital twin'], sensori: ['iot', 'digital twin'], iot: ['sensori', 'digital twin'],
  backup: ['protezione del dato', 'protezione dei dati'], sicurezza: ['cybersecurity', 'sicurezza perimetrale'], firewall: ['sicurezza perimetrale', 'watchguard'], hacker: ['cybersecurity'], ransomware: ['cybersecurity', 'protezione'],
  cnc: ['cam', 'post processor'], fresatrice: ['cam', 'cnc'], tornio: ['cam', 'cnc'], distinta: ['bomer', 'pdm', 'erp'], bom: ['bomer', 'distinte base'],
  ricambi: ['spare parts', 'manualistica'], manuali: ['manualistica', 'autodoks'], catalogo: ['spare parts', 'vault catalog'],
  disegni: ['pdm', 'cad', 'documentazione tecnica'], cad: ['autocad', 'inventor', 'progettazione meccanica'], simulazione: ['fem', 'flexsim'],
  stampa: ['stampa 3d', 'additive'], additive: ['stampa 3d'], ai: ['intelligenza artificiale', 'mcp', 'llm'], llm: ['intelligenza artificiale', 'mcp'], chatgpt: ['intelligenza artificiale', 'llm'],
  ia: ['intelligenza artificiale'], cde: ['common data environment'], gara: ['bandi di gara'], appalto: ['bandi di gara', 'gare'], corsi: ['formazione'], corso: ['formazione'],
  esame: ['certificazione'], certificato: ['certificazione'], revit: ['autodesk', 'bim'], arcgis: ['esri', 'gis'], vault: ['autodesk vault', 'pdm'],
  impianti: ['asset management', 'manutenzione'], reti: ['utility network', 'sinfi', 'utilities'], acqua: ['utilities', 'reti'], gas: ['utilities', 'reti'],
  lavoro: ['lavora con noi', 'posizioni aperte'], carriere: ['lavora con noi'], candidatura: ['lavora con noi'], sede: ['sedi'], indirizzo: ['sedi', 'contatti'],
};

const tokenize = (q: string) => norm(q).split(/[^a-z0-9]+/).filter((w) => w.length > 1 || /\d/.test(w));

export function search(index: Doc[], query: string, limit = 24): Hit[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const phrase = norm(query).trim();
  const prepared = index.map((d) => ({ d, t: norm(d.t), h: norm(d.h), hd: norm(d.hd), x: norm(d.x), c: norm(d.c) }));
  const hits: Hit[] = [];
  for (const p of prepared) {
    let score = 0; let matched = 0;
    tokens.forEach((tok, i) => {
      const last = i === tokens.length - 1;
      const alts = [tok, ...(SYNONYMS[tok] ?? [])];
      let best = 0;
      for (const a of alts) {
        const w = a === tok ? 1 : 0.6;
        const re = new RegExp((/^[a-z0-9]/.test(a) ? '\\b' : '') + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (last && a === tok ? '' : '\\b'));
        let s = 0;
        if (re.test(p.t)) s += 12; if (re.test(p.h)) s += 7; if (re.test(p.c)) s += 3; if (re.test(p.hd)) s += 4;
        const occ = (p.x.match(new RegExp(re.source, 'g')) || []).length; s += Math.min(occ, 6) * 0.8;
        best = Math.max(best, s * w);
      }
      if (best > 0) matched++;
      score += best;
    });
    if (!matched) continue;
    if (matched < tokens.length) score *= 0.35; // non tutti i termini: risultato meno rilevante
    if (phrase.length > 3 && (p.t.includes(phrase) || p.h.includes(phrase))) score += 20;
    else if (phrase.length > 3 && p.x.includes(phrase)) score += 6;
    hits.push({ doc: p.d, score, snippet: snippet(p.d.x, tokens) });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function snippet(text: string, tokens: string[], len = 170): string {
  const n = norm(text);
  let pos = -1;
  for (const t of tokens) { const i = n.indexOf(t); if (i >= 0 && (pos < 0 || i < pos)) pos = i; }
  if (pos < 0) return text.slice(0, len) + (text.length > len ? '…' : '');
  const start = Math.max(0, text.lastIndexOf('. ', pos) + 2 > pos - 120 ? text.lastIndexOf('. ', pos) + 2 : pos - 60);
  const out = text.slice(start, start + len);
  return (start > 0 ? '…' : '') + out + (start + len < text.length ? '…' : '');
}

export const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
export function highlight(s: string, tokens: string[]) {
  let out = escapeHtml(s);
  const ns = norm(out);
  // evidenzia rispettando gli accenti: lavora sugli indici della stringa normalizzata (stessa lunghezza)
  const marks: [number, number][] = [];
  tokens.forEach((t) => { let i = ns.indexOf(t); while (i >= 0) { marks.push([i, i + t.length]); i = ns.indexOf(t, i + t.length); } });
  marks.sort((a, b) => b[0] - a[0]);
  let last = Infinity;
  for (const [a, b] of marks) { if (b > last) continue; out = out.slice(0, a) + '<mark>' + out.slice(a, b) + '</mark>' + out.slice(b); last = a; }
  return out;
}
export { tokenize };
```

<a id="f32"></a>
### 32. `src/lib/visuals.ts`

37 righe

```ts
// Associazione centralizzata pagina → asset visivi (chiavi di content/assets.json).
// Per sostituire un'immagine basta cambiare la chiave qui o il file indicato in assets.json.
export const HERO_IMAGE: Record<string, string> = {
  '/industrie/architettura-e-costruzioni': 'service.bim.cde', // edificio in costruzione (sostituita la vista infrastrutturale, richiesta LU3G)
  '/industrie/infrastrutture': 'industry.infrastrutture.hero',
  '/industrie/territorio-e-ambiente': 'industry.territorio.hero',
  '/industrie/industria-manifatturiera': 'industry.manifattura.hero',
  '/industrie/industria-chimica-e-farmaceutica': 'industry.chimica.hero',
};
export const HERO_LOGO: Record<string, string> = {
  '/prodotti/one-team/bip': 'product.bip.logo', '/prodotti/one-team/geomaster': 'product.geomaster.logo',
  '/prodotti/one-team/autodoks': 'product.autodoks.logo',
  '/prodotti/autodesk': 'partner.autodesk', '/prodotti/esri': 'partner.esri', '/prodotti/accruent': 'partner.accruent',
  '/progetti-innovazione/progetti-europei/crete-valley': 'project.creteValley.logo',
};
// immagine editoriale affiancata a una sezione (la prima sezione di testo della pagina)
export const SECTION_IMAGE: Record<string, string> = {
  '/servizi/bim': 'service.bim.hero', '/servizi/bim/scan-to-bim': 'service.bim.scanPointCloud', '/servizi/bim/model-checking-bim-e-data-validation': 'service.bim.modelChecking',
  '/servizi/bim/bim-management-e-cde': 'service.bim.cde', '/servizi/bim/project-coaching-e-training-on-the-job-bim': 'service.bim.fieldTablet',
  '/servizi/bim/automation-engineering-per-il-bim': 'service.bim.generative', '/servizi/bim/realta-virtuale-e-xr-per-il-bim': 'service.bim.vr',
  '/servizi/bim/integrazione-bim-gis': 'service.bim.bimGis', '/servizi/bim/consulenza-per-bandi-di-gara-bim': 'service.bim.bandi',
  '/servizi/gis': 'service.gis.hero', '/servizi/gis/progettazione-di-banche-dati-gis': 'service.gis.layers', '/servizi/gis/gis-per-utilities-sinfi-e-utility-network': 'service.gis.utilities',
  '/servizi/gis/consulenza-per-le-field-operations': 'service.gis.fieldOps', '/servizi/gis/webgis-e-geoportali': 'service.gis.webgis', '/servizi/gis/analisi-dei-processi-e-dei-sistemi-gis': 'service.gis.planning',
  '/servizi/manufacturing': 'service.manufacturing.factory', '/servizi/manufacturing/formazione-e-assistenza-cad': 'service.manufacturing.cad', '/servizi/manufacturing/implementazione-pdm': 'service.manufacturing.engine',
  '/servizi/manufacturing/analisi-fem': 'service.manufacturing.fem', '/servizi/manufacturing/formazione-cam': 'service.manufacturing.cam', '/servizi/manufacturing/sviluppo-di-post-processor': 'service.manufacturing.postProcessor',
  '/servizi/manufacturing/stampa-3d': 'service.manufacturing.print3d', '/servizi/manufacturing/bim-for-manufacturing': 'service.manufacturing.bim4m',
  '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim': 'service.manufacturing.manage', '/servizi/manufacturing/implementazione-plm': 'service.manufacturing.tablet',
  '/servizi/soluzioni-it': 'service.it.datacenter', '/servizi/formazione': 'service.formazione.aula', '/servizi/formazione/formazione-per-il-bim-management': 'service.formazione.coaching',
  '/servizi/certificazioni': 'service.certificazioni.percorsi', '/servizi/certificazioni/certificazioni-bim': 'service.certificazioni.bim',
  '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': 'service.systemIntegration.dev',
  '/industrie/infrastrutture': 'industry.infrastrutture.road', '/industrie/territorio-e-ambiente': 'industry.utilities.hero',
  '/prodotti/one-team/bip': 'product.bip.infographic', '/prodotti/one-team/geomaster': 'product.geomaster.visual', '/prodotti/one-team/autodoks': 'product.autodoks.diagram',
  '/prodotti/one-team/planmaster': 'product.planmaster.screenshot1', '/prodotti/one-team/forma-reflect': 'product.formaReflect.banner',
  '/prodotti/accruent': 'partner.accruent.mcScreenshot', '/progetti-innovazione/progetti-europei/crete-valley': 'project.creteValley.map',
  '/one-team/certificazioni-riconoscimenti': 'company.icmq',
};
```

<a id="f33"></a>
### 33. `src/motion/area-graphics.ts`

28 righe

```ts
// Monta le motion graphic d'area solo quando entrano in viewport (caricamento differito per scena).
const SCENES: Record<string, () => Promise<{ default: (canvas: HTMLCanvasElement, opts: { level: string }) => void }>> = {
  bim: () => import('./scenes/bim'),
  gis: () => import('./scenes/gis'),
  manufacturing: () => import('./scenes/manufacturing'),
  asset: () => import('./scenes/asset'),
  integration: () => import('./scenes/integration'),
  it: () => import('./scenes/it'),
  training: () => import('./scenes/training'),
  certification: () => import('./scenes/certification'),
};

export function mountAreaGraphics() {
  const figs = [...document.querySelectorAll<HTMLElement>('[data-area-graphic]:not([data-mounted])')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach(async (e) => {
      if (!e.isIntersecting) return;
      const fig = e.target as HTMLElement; io.unobserve(fig);
      const load = SCENES[fig.dataset.areaGraphic!] ?? SCENES.integration;
      await document.fonts?.load('500 11px "Mona Sans Mono"').catch(() => {});
      const mod = await load();
      mod.default(fig.querySelector('canvas')!, { level: fig.dataset.level || 'expressive' });
      fig.classList.add('is-live');
    });
  }, { rootMargin: '200px' });
  figs.forEach((f) => { f.dataset.mounted = '1'; io.observe(f); });
}
```

<a id="f34"></a>
### 34. `src/motion/configurator.ts`

69 righe

```ts
// Configuratore — PRESENTAZIONE. La logica è in lib/configurator.ts.
import { recommend, NEEDS, TECHS, SECTORS, GOALS, type Answers } from '../lib/configurator';

export function initConfigurator() {
  document.querySelectorAll<HTMLElement>('[data-cfg]').forEach((root) => {
    if (root.dataset.ready) return; root.dataset.ready = '1';
    const titles: Record<string, string> = JSON.parse(root.dataset.titles || '{}');
    root.classList.add('is-js');
    root.querySelectorAll<HTMLElement>('[data-js-only]').forEach((el) => (el.hidden = false));
    root.querySelectorAll<HTMLElement>('[data-nojs]').forEach((el) => (el.hidden = true));
    const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
    const dots = [...root.querySelectorAll<HTMLElement>('[data-step-dot]')];
    const nav = root.querySelector<HTMLElement>('[data-cfg-nav]')!;
    const back = root.querySelector<HTMLButtonElement>('[data-cfg-back]')!;
    const next = root.querySelector<HTMLButtonElement>('[data-cfg-next]')!;
    const count = root.querySelector<HTMLElement>('[data-cfg-count]')!;
    const result = root.querySelector<HTMLElement>('[data-cfg-result]')!;
    root.querySelector<HTMLElement>('[data-cfg-steps]')!.hidden = false;
    nav.hidden = false;
    let cur = 0;

    const answers = (): Answers => ({
      needs: [...root.querySelectorAll<HTMLInputElement>('input[name=needs]:checked')].map((i) => i.value),
      techs: [...root.querySelectorAll<HTMLInputElement>('input[name=techs]:checked')].map((i) => i.value),
      sector: root.querySelector<HTMLInputElement>('input[name=sector]:checked')?.value ?? null,
      goal: root.querySelector<HTMLInputElement>('input[name=goal]:checked')?.value ?? null,
    });
    const update = () => {
      const a = answers();
      const n = [a.needs.length, a.techs.length, a.sector ? 1 : 0, a.goal ? 1 : 0][cur];
      count.textContent = cur === 0 ? (n ? `${n} ${n === 1 ? 'esigenza selezionata' : 'esigenze selezionate'}` : 'Seleziona almeno un’esigenza') : n ? '' : 'Facoltativo';
      next.disabled = cur === 0 && !a.needs.length;
      next.querySelector('span')!.textContent = cur === 3 ? 'Mostra i risultati' : n || cur === 0 ? 'Avanti' : 'Salta';
    };
    const show = (i: number) => {
      cur = i;
      steps.forEach((s, k) => { s.hidden = k !== i; if (k === i) { s.classList.remove('enter'); void s.offsetWidth; s.classList.add('enter'); } });
      dots.forEach((d, k) => { d.classList.toggle('is-done', k < i); d.toggleAttribute('aria-current', k === i); if (k === i) d.setAttribute('aria-current', 'step'); });
      back.hidden = i === 0; result.hidden = true; nav.hidden = false;
      update();
    };
    const finish = () => {
      const a = answers();
      const out = recommend(a, (r) => titles[r]);
      const recs = root.querySelector<HTMLElement>('[data-cfg-recs]')!;
      recs.innerHTML = out.items.map((r) => `<li class="cfg-rec"><a href="${r.route}"><span class="cfg-rec-title">${titles[r.route]}</span><span class="cfg-rec-why">${r.reasons.slice(0, 3).map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(' · ')}</span></a></li>`).join('');
      const sec = root.querySelector<HTMLElement>('[data-cfg-sector]')!;
      if (out.sector) { sec.hidden = false; sec.innerHTML = `Approfondisci anche <a href="${out.sector.route}">${out.sector.label}</a>.`; } else sec.hidden = true;
      steps.forEach((s) => (s.hidden = true)); nav.hidden = true; result.hidden = false;
      dots.forEach((d) => { d.classList.add('is-done'); d.removeAttribute('aria-current'); });
      const summary = [
        a.needs.map((id) => NEEDS.find((n) => n.id === id)!.label).join('; '),
        a.techs.length ? 'Tecnologie: ' + a.techs.map((id) => TECHS.find((t) => t.id === id)!.label).join(', ') : '',
        a.sector ? 'Settore: ' + SECTORS.find((s) => s.id === a.sector)!.label : '',
        a.goal ? 'Obiettivo: ' + GOALS.find((g) => g.id === a.goal)!.label : '',
      ].filter(Boolean).join('\n');
      const areaMap: Record<string, string> = { bim: 'BIM', territory: 'GIS', maintenance: 'Asset Management', protect: 'Soluzioni IT', skills: 'Formazione', connect: 'System Integration & Sviluppo', apps: 'System Integration & Sviluppo', twin: 'System Integration & Sviluppo', ai: 'System Integration & Sviluppo' };
      sessionStorage.setItem('ot-configuratore', JSON.stringify({ summary, services: out.items.map((r) => titles[r.route]), area: areaMap[a.needs[0]] }));
      result.focus({ preventScroll: true });
      result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    };
    root.addEventListener('change', update);
    next.addEventListener('click', () => (cur < 3 ? show(cur + 1) : finish()));
    back.addEventListener('click', () => show(Math.max(0, cur - 1)));
    root.querySelector('[data-cfg-restart]')!.addEventListener('click', () => { root.querySelectorAll<HTMLInputElement>('input').forEach((i) => (i.checked = false)); show(0); steps[0].querySelector<HTMLElement>('input')?.focus(); });
    show(0);
  });
}
```

<a id="f35"></a>
### 35. `src/motion/contact-form.ts`

96 righe

```ts
// Modulo contatti: contesto di provenienza, validazione accessibile, stati di caricamento ed errore.
// Senza endpoint configurato NON simula l'invio: lo dichiara esplicitamente.
const AREA_BY_ROUTE: [RegExp, string][] = [
  [/^\/servizi\/bim|architettura|\/bip|forma-reflect/, 'BIM'], [/^\/servizi\/gis|territorio|geomaster|\/esri/, 'GIS'],
  [/^\/servizi\/manufacturing|manifatturiera|chimica|autodoks|bomer|planmaster|vault-catalog|encoder/, 'Manufacturing'],
  [/asset-management|accruent|transmittal/, 'Asset Management'], [/system-integration/, 'System Integration & Sviluppo'],
  [/soluzioni-it|tecnologie-it/, 'Soluzioni IT'], [/formazione/, 'Formazione'], [/certificazion/, 'Certificazioni'],
  [/progetti|ricerca/, 'Ricerca e Sviluppo / Innovazione'],
];

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-cform]');
  if (!form) return;
  const qs = new URLSearchParams(location.search);
  const da = qs.get('da'); const richiesta = qs.get('richiesta');
  let cfg: any = null; try { cfg = JSON.parse(sessionStorage.getItem('ot-configuratore') || 'null'); } catch {}
  const ctxBox = form.querySelector<HTMLElement>('[data-context]')!;
  const parts = [da, richiesta].filter(Boolean) as string[];
  if (qs.get('configuratore') && cfg) parts.push('Configuratore delle esigenze');
  if (parts.length) {
    ctxBox.hidden = false;
    ctxBox.querySelector('[data-context-text]')!.textContent = parts.join(' — ');
    (ctxBox.querySelector('input[name=contesto]') as HTMLInputElement).value = parts.join(' — ');
    const key = (qs.get('p') || da || '').toLowerCase();
    const area = AREA_BY_ROUTE.find(([re]) => re.test(key))?.[1] ?? cfg?.area;
    if (area) { const r = form.querySelector<HTMLInputElement>(`input[name=area][value="${CSS.escape(area)}"]`); if (r) r.checked = true; }
    if (/esperto|consulen|confront|parla/i.test(richiesta || '')) { const r = form.querySelector<HTMLInputElement>('input[name=aiuto][value="Ho bisogno di consulenza"]'); if (r) r.checked = true; }
    if (cfg && qs.get('configuratore')) {
      const msg = form.querySelector<HTMLTextAreaElement>('#f-msg')!;
      msg.value = `Esigenza indicata nel configuratore:\n${cfg.summary}\n\nServizi suggeriti: ${cfg.services.join(', ')}\n\n`;
    }
  }

  const err = (id: string, text: string | null) => {
    const el = form.querySelector<HTMLElement>('#' + id); if (!el) return;
    el.hidden = false; el.textContent = text ?? ''; el.classList.toggle('is-on', !!text);
  };
  const fields: [string, string, (v: string, f: HTMLFormElement) => string | null][] = [
    ['f-nome', 'e-nome', (v) => (v.trim() ? null : 'Inserisci il tuo nome.')],
    ['f-cognome', 'e-cognome', (v) => (v.trim() ? null : 'Inserisci il tuo cognome.')],
    ['f-azienda', 'e-azienda', (v) => (v.trim() ? null : 'Inserisci il nome della tua azienda o organizzazione.')],
    ['f-email', 'e-email', (v) => (!v.trim() ? 'Inserisci la tua email aziendale.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'L’indirizzo email non è valido: controlla che contenga “@” e un dominio, es. nome@azienda.it.')],
    ['f-tel', 'e-tel', (v) => (!v.trim() || /^[+\d][\d\s./-]{5,}$/.test(v) ? null : 'Il numero di telefono contiene caratteri non validi.')],
    ['f-msg', 'e-msg', (v) => (v.trim().length >= 10 ? null : 'Descrivi brevemente la tua richiesta (almeno 10 caratteri).')],
  ];
  const validate = (focus: boolean) => {
    let first: HTMLElement | null = null;
    for (const [fid, eid, check] of fields) {
      const input = form.querySelector<HTMLInputElement>('#' + fid)!; const m = check(input.value, form);
      err(eid, m); input.setAttribute('aria-invalid', String(!!m)); if (m) input.setAttribute('aria-describedby', eid); else input.removeAttribute('aria-describedby');
      if (m && !first) first = input;
    }
    const radio = (name: string, eid: string, text: string) => { const ok = !!form.querySelector(`input[name=${name}]:checked`); err(eid, ok ? null : text); if (!ok && !first) first = form.querySelector<HTMLElement>(`input[name=${name}]`); };
    radio('area', 'e-area', 'Seleziona un’area di interesse.');
    radio('aiuto', 'e-aiuto', 'Indica come possiamo aiutarti.');
    const priv = form.querySelector<HTMLInputElement>('input[name=privacy]')!;
    err('e-privacy', priv.checked ? null : 'Per inviare la richiesta è necessario il consenso privacy.');
    if (!priv.checked && !first) first = priv;
    if (focus && first) (first as HTMLElement).focus();
    return !first;
  };
  // rivalidazione per singolo campo all'uscita (solo se era in errore): nessuno spostamento del resto del modulo
  fields.forEach(([fid, eid, check]) => {
    const input = form.querySelector<HTMLInputElement>('#' + fid)!;
    input.addEventListener('blur', () => {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      const m = check(input.value, form); err(eid, m); input.setAttribute('aria-invalid', String(!!m));
    });
  });
  form.querySelectorAll<HTMLInputElement>('input[type=radio], input[name=privacy]').forEach((el) => el.addEventListener('change', () => {
    if (el.name === 'area') err('e-area', null); if (el.name === 'aiuto') err('e-aiuto', null); if (el.name === 'privacy' && el.checked) err('e-privacy', null);
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = form.querySelector<HTMLElement>('[data-status]')!;
    const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const label = btn.querySelector<HTMLElement>('[data-label]')!;
    status.className = 'cform-status';
    if (!validate(true)) { status.textContent = 'Controlla i campi evidenziati.'; status.classList.add('is-error'); return; }
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      status.textContent = 'Ambiente di revisione: l’invio non è ancora collegato a un sistema di ricezione, quindi la richiesta non è stata inviata. I dati inseriti sono validi.';
      status.classList.add('is-warning'); return;
    }
    btn.disabled = true; label.textContent = 'Invio in corso…'; btn.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); status.textContent = 'Richiesta inviata. Il team One Team ti contatterà al più presto.'; status.classList.add('is-ok');
    } catch {
      status.textContent = 'Non è stato possibile inviare la richiesta. Riprova tra qualche minuto oppure scrivi a oneteam@oneteam.it.'; status.classList.add('is-error');
    } finally { btn.disabled = false; label.textContent = 'Invia la richiesta'; btn.removeAttribute('aria-busy'); }
  });
}
```

<a id="f36"></a>
### 36. `src/motion/engine.ts`

82 righe

```ts
// @ts-nocheck
// Mini motore 3D per Canvas 2D condiviso dalle motion graphic (hero e aree). Origine: prototypes/engine.js
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const seq = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

export function mulberry(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export class Stage {
  constructor(canvas, opts = {}) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.yaw = opts.yaw ?? -0.62; this.pitch = opts.pitch ?? 0.52; this.dist = opts.dist ?? 1600; this.scale = opts.scale ?? 1;
    this.cx = 0.5; this.cy = 0.55; this.tyaw = this.yaw; this.tpitch = this.pitch; this.batch = new Map();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.resize(); new ResizeObserver(() => this.resize()).observe(canvas);
  }
  resize() { const r = this.c.getBoundingClientRect(); this.w = r.width; this.h = r.height; this.c.width = Math.round(r.width * this.dpr); this.c.height = Math.round(r.height * this.dpr); this.unit = Math.min(this.w, this.h * 1.35) / 1000 * this.scale; }
  begin() { const { ctx } = this; ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.clearRect(0, 0, this.w, this.h); this.yaw = lerp(this.yaw, this.tyaw, 0.06); this.pitch = lerp(this.pitch, this.tpitch, 0.06); this.cy_ = Math.cos(this.yaw); this.sy_ = Math.sin(this.yaw); this.cp_ = Math.cos(this.pitch); this.sp_ = Math.sin(this.pitch); }
  // x: est, y: alto, z: sud
  p(x, y, z) {
    const X = x * this.cy_ - z * this.sy_; const Z0 = x * this.sy_ + z * this.cy_;
    const Y = y * this.cp_ - Z0 * this.sp_; const Z = y * this.sp_ + Z0 * this.cp_;
    const f = this.dist / (this.dist + Z);
    return [this.w * this.cx + X * f * this.unit, this.h * this.cy - Y * f * this.unit, Z, f];
  }
  line(a, b, color, width = 1, alpha = 1) {
    if (alpha <= 0.01) return;
    const A = this.p(...a), B = this.p(...b);
    const key = color + '|' + width + '|' + Math.round(alpha * 20) / 20;
    let g = this.batch.get(key); if (!g) { g = []; this.batch.set(key, g); }
    g.push(A[0], A[1], B[0], B[1]);
  }
  flush() {
    if (!this.batch.size) return; const { ctx } = this;
    for (const [key, g] of this.batch) { const [color, width, alpha] = key.split('|'); ctx.globalAlpha = +alpha; ctx.strokeStyle = color; ctx.lineWidth = +width; ctx.beginPath(); for (let i = 0; i < g.length; i += 4) { ctx.moveTo(g[i], g[i + 1]); ctx.lineTo(g[i + 2], g[i + 3]); } ctx.stroke(); }
    ctx.globalAlpha = 1; this.batch.clear();
  }
  // linea disegnata parzialmente (t 0..1) — per animazioni di tracciamento
  lineT(a, b, t, color, width = 1, alpha = 1) { if (t <= 0) return; const e = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; this.line(a, e, color, width, alpha); }
  poly(pts, fill, stroke, width = 1, alpha = 1) { this.flush(); const { ctx } = this; ctx.globalAlpha = alpha; ctx.beginPath(); pts.forEach((q, i) => { const P = this.p(...q); i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); }); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); } ctx.globalAlpha = 1; }
  dot(q, r, color, alpha = 1) { this.flush(); const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.fill(); ctx.globalAlpha = 1; return P; }
  ring(q, r, color, width = 1, alpha = 1) { this.flush(); const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; return P; }
  label(q, text, color, size = 11, align = 'left', dx = 8, dy = 4, alpha = 1) { this.flush(); const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `500 ${size}px "Mona Sans Mono", ui-monospace, monospace`; ctx.textAlign = align; ctx.fillText(text, P[0] + dx, P[1] + dy); ctx.globalAlpha = 1; return P; }
  // parallelepipedo a spigoli; t controlla il tracciamento progressivo degli spigoli
  box(x, y, z, w, h, d, color, width = 1, t = 1, alpha = 1) {
    const v = [[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d], [x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]];
    const e = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [7, 4]];
    e.forEach(([a, b], i) => { const k = clamp(t * e.length - i, 0, 1); this.lineT(v[a], v[b], k, color, width, alpha); });
    return v;
  }
  pointer(el, amount = 0.12) {
    const onMove = (ev) => { if (ev.pointerType && ev.pointerType !== 'mouse') return; const r = el.getBoundingClientRect(); const nx = (ev.clientX - r.left) / r.width - 0.5; const ny = (ev.clientY - r.top) / r.height - 0.5; this.tyaw = this.baseYaw + nx * amount * 2; this.tpitch = this.basePitch + ny * amount; this.onMove && this.onMove(); };
    this.baseYaw = this.yaw; this.basePitch = this.pitch;
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', () => { this.tyaw = this.baseYaw; this.tpitch = this.basePitch; this.onMove && this.onMove(); });
  }
}

/**
 * Avvia il ciclo di disegno solo quando visibile; rispetta prefers-reduced-motion (disegna lo stato finale statico).
 * loop:false → dopo "duration" il ciclo si ferma e riparte solo per il parallasse del puntatore (nessun consumo a riposo).
 */
export function run(canvas, draw, { duration = 0, loop = false, stage = null } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, visible = true, running = false; const t0 = performance.now();
  const settled = () => !loop && (performance.now() - t0) / 1000 > duration + 0.5 && (!stage || (Math.abs(stage.yaw - stage.tyaw) < 0.0008 && Math.abs(stage.pitch - stage.tpitch) < 0.0008));
  const frame = (now) => { draw((now - t0) / 1000, reduce); stage && stage.flush(); if (!reduce && visible && !settled()) raf = requestAnimationFrame(frame); else running = false; };
  const kick = () => { if (reduce || !visible || running) return; running = true; raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); else { cancelAnimationFrame(raf); running = false; } }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); running = false; } else kick(); });
  new ResizeObserver(() => { if (reduce) { draw(duration || 99, true); stage && stage.flush(); } else kick(); }).observe(canvas);
  if (stage) stage.onMove = kick;
  if (reduce) requestAnimationFrame(() => { draw(duration || 99, true); stage && stage.flush(); }); else kick();
  return kick;
}

export const C = { navy: '#041e42', blue7: '#103c80', blue6: '#005bc4', blue4: '#368ef5', blue3: '#7fb6f8', blue2: '#bcd8fb', ice: '#eaf2fc', grey: '#8a9bb0', line: '#c9d6e6' };
```

<a id="f37"></a>
### 37. `src/motion/filters.ts`

16 righe

```ts
// Filtri a chip per archivi (articoli, case study): mostra/nasconde gli elementi e gestisce lo stato vuoto.
export function initFilters() {
  document.querySelectorAll<HTMLElement>('[data-filter-root]').forEach((root) => {
    if (root.dataset.ready) return; root.dataset.ready = '1';
    const btns = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
    const items = [...root.querySelectorAll<HTMLElement>('[data-topic]')];
    const empty = root.querySelector<HTMLElement>('[data-empty]');
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filter; let n = 0;
      items.forEach((it) => { const on = f === '*' || it.dataset.topic === f; it.hidden = !on; if (on) n++; });
      if (empty) empty.hidden = n > 0;
    }));
  });
}
```

<a id="f38"></a>
### 38. `src/motion/header.ts`

100 righe

```ts
// Header: sticky non invasivo (si nasconde scendendo, riappare salendo), mega menu accessibile, drawer mobile.
export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const triggers = [...header.querySelectorAll<HTMLButtonElement>('[data-trigger]')];
  const panels = [...header.querySelectorAll<HTMLElement>('[data-panel]')];
  const wrap = header.querySelector<HTMLElement>('[data-mega-wrap]')!;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let open = -1;
  let openTimer = 0, closeTimer = 0;

  // ---- stato di scorrimento ----
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    const goingDown = y > lastY + 4, goingUp = y < lastY - 4;
    if (open < 0 && !document.body.classList.contains('mnav-open')) {
      if (goingDown && y > 280) header.classList.add('is-hidden');
      else if (goingUp || y < 280) header.classList.remove('is-hidden');
    }
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---- mega menu ----
  const setOpen = (i: number, focusFirst = false) => {
    if (i === open) return;
    const prev = open; open = i;
    triggers.forEach((t, k) => t.setAttribute('aria-expanded', String(k === i)));
    panels.forEach((p, k) => {
      if (k === i) { p.hidden = false; requestAnimationFrame(() => p.classList.add('is-open')); }
      else { p.classList.remove('is-open'); p.hidden = true; }
    });
    header.classList.toggle('mega-open', i >= 0);
    wrap.dataset.switch = prev >= 0 && i >= 0 ? 'true' : 'false';
    if (i >= 0) { header.classList.remove('is-hidden'); if (focusFirst) panels[i].querySelector<HTMLElement>('a')?.focus(); }
  };
  const close = () => setOpen(-1);

  triggers.forEach((t, i) => {
    t.addEventListener('click', () => { clearTimeout(openTimer); setOpen(open === i ? -1 : i); });
    t.addEventListener('pointerenter', (e) => {
      if ((e as PointerEvent).pointerType !== 'mouse' || !finePointer.matches) return;
      clearTimeout(closeTimer); clearTimeout(openTimer);
      openTimer = window.setTimeout(() => setOpen(i), open >= 0 ? 0 : 90);
    });
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(i, true); }
      if (e.key === 'ArrowRight') { e.preventDefault(); triggers[(i + 1) % triggers.length].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); triggers[(i - 1 + triggers.length) % triggers.length].focus(); }
    });
  });
  const leave = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; clearTimeout(openTimer); closeTimer = window.setTimeout(close, 260); };
  const enter = () => clearTimeout(closeTimer);
  header.addEventListener('pointerleave', leave);
  header.addEventListener('pointerenter', enter);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open >= 0) { const t = triggers[open]; close(); t.focus(); }
  });
  document.addEventListener('pointerdown', (e) => { if (open >= 0 && !header.contains(e.target as Node)) close(); });
  header.addEventListener('focusout', (e) => { const to = e.relatedTarget as Node | null; if (open >= 0 && to && !header.contains(to)) close(); });

  // Servizi: la macroarea attiva aggiorna il pannello di destra (hover, focus)
  header.querySelectorAll<HTMLElement>('[data-services]').forEach((box) => {
    const areas = [...box.querySelectorAll<HTMLElement>('[data-area]')];
    const subs = [...box.querySelectorAll<HTMLElement>('[data-sub]')];
    const show = (k: number) => { areas.forEach((a, j) => a.classList.toggle('is-active', j === k)); subs.forEach((s, j) => { const was = !s.hidden; s.hidden = j !== k; if (j === k && !was) { s.classList.remove('enter'); void s.offsetWidth; s.classList.add('enter'); } }); };
    areas.forEach((a, k) => {
      a.addEventListener('pointerenter', () => show(k));
      a.addEventListener('focus', () => show(k));
      a.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); areas[(k + 1) % areas.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); areas[(k - 1 + areas.length) % areas.length].focus(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); subs[k].querySelector<HTMLElement>('a')?.focus(); }
      });
    });
    subs.forEach((s, k) => s.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); areas[k].focus(); } }));
    show(Math.max(0, areas.findIndex((a) => a.getAttribute('aria-current') === 'page')));
  });

  // ---- drawer mobile ----
  const burger = header.querySelector<HTMLButtonElement>('[data-burger]')!;
  const mnav = header.querySelector<HTMLElement>('[data-mnav]')!;
  const levels = [...mnav.querySelectorAll<HTMLElement>('[data-level]')];
  const go = (id: string, dir: 'in' | 'out') => {
    levels.forEach((l) => { const on = l.dataset.level === id; l.hidden = !on; if (on) { l.dataset.dir = dir; l.querySelector<HTMLElement>('button, a')?.focus(); } });
  };
  const setMnav = (v: boolean) => {
    burger.setAttribute('aria-expanded', String(v)); burger.setAttribute('aria-label', v ? 'Chiudi il menu' : 'Apri il menu');
    mnav.hidden = !v; document.body.classList.toggle('mnav-open', v); header.classList.remove('is-hidden');
    if (v) go('root', 'in');
  };
  burger.addEventListener('click', () => setMnav(mnav.hidden));
  mnav.querySelectorAll<HTMLElement>('[data-open-level]').forEach((b) => b.addEventListener('click', () => go(b.dataset.openLevel!, 'in')));
  mnav.querySelectorAll<HTMLElement>('[data-back]').forEach((b) => b.addEventListener('click', () => go(b.dataset.back!, 'out')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mnav.hidden) { setMnav(false); burger.focus(); } });
  matchMedia('(min-width: 1101px)').addEventListener('change', (m) => { if (m.matches) setMnav(false); });
}
```

<a id="f39"></a>
### 39. `src/motion/home.ts`

107 righe

```ts
// Home: scena della hero, indice servizi con anteprima, selettore esigenze (tab accessibili).
export function initHome() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-scene]');
  if (canvas) {
    const start = async () => {
      await document.fonts?.load('500 11px "Mona Sans Mono"').catch(() => {});
      (await import('./scenes/hero')).default(canvas);
      canvas.classList.add('is-live');
    };
    // dopo il primo paint: il testo della hero (LCP) non aspetta la scena
    const later = () => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 300));
    document.readyState === 'complete' ? later() : addEventListener('load', later, { once: true });
  }

  // Indice servizi: hover/focus su una macroarea mostra la sua motion graphic
  document.querySelectorAll<HTMLElement>('[data-services-index]').forEach((box) => {
    const items = [...box.querySelectorAll<HTMLElement>('[data-idx]')];
    const panels = [...box.querySelectorAll<HTMLElement>('[data-panel-idx]')];
    const show = (i: number) => {
      items.forEach((it, k) => it.classList.toggle('is-active', k === i));
      panels.forEach((p, k) => { const was = !p.hidden; p.hidden = k !== i; if (k === i && !was) { p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); } });
      import('./area-graphics').then((m) => m.mountAreaGraphics());
    };
    items.forEach((it, i) => { it.addEventListener('pointerenter', () => show(i)); it.querySelector('a')?.addEventListener('focus', () => show(i)); });
    show(0);
  });

}

// CTA finale: le linee si tracciano quando la sezione entra in viewport
const cta = document.querySelector<HTMLElement>('.hcta');
if (cta) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { cta.classList.add('is-in'); o.disconnect(); } }, { threshold: 0.3 }).observe(cta);

// Sezione "Trasformiamo…": la linea blu parte dal titolo e si allunga seguendo lo scroll (lo scroll resta nativo).
// Con prefers-reduced-motion la linea è mostrata intera (--p non impostato = 1).
const lineSec = document.querySelector<HTMLElement>('[data-scroll-line]');
if (lineSec && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const grid = lineSec.querySelector<HTMLElement>('.hvalue-grid')!;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = grid.getBoundingClientRect(); const vh = innerHeight;
    // 0 quando il titolo entra nella metà bassa dello schermo, 1 quando la fine del testo arriva a ~60% dell'altezza
    const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / Math.max(1, r.height - vh * 0.15 + vh * 0.0)));
    grid.style.setProperty('--p', p.toFixed(4));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
}

// Banda servizi: pausa affidabile su puntatore e focus (oltre a :hover), e sospensione fuori dal viewport
const marquee = document.querySelector<HTMLElement>('[data-marquee]');
if (marquee) {
  const pause = (v: boolean) => marquee.classList.toggle('is-paused', v);
  marquee.addEventListener('pointerenter', () => pause(true));
  marquee.addEventListener('pointerleave', () => pause(false));
  marquee.addEventListener('focusin', () => pause(true));
  marquee.addEventListener('focusout', () => pause(false));
  new IntersectionObserver(([e]) => marquee.classList.toggle('is-offscreen', !e.isIntersecting)).observe(marquee);
}

// Carosello delle esigenze: frecce, trascinamento col mouse, swipe nativo, tastiera (frecce sulla traccia)
const car = document.querySelector<HTMLElement>('[data-carousel]');
if (car) {
  const track = car.querySelector<HTMLElement>('[data-car-track]')!;
  const prev = car.querySelector<HTMLButtonElement>('[data-car-prev]')!;
  const next = car.querySelector<HTMLButtonElement>('[data-car-next]')!;
  const count = car.querySelector<HTMLElement>('[data-car-count]')!;
  const cards = [...track.children] as HTMLElement[];
  const step = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || '0');
  const update = () => {
    const i = Math.round(track.scrollLeft / step());
    count.textContent = `${Math.min(i + 1, cards.length)} / ${cards.length}`;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.target !== track) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  // trascinamento col mouse (su touch lo swipe è nativo)
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - startX; if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-dragging'); } track.scrollLeft = startLeft - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (moved) { track.classList.remove('is-dragging'); const i = Math.round(track.scrollLeft / step()); track.scrollTo({ left: i * step(), behavior: 'smooth' }); } });
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  addEventListener('resize', update); update();
}

// Sfondo della sezione ricerca: caricato solo quando entra in viewport (desktop)
const resBg = document.querySelector<HTMLCanvasElement>('[data-research-bg]');
if (resBg && matchMedia('(min-width: 961px)').matches) {
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return; io.disconnect();
    (await import('./scenes/research')).default(resBg); resBg.classList.add('is-live');
  }, { rootMargin: '200px' });
  io.observe(resBg);
}

// Loghi partner: pausa fuori dal viewport (oltre a :hover nel CSS)
const logoMarquee = document.querySelector<HTMLElement>('[data-logo-marquee]');
if (logoMarquee) new IntersectionObserver(([e]) => logoMarquee.classList.toggle('is-offscreen', !e.isIntersecting)).observe(logoMarquee);
```

<a id="f40"></a>
### 40. `src/motion/reveal.ts`

23 righe

```ts
// Reveal editoriali (Livello 3). Il contenuto è visibile di default: si "armano" solo gli elementi che al
// caricamento sono sotto la piega, così non c'è mai un lampo di contenuto nascosto né testo invisibile senza JS.
// Rispetta prefers-reduced-motion. Gli elementi con data-reveal="stagger" rivelano i figli in sequenza.
export function initReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const vh = innerHeight;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
  els.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) return; // già visibile: nessuna animazione
    el.classList.add('is-armed');
    if (el.dataset.reveal === 'stagger') [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))));
    io.observe(el);
  });
}
```

<a id="f41"></a>
### 41. `src/motion/scenes/asset.ts`

39 righe

```ts
// @ts-nocheck
// Asset Management — Asset Lifecycle: un asset al centro, collegato in un ciclo a documentazione,
// manutenzione, dati operativi, sensori e informazioni tecniche; un impulso percorre il ciclo.
import { Stage, run, C, seq, easeOut, lerp, TAU } from '../engine';

export default function asset(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.75, pitch: 0.62, dist: 2600, scale: 1.2 });
  s.cx = 0.5; s.cy = 0.55;
  s.pointer(canvas.parentElement, 0.08);
  const items = ['Documentazione', 'Manutenzione', 'Dati operativi', 'Sensori', 'Informazioni tecniche'];
  const R = 210;
  const pos = (i) => { const a = (i / items.length) * TAU - Math.PI / 2; return [Math.cos(a) * R, 0, Math.sin(a) * R]; };

  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.6));
    // anello del ciclo di vita
    const N = 90; for (let i = 0; i < N * kIn; i++) { const a0 = (i / N) * TAU, a1 = ((i + 1) / N) * TAU; s.line([Math.cos(a0) * R, 0, Math.sin(a0) * R], [Math.cos(a1) * R, 0, Math.sin(a1) * R], C.blue3, 1.2); }
    for (let i = -4; i <= 4; i++) { s.line([i * 70, 0, -300], [i * 70, 0, 300], C.line, 1, 0.5 * kIn); s.line([-300, 0, i * 70], [300, 0, i * 70], C.line, 1, 0.5 * kIn); }
    // asset: pompa/macchina stilizzata (parallelepipedo + cilindro)
    const h = 90 * easeOut(seq(t, 0.3, 1.6));
    s.poly([[-50, 0, 40], [50, 0, 40], [50, h, 40], [-50, h, 40]], 'rgba(188,216,251,0.45)', null);
    s.poly([[50, 0, -40], [50, 0, 40], [50, h, 40], [50, h, -40]], 'rgba(127,182,248,0.3)', null);
    s.box(-50, 0, -40, 100, h, 80, C.navy, 1.4);
    for (let i = 0; i < 24; i++) { const a0 = (i / 24) * TAU, a1 = ((i + 1) / 24) * TAU; s.line([Math.cos(a0) * 24, h, Math.sin(a0) * 24], [Math.cos(a1) * 24, h, Math.sin(a1) * 24], C.navy, 1.1); s.line([Math.cos(a0) * 24, h + 40, Math.sin(a0) * 24], [Math.cos(a1) * 24, h + 40, Math.sin(a1) * 24], C.navy, 1.1); }
    s.line([-24, h, 0], [-24, h + 40, 0], C.navy, 1); s.line([24, h, 0], [24, h + 40, 0], C.navy, 1);
    // nodi del ciclo con collegamento all'asset
    items.forEach((label, i) => {
      const k = easeOut(seq(t, 0.8 + i * 0.15, 1.8 + i * 0.15)); if (k <= 0) return;
      const p = pos(i);
      for (let j = 0; j < 10; j += 2) s.line([lerp(0, p[0], j / 10), 40, lerp(0, p[2], j / 10)], [lerp(0, p[0], (j + 1) / 10), 40, lerp(0, p[2], (j + 1) / 10)], C.blue4, 1, 0.6 * k);
      s.dot(p, 5, C.blue6, k); s.ring(p, 11, C.blue4, 1, 0.5 * k);
      s.label(p, label, C.navy, 11, 'left', 14, 4, k);
    });
    // impulso che percorre il ciclo
    if (!reduce && t > 2.6) { const u = ((t - 2.6) * 0.12) % 1; const a = u * TAU - Math.PI / 2; s.dot([Math.cos(a) * R, 0, Math.sin(a) * R], 4, C.blue4, 0.95); s.ring([Math.cos(a) * R, 0, Math.sin(a) * R], 10, C.blue4, 1, 0.4); }
  }, { duration: 14, stage: s });
}
```

<a id="f42"></a>
### 42. `src/motion/scenes/bim.ts`

59 righe

```ts
// @ts-nocheck
// BIM — Physical to Digital: rilievo (nuvola di punti) → wireframe → modello informativo con solai e informazioni.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from '../engine';

export default function bim(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.6, pitch: 0.42, dist: 2400, scale: 1.25 });
  s.cx = 0.5; s.cy = 0.7;
  s.pointer(canvas.parentElement, 0.1);
  const rnd = mulberry(11);
  const vols = [
    { x: -120, z: -90, w: 240, d: 180, h: 96, floors: 3, y0: 0 },
    { x: -80, z: -60, w: 150, d: 120, h: 230, y0: 96, floors: 7 },
  ];
  const pts = [];
  vols.forEach((v) => {
    const faces = [
      (u, w) => [v.x + u * v.w, v.y0 + w * v.h, v.z + v.d], (u, w) => [v.x + v.w, v.y0 + w * v.h, v.z + u * v.d],
      (u, w) => [v.x + u * v.w, v.y0 + w * v.h, v.z], (u, w) => [v.x, v.y0 + w * v.h, v.z + u * v.d], (u, w) => [v.x + u * v.w, v.y0 + v.h, v.z + w * v.d],
    ];
    faces.forEach((f, fi) => { const n = fi === 4 ? 220 : 440; for (let i = 0; i < n; i++) { const q = f(rnd(), rnd()); pts.push([q[0] + (rnd() - 0.5) * 3, q[1] + (rnd() - 0.5) * 3, q[2] + (rnd() - 0.5) * 3, rnd()]); } });
  });
  for (let i = 0; i < 700; i++) { const a = rnd() * TAU, r = 150 + rnd() * 200; pts.push([Math.cos(a) * r * 1.2, 0, Math.sin(a) * r, rnd()]); }

  run(canvas, (t) => {
    s.begin();
    const ctx = s.ctx;
    const scanY = lerp(-10, 340, easeInOut(seq(t, 0.1, 2.4)));
    const kWire = easeOut(seq(t, 2.0, 3.6));
    const kSolid = easeOut(seq(t, 3.4, 4.6));
    // griglia di base
    for (let i = -5; i <= 5; i++) { s.line([i * 60, 0, -300], [i * 60, 0, 300], C.line, 1, 0.6); s.line([-300, 0, i * 60], [300, 0, i * 60], C.line, 1, 0.6); }
    if (kSolid > 0) vols.forEach((v) => {
      s.poly([[v.x, v.y0, v.z + v.d], [v.x + v.w, v.y0, v.z + v.d], [v.x + v.w, v.y0 + v.h, v.z + v.d], [v.x, v.y0 + v.h, v.z + v.d]], 'rgba(188,216,251,0.42)', null, 1, kSolid);
      s.poly([[v.x + v.w, v.y0, v.z], [v.x + v.w, v.y0, v.z + v.d], [v.x + v.w, v.y0 + v.h, v.z + v.d], [v.x + v.w, v.y0 + v.h, v.z]], 'rgba(127,182,248,0.32)', null, 1, kSolid);
      s.poly([[v.x, v.y0 + v.h, v.z], [v.x + v.w, v.y0 + v.h, v.z], [v.x + v.w, v.y0 + v.h, v.z + v.d], [v.x, v.y0 + v.h, v.z + v.d]], 'rgba(234,242,252,0.85)', null, 1, kSolid);
      for (let f = 1; f < v.floors; f++) { const y = v.y0 + (v.h / v.floors) * f; s.line([v.x, y, v.z + v.d], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); s.line([v.x + v.w, y, v.z], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); }
    });
    if (kWire > 0) vols.forEach((v) => s.box(v.x, v.y0, v.z, v.w, v.h, v.d, C.navy, 1.3, kWire));
    if (kWire > 0.5) for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) { const x = -120 + i * 80, z = -90 + j * 90; s.line([x, 0, z], [x, 96, z], C.blue6, 0.8, (kWire - 0.5) * 1.2); }
    s.flush();
    const fade = 1 - 0.78 * kWire;
    for (const q of pts) {
      if (q[1] > scanY) continue;
      const near = clamp(1 - (scanY - q[1]) / 26, 0, 1);
      const P = s.p(q[0], q[1], q[2]);
      ctx.globalAlpha = clamp((0.35 + 0.55 * q[3]) * fade + near * 0.6, 0, 1);
      ctx.fillStyle = near > 0.2 ? C.blue4 : C.blue6;
      const r = 1.1 * P[3] + near * 1.2; ctx.fillRect(P[0] - r / 2, P[1] - r / 2, r, r);
    }
    ctx.globalAlpha = 1;
    if (t < 2.8) { const a = 1 - seq(t, 2.3, 2.8); s.poly([[-240, scanY, -190], [240, scanY, -190], [240, scanY, 190], [-240, scanY, 190]], 'rgba(54,142,245,0.07)', C.blue4, 1, a); s.label([240, scanY, 190], 'Nuvola di punti', C.navy, 11, 'left', 10, 4, a); }
    if (kSolid > 0) {
      const P = s.dot([70, 228, 60], 4, C.blue6, kSolid);
      ctx.globalAlpha = kSolid; ctx.strokeStyle = C.navy; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(P[0] + 46, P[1] - 46); ctx.lineTo(P[0] + 150, P[1] - 46); ctx.stroke();
      ctx.fillStyle = C.navy; ctx.font = '500 11px "Mona Sans Mono", monospace'; ctx.fillText('Modello BIM', P[0] + 50, P[1] - 52); ctx.globalAlpha = 1;
    }
  }, { duration: 6, stage: s });
}
```

<a id="f43"></a>
### 43. `src/motion/scenes/certification.ts`

28 righe

```ts
// @ts-nocheck
// Certificazioni: quattro profili BIM (UNI 11337) come pilastri di requisiti che si completano e vengono
// verificati in sequenza. Linguaggio preciso e istituzionale; animazione breve, poi statica.
import { Stage, run, C, seq, easeOut, lerp } from '../engine';

export default function certification(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.62, pitch: 0.42, dist: 2600, scale: 1.2 });
  s.cx = 0.5; s.cy = 0.7;
  s.pointer(canvas.parentElement, 0.06);
  const profiles = ['BIM Specialist', 'BIM Coordinator', 'CDE Manager', 'BIM Manager'];
  run(canvas, (t) => {
    s.begin();
    for (let g = -5; g <= 5; g++) { s.line([g * 60, 0, -220], [g * 60, 0, 220], C.line, 1, 0.45); }
    profiles.forEach((p, i) => {
      const x = -210 + i * 140, h = 120 + i * 40;
      const k = easeOut(seq(t, 0.2 + i * 0.25, 1.4 + i * 0.25)); if (k <= 0) return;
      const hh = h * k;
      s.poly([[x, 0, 40], [x + 70, 0, 40], [x + 70, hh, 40], [x, hh, 40]], 'rgba(188,216,251,0.4)', null);
      s.poly([[x + 70, 0, -20], [x + 70, 0, 40], [x + 70, hh, 40], [x + 70, hh, -20]], 'rgba(127,182,248,0.28)', null);
      s.box(x, 0, -20, 70, hh, 60, C.navy, 1.3);
      // requisiti: tacche che si spuntano
      const n = 3 + i;
      for (let r = 0; r < n; r++) { const y = (hh / (n + 1)) * (r + 1); const done = seq(t, 1.6 + i * 0.25 + r * 0.08, 1.8 + i * 0.25 + r * 0.08); s.line([x + 10, y, 40], [x + 46, y, 40], done > 0 ? C.blue6 : C.grey, 1, 0.9); if (done > 0) s.dot([x + 56, y, 40], 2.6, C.blue4, done); }
      s.label([x + 35, hh, 10], p, C.navy, 11, 'center', 0, -14, easeOut(seq(t, 1.2 + i * 0.25, 2 + i * 0.25)));
    });
  }, { duration: 3.4, stage: s });
}
```

<a id="f44"></a>
### 44. `src/motion/scenes/gis.ts`

56 righe

```ts
// @ts-nocheck
// GIS — Layered Geography: griglia geografica, curve di livello, reti e infrastrutture su livelli che si separano
// e si ricompongono seguendo lo scroll (senza alterarlo).
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from '../engine';

export default function gis(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.7, pitch: 0.55, dist: 2600, scale: 1.2 });
  s.cx = 0.5; s.cy = 0.52;
  s.pointer(canvas.parentElement, 0.08);
  const rnd = mulberry(23);
  const contours = Array.from({ length: 7 }, (_, k) => { const r0 = 30 + k * 30, ph = rnd() * TAU; return Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * TAU; const r = r0 * (1 + 0.16 * Math.sin(a * 3 + ph) + 0.06 * Math.sin(a * 7)); return [40 + Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.9 - 20]; }); });
  const roads = [[[-260, 30], [260, -10]], [[-40, -240], [-10, 240]], [[120, -240], [190, 240]], [[-260, -150], [260, -170]]];
  const nodes = Array.from({ length: 12 }, () => [(rnd() - 0.5) * 460, (rnd() - 0.5) * 420]);
  const edges = []; nodes.forEach((a, i) => nodes.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1])]).filter(([j]) => j > i).sort((x, y) => x[1] - y[1]).slice(0, 2).forEach(([j]) => edges.push([i, j])));
  const parcels = Array.from({ length: 10 }, () => [-240 + rnd() * 400, -220 + rnd() * 340, 40 + rnd() * 70, 30 + rnd() * 60]);
  const E = 260;
  const layer = (y, a) => s.poly([[-E, y, -E], [E, y, -E], [E, y, E], [-E, y, E]], 'rgba(255,255,255,0.82)', C.line, 1, a);
  const layerTint = (y, a) => s.poly([[-E, y, -E], [E, y, -E], [E, y, E], [-E, y, E]], 'rgba(234,242,252,0.55)', null, 1, a);
  const fig = canvas.parentElement;
  let scrollK = 0.5;
  const onScroll = () => { const r = fig.getBoundingClientRect(); scrollK = clamp(1 - (r.top + r.height * 0.5) / innerHeight, 0, 1); };
  onScroll();

  const kick = run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.4));
    // separazione: cresce entrando, massima a metà viewport, si ricompone uscendo
    const timeSplit = easeInOut(seq(t, 0.6, 2.4));
    const k = reduce ? 0.8 : timeSplit * (0.45 + 0.55 * Math.sin(Math.PI * clamp(scrollK * 1.15, 0, 1)));
    const gap = lerp(8, 92, k);
    const ys = [-1.5, -0.5, 0.5, 1.5].map((m) => m * gap);
    // livello 1: catasto / particelle + griglia geografica
    layer(ys[0], kIn); layerTint(ys[0], kIn * 0.6);
    for (let g = -4; g <= 4; g++) { s.line([g * 60, ys[0], -E], [g * 60, ys[0], E], C.line, 1, kIn); s.line([-E, ys[0], g * 60], [E, ys[0], g * 60], C.line, 1, kIn); }
    parcels.forEach(([x, z, w, d]) => s.poly([[x, ys[0], z], [x + w, ys[0], z], [x + w, ys[0], z + d], [x, ys[0], z + d]], null, C.blue7, 1, kIn * 0.55));
    // livello 2: curve di livello
    layer(ys[1], kIn);
    contours.forEach((ring, j) => { for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; s.line([p[0], ys[1], p[1]], [q[0], ys[1], q[1]], j % 3 === 0 ? C.blue6 : C.blue3, j % 3 === 0 ? 1.3 : 1, kIn); } });
    // livello 3: infrastrutture
    layer(ys[2], kIn);
    roads.forEach(([p, q]) => { s.line([p[0], ys[2], p[1]], [q[0], ys[2], q[1]], C.navy, 2.4, kIn); s.line([p[0], ys[2], p[1] + 6], [q[0], ys[2], q[1] + 6], C.blue3, 1, kIn); });
    // livello 4: reti tecnologiche (nodi e collegamenti)
    layer(ys[3], kIn);
    edges.forEach(([i, j]) => s.line([nodes[i][0], ys[3], nodes[i][1]], [nodes[j][0], ys[3], nodes[j][1]], C.blue6, 1.1, kIn));
    nodes.forEach((n, i) => s.dot([n[0], ys[3], n[1]], 3.2, i % 4 ? C.navy : C.blue4, kIn));
    // spigoli verticali (registrazione dei livelli: stesse coordinate)
    [[-E, -E], [E, -E], [E, E], [-E, E]].forEach(([x, z]) => s.line([x, ys[0], z], [x, ys[3], z], C.blue4, 1, 0.5 * k));
    s.label([E, ys[3], E], 'Reti', C.navy, 11, 'left', 12, 4, k);
    s.label([E, ys[2], E], 'Infrastrutture', C.navy, 11, 'left', 12, 4, k);
    s.label([E, ys[1], E], 'Territorio', C.navy, 11, 'left', 12, 4, k);
    s.label([E, ys[0], E], 'Urbanistica', C.navy, 11, 'left', 12, 4, k);
  }, { duration: 3, stage: s });
  // la separazione dei livelli segue lo scroll: si ridisegna solo quando la pagina scorre
  addEventListener('scroll', () => { onScroll(); kick(); }, { passive: true });
}
```

<a id="f45"></a>
### 45. `src/motion/scenes/hero.ts`

67 righe

```ts
// @ts-nocheck
// Hero Home — Concept A "Connected Digital World" (selezionato, vedi CREATIVE-RESEARCH.md › Valutazione hero).
// Territorio con curve di livello, edifici, ponte e stabilimento si tracciano; sopra, i nodi dei domini si
// accendono e confluiscono nel nodo di System Integration. Su mobile la scena è più compatta.
import { Stage, run, C, seq, easeOut, lerp, mulberry, TAU, clamp } from '../engine';

export default function hero(canvas: HTMLCanvasElement) {
  const mobile = () => canvas.clientWidth < 760;
  const s = new Stage(canvas, { yaw: -0.72, pitch: 0.5, dist: 2200, scale: 0.8 });
  const place = () => { if (mobile()) { s.cx = 0.52; s.cy = 0.62; s.scale = 1.08; } else { s.cx = 0.72; s.cy = 0.64; s.scale = 0.8; } s.resize(); };
  place(); new ResizeObserver(place).observe(canvas);
  s.pointer(canvas.closest('section') || canvas.parentElement, 0.07);
  const rnd = mulberry(7);
  const contours = Array.from({ length: 7 }, (_, k) => { const r0 = 40 + k * 26; const ph = rnd() * TAU; return Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * TAU; const r = r0 * (1 + 0.16 * Math.sin(a * 3 + ph) + 0.08 * Math.sin(a * 5 + k)); return [-200 + Math.cos(a) * r * 1.2, 0, -110 + Math.sin(a) * r]; }); });
  const buildings = [{ x: 60, z: -170, w: 70, d: 60, h: 210, floors: 9 }, { x: 150, z: -150, w: 54, d: 54, h: 140, floors: 6 }, { x: 40, z: -80, w: 110, d: 46, h: 80, floors: 3 }];
  const nodes = [
    { id: 'BIM', p: [190, 300, -175], base: [100, 210, -140] }, { id: 'GIS', p: [-250, 240, -110], base: [-200, 0, -110] },
    { id: 'Manufacturing', p: [270, 240, 150], base: [270, 76, 150] }, { id: 'Infrastrutture', p: [-150, 220, 210], base: [-150, 60, 212] },
    { id: 'Asset Management', p: [60, 210, 110], base: [60, 0, 110] }, { id: 'IoT', p: [330, 300, -40], base: [330, 0, -40] },
  ];
  const hub = { id: 'System Integration', p: [-120, 520, 40] };
  const arcPt = (a, b, u, lift = 60) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * lift, lerp(a[2], b[2], u)];

  run(canvas, (t, reduce) => {
    s.begin();
    const small = mobile();
    const ga = easeOut(seq(t, 0, 1.2));
    for (let i = -8; i <= 8; i++) { const f = 1 - Math.abs(i) / 9; s.line([i * 50, 0, -400], [i * 50, 0, 400], C.line, 1, ga * f * 0.75); s.line([-400, 0, i * 50], [400, 0, i * 50], C.line, 1, ga * f * 0.75); }
    contours.forEach((ring, k) => { const tk = easeOut(seq(t, 0.3 + k * 0.12, 1.6 + k * 0.12)); const n = Math.floor(ring.length * tk); for (let i = 0; i < n; i++) s.line(ring[i], ring[(i + 1) % ring.length], k % 3 === 0 ? C.blue6 : C.blue3, k % 3 === 0 ? 1.2 : 1, 0.85); });
    buildings.forEach((b, i) => {
      const tb = easeOut(seq(t, 0.7 + i * 0.25, 2.1 + i * 0.25)); const hh = b.h * tb;
      if (hh > 1) { s.poly([[b.x, 0, b.z + b.d], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(188,216,251,0.38)', null); s.poly([[b.x + b.w, 0, b.z], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x + b.w, hh, b.z]], 'rgba(127,182,248,0.26)', null); s.poly([[b.x, hh, b.z], [b.x + b.w, hh, b.z], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(255,255,255,0.92)', null); }
      s.box(b.x, 0, b.z, b.w, hh, b.d, C.navy, 1.3, 1);
      for (let f = 1; f < b.floors; f++) { const y = (b.h / b.floors) * f; if (y > hh) break; s.line([b.x, y, b.z + b.d], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55); s.line([b.x + b.w, y, b.z], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55); }
    });
    // ponte
    const tb = easeOut(seq(t, 1.1, 2.6)); const x0 = -330, x1 = 30, z = 200, deck = 60;
    s.lineT([x0, deck, z], [x1, deck, z], tb, C.navy, 1.6); s.lineT([x0, deck, z + 24], [x1, deck, z + 24], tb, C.navy, 1);
    for (let i = 0; i < 24; i++) { const u0 = i / 24, u1 = (i + 1) / 24; if (u1 > tb) break; const arc = (u) => [lerp(x0, x1, u), deck + Math.sin(u * Math.PI) * 110, z + 12]; s.line(arc(u0), arc(u1), C.blue6, 1.4); if (i % 2 === 0) s.line(arc(u0), [arc(u0)[0], deck, z + 12], C.blue3, 0.8, 0.8); }
    [x0, x1].forEach((x) => s.line([x, 0, z + 12], [x, deck, z + 12], C.navy, 1.2, tb));
    // stabilimento + silo
    const tf = easeOut(seq(t, 1.4, 2.9)); const fx = 200, fz = 110, fw = 140, fd = 80, fh = 50;
    s.poly([[fx, 0, fz + fd], [fx + fw, 0, fz + fd], [fx + fw, fh * tf, fz + fd], [fx, fh * tf, fz + fd]], 'rgba(188,216,251,0.3)', null);
    s.box(fx, 0, fz, fw, fh * tf, fd, C.navy, 1.3);
    for (let i = 0; i < 4; i++) { const xa = fx + (fw / 4) * i, xb = xa + fw / 4, yy = fh * tf; s.lineT([xa, yy, fz], [xa, yy + 26, fz], tf, C.navy, 1.1); s.lineT([xa, yy + 26, fz], [xb, yy, fz], tf, C.navy, 1.1); s.lineT([xa, yy + 26, fz], [xa, yy + 26, fz + fd], tf, C.blue6, 0.8, 0.7); }
    const cx = 340, cz = 70, r = 22, H = 120 * tf;
    for (let i = 0; i < 24; i++) { const a0 = (i / 24) * TAU, a1 = ((i + 1) / 24) * TAU; s.line([cx + Math.cos(a0) * r, 0, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, 0, cz + Math.sin(a1) * r], C.navy, 1); s.line([cx + Math.cos(a0) * r, H, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, H, cz + Math.sin(a1) * r], C.navy, 1); }
    s.line([cx - r, 0, cz], [cx - r, H, cz], C.navy, 1); s.line([cx + r, 0, cz], [cx + r, H, cz], C.navy, 1);
    // livello dati
    const tn = seq(t, 2.3, 3.2);
    nodes.forEach((n, i) => {
      const k = easeOut(clamp(tn * 1.6 - i * 0.1, 0, 1)); if (k <= 0) return;
      for (let j = 0; j < 14; j += 2) { const u0 = j / 14, u1 = (j + 1) / 14; if (u1 > k) break; s.line([n.base[0], lerp(n.base[1], n.p[1], u0), n.base[2]], [n.base[0], lerp(n.base[1], n.p[1], u1), n.base[2]], C.blue4, 1, 0.7); }
      s.dot(n.p, 4.5, C.blue6, k); s.ring(n.p, 9 + (reduce ? 0 : 2 * Math.sin(t * 2 + i)), C.blue4, 1, 0.5 * k);
      if (!small) s.label(n.p, n.id, C.navy, 11, 'left', 12, 4, k);
    });
    const th = easeOut(seq(t, 2.8, 3.6));
    if (th > 0) { s.dot(hub.p, 7, C.navy, th); s.ring(hub.p, 16, C.blue4, 1.2, 0.7 * th); s.ring(hub.p, 26 + (reduce ? 0 : 3 * Math.sin(t * 1.4)), C.blue3, 1, 0.4 * th); s.label(hub.p, hub.id, C.navy, small ? 10 : 12, 'left', 22, 5, th); }
    nodes.forEach((n, i) => {
      const ta = easeOut(seq(t, 3.0 + i * 0.12, 4.0 + i * 0.12)); if (ta <= 0) return;
      for (let j = 0; j < 30 * ta; j++) s.line(arcPt(n.p, hub.p, j / 30), arcPt(n.p, hub.p, (j + 1) / 30), C.blue4, 1.1, 0.75);
      if (ta >= 1 && !reduce) for (let q = 0; q < 2; q++) { const u = (t * 0.22 + i * 0.17 + q * 0.5) % 1; s.dot(arcPt(n.p, hub.p, (i + q) % 2 ? u : 1 - u), 2.6, C.blue6, 0.95); }
    });
    [[0, 1], [0, 4], [2, 5], [3, 1], [2, 4]].forEach(([a, b], i) => { const tl = easeOut(seq(t, 3.6 + i * 0.1, 4.4 + i * 0.1)); if (tl <= 0) return; for (let j = 0; j < 24 * tl; j += 2) s.line(arcPt(nodes[a].p, nodes[b].p, j / 24, 20), arcPt(nodes[a].p, nodes[b].p, (j + 1) / 24, 20), C.blue3, 1, 0.55); });
  }, { duration: 16, stage: s });
}
```

<a id="f46"></a>
### 46. `src/motion/scenes/integration.ts`

33 righe

```ts
// @ts-nocheck
// System Integration — Connected Intelligence: piattaforme su due livelli (dati fisici / applicazioni)
// collegate da un nodo di integrazione, con pacchetti di dati in transito in entrambe le direzioni.
import { Stage, run, C, seq, easeOut, lerp, TAU } from '../engine';

export default function integration(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.78, pitch: 0.5, dist: 2600, scale: 1.15 });
  s.cx = 0.5; s.cy = 0.58;
  s.pointer(canvas.parentElement, 0.1);
  const lower = ['BIM', 'GIS', 'IoT', 'CMMS', 'EAM'];
  const upper = ['ERP', 'Digital Twin', 'AI', 'Data platform', 'Applicazioni Enterprise'];
  const ring = (labels, r, y, rot) => labels.map((l, i) => { const a = (i / labels.length) * TAU + rot; return { l, p: [Math.cos(a) * r, y, Math.sin(a) * r] }; });
  const A = ring(lower, 230, 0, 0.3), B = ring(upper, 190, 220, 0.9);
  const hub = [0, 110, 0];
  const arc = (a, b, u, lift = 30) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * lift, lerp(a[2], b[2], u)];

  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.4));
    // piani dei due livelli
    [0, 220].forEach((y, i) => { const E = i ? 230 : 270; s.poly([[-E, y, -E], [E, y, -E], [E, y, E], [-E, y, E]], i ? 'rgba(234,242,252,0.5)' : 'rgba(255,255,255,0.7)', C.line, 1, kIn); });
    for (let g = -4; g <= 4; g++) { s.line([g * 67, 0, -270], [g * 67, 0, 270], C.line, 1, 0.45 * kIn); s.line([-270, 0, g * 67], [270, 0, g * 67], C.line, 1, 0.45 * kIn); }
    const kHub = easeOut(seq(t, 0.6, 1.6));
    [...A, ...B].forEach((n, i) => {
      const k = easeOut(seq(t, 0.9 + i * 0.07, 2.2 + i * 0.07)); if (k <= 0) return;
      const M = 26; for (let j = 0; j < M * k; j++) s.line(arc(n.p, hub, j / M), arc(n.p, hub, (j + 1) / M), C.blue4, 1.1, 0.75);
      if (!reduce && k >= 1) for (let q = 0; q < 2; q++) { const u = (t * 0.25 + i * 0.13 + q * 0.5) % 1; s.dot(arc(n.p, hub, (i + q) % 2 ? u : 1 - u), 2.6, C.blue6, 0.95); }
      s.dot(n.p, 5, C.blue6, k); s.ring(n.p, 11, C.blue4, 1, 0.4 * k); s.label(n.p, n.l, C.navy, 11, 'left', 14, 4, k);
    });
    s.dot(hub, 8, C.navy, kHub); s.ring(hub, 18, C.blue4, 1.2, 0.7 * kHub); s.ring(hub, 30 + (reduce ? 0 : 3 * Math.sin(t * 1.5)), C.blue3, 1, 0.45 * kHub);
  }, { duration: 14, stage: s });
}
```

<a id="f47"></a>
### 47. `src/motion/scenes/it.ts`

48 righe

```ts
// @ts-nocheck
// Soluzioni IT — Digital Infrastructure: rack di server, postazioni e rete; un perimetro tratteggiato
// (sicurezza perimetrale) e copie di backup replicate verso un secondo sito. Nessun lucchetto.
import { Stage, run, C, seq, easeOut, lerp, TAU } from '../engine';

export default function it(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.68, pitch: 0.5, dist: 2600, scale: 1.15 });
  s.cx = 0.5; s.cy = 0.6;
  s.pointer(canvas.parentElement, 0.08);
  const racks = [[-120, -60], [-60, -60], [0, -60]];
  const clients = [[-200, 140], [-80, 170], [40, 160], [150, 120]];
  const backup = [230, -150];

  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.6));
    for (let g = -5; g <= 5; g++) { s.line([g * 60, 0, -300], [g * 60, 0, 300], C.line, 1, 0.45 * kIn); s.line([-300, 0, g * 60], [300, 0, g * 60], C.line, 1, 0.45 * kIn); }
    // perimetro
    const kP = easeOut(seq(t, 1.2, 2.4));
    const P = [[-260, 0, -140], [80, 0, -140], [80, 0, 230], [-260, 0, 230]];
    for (let e = 0; e < 4; e++) { const a = P[e], b = P[(e + 1) % 4]; const M = 30; for (let j = 0; j < M * kP; j += 2) s.line([lerp(a[0], b[0], j / M), 0, lerp(a[2], b[2], j / M)], [lerp(a[0], b[0], (j + 1) / M), 0, lerp(a[2], b[2], (j + 1) / M)], C.blue6, 1.4); }
    s.label([-260, 0, 230], 'Sicurezza perimetrale', C.navy, 11, 'left', 6, 18, kP);
    // rack
    racks.forEach(([x, z], i) => {
      const h = 150 * easeOut(seq(t, 0.2 + i * 0.15, 1.4 + i * 0.15));
      s.poly([[x, 0, z + 40], [x + 44, 0, z + 40], [x + 44, h, z + 40], [x, h, z + 40]], 'rgba(188,216,251,0.45)', null);
      s.box(x, 0, z, 44, h, 40, C.navy, 1.2);
      for (let u = 1; u < 8; u++) { const y = (h / 8) * u; s.line([x + 4, y, z + 40], [x + 40, y, z + 40], C.blue6, 0.8, 0.7); if (!reduce && ((u + i + Math.floor(t * 2)) % 5 === 0)) s.dot([x + 36, y - 6, z + 40], 1.8, C.blue4, 0.9); }
    });
    // postazioni collegate
    clients.forEach(([x, z], i) => {
      const k = easeOut(seq(t, 0.8 + i * 0.12, 1.8 + i * 0.12)); if (k <= 0) return;
      s.box(x - 16, 0, z - 10, 32, 22, 20, C.navy, 1, k);
      s.line([x, 22, z], [-38, 150, -40], C.blue4, 1, 0.5 * k);
      if (!reduce && k >= 1) { const u = (t * 0.3 + i * 0.25) % 1; s.dot([lerp(x, -38, u), lerp(22, 150, u), lerp(z, -40, u)], 2.4, C.blue6, 0.9); }
    });
    // replica di backup verso il secondo sito
    const kB = easeOut(seq(t, 1.8, 2.8));
    if (kB > 0) {
      s.box(backup[0], 0, backup[1], 50, 70, 46, C.navy, 1.2, kB);
      const a = [44, 120, -40], b = [backup[0] + 25, 70, backup[1] + 23];
      const M = 24; for (let j = 0; j < M * kB; j += 2) s.line([lerp(a[0], b[0], j / M), lerp(a[1], b[1], j / M) + Math.sin((j / M) * Math.PI) * 60, lerp(a[2], b[2], j / M)], [lerp(a[0], b[0], (j + 1) / M), lerp(a[1], b[1], (j + 1) / M) + Math.sin(((j + 1) / M) * Math.PI) * 60, lerp(a[2], b[2], (j + 1) / M)], C.blue4, 1.2);
      s.label(b, 'Backup', C.navy, 11, 'left', 30, 4, kB);
      if (!reduce) { const u = (t * 0.2) % 1; s.dot([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 60, lerp(a[2], b[2], u)], 3, C.blue6, 0.95); }
    }
  }, { duration: 14, stage: s });
}
```

<a id="f48"></a>
### 48. `src/motion/scenes/manufacturing.ts`

44 righe

```ts
// @ts-nocheck
// Manufacturing — Exploded View: un gruppo flangia-albero-cuscinetto si scompone lungo l'asse,
// con quote e richiami ai componenti come in un modello CAD.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, TAU } from '../engine';

export default function manufacturing(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.55, pitch: 0.35, dist: 2400, scale: 1.25 });
  s.cx = 0.5; s.cy = 0.56;
  s.pointer(canvas.parentElement, 0.1);
  // parti: anelli coassiali lungo l'asse x
  const parts = [
    { x: -40, r1: 150, r0: 40, w: 26, holes: 8, label: 'Flangia', off: -190 },
    { x: 10, r1: 70, r0: 40, w: 50, label: 'Cuscinetto', off: -60 },
    { x: 80, r1: 40, r0: 0, w: 220, label: 'Albero', off: 70 },
    { x: 130, r1: 110, r0: 40, w: 20, holes: 6, label: 'Coperchio', off: 230 },
  ];
  const N = 48;
  const ring = (x, r, a, col, w = 1) => { for (let i = 0; i < N; i++) { const a0 = (i / N) * TAU, a1 = ((i + 1) / N) * TAU; s.line([x, Math.cos(a0) * r, Math.sin(a0) * r], [x, Math.cos(a1) * r, Math.sin(a1) * r], col, w, a); } };
  const disc = (x, r, fill, a) => { const pts = Array.from({ length: N }, (_, i) => { const q = (i / N) * TAU; return [x, Math.cos(q) * r, Math.sin(q) * r]; }); s.poly(pts, fill, null, 1, a); };

  run(canvas, (t) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.6));
    const kEx = easeInOut(seq(t, 1.4, 3.4));
    // asse
    s.line([-320, 0, 0], [400, 0, 0], C.blue4, 1, 0.6 * kIn);
    parts.forEach((p, idx) => {
      const x = lerp(p.x, p.x + p.off, kEx);
      const a = Math.min(1, kIn * 1.3 - idx * 0.1);
      if (a <= 0) return;
      disc(x, p.r1, 'rgba(234,242,252,0.7)', a);
      ring(x, p.r1, a, C.navy, 1.4); ring(x + p.w, p.r1, a, C.navy, 1.1);
      if (p.r0) { ring(x, p.r0, a, C.blue6, 1); ring(x + p.w, p.r0, a, C.blue6, 0.8); }
      // generatrici
      for (let k = 0; k < 8; k++) { const q = (k / 8) * TAU; s.line([x, Math.cos(q) * p.r1, Math.sin(q) * p.r1], [x + p.w, Math.cos(q) * p.r1, Math.sin(q) * p.r1], C.navy, 1, a * 0.8); }
      if (p.holes) for (let h = 0; h < p.holes; h++) { const q = (h / p.holes) * TAU; const cy = Math.cos(q) * (p.r1 - 22), cz = Math.sin(q) * (p.r1 - 22); for (let i = 0; i < 16; i++) { const a0 = (i / 16) * TAU, a1 = ((i + 1) / 16) * TAU; s.line([x, cy + Math.cos(a0) * 7, cz + Math.sin(a0) * 7], [x, cy + Math.cos(a1) * 7, cz + Math.sin(a1) * 7], C.blue6, 1, a); } }
      // richiamo
      if (kEx > 0.6) { const top = [x + p.w / 2, p.r1 + 40, 0]; s.line([x + p.w / 2, p.r1, 0], top, C.grey, 1, (kEx - 0.6) * 2.5); s.dot([x + p.w / 2, p.r1, 0], 2.6, C.blue6, (kEx - 0.6) * 2.5); s.label(top, p.label, C.navy, 11, 'center', 0, -8, (kEx - 0.6) * 2.5); }
    });
    // quota complessiva
    if (kEx > 0.8) { const a = (kEx - 0.8) * 5; const y = -190; const x0 = parts[0].x + parts[0].off, x1 = parts[3].x + parts[3].off + parts[3].w; s.line([x0, y, 0], [x1, y, 0], C.blue6, 1, a); s.line([x0, y - 10, 0], [x0, y + 10, 0], C.blue6, 1, a); s.line([x1, y - 10, 0], [x1, y + 10, 0], C.blue6, 1, a); }
  }, { duration: 4, stage: s });
}
```

<a id="f49"></a>
### 49. `src/motion/scenes/research.ts`

65 righe

```ts
// @ts-nocheck
// Sfondo "Progetti di ricerca & Innovazione": un globo di nodi collegati che riprende il simbolo del logo One Team
// (sfera di connessioni) e lo trasforma in un knowledge graph. Si traccia all'ingresso, ruota lentamente, poi si ferma.
import { Stage, run, C, seq, easeOut, lerp, TAU, clamp } from '../engine';

export default function research(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: 0, pitch: 0.18, dist: 2600, scale: 1.25 });
  s.cx = 0.56; s.cy = 0.5;
  s.pointer(canvas.closest('section') || canvas.parentElement, 0.08);
  const R = 300;
  // nodi distribuiti sulla sfera (spirale di Fibonacci)
  const N = 84;
  const base = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2; const r = Math.sqrt(1 - y * y); const th = i * 2.399963;
    return [Math.cos(th) * r * R, y * R, Math.sin(th) * r * R];
  });
  // archi del grafo: ogni nodo ai due vicini più prossimi
  const edges = [];
  base.forEach((a, i) => base.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])]).filter(([j]) => j > i).sort((x, y) => x[1] - y[1]).slice(0, 3).forEach(([j]) => edges.push([i, j])));
  // nodi "progetto" evidenziati (hub del grafo)
  const hubs = [6, 23, 41, 58, 71];
  const rot = (p, a) => [p[0] * Math.cos(a) - p[2] * Math.sin(a), p[1], p[0] * Math.sin(a) + p[2] * Math.cos(a)];

  run(canvas, (t, reduce) => {
    s.begin();
    const k = easeOut(seq(t, 0, 2.2));
    const a = reduce ? 0.6 : 0.6 + t * 0.07; // rotazione lenta sull'asse verticale
    const P = base.map((p) => rot(p, a));
    // meridiani e parallelo, come nel simbolo del logo
    const M = 64;
    for (const off of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) {
      for (let i = 0; i < M * k; i++) {
        const u0 = (i / M) * TAU, u1 = ((i + 1) / M) * TAU;
        const p0 = rot([Math.cos(u0) * R * Math.cos(off), Math.sin(u0) * R, Math.cos(u0) * R * Math.sin(off)], a);
        const p1 = rot([Math.cos(u1) * R * Math.cos(off), Math.sin(u1) * R, Math.cos(u1) * R * Math.sin(off)], a);
        s.line(p0, p1, C.blue3, 1, 0.45);
      }
    }
    for (let i = 0; i < M * k; i++) { const u0 = (i / M) * TAU, u1 = ((i + 1) / M) * TAU; s.line([Math.cos(u0) * R, 0, Math.sin(u0) * R], [Math.cos(u1) * R, 0, Math.sin(u1) * R], C.blue3, 1, 0.35); }
    // archi del grafo: più chiari dietro, più marcati davanti
    edges.forEach(([i, j], n) => {
      const ke = clamp(k * 1.6 - (n / edges.length) * 0.6, 0, 1); if (ke <= 0) return;
      const front = (P[i][2] + P[j][2]) / 2 < 0;
      s.lineT(P[i], P[j], ke, front ? C.blue6 : C.blue3, front ? 1.1 : 0.9, front ? 0.85 : 0.4);
    });
    s.flush();
    // nodi
    P.forEach((p, i) => {
      const kn = clamp(k * 1.4 - (i / N) * 0.4, 0, 1); if (kn <= 0) return;
      const front = p[2] < 0;
      if (hubs.includes(i)) { s.dot(p, 6, C.navy, kn * (front ? 1 : 0.5)); s.ring(p, 13, C.blue4, 1, kn * (front ? 0.7 : 0.3)); }
      else s.dot(p, front ? 3.2 : 2.4, front ? C.blue6 : C.blue3, kn * (front ? 0.95 : 0.55));
    });
    // un impulso che percorre alcuni archi tra hub
    if (!reduce && t > 2.4) {
      hubs.forEach((h, n) => {
        const e = edges.find(([i, j]) => i === h || j === h); if (!e) return;
        const u = ((t - 2.4) * 0.35 + n * 0.2) % 1; const [i, j] = e[0] === h ? e : [e[1], e[0]];
        const q = [lerp(P[i][0], P[j][0], u), lerp(P[i][1], P[j][1], u), lerp(P[i][2], P[j][2], u)];
        s.dot(q, 2.6, C.blue4, 0.9);
      });
    }
  }, { duration: 14, stage: s });
}
```

<a id="f50"></a>
### 50. `src/motion/scenes/training.ts`

31 righe

```ts
// @ts-nocheck
// Formazione: livelli di competenza come piani sfalsati; percorsi (Autodesk, Esri, BIM Management) salgono
// di livello in livello. Linguaggio umano e tecnologico, senza icone generiche.
import { Stage, run, C, seq, easeOut, lerp } from '../engine';

export default function training(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.72, pitch: 0.48, dist: 2600, scale: 1.15 });
  s.cx = 0.5; s.cy = 0.66;
  s.pointer(canvas.parentElement, 0.08);
  const steps = 4; const paths = [{ l: 'Autodesk', z: -90 }, { l: 'Esri', z: 0 }, { l: 'BIM Management', z: 90 }];
  const X = (i) => -230 + i * 130, Y = (i) => i * 55;
  run(canvas, (t, reduce) => {
    s.begin();
    for (let i = 0; i < steps; i++) {
      const k = easeOut(seq(t, i * 0.25, 1 + i * 0.25)); if (k <= 0) continue;
      const x = X(i), y = Y(i) * k;
      s.poly([[x, y, -150], [x + 130, y, -150], [x + 130, y, 150], [x, y, 150]], i % 2 ? 'rgba(234,242,252,0.8)' : 'rgba(255,255,255,0.9)', C.line, 1, k);
      s.line([x + 130, y, -150], [x + 130, y, 150], C.navy, 1.2, k);
      if (i > 0) s.line([x, Y(i - 1) * k, 150], [x, y, 150], C.line, 1, k);
    }
    paths.forEach((p, j) => {
      const k = easeOut(seq(t, 1.2 + j * 0.2, 2.6 + j * 0.2)); if (k <= 0) return;
      const pts = Array.from({ length: steps }, (_, i) => [X(i) + 65, Y(i), p.z]);
      for (let i = 0; i < steps - 1; i++) { const u = Math.min(1, Math.max(0, k * (steps - 1) - i)); if (u <= 0) break; s.lineT(pts[i], pts[i + 1], u, C.blue6, 1.4); }
      pts.forEach((q, i) => { if (k * (steps - 1) >= i - 0.01) s.dot(q, 4.2, i === steps - 1 ? C.navy : C.blue6, 1); });
      s.label(pts[steps - 1], p.l, C.navy, 11, 'left', 12, 4, k);
      if (!reduce && k >= 1) { const u = ((t * 0.18 + j * 0.3) % 1) * (steps - 1); const i = Math.floor(u), f = u - i; s.dot([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f), p.z], 2.6, C.blue4, 0.95); }
    });
  }, { duration: 14, stage: s });
}
```

<a id="f51"></a>
### 51. `src/motion/search.ts`

87 righe

```ts
// Interfaccia della ricerca globale: apertura (bottone, tasto "/"), risultati raggruppati per tipologia,
// navigazione da tastiera, stato senza risultati con suggerimenti.
import { search, tokenize, highlight, escapeHtml, type Doc } from '../lib/search-core';

const ORDER = ['Servizi', 'Industrie', 'Prodotti e tecnologie', 'Progetti e innovazione', 'Risorse', 'One Team', 'Pagine'];

export function initSearch() {
  const root = document.querySelector<HTMLElement>('[data-search]');
  if (!root) return;
  const input = root.querySelector<HTMLInputElement>('[data-search-input]')!;
  const results = root.querySelector<HTMLElement>('[data-search-results]')!;
  const status = root.querySelector<HTMLElement>('#search-status')!;
  const suggest = root.querySelector<HTMLElement>('[data-search-suggest]')!;
  let index: Doc[] | null = null;
  let lastFocus: HTMLElement | null = null;

  const load = async () => { if (!index) index = await (await fetch('/search-index.json')).json(); return index!; };
  const open = async () => {
    lastFocus = document.activeElement as HTMLElement;
    root.hidden = false; document.documentElement.classList.add('search-open');
    requestAnimationFrame(() => root.classList.add('is-open'));
    input.focus(); input.select(); await load(); render();
  };
  const close = () => {
    root.classList.remove('is-open'); document.documentElement.classList.remove('search-open');
    setTimeout(() => { root.hidden = true; }, 200); lastFocus?.focus();
  };

  const render = () => {
    const q = input.value.trim();
    suggest.hidden = q.length > 0;
    if (!q || !index) { results.innerHTML = ''; status.textContent = ''; return; }
    const hits = search(index, q);
    const toks = tokenize(q);
    if (!hits.length) {
      status.textContent = `Nessun risultato per “${q}”.`;
      results.innerHTML = `<div class="search-empty"><p>Prova con un termine più generale, il nome di una tecnologia o descrivi l’attività da migliorare (es. “manutenzione impianti”, “mappe online”, “rilievo laser”).</p><p><a href="/contatti?da=${encodeURIComponent('Ricerca: ' + q)}">Oppure descrivi la tua esigenza a un esperto One Team</a></p></div>`;
      suggest.hidden = false; return;
    }
    status.textContent = `${hits.length} ${hits.length === 1 ? 'risultato' : 'risultati'} per “${q}”.`;
    const groups = new Map<string, typeof hits>();
    hits.forEach((h) => { const g = groups.get(h.doc.k) ?? []; g.push(h); groups.set(h.doc.k, g); });
    results.innerHTML = [...groups.entries()].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])).map(([k, list]) => `
      <section class="search-group" aria-label="${escapeHtml(k)}">
        <h3 class="search-group-title">${escapeHtml(k)} <span class="tnum">${list.length}</span></h3>
        <ul role="list">${list.map((h) => `
          <li><a class="search-hit" href="${h.doc.r}">
            <span class="search-hit-path">${escapeHtml(h.doc.c)}</span>
            <span class="search-hit-title">${highlight(h.doc.t, toks)}</span>
            <span class="search-hit-snippet">${highlight(h.snippet, toks)}</span>
          </a></li>`).join('')}
        </ul>
      </section>`).join('');
  };

  let t = 0;
  input.addEventListener('input', () => { clearTimeout(t); t = window.setTimeout(render, 90); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); results.querySelector<HTMLElement>('.search-hit')?.focus(); }
    if (e.key === 'Enter') { const first = results.querySelector<HTMLAnchorElement>('.search-hit'); if (first) { e.preventDefault(); location.href = first.href; } }
  });
  results.addEventListener('keydown', (e) => {
    const hitsEl = [...results.querySelectorAll<HTMLElement>('.search-hit')];
    const i = hitsEl.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown' && i < hitsEl.length - 1) { e.preventDefault(); hitsEl[i + 1].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); i > 0 ? hitsEl[i - 1].focus() : input.focus(); }
  });
  root.querySelectorAll<HTMLElement>('[data-suggest]').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.suggest!; render(); input.focus(); }));
  root.querySelectorAll<HTMLElement>('[data-search-close]').forEach((b) => b.addEventListener('click', close));
  document.querySelectorAll<HTMLElement>('[data-search-open]').forEach((b) => b.addEventListener('click', () => { document.body.classList.remove('mnav-open'); open(); }));
  document.addEventListener('keydown', (e) => {
    const typing = /input|textarea|select/i.test((e.target as HTMLElement).tagName) || (e.target as HTMLElement).isContentEditable;
    if (e.key === '/' && !typing && root.hidden) { e.preventDefault(); open(); }
    if (e.key === 'Escape' && !root.hidden) close();
    // focus trap leggero
    if (e.key === 'Tab' && !root.hidden) {
      const f = [...root.querySelectorAll<HTMLElement>('input, button, a[href]')].filter((el) => el.offsetParent !== null);
      if (!f.length) return; const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // apertura da URL (?cerca=) per i collegamenti diretti e il SearchAction dei dati strutturati
  const q = new URLSearchParams(location.search).get('cerca');
  if (q) { input.value = q; open(); }
}
```

<a id="f52"></a>
### 52. `src/motion/si-diagram.ts`

44 righe

```ts
// Diagramma System Integration: selezione di una piattaforma → flussi animati verso hub e piattaforme collegate.
// All'ingresso in viewport i flussi verso l'hub si accendono in sequenza una sola volta.
export function initSiDiagram() {
  document.querySelectorAll<HTMLElement>('[data-si-diagram]').forEach((root) => {
    const edges = [...root.querySelectorAll<SVGGElement>('.sid-edge')];
    const dots = [...root.querySelectorAll<SVGGElement>('.sid-dot')];
    const btns = [...root.querySelectorAll<HTMLButtonElement>('[data-node]')];
    const status = root.querySelector<HTMLElement>('[data-si-status]')!;
    const label = (id: string) => btns.find((b) => b.dataset.node === id)?.textContent ?? id;
    let locked: string | null = null;

    const select = (id: string | null) => {
      root.classList.toggle('has-active', !!id);
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.node === id && locked === id)));
      btns.forEach((b) => b.classList.toggle('is-active', b.dataset.node === id));
      const linked = new Set<string>();
      edges.forEach((e) => {
        const on = !!id && (e.dataset.a === id || e.dataset.b === id);
        e.classList.toggle('is-on', on);
        if (on) linked.add(e.dataset.a === id ? e.dataset.b! : e.dataset.a!);
      });
      dots.forEach((d) => d.classList.toggle('is-on', !!id && (d.dataset.id === id || linked.has(d.dataset.id!))));
      btns.forEach((b) => b.classList.toggle('is-linked', !!id && linked.has(b.dataset.node!)));
      if (id && locked === id) {
        const others = [...linked].filter((x) => x !== 'hub').map(label);
        status.textContent = `${label(id)}: collegato a System Integration${others.length ? ' e a ' + others.join(', ') : ''}.`;
      }
    };
    btns.forEach((b) => {
      const id = b.dataset.node!;
      b.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse' && !locked) select(id); });
      b.addEventListener('pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse' && !locked) select(null); });
      b.addEventListener('focus', () => { if (!locked) select(id); });
      b.addEventListener('blur', () => { if (!locked) select(null); });
      b.addEventListener('click', () => { locked = locked === id ? null : id; select(locked ?? id); if (!locked) { status.textContent = ''; select(null); } });
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && locked) { locked = null; select(null); status.textContent = ''; } });

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.add('is-in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { root.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(root);
  });
}
```

<a id="f53"></a>
### 53. `src/pages/[...slug].astro`

11 righe

```astro
---
// Una pagina statica reale per ogni voce del PDF (tranne la Home, in index.astro).
import Interior from '../templates/Interior.astro';
import { pages } from '../lib/content';
export function getStaticPaths() {
  return pages.filter((p) => p.route !== '/').map((p) => ({ params: { slug: p.route.slice(1) }, props: { page: p } }));
}
const { page } = Astro.props;
---
<Interior page={page} />
```

<a id="f54"></a>
### 54. `src/pages/design-system.astro`

75 righe

```astro
---
// Pagina tecnica di consultazione del design system (non fa parte del sito editoriale: noindex, fuori sitemap).
import Base from '../layouts/Base.astro';
import Button from '../components/Button.astro';
import Icon from '../components/Icon.astro';
import AreaGraphic from '../components/AreaGraphic.astro';
import SiDiagram from '../components/SiDiagram.astro';
import ContactForm from '../components/ContactForm.astro';
import Needs from '../components/Needs.astro';
const colors = [
  ['--navy-950', '#020f24', 'Fondo immersivo'], ['--navy-900', '#041e42', 'Navy del logo · istituzionale'], ['--navy-800', '#0a2c5c', ''],
  ['--blue-700', '#103c80', 'Institutional Blue · hover CTA'], ['--blue-600', '#005bc4', 'Primary Blue · link e CTA (6,4:1)'], ['--blue-400', '#368ef5', 'Electric Blue · tratti e nodi (non testo)'],
  ['--blue-300', '#7fb6f8', 'Link su scuro'], ['--blue-100', '#eaf2fc', 'Ice Blue · superfici'], ['--grey-50', '#f5f7fa', 'Light Grey · superfici alternate'],
  ['--grey-200', '#d3dce7', 'Filetti'], ['--ink', '#152334', 'Testo'], ['--white', '#ffffff', 'Fondo'],
];
const areas = ['bim', 'gis', 'manufacturing', 'asset', 'integration', 'it', 'training', 'certification'];
---
<Base title="Design system · One Team (uso interno)" description="Consultazione interna del design system One Team." route="/design-system" noindex>
  <div class="ds container">
    <header class="ds-head">
      <p class="t-small t-muted">Pagina tecnica di revisione — non pubblica</p>
      <h1 class="t-h1">Design system One Team</h1>
      <p class="t-lead">Token, tipografia, componenti, stati e motion graphic usati nelle 100 pagine. Documentazione completa in DESIGN.md e MOTION-SYSTEM.md.</p>
    </header>

    <section class="ds-sec"><h2 class="t-h2">Colore</h2>
      <ul role="list" class="ds-swatches">{colors.map(([v, hex, use]) => (<li><span class="ds-chip" style={`background:var(${v})`}></span><code>{v}</code><span class="tnum">{hex}</span><span class="t-small t-muted">{use}</span></li>))}</ul>
    </section>

    <section class="ds-sec"><h2 class="t-h2">Tipografia — Mona Sans (larghezza e peso variabili) · Mona Sans Mono</h2>
      <p class="t-display">Display 116%</p>
      <p class="t-h1">Titolo H1 interno</p>
      <p class="t-h2">Titolo H2 editoriale</p>
      <p class="t-h3">Titolo H3 di gruppo</p>
      <p class="t-lead">Paragrafo introduttivo: misura 60–66 caratteri, interlinea 1,5.</p>
      <p>Testo corrente 17px, interlinea 1,62. Dal rilievo alla nuvola di punti, dal modello informativo alla gestione dell’opera.</p>
      <p class="t-mono">Mona Sans Mono · solo per dati, coordinate, etichette dei diagrammi</p>
    </section>

    <section class="ds-sec"><h2 class="t-h2">Bottoni e link</h2>
      <div class="btn-row"><Button href="#" label="Primario" variant="primary" /><Button href="#" label="Secondario" /><Button href="#" label="Link testuale" variant="link" /><Button label="Documento da fornire" linkType="document" /><Button href="https://example.org" label="Esterno" linkType="external" /></div>
      <div class="surface-dark surface-deep ds-dark"><div class="btn-row"><Button href="#" label="Su fondo scuro" variant="on-dark" /><Button href="#" label="Secondario scuro" /><Button href="#" label="Primario scuro" variant="primary" /></div></div>
      <div class="btn-row" style="margin-top:1rem"><button class="chip" aria-pressed="true">Filtro attivo</button><button class="chip" aria-pressed="false">Filtro</button></div>
    </section>

    <section class="ds-sec"><h2 class="t-h2">Elenchi e dati</h2>
      <div class="grid-12"><div style="grid-column:1/span 6"><ul class="node-list" role="list"><li>Elenco a nodi (bullet dal simbolo del logo)</li><li>Seconda voce</li><li>Terza voce</li></ul></div>
      <div style="grid-column:7/-1"><dl class="data-table"><div class="data-row"><dt>Programma europeo</dt><dd>Horizon 2020</dd></div><div class="data-row"><dt>Grant Agreement</dt><dd class="tnum">958373</dd></div></dl></div></div>
    </section>

    <section class="ds-sec"><h2 class="t-h2">Motion graphic per area (Livello 2)</h2>
      <ul role="list" class="ds-areas">{areas.map((a) => (<li><AreaGraphic area={a} /><span class="t-mono">{a}</span></li>))}</ul>
    </section>

    <section class="ds-sec surface-dark surface-deep ds-dark"><h2 class="t-h2">Diagramma System Integration (Livello 1)</h2><SiDiagram /></section>

    <section class="ds-sec"><h2 class="t-h2">Configuratore</h2><Needs /></section>
    <section class="ds-sec"><h2 class="t-h2">Modulo contatti</h2><ContactForm /></section>
  </div>
</Base>
<style>
  .ds { padding-block: var(--s-8) var(--s-10); }
  .ds-head { max-width: 70ch; display: grid; gap: var(--s-4); }
  .ds-sec { margin-top: var(--s-9); display: grid; gap: var(--s-5); }
  .ds-sec > h2 { color: var(--navy-900); }
  .ds-dark { padding: var(--s-6); }
  .ds-dark > h2 { color: #fff; }
  .ds-swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--s-5); margin: 0; padding: 0; }
  .ds-swatches li { display: grid; gap: 0.25rem; }
  .ds-chip { height: 72px; border: 1px solid var(--line); border-radius: var(--radius-s); }
  .ds-areas { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: var(--col-gap); margin: 0; padding: 0; }
  .ds-areas li { display: grid; gap: 0.5rem; }
  .ds-areas :global(.area-graphic) { aspect-ratio: 4 / 3; border: 1px solid var(--line); background: #fff; }
</style>
```

<a id="f55"></a>
### 55. `src/pages/index.astro`

372 righe

```astro
---
// Home — massimo livello creativo (brief §16). Tutti i testi arrivano dal PDF (content/pages.json, p001);
// qui si decide solo la rappresentazione di ciascuna sezione.
import Base from '../layouts/Base.astro';
import '../styles/home.css';
import Button from '../components/Button.astro';
import Icon from '../components/Icon.astro';
import Img from '../components/Img.astro';
import Flow from '../components/Flow.astro';
import AreaGraphic from '../components/AreaGraphic.astro';
import SiDiagram from '../components/SiDiagram.astro';
import { byRoute, splitSections, groupByH3, asset, dynamic, AREA_KEYS, type Block } from '../lib/content';
import { HERO_IMAGE } from '../lib/visuals';

const page = byRoute['/'];
const { intro, sections } = splitSections(page);
const sec = (start: string) => sections.find((s) => s.heading!.startsWith(start))!;
const P = (bs: Block[]) => bs.filter((b) => b.type === 'p') as { text: string }[];
const B = (bs: Block[]) => bs.filter((b) => b.type === 'button') as any[];
const L = (bs: Block[]) => (bs.find((b) => b.type === 'list') as any)?.items ?? [];
const ctx = page.title;

const sValue = sec('Trasformiamo');
const sServices = sec('Servizi per la digitalizzazione');
const sProcess = sec('La soluzione parte');
const sIndustries = sec('Competenze verticali');
const sSI = sec('System Integration');
const sTech = sec('Tecnologie e prodotti');
const sResearch = sec('Progetti di ricerca');
const sCases = sec('Dalle tecnologie');
const sPartners = sec('Un ecosistema');
const sNews = sec('News, eventi');

const serviceGroups = groupByH3(sServices.blocks).filter((g) => g.heading);
const areaRoute = (label: string) => byRoute['/servizi'].children.find((r) => byRoute[r].navLabel === label || byRoute[r].macro === label) ?? '/servizi';
// Esigenze della Home → servizi del sito (associazione esplicita, vedi DESIGN.md › Home)
const NEED_LINKS: string[][] = [
  ['/servizi/formazione', '/servizi/bim/bim-implementation', '/servizi/manufacturing/formazione-e-assistenza-cad'],
  ['/servizi/system-integration-sviluppo', '/servizi/asset-management/consulenza-e-integrazione-dei-sistemi', '/servizi/system-integration-sviluppo/applicazioni-web-enterprise'],
  ['/servizi/asset-management/gestione-della-documentazione-tecnica', '/servizi/manufacturing/implementazione-pdm', '/servizi/bim/bim-management-e-cde'],
  ['/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam', '/servizi/asset-management', '/prodotti/accruent'],
  ['/servizi/manufacturing', '/servizi/manufacturing/implementazione-plm', '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim', '/servizi/manufacturing/analisi-fem'],
  ['/servizi/bim', '/servizi/bim/scan-to-bim', '/servizi/bim/modellazione-bim-per-edifici-e-infrastrutture', '/servizi/system-integration-sviluppo/digital-twin'],
  ['/servizi/gis', '/servizi/gis/webgis-e-geoportali', '/servizi/gis/gis-per-utilities-sinfi-e-utility-network'],
];
const needs = L(sProcess.blocks) as { text: string }[];
const industryBtns = B(sIndustries.blocks);
const siGroups = groupByH3(sSI.blocks);
// voci dell'indice System Integration → pagine di servizio corrispondenti
const SI_LINKS: Record<string, string> = {
  'Intelligenza Artificiale': '/servizi/system-integration-sviluppo/ai-e-mcp-server',
  'Digital Twin': '/servizi/system-integration-sviluppo/digital-twin',
  'System Integration': '/servizi/system-integration-sviluppo',
  'Applicazioni Web Enterprise': '/servizi/system-integration-sviluppo/applicazioni-web-enterprise',
};
const techGroups = groupByH3(sTech.blocks);
const techBtns = B(techGroups.find((g) => g.heading === 'Tecnologie')?.blocks ?? []);
const prodGroup = techGroups.find((g) => g.heading?.startsWith('Prodotti'));
const prodBtns = B(prodGroup?.blocks ?? []);
const research = groupByH3(sResearch.blocks);
const newsList = L(sNews.blocks) as { text: string }[];
const closing = groupByH3(sNews.blocks).find((g) => g.heading?.startsWith('Trasformiamo insieme'));
const newsBefore = groupByH3(sNews.blocks)[0];
const TECH_LOGO: Record<string, string> = { Autodesk: 'badge.autodeskPlatinum', Esri: 'badge.esriGold', Accruent: 'partner.accruent' };
const PROD_LOGO: Record<string, string> = { BIP: 'product.bip.logo', Geomaster: 'product.geomaster.logo', 'Forma Reflect': 'product.formaReflect.icon' };
// loghi con margini ritagliati (tools/trim-logos.mjs) per una lettura uniforme nella fascia a scorrimento
const partners = ['autodeskplatinum', 'esrigold', 'accruent', 'leica', 'hp', 'lenovo', 'unity', 'bluebeam', 'transoft', 'syneto', 'sketchup', 'factorial'].map((k) => 'marquee.' + k).map((k) => asset(k)).filter(Boolean);
const eu = ['/progetti-innovazione/progetti-europei/ecofact', '/progetti-innovazione/progetti-europei/integrates'].map((r) => byRoute[r]);
const facts = (p: any) => ((p.blocks.find((b: any) => b.type === 'list')?.items ?? []) as any[]).map((i) => i.text.split(' · ')).filter((x) => x.length === 2 && /Programma|Periodo|Grant/.test(x[0]));
const cases = [...dynamic.caseStudies].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).slice(0, 3);
const latest = [...dynamic.news].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).slice(0, 3);
const nextEvent = dynamic.events.filter((e) => e.date >= new Date().toISOString().slice(0, 10)).sort((a, b) => a.date.localeCompare(b.date))[0];
const NEWS_ROUTE: Record<string, string> = { 'News e approfondimenti': '/risorse/news', 'Eventi e webinar': '/risorse/eventi', BIM: '/risorse/bim-blog', Manufacturing: '/risorse/manufacturing-blog', GIS: '/risorse/gis-blog' };
const fmt = (d: string) => new Date(d).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
const indImg: Record<string, string | undefined> = Object.fromEntries(industryBtns.map((b: any) => [b.href, HERO_IMAGE[b.href] ?? (b.href.includes('ricerca') ? 'industry.ricerca.hero' : undefined)]));
---
<Base page={page} overHero bodyClass="tpl-home">
  <!-- HERO -->
  <section class="hhero" aria-labelledby="hhero-h">
    <canvas class="hhero-scene" aria-hidden="true" data-hero-scene></canvas>
    <div class="container hhero-grid">
      <h1 id="hhero-h" class="t-display hhero-title">{page.h1}</h1>
      <!-- Introduzione divisa in due paragrafi alla fine della prima frase (testo invariato, richiesta LU3G) -->
      <div class="hhero-intro">{intro.filter((b) => b.type === 'p').flatMap((b: any) => b.text.split(/(?<=\.)\s+(?=[A-ZÀ-Ý])/)).map((t) => <p>{t}</p>)}</div>
      <div class="btn-row hhero-ctas">
        {B(intro).map((b, i) => (<Button href={i === 0 ? '/servizi' : b.href} label={b.text} linkType={b.linkType} context={ctx} variant={i === 0 ? 'primary' : 'secondary'} />))}
      </div>
    </div>
    <!-- Banda a scorrimento continuo: la seconda copia serve solo al loop (nascosta alle tecnologie assistive) -->
    <nav class="hhero-areas" aria-label="Macroaree dei servizi">
      <div class="hhero-marquee" data-marquee>
        <ul role="list" class="hhero-track">
          {serviceGroups.map((g) => (<li><a href={areaRoute(g.heading!)}>{g.heading}</a></li>))}
        </ul>
        <ul role="list" class="hhero-track" aria-hidden="true">
          {serviceGroups.map((g) => (<li><a href={areaRoute(g.heading!)} tabindex="-1">{g.heading}</a></li>))}
        </ul>
      </div>
    </nav>
  </section>

  <!-- VALORE: blocco editoriale tipografico con linea che si traccia durante lo scroll -->
  <section class="hvalue" aria-labelledby="hvalue-h" data-scroll-line>
    <div class="container grid-12 hvalue-grid">
      <span class="hvalue-line" aria-hidden="true"><span class="hvalue-dot"></span></span>
      <h2 id="hvalue-h" class="hvalue-title" data-reveal>{sValue.heading}</h2>
      <div class="hvalue-body" data-reveal="stagger">
        {P(sValue.blocks).map((p, i) => <p class:list={{ 't-lead': i === 0 }}>{p.text}</p>)}
      </div>
    </div>
  </section>

  <!-- SERVIZI: indice interattivo con anteprima contestuale -->
  <section class="hservices surface-alt" aria-labelledby="hservices-h">
    <div class="container">
      <h2 id="hservices-h" class="t-h2 hsec-title" data-reveal>{sServices.heading}</h2>
      <div class="hservices-grid" data-services-index>
        <ol role="list" class="hservices-list">
          {serviceGroups.map((g, i) => {
            const href = areaRoute(g.heading!); const area = AREA_KEYS[g.heading!] ?? 'integration';
            return (
              <li class="hsvc" data-area={area} data-idx={i}>
                <a href={href} class="hsvc-link">
                  <span class="hsvc-idx tnum" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span class="hsvc-name">{g.heading}</span>
                  <span class="hsvc-desc">{P(g.blocks)[0]?.text}</span>
                  <Icon name="arrow" size={22} class="hsvc-go" />
                </a>
              </li>
            );
          })}
        </ol>
        <div class="hservices-preview" aria-hidden="true">
          {serviceGroups.map((g, i) => (<div class="hsvc-panel" data-panel-idx={i} hidden={i !== 0}><AreaGraphic area={AREA_KEYS[g.heading!] ?? 'integration'} /></div>))}
        </div>
      </div>
    </div>
  </section>

  <!-- PROCESSI: dalle esigenze ai servizi -->
  <section class="hprocess" aria-labelledby="hprocess-h">
    <div class="container grid-12">
      <div class="hprocess-head">
        <h2 id="hprocess-h" class="t-h2 hsec-title" data-reveal>{sProcess.heading}</h2>
        {P(sProcess.blocks).map((p) => <p class="t-lead hprocess-lead">{p.text}</p>)}
        <a class="btn btn-secondary hprocess-cfg" href="/servizi#configuratore"><span>{byRoute['/servizi'].blocks.find((b: any) => b.type === 'button' && /servizio adatto/.test(b.text))?.text}</span><Icon name="arrow" /></a>
      </div>
      <!-- Carosello manuale (frecce, trascinamento, swipe, tastiera): una card per esigenza con i servizi collegati come bottoni -->
      <div class="hneeds" data-carousel role="region" aria-roledescription="carosello" aria-label={sProcess.heading!}>
        <ul role="list" class="hcar-track" data-car-track tabindex="0" aria-label="Esigenze e servizi collegati">
          {needs.map((n, i) => (
            <li class="hcar-card surface-dark" role="group" aria-roledescription="scheda" aria-label={`${i + 1} di ${needs.length}`}>
              <p class="hcar-title">{n.text}</p>
              <ul role="list" class="hcar-btns">
                {NEED_LINKS[i].map((r) => byRoute[r] && (
                  <li><a class="btn btn-secondary hcar-btn" href={r}><span>{byRoute[r].title.split(' – ')[0]}</span><Icon name="arrow" size={16} /></a></li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div class="hcar-nav">
          <button type="button" class="hcar-arrow" data-car-prev aria-label="Esigenza precedente"><Icon name="back" size={20} /></button>
          <button type="button" class="hcar-arrow" data-car-next aria-label="Esigenza successiva"><Icon name="arrow" size={20} /></button>
          <span class="hcar-count tnum" data-car-count aria-live="polite">1 / {needs.length}</span>
        </div>
      </div>
    </div>
  </section>

  <!-- INDUSTRIE: mosaico con immagini reali -->
  <section class="hind surface-light" aria-labelledby="hind-h">
    <div class="container">
      <div class="grid-12 hind-head">
        <h2 id="hind-h" class="t-h2 hsec-title" data-reveal>{sIndustries.heading}</h2>
        <div class="hind-intro">{P(sIndustries.blocks).map((p) => <p class="t-lead">{p.text}</p>)}</div>
      </div>
      <ul role="list" class="hind-mosaic" data-reveal="stagger">
        {industryBtns.map((b: any, i: number) => { const a = indImg[b.href] ? asset(indImg[b.href]!) : undefined; return (
          <li class={`hind-tile hind-tile-${i}`}>
            <a href={b.href}>
              {a && <Img src={a.src} alt="" width={a.width} height={a.height} class="hind-img" sizes="(max-width: 760px) 100vw, 40vw" />}
              <span class="hind-name">{b.text}<Icon name="arrow" size={20} /></span>
            </a>
          </li>
        ); })}
      </ul>
    </div>
  </section>

  <!-- SYSTEM INTEGRATION: sezione distintiva, diagramma interattivo -->
  <section class="hsi surface-dark surface-deep" aria-labelledby="hsi-h">
    <div class="container">
      <div class="grid-12 hsi-head">
        <!-- a sinistra titolo + bottone; a destra il testo introduttivo, allineato in alto al titolo -->
        <div class="hsi-left" data-reveal>
          <h2 id="hsi-h" class="t-h2 hsi-title">{sSI.heading}</h2>
          <div class="hsi-left-cta">{siGroups.slice(1).flatMap((g) => B(g.blocks)).map((b) => <Button href={b.href} label={b.text} linkType={b.linkType} context={ctx} variant="on-dark" />)}</div>
        </div>
        <div class="hsi-intro" data-reveal>{P(siGroups[0].blocks).map((p, i) => <p class:list={{ 't-lead': i === 0 }}>{p.text}</p>)}</div>
      </div>
      <SiDiagram />
      <!-- Layout "indice" (scelto da LU3G): righe grandi, descrizione che si apre su hover/focus; sempre visibile su touch -->
      <div class="hsi-index">
        {siGroups.slice(1).map((g) => (
          <div class="hsi-group grid-12" data-reveal>
            <h3 class="t-h3 hsi-group-title">{g.heading}</h3>
            <ul role="list" class="hsi-rows">
              {L(g.blocks).map((it: any) => (
                <li class="hsi-row">
                  <a href={SI_LINKS[it.text] ?? '/servizi/system-integration-sviluppo'} class="hsi-row-link">
                    <span class="hsi-row-name">{it.text}</span>
                    <span class="hsi-row-desc">{(it.desc ?? []).map((d: string, k: number) => <span class:list={{ 'hsi-row-sub': k === 0 && it.desc.length > 1 }}>{d}</span>)}</span>
                    <Icon name="arrow" size={24} class="hsi-row-go" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>

  <!-- TECNOLOGIE E PRODOTTI -->
  <section class="htech" aria-labelledby="htech-h">
    <div class="container">
      <div class="grid-12 hsec-head">
        <h2 id="htech-h" class="t-h2 hsec-title" data-reveal>{sTech.heading}</h2>
        <div class="hsec-intro">{P(techGroups[0].blocks).map((p) => <p class="t-lead">{p.text}</p>)}</div>
      </div>
      <!-- Layout A (scelto da LU3G): fascia loghi partner a tutta larghezza + tre schede prodotto grandi -->
      <div class="htech-band">
        <h3 class="t-h3 htech-sub">Tecnologie</h3>
        <ul role="list" class="htech-logos" data-reveal="stagger">
          {techBtns.map((b: any) => { const lg = TECH_LOGO[b.text] ? asset(TECH_LOGO[b.text]) : undefined; return (
            <li><a href={b.href} class="htech-tile" data-logo={b.text.toLowerCase().replace(/\s+/g, '-')}>
              <span class="htech-logo">{lg ? <img src={lg.src} alt={b.text} width={lg.width} height={lg.height} loading="lazy" /> : <span class="htech-word">{b.text}</span>}</span>
              <span class="htech-label">{b.text}<Icon name="arrow" size={16} /></span>
            </a></li>
          ); })}
        </ul>
      </div>
      <div class="htech-band">
        <h3 class="t-h3 htech-sub">{prodGroup?.heading}</h3>
        <ul role="list" class="htech-cards" data-reveal="stagger">
          {prodBtns.filter((b: any) => !/tutti/.test(b.text)).map((b: any) => { const lg = PROD_LOGO[b.text] ? asset(PROD_LOGO[b.text]) : undefined; const pg = byRoute[b.href]; return (
            <li><a href={b.href} class="htech-card">
              <span class="htech-card-mark">{lg && <img src={lg.src} alt="" width={lg.width} height={lg.height} loading="lazy" />}</span>
              <span class="htech-card-name">{pg?.h1.split(' – ')[0] ?? b.text}</span>
              <span class="htech-card-claim">{pg?.h1.split(' – ')[1]}</span>
              <span class="htech-card-go"><Icon name="arrow" size={20} /></span>
            </a></li>
          ); })}
        </ul>
        <div class="htech-all">{prodBtns.filter((b: any) => /tutti/.test(b.text)).map((b: any) => (<Button href={b.href} label={b.text} linkType={b.linkType} variant="secondary" />))}</div>
      </div>
    </div>
  </section>

  <!-- RICERCA E INNOVAZIONE -->
  <section class="hres surface-ice" aria-labelledby="hres-h">
    <!-- sfondo: globo di nodi collegati (dal simbolo del logo), decorativo -->
    <canvas class="hres-bg" aria-hidden="true" data-research-bg></canvas>
    <div class="container grid-12">
      <div class="hres-copy">
        <h2 id="hres-h" class="t-h2 hsec-title" data-reveal>{sResearch.heading}</h2>
        {research.filter((g) => g.heading).map((g) => (<><h3 class="t-h3 hres-sub">{g.heading}</h3><Flow blocks={g.blocks} context={ctx} /></>))}
      </div>
    </div>
  </section>

  <!-- CASE STUDY -->
  <section class="hcases" aria-labelledby="hcases-h">
    <div class="container">
      <div class="grid-12 hsec-head">
        <h2 id="hcases-h" class="t-h2 hsec-title" data-reveal>{sCases.heading}</h2>
        <div class="hsec-intro">{P(sCases.blocks).map((p) => <p class="t-lead">{p.text}</p>)}{B(sCases.blocks).map((b) => <div class="flow-btns"><Button href={b.href} label={b.text} linkType={b.linkType} /></div>)}</div>
      </div>
      <ul role="list" class="case-list" data-reveal="stagger">
        {cases.map((c) => (
          <li class="case"><a class="case-link" href={c.url} target="_blank" rel="noopener">
            {c.image && <Img src={c.image} alt="" width={640} height={400} class="case-img" />}
            <span class="case-meta">{c.category}{c.date && <> · {new Date(c.date).getFullYear()}</>}</span>
            <span class="case-title">{c.title}</span>
            <span class="case-go" aria-hidden="true"><Icon name="external" size={16} /></span>
          </a></li>
        ))}
      </ul>
    </div>
  </section>

  <!-- PARTNER -->
  <section class="hpartners surface-light" aria-labelledby="hpartners-h">
    <div class="container grid-12">
      <div class="hpartners-copy">
        <h2 id="hpartners-h" class="t-h2 hsec-title" data-reveal>{sPartners.heading}</h2>
        {P(sPartners.blocks).map((p) => <p>{p.text}</p>)}
        {B(sPartners.blocks).map((b) => <div class="flow-btns"><Button href={b.href} label={b.text} linkType={b.linkType} /></div>)}
      </div>
    </div>
    <!-- Loghi partner a scorrimento continuo (loop); la seconda copia serve solo al loop ed è nascosta alle tecnologie assistive -->
    <div class="hpartners-marquee" data-logo-marquee aria-label="Partner tecnologici" role="region">
      <ul role="list" class="hpartners-track">
        {partners.map((a) => (<li><img src={a!.src} alt={a!.alt} width={a!.width} height={a!.height} loading="lazy" /></li>))}
      </ul>
      <ul role="list" class="hpartners-track" aria-hidden="true">
        {partners.map((a) => (<li><img src={a!.src} alt="" width={a!.width} height={a!.height} loading="lazy" /></li>))}
      </ul>
    </div>
  </section>

  <!-- NEWS -->
  <section class="hnews" aria-labelledby="hnews-h">
    <div class="container">
      <div class="grid-12 hsec-head">
        <h2 id="hnews-h" class="t-h2 hsec-title" data-reveal>{sNews.heading}</h2>
        <div class="hsec-intro">
          {P(newsBefore.blocks).map((p) => <p class="t-lead">{p.text}</p>)}
          <ul role="list" class="hnews-cats">{newsList.map((n) => (<li><a class="chip" href={NEWS_ROUTE[n.text] ?? '/risorse'}>{n.text}</a></li>))}</ul>
        </div>
      </div>
      <div class="hnews-grid">
        <ul role="list" class="article-list hnews-list" data-reveal="stagger">
          {latest.map((n) => (
            <li class="article"><a href={n.url} target="_blank" rel="noopener" class="article-link">
              {n.image && <Img src={n.image} alt="" width={480} height={300} class="article-img" />}
              <span class="article-meta"><span class="article-topic">{n.category}</span><time datetime={n.date}>{fmt(n.date)}</time></span>
              <span class="article-title">{n.title}</span>
              <span class="article-source">{n.source}<Icon name="external" size={14} /></span>
            </a></li>
          ))}
        </ul>
        {nextEvent && (
          <a class="hnews-event" href={nextEvent.url} target="_blank" rel="noopener">
            <span class="hnews-event-k">Eventi e webinar</span>
            <time datetime={nextEvent.date} class="hnews-event-date tnum">{fmt(nextEvent.date)}</time>
            <span class="hnews-event-title">{nextEvent.title}</span>
            <span class="hnews-event-mode">{nextEvent.mode}</span>
            <Icon name="external" size={18} />
          </a>
        )}
      </div>
      {/* bottone "News e Approfondimenti" rimosso su richiesta LU3G: le categorie qui sopra portano già agli archivi */}
    </div>
  </section>

  <!-- CTA FINALE -->
  {closing && (
    <section class="hcta surface-dark surface-deep" aria-labelledby="hcta-h">
      <svg class="hcta-lines" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1">
          {Array.from({ length: 9 }, (_, i) => <path d={`M-20 ${420 - i * 14} C 360 ${420 - i * 14}, 520 ${150 + i * 10}, 760 ${150 + i * 10} S 1180 ${430 - i * 16}, 1460 ${430 - i * 16}`} opacity={0.15 + i * 0.07} class="hcta-path" style={`--d:${i * 0.25}s`} />)}
          <circle cx="760" cy="150" r="5" fill="currentColor" /><circle cx="760" cy="150" r="16" opacity=".5" /><circle cx="760" cy="150" r="30" opacity=".25" />
        </g>
      </svg>
      <div class="container hcta-grid">
        <h3 id="hcta-h" class="t-display hcta-title" data-reveal>{closing.heading}</h3>
        <div class="hcta-body" data-reveal>
          {P(closing.blocks).map((p) => <p class="t-lead">{p.text}</p>)}
          {B(closing.blocks).map((b) => <div class="flow-btns"><Button href={b.href} label={b.text} linkType={b.linkType} context={ctx} variant="on-dark" /></div>)}
        </div>
      </div>
    </section>
  )}
</Base>

<script>
  import { initHome } from '../motion/home';
  initHome();
</script>
```

<a id="f56"></a>
### 56. `src/pages/robots.txt.ts`

7 righe

```ts
// Ambiente di revisione: tutto bloccato finché PUBLIC_STAGING non è impostato a "false" per la pubblicazione.
export function GET({ site }: { site: URL }) {
  const staging = import.meta.env.PUBLIC_STAGING !== 'false';
  const body = staging ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /design-system\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
```

<a id="f57"></a>
### 57. `src/pages/search-index.json.ts`

22 righe

```ts
// Indice di ricerca statico: tutte le pagine con titoli, intestazioni e testo integrale.
import { pages, blockText, byRoute } from '../lib/content';

const TYPE: Record<string, string> = {
  home: 'Pagine', hub: 'Pagine', 'service-area': 'Servizi', service: 'Servizi', certification: 'Servizi', industry: 'Industrie',
  technology: 'Prodotti e tecnologie', product: 'Prodotti e tecnologie', listing: 'Pagine', 'eu-project': 'Progetti e innovazione',
  archive: 'Risorse', institutional: 'One Team', contact: 'One Team',
};

export function GET() {
  const data = pages.map((p) => ({
    r: p.route,
    t: p.title,
    h: p.h1,
    k: p.route.startsWith('/progetti-innovazione') ? 'Progetti e innovazione' : p.route.startsWith('/risorse') ? 'Risorse' : TYPE[p.template] ?? 'Pagine',
    c: p.parent ? byRoute[p.parent]?.navLabel ?? '' : p.section,
    hd: p.blocks.filter((b) => b.type === 'h2' || b.type === 'h3').map((b) => (b as any).text).join(' | '),
    x: p.blocks.filter((b) => b.type === 'p' || b.type === 'list').map(blockText).join(' '),
  }));
  return new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
```

<a id="f58"></a>
### 58. `src/pages/sitemap.xml.ts`

7 righe

```ts
// Sitemap XML delle 100 pagine editoriali (esclusa la pagina di servizio del design system).
import { pages } from '../lib/content';
export function GET({ site }: { site: URL }) {
  const urls = pages.map((p) => `  <url><loc>${new URL(p.route === '/' ? '/' : p.route, site).href}</loc><priority>${p.route === '/' ? '1.0' : p.parent ? '0.6' : '0.8'}</priority></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
```

<a id="f59"></a>
### 59. `src/styles/base.css`

95 righe

```css
/* ==========================================================================
   Base: reset, tipografia, griglia, superfici del browser
   ========================================================================== */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; scroll-padding-top: calc(var(--header-h) + 1rem); }
body {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  color: var(--text);
  background: var(--bg);
  font-optical-sizing: auto;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  overflow-x: clip;
}
img, svg, video, canvas { display: block; max-width: 100%; }
img { height: auto; }
button, input, select, textarea { font: inherit; color: inherit; }
button { cursor: pointer; }
p, ul, ol, dl, figure, blockquote, h1, h2, h3, h4 { margin: 0; }
ul[role='list'], ol[role='list'] { list-style: none; padding: 0; }
[hidden] { display: none !important; }

/* superfici del browser */
::selection { background: var(--blue-400); color: var(--white); }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; border-radius: var(--radius-s); }
.on-dark :focus-visible, .surface-dark :focus-visible { outline-color: var(--blue-300); }
html { scrollbar-color: var(--line-strong) transparent; }
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-thumb { background: var(--line-strong); border: 3px solid var(--bg); border-radius: 10px; }
input, textarea { caret-color: var(--blue-600); }

/* skip link */
.skip-link {
  position: absolute; left: var(--gutter); top: -100px; z-index: 200;
  background: var(--navy-900); color: var(--white); padding: 0.75rem 1rem; text-decoration: none;
}
.skip-link:focus { top: 0.75rem; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* --------------------------------------------------------------------------
   Tipografia
   -------------------------------------------------------------------------- */
h1, h2, h3, h4 {
  font-weight: 640;
  font-stretch: var(--wdth-head);
  letter-spacing: -0.022em;
  line-height: var(--lh-head);
  text-wrap: balance;
  color: inherit;
}
.t-display { font-size: var(--fs-display); line-height: var(--lh-tight); font-stretch: var(--wdth-display); font-weight: 600; letter-spacing: -0.035em; }
.t-h1 { font-size: var(--fs-h1); line-height: 1.04; font-stretch: var(--wdth-display); font-weight: 610; letter-spacing: -0.032em; }
.t-h2 { font-size: var(--fs-h2); line-height: 1.08; letter-spacing: -0.028em; }
.t-h3 { font-size: var(--fs-h3); line-height: 1.25; letter-spacing: -0.012em; font-weight: 620; font-stretch: 100%; }
.t-lead { font-size: var(--fs-lead); line-height: 1.5; letter-spacing: -0.005em; color: var(--text); font-weight: 420; text-wrap: pretty; }
.t-small { font-size: var(--fs-small); }
.t-micro { font-size: var(--fs-micro); letter-spacing: 0.01em; }
.t-mono { font-family: var(--font-mono); font-size: 0.8125rem; letter-spacing: 0; font-weight: 450; }
.t-muted { color: var(--text-muted); }
p { text-wrap: pretty; max-width: var(--measure); }
.prose p + p { margin-top: 1.05em; }
.prose p { white-space: pre-line; }
strong { font-weight: 650; }

a { color: var(--link); text-decoration-thickness: 1px; text-underline-offset: 0.22em; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); transition: color var(--dur-1) var(--ease-out), text-decoration-color var(--dur-1) var(--ease-out); }
a:hover { text-decoration-color: currentColor; }

/* numeri tabulari per dati, date, telefoni */
.tnum, time, .data-table { font-variant-numeric: tabular-nums; }

/* --------------------------------------------------------------------------
   Griglia
   -------------------------------------------------------------------------- */
.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); }
.grid-12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); }
@media (max-width: 760px) { .grid-12 { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* --------------------------------------------------------------------------
   Superfici
   -------------------------------------------------------------------------- */
.surface-light { background: var(--bg); color: var(--text); }
.surface-alt { background: var(--bg-alt); }
.surface-ice { background: var(--bg-ice); }
.surface-dark { background: var(--dark-bg); color: var(--dark-text); --text: var(--dark-text); --text-muted: var(--dark-muted); --line: var(--dark-line); --line-strong: rgba(160, 190, 230, 0.32); --link: var(--blue-300); }
.surface-dark ::selection { background: var(--blue-300); color: var(--navy-950); }
.surface-deep { background: var(--navy-950); color: var(--dark-text); --text: var(--dark-text); --text-muted: var(--dark-muted); --line: var(--dark-line); --link: var(--blue-300); }

/* contenuto sempre visibile senza JS: le animazioni partono da stato visibile */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

<a id="f60"></a>
### 60. `src/styles/components.css`

178 righe

```css
/* ==========================================================================
   Componenti: bottoni, header, mega menu, drawer mobile, ricerca, footer, breadcrumb
   ========================================================================== */

/* ---------- Bottoni ---------- */
.btn {
  --btn-bg: transparent; --btn-fg: var(--navy-900); --btn-line: var(--line-strong);
  position: relative; display: inline-flex; align-items: center; gap: 0.7rem;
  min-height: 48px; padding: 0.7rem 1.15rem; border: 0; border-radius: var(--radius-s);
  background: var(--btn-bg); color: var(--btn-fg); box-shadow: inset 0 0 0 1px var(--btn-line);
  font-weight: 580; font-size: 0.98rem; line-height: 1.25; letter-spacing: -0.005em; text-decoration: none; text-align: left;
  transition: background var(--dur-2) var(--ease-out), color var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out), transform var(--dur-1) var(--ease-out);
}
.btn .icon { flex: none; transition: transform var(--dur-2) var(--ease-out); }
.btn:hover .icon-arrow { transform: translateX(3px); }
.btn:active { transform: translateY(1px); }
.btn-primary { --btn-bg: var(--blue-600); --btn-fg: #fff; --btn-line: transparent; }
.btn-primary:hover { --btn-bg: var(--blue-700); }
.btn-secondary:hover { --btn-bg: var(--blue-100); --btn-line: var(--blue-600); }
.btn-on-dark { --btn-bg: #fff; --btn-fg: var(--navy-900); --btn-line: transparent; }
.btn-on-dark:hover { --btn-bg: var(--blue-100); }
.surface-dark .btn-secondary, .surface-deep .btn-secondary { --btn-fg: #fff; --btn-line: rgba(188, 216, 251, 0.45); }
.surface-dark .btn-secondary:hover, .surface-deep .btn-secondary:hover { --btn-bg: rgba(188, 216, 251, 0.1); --btn-line: var(--blue-300); }
.surface-dark .btn-primary, .surface-deep .btn-primary { --btn-bg: var(--blue-400); --btn-fg: var(--navy-950); }
.surface-dark .btn-primary:hover, .surface-deep .btn-primary:hover { --btn-bg: var(--blue-300); }
.btn-link { --btn-line: transparent; padding-inline: 0; min-height: 44px; color: var(--link); }
.btn-link span { text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 35%, transparent); text-underline-offset: 0.28em; text-decoration-thickness: 1px; transition: text-decoration-color var(--dur-1); }
.btn-link:hover span { text-decoration-color: currentColor; }
.btn-compact { min-height: 40px; padding: 0.5rem 1rem; font-size: 0.9rem; }
.btn-pending { opacity: 0.55; cursor: not-allowed; }
.btn[disabled], .btn[aria-disabled='true'] { opacity: 0.5; pointer-events: none; }
.btn-row { display: flex; flex-wrap: wrap; gap: 0.75rem 1rem; align-items: center; }

/* chip (filtri, suggerimenti) */
.chip { display: inline-flex; align-items: center; gap: 0.4rem; min-height: 36px; padding: 0.35rem 0.85rem; border-radius: 999px; border: 1px solid var(--line-strong); background: var(--white); color: var(--navy-900); font-size: 0.875rem; font-weight: 520; transition: background var(--dur-1), border-color var(--dur-1), color var(--dur-1); }
.chip:hover { border-color: var(--blue-600); background: var(--blue-100); }
.chip[aria-pressed='true'] { background: var(--navy-900); border-color: var(--navy-900); color: #fff; }

/* ---------- Header ---------- */
.site-header { position: sticky; top: 0; z-index: var(--z-header); background: rgba(255, 255, 255, 0.94); backdrop-filter: saturate(1.4) blur(10px); -webkit-backdrop-filter: saturate(1.4) blur(10px); transition: transform var(--dur-3) var(--ease-out), box-shadow var(--dur-2) var(--ease-out), background var(--dur-2); }
.site-header.over-hero:not(.is-scrolled):not(.mega-open) { background: transparent; backdrop-filter: none; }
.site-header.is-scrolled { box-shadow: 0 1px 0 var(--line); }
.site-header.is-hidden { transform: translateY(-100%); }
.site-header.mega-open { background: #fff; box-shadow: 0 1px 0 var(--line); }
.hdr-bar { height: var(--header-h); display: flex; align-items: center; gap: var(--s-6); }
.hdr-logo { flex: none; display: block; }
.hdr-logo img { width: auto; height: 34px; }
.hdr-nav { flex: 1; display: flex; justify-content: center; }
.hdr-menu { display: flex; gap: clamp(0.25rem, 1.2vw, 1.25rem); margin: 0; }
.hdr-trigger { position: relative; display: inline-flex; align-items: center; gap: 0.3rem; height: var(--header-h); padding: 0 0.45rem; border: 0; background: none; font-size: 0.96rem; font-weight: 540; color: var(--navy-900); letter-spacing: -0.005em; }
.hdr-trigger .icon { opacity: 0.55; transition: transform var(--dur-2) var(--ease-out); }
.hdr-trigger[aria-expanded='true'] .icon { transform: rotate(180deg); }
.hdr-trigger::after { content: ''; position: absolute; left: 0.45rem; right: 0.45rem; bottom: 18px; height: 1.5px; background: var(--blue-600); transform: scaleX(0); transform-origin: left; transition: transform var(--dur-2) var(--ease-out); }
.hdr-trigger:hover::after, .hdr-trigger[aria-expanded='true']::after, .hdr-trigger.is-current::after { transform: scaleX(1); }
.hdr-trigger.is-current:not([aria-expanded='true'])::after { background: var(--line-strong); }
.hdr-actions { display: flex; align-items: center; gap: 0.5rem; flex: none; }
.hdr-search { display: inline-flex; align-items: center; gap: 0.5rem; height: 40px; padding: 0 0.7rem; border: 1px solid var(--line); border-radius: var(--radius-s); background: rgba(255,255,255,0.7); color: var(--navy-900); font-size: 0.9rem; font-weight: 520; }
.hdr-search:hover { border-color: var(--blue-600); }
.hdr-kbd { font: 500 0.75rem var(--font-mono); padding: 0.05rem 0.35rem; border: 1px solid var(--line-strong); border-radius: 3px; color: var(--grey-600); }
.hdr-burger { display: none; width: 44px; height: 44px; align-items: center; justify-content: center; border: 0; background: none; color: var(--navy-900); }

/* mega menu */
.mega-wrap { position: absolute; left: 0; right: 0; top: 100%; }
.mega { background: #fff; box-shadow: 0 1px 0 var(--line), 0 24px 40px -24px rgba(4, 30, 66, 0.22); opacity: 0; transform: translateY(-6px); transition: opacity var(--dur-2) var(--ease-out), transform var(--dur-2) var(--ease-out); }
.mega.is-open { opacity: 1; transform: none; }
[data-switch='true'] .mega { transition: none; }
.mega-inner { padding-block: var(--s-6) var(--s-7); }
.mega-services { display: grid; grid-template-columns: minmax(240px, 3fr) 9fr; gap: var(--col-gap); }
.mega-areas { margin: 0; border-right: 1px solid var(--line); padding-right: var(--s-5); }
.mega-area { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.62rem 0.75rem; margin-left: -0.75rem; border-radius: var(--radius-s); color: var(--navy-900); text-decoration: none; font-size: 1.02rem; font-weight: 560; letter-spacing: -0.01em; transition: background var(--dur-1), color var(--dur-1); }
.mega-area .icon { opacity: 0; transform: translateX(-4px); transition: opacity var(--dur-2), transform var(--dur-2) var(--ease-out); }
.mega-area.is-active, .mega-area:hover { background: var(--blue-100); color: var(--blue-700); }
.mega-area.is-active .icon, .mega-area:hover .icon { opacity: 1; transform: none; }
.mega-areas-all { margin-top: var(--s-4); padding-top: var(--s-4); border-top: 1px solid var(--line); }
.mega-link-strong { display: inline-flex; align-items: center; gap: 0.5rem; font-weight: 600; text-decoration: none; color: var(--blue-600); }
.mega-detail { padding-left: var(--s-4); min-height: 300px; }
.mega-sub.enter { animation: megaSub var(--dur-2) var(--ease-out); }
@keyframes megaSub { from { opacity: 0; transform: translateX(8px); } }
.mega-sub-head { display: inline-flex; align-items: center; gap: 0.6rem; font-size: var(--fs-h3); font-weight: 640; font-stretch: 108%; letter-spacing: -0.02em; color: var(--navy-900); text-decoration: none; margin-bottom: var(--s-5); }
.mega-sub-head:hover { color: var(--blue-600); }
.mega-sub-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 var(--col-gap); margin: 0; }
.mega-sub-list[data-count='4'], .mega-sub-list[data-count='3'], .mega-sub-list[data-count='5'] { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 640px; }
.mega-sub-list a, .mega-list a { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.7rem 0; border-top: 1px solid var(--line); color: var(--text); text-decoration: none; font-size: 0.97rem; line-height: 1.35; transition: color var(--dur-1); }
.mega-sub-list a:hover, .mega-list a:hover { color: var(--blue-600); }
.mega-sub-list a[aria-current='page'], .mega-list a[aria-current='page'] { color: var(--blue-600); font-weight: 600; }
.mega-cols { display: grid; grid-template-columns: minmax(240px, 3fr) 9fr; gap: var(--col-gap); }
.mega-hub { align-self: start; display: inline-flex; align-items: center; gap: 0.6rem; font-size: clamp(1.4rem, 1.1rem + 1vw, 2rem); font-weight: 620; font-stretch: 112%; letter-spacing: -0.03em; color: var(--navy-900); text-decoration: none; line-height: 1.1; }
.mega-hub:hover { color: var(--blue-600); }
.mega-groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--col-gap); }
.mega-group-head { display: block; font-weight: 640; color: var(--navy-900); text-decoration: none; margin-bottom: var(--s-3); }
.mega-group-head:hover { color: var(--blue-600); }
.mega-list { margin: 0; }
.mega-list-2 { columns: 2; column-gap: var(--col-gap); }
.mega-list-2 li { break-inside: avoid; }
.mega-list-strong a { font-weight: 560; color: var(--navy-900); }
.mega-list-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 var(--col-gap); grid-column: 1 / -1; }
.mega-list-grid .icon { opacity: 0.4; }

/* drawer mobile */
.mnav { position: fixed; inset: var(--header-h) 0 0 0; background: #fff; overflow-y: auto; overscroll-behavior: contain; padding: var(--s-3) var(--gutter) var(--s-8); }
.mnav-level[data-dir='in'] { animation: mnavIn var(--dur-2) var(--ease-out); }
.mnav-level[data-dir='out'] { animation: mnavOut var(--dur-2) var(--ease-out); }
@keyframes mnavIn { from { opacity: 0; transform: translateX(16px); } }
@keyframes mnavOut { from { opacity: 0; transform: translateX(-16px); } }
.mnav-list { margin: 0; }
.mnav-row { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 1rem; min-height: 56px; padding: 0.75rem 0; border: 0; border-bottom: 1px solid var(--line); background: none; color: var(--navy-900); font-size: 1.15rem; font-weight: 560; text-decoration: none; text-align: left; }
.mnav-back { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 44px; border: 0; background: none; color: var(--blue-600); font-weight: 560; padding: 0; }
.mnav-title { display: flex; align-items: center; justify-content: space-between; margin: var(--s-3) 0 var(--s-4); font-size: 1.7rem; font-weight: 640; font-stretch: 110%; letter-spacing: -0.03em; color: var(--navy-900); text-decoration: none; }
.mnav-search { display: flex; align-items: center; gap: 0.6rem; width: 100%; margin-top: var(--s-6); min-height: 52px; padding: 0 1rem; border: 1px solid var(--line-strong); border-radius: var(--radius-s); background: var(--grey-50); color: var(--navy-900); font-weight: 520; }
body.mnav-open { overflow: hidden; }

@media (max-width: 1100px) {
  .hdr-nav, .hdr-search-label, .hdr-kbd { display: none; }
  .hdr-search { width: 44px; height: 44px; padding: 0; justify-content: center; border: 0; background: none; }
  .hdr-burger { display: inline-flex; }
  .hdr-bar { justify-content: space-between; }
  .mega-wrap { display: none; }
}
@media (max-width: 420px) { .hdr-cta { display: none; } .hdr-logo img { height: 30px; } }

/* ---------- Breadcrumb ---------- */
.breadcrumb ol { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.5rem; margin: 0; padding: 0; list-style: none; font-size: 0.875rem; color: var(--text-muted); }
.breadcrumb li { display: inline-flex; align-items: center; gap: 0.5rem; }
.breadcrumb li + li::before { content: ''; width: 14px; height: 1px; background: var(--line-strong); }
.breadcrumb a { color: inherit; text-decoration: none; }
.breadcrumb a:hover { color: var(--link); text-decoration: underline; }
.breadcrumb [aria-current] { color: var(--text); font-weight: 520; }

/* ---------- Ricerca ---------- */
.search { position: fixed; inset: 0; z-index: var(--z-overlay); }
.search-backdrop { position: absolute; inset: 0; background: rgba(2, 15, 36, 0.48); opacity: 0; transition: opacity var(--dur-2) var(--ease-out); }
.search-panel { position: relative; background: #fff; max-height: min(86vh, 900px); display: flex; flex-direction: column; transform: translateY(-16px); opacity: 0; transition: transform var(--dur-3) var(--ease-out), opacity var(--dur-2) var(--ease-out); box-shadow: 0 30px 60px -30px rgba(2, 15, 36, 0.45); }
.search.is-open .search-backdrop { opacity: 1; }
.search.is-open .search-panel { transform: none; opacity: 1; }
.search-head { display: flex; align-items: center; gap: var(--s-4); padding-block: var(--s-5); border-bottom: 1px solid var(--line); }
.search-field { flex: 1; display: flex; align-items: center; gap: var(--s-4); color: var(--navy-900); }
.search-field input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; font-size: clamp(1.2rem, 1rem + 1.2vw, 1.9rem); font-weight: 520; font-stretch: 104%; letter-spacing: -0.02em; padding: 0.4rem 0; }
.search-field input::placeholder { color: var(--grey-400); }
.search-field:focus-within { box-shadow: 0 2px 0 var(--blue-600); }
.search-close { width: 44px; height: 44px; border: 0; background: none; color: var(--navy-900); display: inline-flex; align-items: center; justify-content: center; }
.search-body { overflow-y: auto; padding-block: var(--s-4) var(--s-7); }
.search-status { color: var(--text-muted); min-height: 1.5em; }
.search-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: var(--s-3) 0 0; padding: 0; list-style: none; }
.search-suggest-title { margin-top: var(--s-3); }
.search-results { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr)); gap: var(--s-6) var(--col-gap); margin-top: var(--s-4); }
.search-group-title { font-size: 0.875rem; font-weight: 620; color: var(--text-muted); font-stretch: 100%; letter-spacing: 0; margin-bottom: var(--s-2); display: flex; gap: 0.5rem; }
.search-group ul { margin: 0; }
.search-hit { display: grid; gap: 0.15rem; padding: 0.85rem 0.75rem; margin-inline: -0.75rem; border-top: 1px solid var(--line); text-decoration: none; color: var(--text); border-radius: var(--radius-s); }
.search-hit:hover, .search-hit:focus-visible { background: var(--blue-100); }
.search-hit-path { font-size: 0.78rem; color: var(--text-muted); }
.search-hit-title { font-weight: 620; color: var(--navy-900); font-size: 1.05rem; }
.search-hit-snippet { font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; }
.search mark { background: rgba(54, 142, 245, 0.18); color: inherit; border-radius: 2px; padding: 0 1px; }
.search-empty p { max-width: 60ch; margin-top: var(--s-2); }
html.search-open { overflow: hidden; }

/* ---------- Footer ---------- */
.site-footer { padding-top: var(--s-9); }
.footer-top { display: grid; grid-template-columns: minmax(260px, 3fr) 9fr; gap: var(--s-8) var(--col-gap); }
.footer-logo img { height: 40px; width: auto; }
.logo-invert { filter: brightness(0) invert(1); }
.footer-address { font-style: normal; margin-top: var(--s-5); color: var(--dark-muted); line-height: 1.7; font-size: 0.95rem; }
.footer-address strong { color: #fff; }
.footer-address a { color: var(--dark-muted); text-decoration: none; }
.footer-address a:hover { color: #fff; text-decoration: underline; }
.footer-ctas { display: flex; flex-direction: column; align-items: flex-start; gap: var(--s-4); margin-top: var(--s-6); }
.footer-textlink { display: inline-flex; align-items: center; gap: 0.5rem; color: #fff; text-decoration: none; font-weight: 540; }
.footer-textlink:hover { color: var(--blue-300); }
.footer-nav { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s-7) var(--col-gap); }
.footer-col-head { font-size: 1rem; font-stretch: 100%; letter-spacing: -0.005em; margin-bottom: var(--s-3); }
.footer-col-head a { color: #fff; text-decoration: none; }
.footer-col ul { margin: 0; padding: 0; list-style: none; }
.footer-col li a { display: inline-block; padding: 0.28rem 0; color: var(--dark-muted); text-decoration: none; font-size: 0.92rem; line-height: 1.4; }
.footer-col li a:hover { color: #fff; }
.footer-bottom { display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--s-3); margin-top: var(--s-9); padding-block: var(--s-5); border-top: 1px solid var(--dark-line); color: var(--dark-muted); font-size: 0.85rem; }
@media (max-width: 1000px) { .footer-top { grid-template-columns: 1fr; } .footer-nav { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .footer-nav { grid-template-columns: 1fr; } }
```

<a id="f61"></a>
### 61. `src/styles/home.css`

303 righe

```css
/* ==========================================================================
   Home
   ========================================================================== */
.tpl-home .site-header.over-hero:not(.is-scrolled) { background: transparent; }
.tpl-home main { margin-top: calc(-1 * var(--header-h)); }

/* ---------- Hero ---------- */
.hhero { position: relative; min-height: max(640px, 100svh); display: grid; grid-template-rows: 1fr auto; overflow: hidden; background: linear-gradient(180deg, #fff 0%, #fff 52%, var(--blue-100) 100%); }
.hhero-scene { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 900ms var(--ease-out); }
.hhero-scene.is-live { opacity: 1; }
.hhero-grid { position: relative; z-index: 2; align-self: start; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); padding-top: calc(var(--header-h) + clamp(2.5rem, 9vh, 6.5rem)); pointer-events: none; }
.hhero-title { grid-column: 1 / span 8; font-size: clamp(2.35rem, 1.3rem + 4.6vw, 5rem); color: var(--navy-900); font-stretch: 116%; font-weight: 590; letter-spacing: -0.04em; line-height: 0.98; max-width: 13ch; }
.hhero-intro { grid-column: 1 / span 5; margin-top: clamp(1.4rem, 3vh, 2.2rem); }
.hhero-intro p { font-size: var(--fs-lead); line-height: 1.5; color: var(--ink); }
.hhero-intro p + p { margin-top: 0.6em; }
.hhero-ctas { grid-column: 1 / span 6; margin-top: 2rem; pointer-events: auto; }
.hhero-ctas .btn-secondary { background: rgba(255, 255, 255, 0.78); }
.hhero-areas { position: relative; z-index: 2; min-width: 0; max-width: 100vw; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: rgba(255, 255, 255, 0.76); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
/* banda a scorrimento continuo (loop): due copie identiche traslano di -100%; pausa su hover e focus */
.hhero-marquee { display: flex; width: 100%; overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); }
.hhero-track { display: flex; flex: none; margin: 0; padding: 0; animation: marquee 38s linear infinite; }
.hhero-track li { flex: none; }
.hhero-track a { position: relative; display: flex; align-items: center; justify-content: center; text-align: center; text-wrap: balance; width: clamp(200px, 15vw, 260px); min-height: 76px; padding: 1rem 1.5rem; color: var(--navy-900); font-weight: 580; font-size: 0.95rem; line-height: 1.25; text-decoration: none; border-right: 1px solid var(--line); }
.hhero-track a::after { content: ''; position: absolute; left: 0; right: 0; top: -1px; height: 2px; background: var(--blue-600); transform: scaleX(0); transform-origin: center; transition: transform var(--dur-3) var(--ease-out); }
.hhero-track a:hover { color: var(--blue-600); }
.hhero-track a:hover::after, .hhero-track a:focus-visible::after { transform: scaleX(1); }
.hhero-track a:focus-visible { outline-offset: -4px; }
.hhero-marquee:hover .hhero-track, .hhero-marquee:focus-within .hhero-track, .hhero-marquee.is-paused .hhero-track, .hhero-marquee.is-offscreen .hhero-track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-100%); } }
@media (prefers-reduced-motion: reduce) {
  .hhero-marquee { overflow-x: auto; mask-image: none; -webkit-mask-image: none; }
  .hhero-track { animation: none; }
  .hhero-track[aria-hidden='true'] { display: none; }
}
@media (max-width: 760px) { .hhero-track a { width: 170px; min-height: 64px; padding-inline: 1.1rem; } .hhero-track { animation-duration: 30s; } }
@media (max-width: 760px) {
  .hhero { min-height: auto; grid-template-rows: auto auto auto; }
  .hhero-grid { grid-template-columns: 1fr; padding-top: calc(var(--header-h) + 2rem); }
  .hhero-title, .hhero-intro, .hhero-ctas { grid-column: 1 / -1; }
  .hhero-title { font-stretch: 106%; }
  .hhero-scene { position: relative; inset: auto; height: 74vw; min-height: 280px; order: 2; margin-top: -1rem; }
  .hhero-areas { order: 3; }
}

/* titoli di sezione Home */
.hsec-title { color: var(--navy-900); }
.hsec-head { row-gap: var(--s-5); margin-bottom: clamp(2.5rem, 2rem + 2vw, 4rem); align-items: end; }
.hsec-head .hsec-title { grid-column: 1 / span 6; }
.hsec-head .hsec-intro { grid-column: 7 / -1; }
@media (max-width: 960px) { .hsec-head .hsec-title, .hsec-head .hsec-intro { grid-column: 1 / -1; } }

/* ---------- Valore: composizione tipografica ---------- */
.hvalue { padding-block: clamp(6rem, 4rem + 9vw, 12rem); }
.hvalue-title { grid-column: 1 / span 11; position: relative; font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; color: var(--navy-900); max-width: 15ch; }
/* testo allineato al titolo (richiesta LU3G); la linea blu parte dal titolo e si allunga con lo scroll */
.hvalue-grid { position: relative; --line-x: clamp(1.25rem, 0.8rem + 1.6vw, 2.25rem); padding-left: calc(var(--gutter) + var(--line-x)); }
.hvalue-body { grid-column: 1 / span 6; margin-top: clamp(2.5rem, 2rem + 3vw, 5rem); display: grid; gap: 1.2rem; position: relative; }
.hvalue-line { position: absolute; left: var(--gutter); top: 0.13em; bottom: 0; width: 1px; background: var(--line); font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); }
.hvalue-line::before { content: ''; position: absolute; inset: 0; background: var(--blue-600); transform-origin: top; transform: scaleY(var(--p, 1)); }
.hvalue-dot { position: absolute; left: -4px; top: calc(var(--p, 1) * 100%); width: 9px; height: 9px; margin-top: -4px; border-radius: 50%; background: var(--blue-600); box-shadow: 0 0 0 4px color-mix(in srgb, var(--blue-400) 22%, transparent); }
@media (max-width: 960px) { .hvalue-title, .hvalue-body { grid-column: 1 / -1; } }
@media (max-width: 760px) { .hvalue-grid { --line-x: 1.25rem; } .hvalue-line { left: calc(var(--gutter) - 0.25rem); } }

/* ---------- Servizi: indice + anteprima ---------- */
.hservices { padding-block: var(--section-y); }
.hservices .hsec-title { font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; margin-bottom: clamp(2.5rem, 2rem + 2vw, 4rem); max-width: 14ch; }
.hservices-grid { display: grid; grid-template-columns: minmax(0, 13fr) minmax(0, 12fr); gap: clamp(1.5rem, 1rem + 2.5vw, 4rem); align-items: start; }
.hservices-list { margin: 0; padding: 0; border-top: 1px solid var(--line-strong); }
.hsvc-link { position: relative; display: grid; grid-template-columns: 3.2rem minmax(0, 1fr) auto; grid-template-areas: 'idx name go' 'idx desc go'; column-gap: var(--s-4); row-gap: 0.2rem; padding: 1.25rem 0; border-bottom: 1px solid var(--line-strong); text-decoration: none; color: var(--text); }
.hsvc-idx { grid-area: idx; font: 500 0.8rem var(--font-mono); color: var(--grey-600); padding-top: 0.55rem; }
.hsvc-name { grid-area: name; font-size: clamp(1.25rem, 1.05rem + 0.75vw, 1.75rem); font-weight: 600; font-stretch: 110%; letter-spacing: -0.03em; line-height: 1.12; color: var(--navy-900); transition: color var(--dur-2), transform var(--dur-3) var(--ease-out); }
.hsvc-desc { grid-area: desc; color: var(--text-muted); font-size: 0.97rem; max-width: 58ch; max-height: 0; opacity: 0; overflow: hidden; transition: max-height var(--dur-3) var(--ease-out), opacity var(--dur-3) var(--ease-out); }
.hsvc-go { grid-area: go; align-self: center; color: var(--blue-600); opacity: 0.35; transition: opacity var(--dur-2), transform var(--dur-2) var(--ease-out); }
.hsvc.is-active .hsvc-name, .hsvc-link:hover .hsvc-name { color: var(--blue-600); transform: translateX(6px); }
.hsvc.is-active .hsvc-desc { max-height: 8rem; opacity: 1; }
.hsvc.is-active .hsvc-go { opacity: 1; transform: translateX(4px); }
.hservices-preview { position: sticky; top: calc(var(--header-h) + 2rem); aspect-ratio: 1 / 1; }
.hsvc-panel { position: absolute; inset: 0; }
.hsvc-panel.enter { animation: panelIn var(--dur-3) var(--ease-out); }
@keyframes panelIn { from { opacity: 0; transform: scale(0.985); } }
.hsvc-panel .area-graphic { position: absolute; inset: 0; }
@media (max-width: 960px) {
  .hservices-grid { grid-template-columns: 1fr; }
  .hservices-preview { display: none; }
  .hsvc-desc { max-height: none; opacity: 1; }
}

/* ---------- Esigenze ---------- */
.hprocess { padding-block: var(--section-y) var(--section-y-tight); }
.hprocess-head { grid-column: 1 / span 5; }
.hprocess-head .hsec-title { font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; }
.hprocess-lead { margin-top: var(--s-5); font-size: var(--fs-body); line-height: var(--lh-body); }
.hprocess-cfg { margin-top: var(--s-6); }
/* carosello esigenze: card navy con servizi come bottoni; arriva fino al bordo destro dello schermo (2,5 card visibili) */
.hneeds { grid-column: 7 / -1; margin-left: calc(var(--col-gap) * -2); margin-right: calc(-1 * var(--gutter) - max(0px, (100vw - var(--container)) / 2)); min-width: 0; }
.hcar-track { --card-w: clamp(240px, 19vw, 340px); display: grid; grid-auto-flow: column; grid-auto-columns: var(--card-w); gap: var(--col-gap); margin: 0; padding: 0 var(--gutter) 0.25rem 0; overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; overscroll-behavior-x: contain; cursor: grab; }
.hcar-track::-webkit-scrollbar { display: none; }
.hcar-track.is-dragging { cursor: grabbing; scroll-snap-type: none; scroll-behavior: auto; }
.hcar-track.is-dragging a { pointer-events: none; }
.hcar-track:focus-visible { outline-offset: 4px; }
.hcar-card { scroll-snap-align: start; display: flex; flex-direction: column; gap: var(--s-5); min-height: 340px; padding: clamp(1.4rem, 1rem + 1vw, 2rem); background: var(--navy-900); border-radius: var(--radius-m); user-select: none; }
.hcar-title { font-size: clamp(1.15rem, 1rem + 0.5vw, 1.4rem); font-weight: 620; font-stretch: 106%; letter-spacing: -0.015em; line-height: 1.25; color: #fff; max-width: none; text-wrap: balance; }
.hcar-btns { display: grid; gap: 0.5rem; margin: auto 0 0; padding: 0; }
.hcar-btn { width: 100%; justify-content: space-between; min-height: 46px; font-size: 0.9rem; padding: 0.6rem 0.9rem; }
.hcar-nav { display: flex; align-items: center; gap: 0.5rem; margin-top: var(--s-5); }
.hcar-arrow { width: 48px; height: 48px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--line-strong); border-radius: 50%; background: #fff; color: var(--navy-900); transition: background var(--dur-1), border-color var(--dur-1), opacity var(--dur-2); }
.hcar-arrow:hover:not(:disabled) { background: var(--blue-100); border-color: var(--blue-600); }
.hcar-arrow:disabled { opacity: 0.35; cursor: default; }
.hcar-count { margin-left: var(--s-3); font-size: 0.9rem; color: var(--text-muted); }
@media (max-width: 960px) { .hprocess-head, .hneeds { grid-column: 1 / -1; } .hneeds { margin: var(--s-7) calc(-1 * var(--gutter)) 0 0; } }
@media (max-width: 600px) { .hcar-track { --card-w: 78vw; } }

/* ---------- Industrie: mosaico ---------- */
.hind { padding-block: calc(var(--section-y-tight) * 0.6) var(--section-y); }
.hind-head { margin-bottom: clamp(2.5rem, 2rem + 2vw, 4rem); row-gap: var(--s-5); align-items: start; }
.hind-head .hsec-title { grid-column: 1 / span 8; font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; max-width: 14ch; }
.hind-intro { grid-column: 1 / span 6; grid-row: 2; }
.hind-mosaic { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-rows: clamp(230px, 21vw, 360px); gap: 6px; margin: 0; padding: 0; }
.hind-tile-0 { grid-column: span 7; grid-row: span 2; }
.hind-tile-1 { grid-column: span 5; }
.hind-tile-2 { grid-column: span 5; }
.hind-tile-3 { grid-column: span 4; }
.hind-tile-4 { grid-column: span 4; }
.hind-tile-5 { grid-column: span 4; }
.hind-tile a { position: relative; display: block; height: 100%; overflow: hidden; background: var(--navy-900); text-decoration: none; }
.hind-img, .hind-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hind-img img { transition: transform 900ms var(--ease-out), opacity var(--dur-3); opacity: 0.88; }
.hind-tile a::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(2, 15, 36, 0) 35%, rgba(2, 15, 36, 0.86) 100%); }
.hind-tile a:hover .hind-img img { transform: scale(1.04); opacity: 1; }
.hind-name { position: absolute; z-index: 2; left: var(--s-5); right: var(--s-5); bottom: var(--s-5); display: flex; align-items: center; justify-content: space-between; gap: 1rem; color: #fff; font-size: clamp(1.1rem, 0.95rem + 0.6vw, 1.5rem); font-weight: 600; font-stretch: 108%; letter-spacing: -0.02em; line-height: 1.15; }
.hind-name .icon { flex: none; transition: transform var(--dur-2) var(--ease-out); }
.hind-tile a:hover .hind-name .icon { transform: translateX(4px); }
.hind-tile a:not(:has(.hind-img)) { background: radial-gradient(circle at 70% 30%, var(--blue-700), var(--navy-950)); }
@media (max-width: 960px) { .hind-head .hsec-title, .hind-intro { grid-column: 1 / -1; } .hind-mosaic { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 260px; } .hind-tile-0 { grid-column: span 2; grid-row: span 1; } [class*='hind-tile-'] { grid-column: span 1; } .hind-tile-0 { grid-column: span 2; } }
@media (max-width: 520px) { .hind-mosaic { grid-template-columns: 1fr; } [class*='hind-tile-'], .hind-tile-0 { grid-column: span 1; } }

/* ---------- System Integration ---------- */
.hsi { padding-block: var(--section-y); overflow: hidden; }
.hsi-head { row-gap: var(--s-6); margin-bottom: var(--s-7); align-items: start; }
.hsi-left { grid-column: 1 / span 6; }
.hsi-title { color: #fff; font-size: clamp(2rem, 1.3rem + 2.8vw, 3.75rem); line-height: 1.04; letter-spacing: -0.035em; font-stretch: 110%; }
.hsi-left-cta { margin-top: var(--s-6); }
.hsi-intro { grid-column: 8 / -1; display: grid; gap: 1rem; align-content: start; padding-top: 0.5rem; }
.hsi-intro p { color: var(--dark-text); }
/* indice System Integration: etichetta del gruppo a sinistra, righe grandi a destra */
.hsi-index { margin-top: var(--s-9); display: grid; gap: var(--s-8); }
.hsi-group { align-items: start; row-gap: var(--s-4); }
.hsi-group-title { grid-column: 1 / span 4; color: var(--dark-muted); font-size: 1.05rem; font-weight: 560; letter-spacing: 0; padding-top: 1.6rem; }
.hsi-rows { grid-column: 5 / -1; margin: 0; padding: 0; border-top: 1px solid var(--dark-line); }
.hsi-row-link { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: 'name go' 'desc go'; column-gap: var(--s-5); padding: 1.35rem 0; border-bottom: 1px solid var(--dark-line); color: #fff; text-decoration: none; }
.hsi-row-name { grid-area: name; font-size: clamp(1.5rem, 1.15rem + 1.3vw, 2.4rem); font-weight: 600; font-stretch: 110%; letter-spacing: -0.03em; line-height: 1.1; transition: color var(--dur-2), transform var(--dur-3) var(--ease-out); }
.hsi-row-desc { grid-area: desc; display: grid; gap: 0.35rem; max-width: 60ch; color: var(--dark-text); max-height: 0; opacity: 0; overflow: hidden; transition: max-height var(--dur-3) var(--ease-out), opacity var(--dur-3) var(--ease-out), margin var(--dur-3) var(--ease-out); }
.hsi-row-sub { color: var(--blue-300); font-weight: 560; }
.hsi-row-go { grid-area: go; align-self: center; color: var(--blue-300); opacity: 0.45; transition: opacity var(--dur-2), transform var(--dur-2) var(--ease-out); }
.hsi-row-link:hover .hsi-row-name, .hsi-row-link:focus-visible .hsi-row-name { color: var(--blue-300); transform: translateX(6px); }
.hsi-row-link:hover .hsi-row-desc, .hsi-row-link:focus-visible .hsi-row-desc { max-height: 12rem; opacity: 1; margin-top: 0.75rem; }
.hsi-row-link:hover .hsi-row-go, .hsi-row-link:focus-visible .hsi-row-go { opacity: 1; transform: translateX(4px); }
.hsi-cta { display: flex; justify-content: flex-start; padding-left: calc((100% + var(--col-gap)) / 12 * 4); }
@media (hover: none), (max-width: 960px) { .hsi-row-desc { max-height: none; opacity: 1; margin-top: 0.6rem; } }
@media (max-width: 960px) { .hsi-group-title, .hsi-rows { grid-column: 1 / -1; } .hsi-group-title { padding-top: 0; } .hsi-cta { padding-left: 0; } }
@media (max-width: 960px) { .hsi-left, .hsi-intro { grid-column: 1 / -1; } }

.sid { position: relative; aspect-ratio: 1000 / 560; color: var(--blue-300); margin-inline: calc(-0.5 * var(--gutter)); }
.sid-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.sid-base { fill: none; stroke: currentColor; stroke-width: 1; opacity: 0.22; transition: opacity var(--dur-3); }
.sid-flow { fill: none; stroke: var(--blue-400); stroke-width: 1.6; stroke-dasharray: 3 9; stroke-dashoffset: 100; opacity: 0; transition: opacity var(--dur-3) var(--ease-out); }
.sid.is-in .sid-edge-hub .sid-flow { opacity: 0.55; animation: sidFlow 6s linear infinite; animation-iteration-count: 3; }
.sid-edge.is-on .sid-base { opacity: 0.6; }
.sid-edge.is-on .sid-flow { opacity: 1 !important; stroke-width: 2; animation: sidFlow 2.2s linear infinite !important; }
.sid.has-active .sid-edge:not(.is-on) .sid-base { opacity: 0.08; }
.sid.has-active .sid-edge:not(.is-on) .sid-flow { opacity: 0 !important; }
@keyframes sidFlow { to { stroke-dashoffset: -100; } }
.sid-halo { fill: none; stroke: currentColor; opacity: 0.25; transition: opacity var(--dur-2), r var(--dur-3) var(--ease-out); }
.sid-core { fill: var(--blue-400); }
.sid-dot.is-on .sid-halo { opacity: 0.8; }
.sid-hub-ring { fill: none; stroke: currentColor; opacity: 0.35; }
.sid-hub-ring2 { fill: rgba(54, 142, 245, 0.12); stroke: var(--blue-400); }
.sid-hub-core { fill: #fff; }
.sid-hub-label { position: absolute; transform: translate(-50%, 46px); color: #fff; font-weight: 640; font-size: clamp(0.8rem, 0.7rem + 0.4vw, 1.05rem); white-space: nowrap; pointer-events: none; }
.sid-nodes { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; }
.sid-nodes li { position: absolute; transform: translate(-50%, -50%); }
.sid-node { position: relative; transform: translateY(26px); min-height: 36px; padding: 0.35rem 0.75rem; border: 1px solid rgba(188, 216, 251, 0.3); border-radius: 999px; background: rgba(2, 15, 36, 0.86); color: var(--dark-text); font-size: clamp(0.72rem, 0.65rem + 0.35vw, 0.92rem); font-weight: 560; white-space: nowrap; transition: background var(--dur-2), border-color var(--dur-2), color var(--dur-2); }
.sid-node:hover, .sid-node.is-active { background: var(--blue-400); border-color: var(--blue-400); color: var(--navy-950); }
.sid-node.is-linked { border-color: var(--blue-300); color: #fff; }
.sid-node[aria-pressed='true'] { box-shadow: 0 0 0 3px rgba(127, 182, 248, 0.35); }
.sid-status { position: absolute; left: 0; bottom: -2.4rem; color: var(--dark-muted); min-height: 1.5em; }
@media (max-width: 700px) { .sid { aspect-ratio: 1 / 0.9; } .sid-node { padding: 0.2rem 0.5rem; min-height: 30px; } }

/* ---------- Tecnologie e prodotti ---------- */
.htech { padding-block: var(--section-y); }

/* ---------- Ricerca ---------- */
.hres { padding-block: var(--section-y); }
.hres-copy { grid-column: 1 / span 6; }
.hres-sub { margin-top: var(--s-6); margin-bottom: var(--s-4); color: var(--navy-900); }
.hres-projects { grid-column: 8 / -1; display: grid; gap: var(--s-5); margin: 0; padding: 0; align-self: center; }
.hres-plate { position: relative; display: grid; gap: 0.4rem; padding: var(--s-6); background: #fff; border: 1px solid var(--line); text-decoration: none; color: var(--text); transition: border-color var(--dur-2), transform var(--dur-2) var(--ease-out); border-top: 3px solid var(--navy-900); }
.hres-plate > * { position: relative; }
.hres-plate:hover { border-color: var(--blue-600); transform: translateY(-2px); }
.hres-name { font-size: clamp(1.8rem, 1.3rem + 1.6vw, 2.6rem); font-weight: 680; font-stretch: 122%; letter-spacing: -0.04em; color: var(--navy-900); line-height: 1; }
.hres-claim { font-weight: 560; color: var(--navy-900); max-width: 34ch; }
.hres-facts { margin: var(--s-3) 0 0; display: grid; grid-template-columns: repeat(3, auto); gap: var(--s-4); justify-content: start; }
.hres-facts dt { font-size: 0.78rem; color: var(--text-muted); }
.hres-facts dd { margin: 0; font-size: 0.88rem; font-weight: 600; color: var(--navy-900); }
.hres-go { position: absolute !important; right: var(--s-5); top: var(--s-5); color: var(--blue-600); }
@media (max-width: 960px) { .hres-copy, .hres-projects { grid-column: 1 / -1; } .hres-projects { margin-top: var(--s-7); } .hres-facts { grid-template-columns: 1fr; } }

/* ---------- Case study / partner / news ---------- */
.hcases, .hnews { padding-block: var(--section-y); }
.hnews-cats { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: var(--s-5) 0 0; padding: 0; }
.hnews-cats .chip { text-decoration: none; }
.hnews-grid { display: grid; grid-template-columns: minmax(0, 9fr) minmax(0, 3fr); gap: var(--col-gap); align-items: start; }
.hnews-list { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
.hnews-event { position: relative; display: grid; gap: 0.5rem; padding: var(--s-5); background: var(--navy-900); color: #fff; text-decoration: none; min-height: 100%; }
.hnews-event-k { font-size: 0.82rem; color: var(--dark-muted); }
.hnews-event-date { font-size: 1.6rem; font-weight: 640; font-stretch: 110%; letter-spacing: -0.03em; }
.hnews-event-title { font-weight: 600; line-height: 1.35; }
.hnews-event-mode { font-size: 0.85rem; color: var(--dark-muted); }
.hnews-event .icon { position: absolute; right: var(--s-5); top: var(--s-5); color: var(--blue-300); }
.hnews-event:hover .hnews-event-title { color: var(--blue-300); }
@media (max-width: 1100px) { .hnews-grid { grid-template-columns: 1fr; } .hnews-list { grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)) !important; } }

/* ---------- CTA finale ---------- */
.hcta { position: relative; padding-block: clamp(6rem, 4rem + 8vw, 11rem); overflow: hidden; }
.hcta-lines { position: absolute; inset: 0; width: 100%; height: 100%; color: var(--blue-400); }
.hcta-path { stroke-dasharray: 2400; stroke-dashoffset: 0; }
@media (prefers-reduced-motion: no-preference) {
  .hcta-path { animation: ctaDraw 2.4s var(--ease-out) both; animation-delay: var(--d); animation-play-state: paused; }
  .hcta.is-in .hcta-path { animation-play-state: running; }
}
@keyframes ctaDraw { from { stroke-dashoffset: 2400; } }
.hcta-grid { position: relative; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); row-gap: var(--s-6); }
.hcta-title { grid-column: 1 / span 9; color: #fff; font-size: clamp(2.3rem, 1.3rem + 4.4vw, 5.2rem); max-width: 16ch; }
.hcta-body { grid-column: 7 / -1; }
.hcta-body .t-lead { color: var(--dark-text); }
@media (max-width: 960px) { .hcta-title, .hcta-body { grid-column: 1 / -1; } }

/* Tecnologie e prodotti: titolo a 80px, testo sotto il titolo a sinistra (richiesta LU3G) */
.htech .hsec-head { align-items: start; }
.htech .hsec-head .hsec-title { grid-column: 1 / span 8; font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; max-width: 15ch; }
.htech .hsec-head .hsec-intro { grid-column: 1 / span 6; grid-row: 2; }

/* Layout A: fascia loghi partner (altezza uniforme) + tre schede prodotto */
.htech-band + .htech-band { margin-top: var(--s-9); }
.htech-sub { color: var(--navy-900); margin-bottom: var(--s-5); }
.htech-logos { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); margin: 0; padding: 0; }
.htech-tile { display: grid; grid-template-rows: 1fr auto; gap: var(--s-4); height: 100%; min-height: 200px; padding: var(--s-6) var(--s-5) var(--s-5); background: #fff; text-decoration: none; color: var(--navy-900); transition: background var(--dur-2); }
.htech-logo { display: flex; align-items: center; justify-content: center; height: 88px; }
.htech-logo img { width: auto; height: auto; max-width: 78%; max-height: 52px; object-fit: contain; }
.htech-tile[data-logo='accruent'] .htech-logo img { max-height: 88px; }
.htech-word { font-size: clamp(1.4rem, 1.1rem + 1vw, 2rem); font-weight: 650; font-stretch: 112%; letter-spacing: -0.03em; }
.htech-label { display: flex; align-items: center; justify-content: space-between; padding-top: var(--s-4); border-top: 1px solid var(--line); font-size: 0.93rem; font-weight: 560; color: var(--text-muted); }
.htech-tile:hover { background: var(--blue-100); }
.htech-tile:hover .htech-label { color: var(--blue-600); }
.htech-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--col-gap); margin: 0; padding: 0; }
.htech-card { position: relative; display: flex; flex-direction: column; gap: 0.5rem; height: 100%; min-height: 300px; padding: var(--s-6); background: var(--blue-100); border: 1px solid transparent; border-radius: var(--radius-m); text-decoration: none; color: var(--text); transition: border-color var(--dur-2), background var(--dur-2), transform var(--dur-2) var(--ease-out); }
.htech-card-mark { display: flex; align-items: center; height: 72px; margin-bottom: clamp(3rem, 2rem + 3vw, 5.5rem); }
.htech-card-mark img { width: auto; height: auto; max-height: 60px; max-width: 70%; object-fit: contain; }
.htech-card-name { font-size: clamp(1.6rem, 1.3rem + 1vw, 2.2rem); font-weight: 640; font-stretch: 110%; letter-spacing: -0.03em; line-height: 1.05; color: var(--navy-900); }
.htech-card-claim { color: var(--text-muted); font-size: 1rem; max-width: 30ch; }
.htech-card-go { position: absolute; right: var(--s-6); top: var(--s-6); width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; background: #fff; color: var(--blue-600); transition: transform var(--dur-2) var(--ease-out), background var(--dur-2), color var(--dur-2); }
.htech-card:hover { border-color: var(--blue-600); background: #fff; transform: translateY(-3px); }
.htech-card:hover .htech-card-go { background: var(--blue-600); color: #fff; transform: translateX(3px); }
.htech-all { margin-top: var(--s-6); }
@media (max-width: 960px) { .htech-logos { grid-template-columns: repeat(2, minmax(0, 1fr)); } .htech-cards { grid-template-columns: 1fr; } .htech-card { min-height: 0; } }

/* Progetti di ricerca & Innovazione: titolo a 80px (richiesta LU3G) */
.hres .hsec-title { font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; }

/* sfondo della sezione ricerca: globo di nodi a destra, fino al bordo dello schermo; nascosto su mobile */
.hres { position: relative; overflow: hidden; }
.hres > .container { position: relative; z-index: 1; }
.hres-bg { position: absolute; top: 0; right: 0; bottom: 0; width: 58%; height: 100%; opacity: 0; transition: opacity 900ms var(--ease-out); pointer-events: none; }
.hres-bg.is-live { opacity: 1; }
@media (max-width: 960px) { .hres-bg { display: none; } }

/* Dalle tecnologie ai risultati: titolo 80px, testo e bottone sotto il titolo a sinistra, card centrate (richiesta LU3G) */
.hcases .hsec-head { align-items: start; }
.hcases .hsec-head .hsec-title { grid-column: 1 / span 8; font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; max-width: 14ch; }
.hcases .hsec-head .hsec-intro { grid-column: 1 / span 6; grid-row: 2; }
.hcases .case-list { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 420px)); justify-content: center; }

/* Partner: titolo 80px, testo e bottone sotto; loghi a scorrimento continuo a tutta larghezza (richiesta LU3G) */
.hpartners { padding-block: var(--section-y-tight); overflow: hidden; }
.hpartners-copy { grid-column: 1 / span 7; }
.hpartners-copy .hsec-title { font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; max-width: 14ch; }
.hpartners-copy p { margin-top: var(--s-5); max-width: 60ch; }
.hpartners-marquee { display: flex; width: 100%; overflow: hidden; margin-top: clamp(2.5rem, 2rem + 2vw, 4rem); background: transparent; mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.hpartners-track { display: flex; flex: none; margin: 0; padding: 0; animation: marquee 45s linear infinite; }
.hpartners-track li { flex: none; width: clamp(200px, 17vw, 300px); height: clamp(110px, 9vw, 140px); display: grid; place-items: center; padding: 0 var(--s-5); }
.hpartners-track img { height: clamp(40px, 3.6vw, 58px); width: auto; max-width: 100%; object-fit: contain; }
.hpartners-marquee:hover .hpartners-track, .hpartners-marquee.is-offscreen .hpartners-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .hpartners-marquee { overflow-x: auto; mask-image: none; -webkit-mask-image: none; } .hpartners-track { animation: none; } .hpartners-track[aria-hidden='true'] { display: none; } }
@media (max-width: 960px) { .hpartners-copy { grid-column: 1 / -1; } }
@media (max-width: 760px) { .hpartners-track { animation-duration: 32s; } }
/* badge quasi quadrati: più altezza per lo stesso peso visivo dei marchi orizzontali */
.hpartners-track img[alt^='Accruent'] { height: clamp(58px, 5vw, 80px); }

/* News, eventi e approfondimenti: titolo 80px, testo e filtri sotto il titolo a sinistra (richiesta LU3G) */
.hnews .hsec-head { align-items: start; }
.hnews .hsec-head .hsec-title { grid-column: 1 / span 8; font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5rem); line-height: 1; font-stretch: 114%; letter-spacing: -0.04em; font-weight: 580; max-width: 14ch; }
.hnews .hsec-head .hsec-intro { grid-column: 1 / span 7; grid-row: 2; }
```

<a id="f62"></a>
### 62. `src/styles/sections.css`

343 righe

```css
/* ==========================================================================
   Sezioni, hero interni, layout del compositore, componenti di contenuto
   ========================================================================== */

/* ---------- Reveal (Livello 3) ---------- */
[data-reveal].is-armed { opacity: 0; transform: translateY(18px); transition: opacity var(--dur-4) var(--ease-out), transform var(--dur-4) var(--ease-out); }
[data-reveal].is-armed.is-in { opacity: 1; transform: none; }
[data-reveal='stagger'].is-armed { opacity: 1; transform: none; }
[data-reveal='stagger'].is-armed > * { opacity: 0; transform: translateY(14px); transition: opacity 700ms var(--ease-out), transform 700ms var(--ease-out); transition-delay: calc(var(--i, 0) * 60ms); }
[data-reveal='stagger'].is-armed.is-in > * { opacity: 1; transform: none; }

/* ---------- Hero interni ---------- */
.phero { position: relative; padding-top: clamp(1.5rem, 1rem + 2vw, 3rem); padding-bottom: clamp(3rem, 2rem + 4vw, 6rem); background: linear-gradient(180deg, #fff 0%, #fff 60%, var(--grey-50) 100%); overflow: hidden; }
.phero-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); align-items: start; }
.phero-copy { grid-column: 1 / span 7; position: relative; z-index: 2; }
.phero .breadcrumb { margin-bottom: clamp(1.5rem, 1rem + 2vw, 3rem); }
.phero-title { color: var(--navy-900); max-width: 16ch; }
.phero-template-service .phero-title, .tpl-service .phero-title { max-width: 20ch; }
.phero-intro { margin-top: var(--s-5); max-width: 60ch; }
.phero-intro .t-lead { font-size: var(--fs-lead); }
.phero-ctas { margin-top: var(--s-6); }
.phero-logo { height: 56px; width: auto; margin-bottom: var(--s-5); object-fit: contain; object-position: left; }
.phero-visual { grid-column: 8 / -1; align-self: stretch; position: relative; min-height: 340px; margin-right: calc(-1 * var(--gutter)); }
.phero-visual .area-graphic { position: absolute; inset: -10% calc(var(--gutter) + 4%) -6% -12%; }
.phero-image .phero-visual { margin-top: clamp(1rem, 4vw, 4.5rem); }
.phero-img, .phero-img img { width: 100%; height: 100%; object-fit: cover; }
.phero-img { display: block; position: absolute; inset: 0; clip-path: polygon(8% 0, 100% 0, 100% 100%, 0 100%); }
.phero-logo-plate { position: absolute; inset: 10% 0 10% 10%; display: grid; place-items: center; background: var(--grey-50); border: 1px solid var(--line); }
.phero-logo-plate img { max-width: 60%; max-height: 40%; width: auto; height: auto; object-fit: contain; }
.tpl-service .phero-visual, .tpl-certification .phero-visual, .tpl-archive .phero-visual, .tpl-institutional .phero-visual, .tpl-contact .phero-visual { opacity: 0.9; }
@media (max-width: 960px) {
  .phero-copy { grid-column: 1 / -1; }
  .phero-visual { grid-column: 1 / -1; min-height: 0; aspect-ratio: 16 / 10; margin: var(--s-6) calc(-1 * var(--gutter)) 0; }
  .phero-visual .area-graphic { inset: 0; }
  .phero-img { clip-path: none; }
}

.area-graphic { margin: 0; }
.area-graphic canvas { width: 100%; height: 100%; }

/* ---------- Navigazione locale ---------- */
.localnav { border-bottom: 1px solid var(--line); background: #fff; position: sticky; top: var(--header-h); z-index: 20; transition: top var(--dur-3) var(--ease-out); }
.site-header.is-hidden ~ main .localnav { top: 0; }
.localnav-list { display: flex; gap: var(--s-6); overflow-x: auto; scrollbar-width: none; margin: 0; padding: 0; mask-image: linear-gradient(90deg, #000 92%, transparent); }
.localnav-list::-webkit-scrollbar { display: none; }
.localnav-list a { display: block; white-space: nowrap; padding: 1rem 0 0.95rem; color: var(--text-muted); text-decoration: none; font-size: 0.93rem; font-weight: 540; border-bottom: 2px solid transparent; }
.localnav-list a:hover { color: var(--navy-900); border-bottom-color: var(--blue-600); }

.siblings { padding-block: var(--s-8); }
.siblings-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); }
.siblings-head { grid-column: 1 / span 4; font-size: var(--fs-h3); }
.siblings-head a { display: inline-flex; align-items: center; gap: 0.6rem; color: var(--navy-900); text-decoration: none; }
.siblings-head a:hover { color: var(--blue-600); }
.siblings-list { grid-column: 5 / -1; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 0 var(--col-gap); margin: 0; padding: 0; }
.siblings-list a { display: block; padding: 0.75rem 0; border-top: 1px solid var(--line); color: var(--text); text-decoration: none; font-size: 0.97rem; }
.siblings-list a:hover { color: var(--blue-600); }
.siblings-list a[aria-current] { color: var(--blue-600); font-weight: 620; }
@media (max-width: 860px) { .siblings-head, .siblings-list { grid-column: 1 / -1; } .siblings-head { margin-bottom: var(--s-4); } }

/* ---------- Sezioni ---------- */
.sec { padding-block: var(--section-y); position: relative; }
.page-body-tight .sec { padding-block: var(--section-y-tight); }
.sec + .sec.surface-light, .sec.surface-light + .sec.surface-light { border-top: 1px solid var(--line); }
.sec-title { color: inherit; }
.surface-light .sec-title, .surface-alt .sec-title, .surface-ice .sec-title { color: var(--navy-900); }

.sec-editorial-grid, .sec-statement-grid, .sec-facts-grid { row-gap: var(--s-5); align-items: start; }
.sec-editorial-grid .sec-title, .sec-facts-grid .sec-title { grid-column: 1 / span 5; }
.sec-editorial-grid .sec-body, .sec-facts-grid .sec-body { grid-column: 7 / -1; }
.sec-flip .sec-editorial-grid .sec-title { grid-column: 2 / span 5; }
.sec-flip .sec-editorial-grid .sec-body { grid-column: 7 / span 5; }
.sec-body-wide { grid-column: 6 / -1 !important; }
.sec-statement-grid .sec-title { grid-column: 1 / span 6; }
.sec-statement-grid .sec-statement-body { grid-column: 7 / -1; padding-top: 0.4rem; }
.sec-statement .t-lead { font-size: clamp(1.25rem, 1.05rem + 0.8vw, 1.7rem); line-height: 1.42; font-weight: 440; letter-spacing: -0.012em; color: var(--text); }
.sec-figure-grid { align-items: center; row-gap: var(--s-6); }
.sec-figure-copy { grid-column: 1 / span 6; }
.sec-figure-copy .sec-title { margin-bottom: var(--s-5); max-width: 18ch; }
.sec-figure { grid-column: 8 / -1; margin: 0 calc(-1 * var(--gutter)) 0 0; }
.sec-flip .sec-figure-copy { grid-column: 7 / -1; grid-row: 1; }
.sec-flip .sec-figure { grid-column: 1 / span 5; grid-row: 1; margin: 0 0 0 calc(-1 * var(--gutter)); }
.sec-figure img { width: 100%; height: auto; max-height: 620px; object-fit: cover; background: var(--grey-50); }
@media (max-width: 960px) {
  .sec-editorial-grid .sec-title, .sec-editorial-grid .sec-body, .sec-statement-grid .sec-title, .sec-statement-grid .sec-statement-body,
  .sec-facts-grid .sec-title, .sec-facts-grid .sec-body, .sec-flip .sec-editorial-grid .sec-title, .sec-flip .sec-editorial-grid .sec-body,
  .sec-body-wide, .sec-figure-copy, .sec-figure, .sec-flip .sec-figure-copy, .sec-flip .sec-figure { grid-column: 1 / -1 !important; grid-row: auto !important; }
  .sec-figure, .sec-flip .sec-figure { margin: 0 calc(-1 * var(--gutter)); }
}

.sec-head { row-gap: var(--s-5); margin-bottom: clamp(2rem, 1.5rem + 2vw, 3.5rem); }
.sec-head .sec-title { grid-column: 1 / span 6; }
.sec-head .sec-intro { grid-column: 7 / -1; }
@media (max-width: 960px) { .sec-head .sec-title, .sec-head .sec-intro { grid-column: 1 / -1; } }

/* flusso di testo */
.flow > * + * { margin-top: 1rem; }
.flow .flow-h { margin-top: var(--s-6); color: var(--navy-900); }
.surface-dark .flow .flow-h, .surface-deep .flow .flow-h { color: #fff; }
.flow-btns { margin-top: var(--s-6) !important; }
.flow p { color: var(--text); }

/* elenco a nodi (bullet derivato dal simbolo del logo) */
.node-list { margin: 0; padding: 0; display: grid; gap: 0.1rem; }
.node-list li { position: relative; padding: 0.55rem 0 0.55rem 1.6rem; border-top: 1px solid var(--line); }
.node-list li::before { content: ''; position: absolute; left: 0.15rem; top: 1.12rem; width: 7px; height: 7px; border-radius: 50%; background: var(--blue-600); box-shadow: 0 0 0 3px color-mix(in srgb, var(--blue-400) 22%, transparent); }
.node-list li::after { content: ''; position: absolute; left: 0.47rem; top: 1.7rem; bottom: -0.6rem; width: 1px; background: var(--line); }
.node-list li:last-child::after { display: none; }
.node-list-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--col-gap); }
.node-list-cols li::after { display: none; }
@media (max-width: 600px) { .node-list-cols { grid-template-columns: 1fr; } }
.surface-dark .node-list li::before { background: var(--blue-300); }

/* elenco definito */
.def-list { margin: 0; display: grid; }
.def-row { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: var(--s-2) var(--col-gap); padding: 1.1rem 0; border-top: 1px solid var(--line); }
.def-row dt { font-weight: 640; color: var(--navy-900); font-size: 1.05rem; letter-spacing: -0.01em; }
.surface-dark .def-row dt { color: #fff; }
.def-row dd { margin: 0; }
.def-row dd p + p { margin-top: 0.4rem; }
.def-sub { font-weight: 560; color: var(--blue-600) !important; }
.surface-dark .def-sub { color: var(--blue-300) !important; }
@media (max-width: 700px) { .def-row { grid-template-columns: 1fr; } }

/* elenco link */
.link-list { margin: var(--s-5) 0 0; padding: 0; display: grid; }
.link-list li { border-top: 1px solid var(--line); }
.link-list li:last-child { border-bottom: 1px solid var(--line); }
.link-list .btn-link { width: 100%; justify-content: space-between; min-height: 52px; color: var(--navy-900); font-weight: 560; }
.surface-dark .link-list .btn-link { color: #fff; }
.link-list .btn-link:hover { color: var(--blue-600); }
.surface-dark .link-list .btn-link:hover { color: var(--blue-300); }

/* righe (indice servizi / processo) */
.rows { margin: 0; padding: 0; counter-reset: step; }
.row { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); row-gap: var(--s-3); padding: clamp(1.4rem, 1rem + 1.2vw, 2.2rem) 0; border-top: 1px solid var(--line-strong); position: relative; transition: background var(--dur-2) var(--ease-out); }
.row:last-child { border-bottom: 1px solid var(--line-strong); }
.row-title { grid-column: 1 / span 4; color: var(--navy-900); font-size: clamp(1.2rem, 1.05rem + 0.6vw, 1.6rem); font-stretch: 106%; letter-spacing: -0.02em; line-height: 1.2; }
.surface-dark .row-title { color: #fff; }
.row-body { grid-column: 5 / span 5; }
.row-links { grid-column: 10 / -1; margin: 0; padding: 0; display: grid; align-content: start; }
.row-links .btn-link { min-height: 40px; padding-block: 0.4rem; font-size: 0.93rem; }
.row::before { content: ''; position: absolute; left: 0; top: -1px; height: 1px; width: 100%; background: var(--blue-600); transform: scaleX(0); transform-origin: left; transition: transform 520ms var(--ease-out); }
.row:hover::before { transform: scaleX(1); }
.rows-steps .row-step { position: absolute; left: 0; top: clamp(1.4rem, 1rem + 1.2vw, 2.2rem); font: 500 0.8rem var(--font-mono); color: var(--blue-600); }
.rows-steps .row-title { padding-left: 2.6rem; }
@media (max-width: 960px) { .row-title, .row-body, .row-links { grid-column: 1 / -1; } }

/* coppie */
.pairs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-7) var(--col-gap); }
.pair { padding-top: var(--s-5); border-top: 2px solid var(--navy-900); }
.surface-dark .pair { border-top-color: var(--blue-300); }
.pair-title { color: var(--navy-900); margin-bottom: var(--s-4); }
.surface-dark .pair-title { color: #fff; }
@media (max-width: 760px) { .pairs { grid-template-columns: 1fr; } }

/* dati (progetti europei) */
.data-table { margin: 0; display: grid; }
.data-row { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: var(--col-gap); padding: 0.95rem 0; border-top: 1px solid var(--line); }
.data-row:last-child { border-bottom: 1px solid var(--line); }
.data-row dt { color: var(--text-muted); font-size: 0.93rem; }
.data-row dd { margin: 0; font-weight: 600; color: var(--navy-900); }
.surface-dark .data-row dd { color: #fff; }

/* sedi */
.locations { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 0 var(--col-gap); margin: 0; padding: 0; }
.location { padding: var(--s-5) 0 var(--s-6); border-top: 1px solid var(--line-strong); display: grid; gap: 0.35rem; align-content: start; }
.location-title { color: var(--navy-900); margin-bottom: 0.3rem; }
.location address { font-style: normal; display: grid; color: var(--text); }
.location-tel { display: inline-flex; align-items: center; gap: 0.45rem; color: var(--text); text-decoration: none; width: fit-content; }
.location-tel:hover { color: var(--link); }
.location-note { margin-top: 0.3rem; }
.location .btn-link { min-height: 40px; margin-top: 0.3rem; }
.location-cta { background: var(--blue-100); padding: var(--s-5); border-top: 2px solid var(--blue-600); }

/* matrice industria */
.matrix { margin-top: var(--s-8); padding-top: var(--s-6); border-top: 2px solid var(--navy-900); }
.surface-dark .matrix { border-top-color: var(--blue-300); }
.matrix-title { margin-bottom: var(--s-5); color: var(--navy-900); }
.surface-dark .matrix-title { color: #fff; }
.matrix-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr)); gap: var(--s-6) var(--col-gap); }
.matrix-area { display: inline-flex; align-items: center; gap: 0.5rem; font-weight: 650; color: var(--navy-900); text-decoration: none; margin-bottom: var(--s-3); }
.surface-dark .matrix-area { color: #fff; }
.matrix-area:hover { color: var(--blue-600); }
.matrix-col ul { margin: 0; padding: 0; list-style: none; }
.matrix-col li a { display: block; padding: 0.45rem 0; border-top: 1px solid var(--line); color: var(--text); text-decoration: none; font-size: 0.95rem; }
.matrix-col li a:hover { color: var(--link); }

/* industrie correlate */
.related-ind { margin-top: var(--s-7); }
.related-ind h3 { margin-bottom: var(--s-4); color: var(--navy-900); }
.related-ind ul { display: flex; flex-wrap: wrap; gap: var(--s-3); margin: 0; padding: 0; list-style: none; }
.related-ind-link { display: inline-flex; align-items: center; gap: 0.7rem; min-height: 48px; padding: 0.6rem 1.1rem; border: 1px solid var(--line-strong); color: var(--navy-900); text-decoration: none; font-weight: 560; border-radius: var(--radius-s); transition: border-color var(--dur-1), background var(--dur-1); }
.related-ind-link:hover { border-color: var(--blue-600); background: var(--blue-100); }

/* progetti europei compatti */
.eu-mini { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 0 var(--col-gap); margin: var(--s-6) 0 0; padding: 0; list-style: none; }
.eu-mini a { display: grid; grid-template-columns: 1fr auto; gap: 0.2rem var(--s-3); padding: 1rem 0; border-top: 1px solid var(--line); text-decoration: none; color: var(--text); }
.eu-mini strong { color: var(--navy-900); font-weight: 680; font-stretch: 108%; letter-spacing: -0.01em; }
.eu-mini span { grid-column: 1; color: var(--text-muted); font-size: 0.93rem; }
.eu-mini .icon { grid-column: 2; grid-row: 1 / span 2; align-self: center; color: var(--blue-600); }

/* indice figli (prodotti, progetti) */
.child-index { padding-block: var(--section-y-tight); }
.child-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: var(--col-gap); margin: 0; padding: 0; }
.child-card { position: relative; display: grid; grid-template-columns: 56px 1fr; gap: 0.25rem var(--s-4); padding: var(--s-5); background: #fff; border: 1px solid var(--line); border-radius: var(--radius-m); text-decoration: none; color: var(--text); height: 100%; transition: border-color var(--dur-2) var(--ease-out), transform var(--dur-2) var(--ease-out), box-shadow var(--dur-2); }
.child-card:hover { border-color: var(--blue-600); transform: translateY(-2px); box-shadow: 0 14px 24px -18px rgba(4, 30, 66, 0.35); }
.child-mark { grid-row: 1 / span 2; width: 56px; height: 56px; display: grid; place-items: center; }
.child-mark img { width: 56px; height: 56px; object-fit: contain; }
.child-mono { width: 56px; height: 56px; display: grid; place-items: center; border: 1px solid var(--line-strong); color: var(--navy-900); font-weight: 700; font-stretch: 120%; font-size: 1.15rem; letter-spacing: -0.04em; }
.child-name { font-weight: 660; color: var(--navy-900); font-size: 1.1rem; font-stretch: 106%; letter-spacing: -0.015em; }
.child-claim { color: var(--text-muted); font-size: 0.93rem; line-height: 1.45; }
.child-go { position: absolute; right: var(--s-5); top: var(--s-5); color: var(--blue-600); }

/* articoli */
.filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: var(--s-6); }
.article-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: var(--s-7) var(--col-gap); margin: 0; padding: 0; list-style: none; }
.article-link { display: grid; gap: 0.5rem; text-decoration: none; color: var(--text); }
.article-img img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; background: var(--grey-50); transition: transform 600ms var(--ease-out); }
.article-img { overflow: hidden; display: block; margin-bottom: 0.4rem; }
.article-link:hover .article-img img { transform: scale(1.03); }
.article-meta { display: flex; gap: 0.75rem; font-size: 0.82rem; color: var(--text-muted); }
.article-topic { color: var(--blue-600); font-weight: 620; }
.article-title { font-weight: 640; font-size: 1.12rem; line-height: 1.3; color: var(--navy-900); letter-spacing: -0.012em; }
.article-link:hover .article-title { color: var(--blue-600); }
.article-excerpt { color: var(--text-muted); font-size: 0.93rem; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.article-source { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.8rem; color: var(--text-muted); }
.empty { color: var(--text-muted); padding: var(--s-5) 0; }

/* eventi */
.events { margin: var(--s-5) 0 0; padding: 0; list-style: none; }
.event { display: grid; grid-template-columns: 96px 1fr auto; gap: var(--col-gap); align-items: center; padding: 1.2rem 0; border-top: 1px solid var(--line); }
.event:last-child { border-bottom: 1px solid var(--line); }
.event-date { display: grid; line-height: 1; color: var(--navy-900); }
.event-day { font-size: 2.2rem; font-weight: 640; font-stretch: 112%; letter-spacing: -0.04em; }
.event-mon { font-size: 0.82rem; color: var(--text-muted); margin-top: 0.3rem; text-transform: capitalize; }
.event-title { font-size: 1.08rem; font-weight: 620; line-height: 1.3; color: var(--navy-900); font-stretch: 100%; letter-spacing: -0.01em; }
.event-meta { color: var(--text-muted); margin-top: 0.25rem; }
.events-past .event-day { font-size: 1.4rem; color: var(--text-muted); }
@media (max-width: 700px) { .event { grid-template-columns: 70px 1fr; } .event-link { grid-column: 2; } }

/* case study */
.case-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: var(--s-6) var(--col-gap); margin: 0; padding: 0; list-style: none; }
.case-link { position: relative; display: grid; gap: 0.45rem; text-decoration: none; color: var(--text); }
.case-img { display: block; overflow: hidden; }
.case-img img, .case-img-empty { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; background: linear-gradient(135deg, var(--blue-100), var(--grey-50)); transition: transform 600ms var(--ease-out); }
.case-link:hover .case-img img { transform: scale(1.03); }
.case-meta { font-size: 0.82rem; color: var(--blue-600); font-weight: 600; margin-top: 0.35rem; }
.case-title { font-weight: 630; color: var(--navy-900); line-height: 1.3; font-size: 1.05rem; padding-right: 1.5rem; }
.case-go { position: absolute; right: 0; bottom: 0.15rem; color: var(--text-muted); }

/* posizioni aperte */
.jobs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: var(--col-gap); margin: var(--s-6) 0 0; padding: 0; list-style: none; }
.job { padding: var(--s-5); border: 1px solid var(--line); border-radius: var(--radius-m); display: grid; gap: 0.6rem; align-content: start; background: #fff; }
.job h3 { color: var(--navy-900); }
.job .icon { display: inline; vertical-align: -2px; }

/* modulo contatti */
.cform { margin-top: var(--s-7); display: grid; gap: var(--s-6); max-width: 980px; }
.cform-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-5) var(--col-gap); }
@media (max-width: 700px) { .cform-grid { grid-template-columns: 1fr; } }
.field { display: grid; gap: 0.45rem; margin: 0; padding: 0; border: 0; min-width: 0; }
.field label, .field legend { font-weight: 600; font-size: 0.93rem; color: var(--navy-900); padding: 0; }
.field input, .field textarea { width: 100%; min-height: 50px; padding: 0.75rem 0.9rem; border: 1px solid var(--line-strong); border-radius: var(--radius-s); background: #fff; font-size: 1rem; transition: border-color var(--dur-1), box-shadow var(--dur-1); }
.field textarea { resize: vertical; min-height: 150px; line-height: 1.5; }
.field input:hover, .field textarea:hover { border-color: var(--grey-400); }
.field input:focus, .field textarea:focus { outline: none; border-color: var(--blue-600); box-shadow: 0 0 0 3px rgba(0, 91, 196, 0.16); }
.field [aria-invalid='true'] { border-color: #b3261e; }
.field-err { color: #b3261e; font-size: 0.875rem; font-weight: 520; min-height: 1.35em; margin: 0; }
.cform.is-validated .field-err[hidden] { display: block !important; }
.field-choices legend { margin-bottom: 0.7rem; }
.choices { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.choice { position: relative; display: inline-flex; }
.choice input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
.choice span { display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 0.95rem; border: 1px solid var(--line-strong); border-radius: 999px; font-size: 0.93rem; font-weight: 520; transition: background var(--dur-1), border-color var(--dur-1), color var(--dur-1); }
.choice:hover span { border-color: var(--blue-600); }
.choice input:checked + span { background: var(--navy-900); color: #fff; border-color: var(--navy-900); }
.choice input:focus-visible + span { outline: 2px solid var(--focus); outline-offset: 2px; }
.choices-wide .choice span { border-radius: var(--radius-s); }
.consents { display: grid; gap: 0.6rem; }
.check { display: inline-flex; align-items: center; gap: 0.7rem; min-height: 44px; font-weight: 520; cursor: pointer; width: fit-content; }
.check input { width: 20px; height: 20px; accent-color: var(--blue-600); }
.cform-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-4) var(--s-6); }
.cform-status { max-width: 60ch; font-weight: 520; }
.cform-status.is-error { color: #b3261e; }
.cform-status.is-warning { color: #7a4b00; background: #fff6e0; padding: 0.75rem 1rem; border-radius: var(--radius-s); }
.cform-status.is-ok { color: #136c3a; }
.cform-context { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.6rem; padding: 0.9rem 1.1rem; background: var(--blue-100); border-radius: var(--radius-s); }
.cform-context-label { font-size: 0.85rem; color: var(--text-muted); }
.cform-context strong { color: var(--navy-900); }

/* configuratore */
.cfg { margin-top: var(--s-6); padding: clamp(1.5rem, 1rem + 2vw, 3rem); background: #fff; border: 1px solid var(--line); border-radius: var(--radius-l); }
.surface-dark .cfg { color: var(--ink); --text: var(--ink); --text-muted: #44566d; --line: var(--grey-200); --link: var(--blue-600); }
.cfg-steps { display: flex; gap: var(--s-2); margin: 0 0 var(--s-6); padding: 0; list-style: none; font-size: 0.85rem; color: var(--text-muted); }
.cfg-steps li { flex: 1; padding-top: 0.6rem; border-top: 3px solid var(--grey-200); font-weight: 540; transition: border-color var(--dur-3) var(--ease-out), color var(--dur-2); }
.cfg-steps li.is-done { border-top-color: var(--blue-300); }
.cfg-steps li[aria-current] { border-top-color: var(--blue-600); color: var(--navy-900); }
.cfg-step { border: 0; padding: 0; margin: 0; min-width: 0; }
.cfg-step.enter { animation: cfgIn var(--dur-3) var(--ease-out); }
@keyframes cfgIn { from { opacity: 0; transform: translateX(12px); } }
.cfg-q { font-size: var(--fs-h3); font-weight: 640; color: var(--navy-900); font-stretch: 104%; letter-spacing: -0.02em; margin-bottom: var(--s-2); padding: 0; }
.cfg-options { margin: var(--s-5) 0 0; padding: 0; list-style: none; }
.cfg-needs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 0.5rem; }
.cfg-need-link { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; min-height: 56px; padding: 0.75rem 1rem; border: 1px solid var(--line); border-radius: var(--radius-s); text-decoration: none; color: var(--navy-900); font-weight: 540; }
.cfg-need-link:hover { border-color: var(--blue-600); background: var(--blue-100); }
.cfg-opt { position: relative; display: flex; align-items: center; min-height: 56px; padding: 0.75rem 1rem 0.75rem 2.9rem; border: 1px solid var(--line); border-radius: var(--radius-s); cursor: pointer; font-weight: 540; color: var(--navy-900); line-height: 1.35; transition: border-color var(--dur-1), background var(--dur-1); }
.cfg-opt input { position: absolute; left: 1rem; width: 18px; height: 18px; accent-color: var(--blue-600); }
.cfg-opt:hover { border-color: var(--blue-600); }
.cfg-opt:has(input:checked) { border-color: var(--blue-600); background: var(--blue-100); }
.cfg-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.cfg-chip { position: relative; display: inline-flex; }
.cfg-chip input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.cfg-chip span { display: inline-flex; align-items: center; min-height: 46px; padding: 0.5rem 1.05rem; border: 1px solid var(--line-strong); border-radius: 999px; font-weight: 540; color: var(--navy-900); transition: background var(--dur-1), color var(--dur-1), border-color var(--dur-1); }
.cfg-chip:hover span { border-color: var(--blue-600); }
.cfg-chip input:checked + span { background: var(--navy-900); color: #fff; border-color: var(--navy-900); }
.cfg-chip input:focus-visible + span { outline: 2px solid var(--focus); outline-offset: 2px; }
.cfg-nav { display: flex; align-items: center; justify-content: space-between; gap: var(--s-4); margin-top: var(--s-6); padding-top: var(--s-5); border-top: 1px solid var(--line); }
.cfg-nav .btn-primary { margin-left: auto; }
.cfg-result { outline: none; }
.cfg-result-title { color: var(--navy-900); margin-bottom: var(--s-4); }
.cfg-recs { margin: 0 0 var(--s-5); padding: 0; list-style: none; counter-reset: rec; }
.cfg-rec a { display: grid; gap: 0.2rem; padding: 1rem 0 1rem 2.6rem; border-top: 1px solid var(--line); text-decoration: none; position: relative; counter-increment: rec; }
.cfg-rec a::before { content: counter(rec); position: absolute; left: 0; top: 1rem; width: 1.8rem; height: 1.8rem; display: grid; place-items: center; border-radius: 50%; background: var(--navy-900); color: #fff; font-size: 0.85rem; font-weight: 600; }
.cfg-rec-title { font-weight: 640; font-size: 1.1rem; color: var(--navy-900); }
.cfg-rec a:hover .cfg-rec-title { color: var(--blue-600); }
.cfg-rec-why { font-size: 0.88rem; color: var(--text-muted); }
.cfg-sector { margin-bottom: var(--s-5); }

/* chiusura */
.closing { padding-block: clamp(4rem, 3rem + 4vw, 7rem); position: relative; overflow: hidden; }
.closing-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); row-gap: var(--s-6); align-items: end; position: relative; }
.closing-lines { position: absolute; inset: -30% -10% auto 30%; height: 260%; color: var(--blue-400); opacity: 0.28; pointer-events: none; }
.closing-lines svg { width: 100%; height: 100%; }
.closing-cta { grid-column: 1 / span 5; }
.closing-cta .btn { min-height: 60px; font-size: 1.12rem; padding-inline: 1.5rem; }
.closing-contacts { grid-column: 7 / -1; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--col-gap); }
.closing-contacts dt { color: var(--dark-muted); font-size: 0.82rem; margin-bottom: 0.3rem; }
.closing-contacts dd { margin: 0; font-weight: 560; }
.closing-contacts a { color: #fff; text-decoration: none; }
.closing-contacts a:hover { text-decoration: underline; }
.closing-contacts .icon { display: inline; vertical-align: -2px; margin-left: 0.3rem; }
@media (max-width: 960px) { .closing-cta, .closing-contacts { grid-column: 1 / -1; } .closing-contacts { grid-template-columns: 1fr; } }
```

<a id="f63"></a>
### 63. `src/styles/tokens.css`

127 righe

```css
/* ==========================================================================
   One Team — design token
   Fonte colore: navy del logo ufficiale (#041E42, misurato dal PNG) + palette brief §11.
   Tutti i valori del sito passano da qui: per un tema/brand diverso si modifica solo questo file.
   ========================================================================== */

@font-face {
  font-family: 'Mona Sans';
  font-style: normal;
  font-weight: 200 900;
  font-stretch: 75% 125%;
  font-display: swap;
  src: url('/fonts/mona-sans-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Mona Sans';
  font-style: normal;
  font-weight: 200 900;
  font-stretch: 75% 125%;
  font-display: swap;
  src: url('/fonts/mona-sans-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Mona Sans Mono';
  font-style: normal;
  font-weight: 200 900;
  font-display: swap;
  src: url('/fonts/mona-sans-mono-vf.woff2') format('woff2');
}

:root {
  /* --- Colore: blu del brand --- */
  --navy-950: #020f24;      /* fondo più profondo (sezioni immersive) */
  --navy-900: #041e42;      /* navy del logo — colore istituzionale */
  --navy-800: #0a2c5c;
  --blue-700: #103c80;      /* Institutional Blue */
  --blue-600: #005bc4;      /* Primary Blue — link e CTA su fondo chiaro */
  --blue-500: #1f73d8;
  --blue-400: #368ef5;      /* Electric Blue — interazioni e segni tecnologici */
  --blue-300: #7fb6f8;
  --blue-200: #bcd8fb;
  --blue-100: #eaf2fc;      /* Ice Blue */
  --grey-50:  #f5f7fa;      /* Light Grey */
  --grey-100: #e8edf3;
  --grey-200: #d3dce7;
  --grey-400: #8a9bb0;
  --grey-600: #4d6078;
  --ink:      #152334;      /* Dark Text */
  --white:    #ffffff;

  /* ruoli */
  --bg: var(--white);
  --bg-alt: var(--grey-50);
  --bg-ice: var(--blue-100);
  --text: var(--ink);
  --text-muted: #44566d;    /* 7.1:1 su bianco */
  --line: var(--grey-200);
  --line-strong: #b6c3d3;
  --link: var(--blue-600);
  --accent: var(--blue-400);
  --focus: #1f73d8;

  /* superfici scure */
  --dark-bg: var(--navy-900);
  --dark-text: #f2f6fc;
  --dark-muted: #a9bdd8;    /* 7.5:1 su navy-900 */
  --dark-line: rgba(160, 190, 230, 0.18);

  /* --- Tipografia --- */
  --font-sans: 'Mona Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'Mona Sans Mono', ui-monospace, 'SF Mono', Menlo, monospace;

  /* scala fluida (360 → 1440) */
  --fs-display: clamp(2.6rem, 1.4rem + 5.4vw, 6rem);    /* H1 home */
  --fs-h1: clamp(2.15rem, 1.35rem + 3.6vw, 4.6rem);      /* H1 interni */
  --fs-h2: clamp(1.7rem, 1.2rem + 2vw, 3rem);
  --fs-h3: clamp(1.18rem, 1.05rem + 0.55vw, 1.5rem);
  --fs-lead: clamp(1.0625rem, 1rem + 0.2vw, 1.125rem);   /* 17 → 18px (era fino a 22px: ridotto su richiesta LU3G, 30/11/2026) */
  --fs-body: 1rem;         /* 16px (richiesta LU3G, 30/11/2026) */
  --fs-small: 0.9375rem;
  --fs-micro: 0.8125rem;

  --lh-tight: 1.02;
  --lh-head: 1.1;
  --lh-body: 1.62;

  --wdth-display: 112%;     /* larghezza Mona Sans per titoli: tavola tecnica */
  --wdth-head: 104%;
  --wdth-label: 92%;

  /* --- Spazio (scala 4pt) --- */
  --s-1: 0.25rem; --s-2: 0.5rem; --s-3: 0.75rem; --s-4: 1rem; --s-5: 1.5rem;
  --s-6: 2rem; --s-7: 3rem; --s-8: 4rem; --s-9: 6rem; --s-10: 8rem;
  --section-y: clamp(4.5rem, 2.5rem + 7vw, 9.5rem);
  --section-y-tight: clamp(3rem, 2rem + 4vw, 6rem);

  /* --- Griglia --- */
  --container: 1440px;
  --gutter: clamp(1.25rem, 0.6rem + 2.6vw, 3.5rem);
  --col-gap: clamp(1rem, 0.5rem + 1.4vw, 2rem);
  --measure: 66ch;

  /* --- Forma --- */
  --radius-s: 2px;
  --radius-m: 4px;
  --radius-l: 8px;

  /* --- Movimento (vedi MOTION-SYSTEM.md) --- */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);       /* expo out: ingressi */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* cambi di stato */
  --ease-in: cubic-bezier(0.7, 0, 0.84, 0);        /* uscite */
  --dur-1: 120ms;  /* feedback immediato (hover, press) */
  --dur-2: 220ms;  /* micro-transizioni (menu, tab) */
  --dur-3: 420ms;  /* pannelli, overlay */
  --dur-4: 900ms;  /* reveal editoriali */

  --header-h: 72px;
  --z-header: 50;
  --z-overlay: 80;
}

@media (max-width: 760px) {
  :root { --header-h: 62px; }
}
```

<a id="f64"></a>
### 64. `src/templates/Interior.astro`

47 righe

```astro
---
// Template per tutte le pagine interne. Le varianti (hub, macroarea, servizio, industria, prodotto, tecnologia,
// progetto europeo, archivio, istituzionale, contatti) cambiano hero, navigazione locale, superfici e chiusura.
import Base from '../layouts/Base.astro';
import PageHero from '../components/PageHero.astro';
import Section from '../components/Section.astro';
import LocalNav from '../components/LocalNav.astro';
import ClosingBand from '../components/ClosingBand.astro';
import ChildIndex from '../components/ChildIndex.astro';
import { splitSections, asset, byRoute, type Page } from '../lib/content';
import { shapeOf } from '../lib/compose';
import { HERO_IMAGE, HERO_LOGO, SECTION_IMAGE } from '../lib/visuals';
interface Props { page: Page }
const { page } = Astro.props;
const { intro, sections } = splitSections(page);
const imageKey = HERO_IMAGE[page.route];
const logoKey = HERO_LOGO[page.route];
const visual = imageKey && asset(imageKey) ? 'image' : logoKey && asset(logoKey) && ['technology'].includes(page.template) ? 'logo' : 'graphic';
const figAsset = SECTION_IMAGE[page.route] ? asset(SECTION_IMAGE[page.route]) : undefined;
const figIndex = figAsset ? sections.findIndex((s) => shapeOf(s).layout === 'editorial') : -1;
// navigazione locale: figli (hub/macroarea/elenco) oppure fratelli (pagina di dettaglio)
const showChildren = ['hub', 'service-area', 'listing'].includes(page.template) && page.children.length > 0;
const parent = page.parent ? byRoute[page.parent] : undefined;
const siblings = !showChildren && parent && parent.children.length > 1 ? parent : undefined;
const jsonld: Record<string, unknown>[] = [];
const site = Astro.site!.origin;
if (page.template === 'service' || page.template === 'service-area' || page.template === 'certification') {
  jsonld.push({ '@context': 'https://schema.org', '@type': 'Service', name: page.h1, description: page.seo.description, url: site + page.route, provider: { '@type': 'Organization', name: 'One Team S.p.A.', url: site + '/' }, areaServed: 'IT' });
}
if (page.template === 'product') {
  jsonld.push({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: page.title, description: page.seo.description, url: site + page.route, applicationCategory: 'BusinessApplication', publisher: { '@type': 'Organization', name: 'One Team S.p.A.' } });
}
const tight = page.template === 'service' || page.template === 'certification';
---
<Base page={page} jsonld={jsonld} bodyClass={`tpl-${page.template}`}>
  <PageHero page={page} intro={intro} visual={visual} imageKey={imageKey} logoKey={logoKey} />
  {showChildren && <LocalNav page={page} />}
  <div class:list={['page-body', { 'page-body-tight': tight }]}>
    {sections.map((s, i) => (
      <Section section={s} page={page} index={i} total={sections.length} figure={i === figIndex ? figAsset : undefined} />
    ))}
  </div>
  {page.template === 'listing' && <ChildIndex page={page} />}
  {siblings && <LocalNav page={siblings} current={page.route} variant="siblings" />}
  <ClosingBand page={page} />
</Base>
```

<a id="f65"></a>
### 65. `tools/analyze.mjs`

87 righe

```js
// Analisi reference: screenshot hero, mid-scroll, mobile 390 + rilevamento tecnologie/font.
// Uso: node tools/analyze.mjs <slug> <url> [mobile=1]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [, , slug, url, mobile = '1'] = process.argv;
const SS = 'research/screenshots', DATA = 'research/data';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const out = { slug, url, errors: [] };

async function rejectCookies(page) {
  const labels = [/required only/i, /reject all/i, /reject optional/i, /rifiuta/i, /decline/i, /refuse/i, /only necessary/i, /necessary only/i, /essential only/i, /reject/i, /deny/i, /use necessary/i, /strictly necessary/i, /continue without/i];
  for (const re of labels) {
    try {
      const b = page.getByRole('button', { name: re }).first();
      if (await b.isVisible({ timeout: 300 })) { await b.click({ timeout: 1500 }); out.cookie = String(re); await page.waitForTimeout(600); return; }
    } catch {}
  }
}
async function hideOverlays(page) {
  // Solo per lo screenshot: nasconde banner cookie/locale residui SENZA accettarli.
  await page.addStyleTag({ content: '#onetrust-consent-sdk,#truste-consent-track,#consent_blackbar,.truste_overlay,.truste_box_overlay,#CybotCookiebotDialog,[id*=cookie-banner i],[class*=cookie-banner i],[id*=consent-banner i],[class*=CookieConsent i],[aria-label*=cookie i][role=dialog],[aria-label*=consent i][role=dialog],.cmp-container,#usercentrics-root,.ibm-geo-modal,[class*=geolocation i],[class*=locale-switcher-modal i],.ac-gn-geo,#ac-localnav-geo{display:none!important}' }).catch(()=>{});
}
async function go(page) {
  try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); } catch (e) { out.errors.push('goto ' + e.message.split('\n')[0]); }
  try { await page.waitForLoadState('networkidle', { timeout: 12000 }); } catch {}
  await page.waitForTimeout(+(process.env.WAIT || 3500));
  await rejectCookies(page);
  await page.waitForTimeout(+(process.env.POSTWAIT||0));
  await hideOverlays(page);
if (process.env.CLOSE) { for (const r of [/^(stay|rimani|resta|annulla|cancel)/i, /^(close|chiudi)$/i]) { try { const x = page.getByRole('button', { name: r }).first(); if (await x.isVisible({ timeout: 500 })) { await x.click({ timeout: 1500, force: true }); await page.waitForTimeout(800); } } catch {} } }
}

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA, locale: 'en-US' });
const page = await ctx.newPage();
const resp = await go(page);
out.title = await page.title().catch(() => '');
await page.screenshot({ path: `${SS}/${slug}-hero.png` }).catch(e => out.errors.push(e.message));
// tecnologia & font
out.tech = await page.evaluate(() => {
  const w = window;
  const scripts = [...document.scripts].map(s => s.src).filter(Boolean);
  const has = re => scripts.some(s => re.test(s));
  const canv = [...document.querySelectorAll('canvas')].map(c => { let gl = null; try { gl = c.getContext('webgl2') ? 'webgl2?' : null; } catch {} return { w: c.width, h: c.height }; });
  const ff = sel => { const el = document.querySelector(sel); if (!el) return null; const cs = getComputedStyle(el); return { font: cs.fontFamily, size: cs.fontSize, lh: cs.lineHeight, weight: cs.fontWeight, ls: cs.letterSpacing, text: (el.innerText || '').trim().slice(0, 90) }; };
  const fonts = new Set(); try { document.fonts.forEach(f => fonts.add(f.family.replace(/"/g, '') + ' ' + f.weight + (f.status === 'loaded' ? '' : '(u)'))); } catch {}
  const html = document.documentElement.outerHTML;
  return {
    gsap: !!w.gsap || has(/gsap|greensock|ScrollTrigger/i), gsapVersion: w.gsap?.version || null,
    scrollTrigger: !!w.ScrollTrigger || has(/ScrollTrigger/i),
    three: !!w.THREE || !!w.__THREE__ || has(/three/i), threeRev: w.__THREE__ || null,
    lenis: !!w.lenis || !!w.Lenis || document.documentElement.classList.contains('lenis') || /lenis/.test(document.documentElement.className),
    locomotive: /has-scroll-smooth|data-scroll-container/.test(html.slice(0, 200000)),
    react: !!document.querySelector('[data-reactroot], #__next') || !!w.__NEXT_DATA__ || has(/_next\//),
    next: !!w.__NEXT_DATA__ || has(/_next\//) || !!w.next,
    nuxt: !!w.__NUXT__ || has(/_nuxt\//), astro: !!document.querySelector('astro-island') || has(/_astro\//),
    webflow: /webflow/i.test(html.slice(0, 5000)) || !!w.Webflow, framer: has(/framer/i) || /framerusercontent/.test(html.slice(0, 100000)),
    vue: !!w.__VUE__, lottie: !!w.lottie || !!w.bodymovin || !!document.querySelector('lottie-player, dotlottie-player'), rive: has(/rive/i),
    barba: !!w.barba, swup: !!w.swup, pixi: !!w.PIXI, spline: !!document.querySelector('spline-viewer') || has(/spline/i),
    canvases: canv.length, canvasSizes: canv.slice(0, 3), videos: document.querySelectorAll('video').length, svgs: document.querySelectorAll('svg').length,
    scriptHosts: [...new Set(scripts.map(s => { try { return new URL(s).host } catch { return '' } }))].slice(0, 15),
    h1: ff('h1'), h2: ff('h2'), p: ff('main p, p'), nav: ff('header a, nav a'), body: getComputedStyle(document.body).fontFamily,
    fonts: [...fonts].slice(0, 25), docHeight: document.documentElement.scrollHeight,
  };
}).catch(e => { out.errors.push('eval ' + e.message); return null; });
// mid scroll
try {
  const H = out.tech?.docHeight || 5000;
  for (let y = 0; y < H * 0.45; y += 500) { await page.mouse.wheel(0, 500); await page.waitForTimeout(140); }
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${SS}/${slug}-scroll.png` });
  for (let y = 0; y < H * 0.3; y += 500) { await page.mouse.wheel(0, 500); await page.waitForTimeout(140); }
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${SS}/${slug}-scroll2.png` });
} catch (e) { out.errors.push('scroll ' + e.message); }
await ctx.close();
if (mobile === '1') {
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' });
  const p2 = await m.newPage();
  await go(p2);
  await p2.screenshot({ path: `${SS}/${slug}-mobile.png` }).catch(e => out.errors.push(e.message));
  await m.close();
}
await browser.close();
fs.writeFileSync(`${DATA}/${slug}.json`, JSON.stringify(out, null, 2));
console.log('done', slug, out.errors.join(' | '));
```

<a id="f66"></a>
### 66. `tools/build-links.mjs`

130 righe

```js
// Risolve la destinazione di ogni bottone del PDF e produce INTERNAL-LINKING.json.
// Regole esplicite e verificabili: alias manuali → corrispondenza col titolo → intento "contatto".
// I bottoni di contatto portano a /contatti conservando il contesto della pagina di provenienza.
import fs from 'node:fs';

const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8'));
const byRoute = Object.fromEntries(pages.map((p) => [p.route, p]));
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9& ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Alias espliciti (etichetta normalizzata senza verbo → route). Tenerli qui rende la logica verificabile.
const ALIAS = {
  'servizi': '/servizi', 'tutti servizi': '/servizi', 'servizi bim': '/servizi/bim', 'servizi gis': '/servizi/gis',
  'servizi manufacturing': '/servizi/manufacturing', 'asset management': '/servizi/asset-management',
  'servizi di asset management': '/servizi/asset-management', 'soluzioni it': '/servizi/soluzioni-it', 'tutte soluzioni it': '/servizi/soluzioni-it',
  'servizio soluzioni it': '/servizi/soluzioni-it', 'servizi it': '/servizi/soluzioni-it', 'system integration & sviluppo': '/servizi/system-integration-sviluppo',
  'formazione': '/servizi/formazione', 'certificazioni': '/servizi/certificazioni', 'bim': '/servizi/bim', 'gis': '/servizi/gis',
  'servizi di certificazione bim': '/servizi/certificazioni', 'certificazioni bim per ruolo': '/servizi/certificazioni/certificazioni-bim',
  'certificazioni bim': '/servizi/certificazioni/certificazioni-bim', 'percorsi di formazione bim': '/servizi/formazione/formazione-per-il-bim-management',
  'formazione autodesk': '/servizi/formazione/formazione-autodesk-per-il-building-e-le-infrastrutture',
  'formazione per building e infrastrutture': '/servizi/formazione/formazione-autodesk-per-il-building-e-le-infrastrutture',
  'formazione per progettazione meccanica e produzione': '/servizi/formazione/formazione-autodesk-per-la-progettazione-meccanica-e-la-produzione',
  'formazione autodesk per progettazione meccanica e produzione': '/servizi/formazione/formazione-autodesk-per-la-progettazione-meccanica-e-la-produzione',
  'formazione per bim management': '/servizi/formazione/formazione-per-il-bim-management', 'formazione per il bim management': '/servizi/formazione/formazione-per-il-bim-management',
  'project coaching bim': '/servizi/bim/project-coaching-e-training-on-the-job-bim', 'modellazione bim': '/servizi/bim/modellazione-bim-per-edifici-e-infrastrutture',
  'consulenza per gare bim': '/servizi/bim/consulenza-per-bandi-di-gara-bim', 'model checking bim': '/servizi/bim/model-checking-bim-e-data-validation',
  'model checking e data validation': '/servizi/bim/model-checking-bim-e-data-validation', 'servizio di model checking': '/servizi/bim/model-checking-bim-e-data-validation',
  'automation engineering': '/servizi/bim/automation-engineering-per-il-bim', 'realta virtuale per bim': '/servizi/bim/realta-virtuale-e-xr-per-il-bim',
  'interoperabilita bim gis': '/servizi/bim/integrazione-bim-gis', 'gestione del cde': '/servizi/bim/bim-management-e-cde',
  'implementazione e gestione del cde': '/servizi/bim/bim-management-e-cde', 'cde implementation & management': '/servizi/bim/bim-management-e-cde',
  'webgis e geoportali': '/servizi/gis/webgis-e-geoportali', 'servizi gis per utility': '/servizi/gis/gis-per-utilities-sinfi-e-utility-network',
  'sviluppo di soluzioni gis personalizzate': '/servizi/gis/sviluppo-di-soluzioni-gis-personalizzate', 'formazione esri per gis': '/servizi/formazione/formazione-esri-per-il-gis',
  'implementazione pdm': '/servizi/manufacturing/implementazione-pdm', 'pdm e gestione dei dati tecnici': '/servizi/manufacturing/implementazione-pdm',
  'implementazione plm': '/servizi/manufacturing/implementazione-plm', 'analisi fem': '/servizi/manufacturing/analisi-fem',
  'formazione cam': '/servizi/manufacturing/formazione-cam', 'sviluppo di post processor': '/servizi/manufacturing/sviluppo-di-post-processor',
  'gestione della manualistica e degli spare parts': '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts',
  'manualistica tecnica e spare parts': '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts',
  'servizio manualistica e spare parts': '/servizi/manufacturing/gestione-della-manualistica-e-spare-parts',
  'formazione e assistenza cad': '/servizi/manufacturing/formazione-e-assistenza-cad', 'stampa 3d': '/servizi/manufacturing/stampa-3d',
  'fusion operations e flexsim': '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim',
  'implementazione di fusion operations e flexsim': '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim',
  'simulazione dei processi produttivi': '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim',
  'gestione della manutenzione degli asset': '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam',
  'gestione della documentazione tecnica': '/servizi/asset-management/gestione-della-documentazione-tecnica',
  'consulenza e integrazione dei sistemi': '/servizi/asset-management/consulenza-e-integrazione-dei-sistemi',
  'digital twin': '/servizi/system-integration-sviluppo/digital-twin', 'applicazioni web enterprise': '/servizi/system-integration-sviluppo/applicazioni-web-enterprise',
  'ai e mcp server': '/servizi/system-integration-sviluppo/ai-e-mcp-server', 'protezione dei dati aziendali': '/servizi/soluzioni-it/protezione-del-dato',
  'protezione del dato': '/servizi/soluzioni-it/protezione-del-dato', 'cybersecurity': '/servizi/soluzioni-it/cybersecurity',
  'sicurezza perimetrale': '/servizi/soluzioni-it/sicurezza-perimetrale', 'assistenza it': '/servizi/soluzioni-it/assistenza-it',
  'industrie': '/industrie', 'settori': '/industrie', 'industria manifatturiera': '/industrie/industria-manifatturiera', 'settore infrastrutture': '/industrie/infrastrutture',
  'prodotti': '/prodotti', 'prodotti one team': '/prodotti/one-team', 'tutti prodotti one team': '/prodotti/one-team', 'applicazioni': '/prodotti/one-team',
  'prodotti e tecnologie it': '/prodotti/tecnologie-it', 'tecnologie it': '/prodotti/tecnologie-it', 'prodotti esri': '/prodotti/esri',
  'prodotti accruent': '/prodotti/accruent', 'prodotti autodesk': '/prodotti/autodesk', 'tecnologie autodesk': '/prodotti/autodesk', 'bip': '/prodotti/one-team/bip',
  'progetti di ricerca': '/progetti-innovazione/progetti-europei', 'progetti europei': '/progetti-innovazione/progetti-europei', 'tutti progetti europei': '/progetti-innovazione/progetti-europei',
  'case study': '/progetti-innovazione/case-studies', 'casi d uso': '/progetti-innovazione/case-studies', 'progetto ecofact': '/progetti-innovazione/progetti-europei/ecofact',
  'progetto infinite': '/progetti-innovazione/progetti-europei/infinite', 'partner tecnologici': '/one-team/partner-tecnologici',
  'news e approfondimenti': '/risorse/news', 'sedi': '/one-team/sedi', 'una sede one team': '/one-team/sedi', 'posizioni aperte': '/one-team/lavora-con-noi#posizioni-aperte',
  'candidatura spontanea': '/one-team/lavora-con-noi#candidatura-spontanea', 'profilo bim manager': '/servizi/certificazioni/bim-manager',
  'profilo bim coordinator': '/servizi/certificazioni/bim-coordinator', 'profilo cde manager': '/servizi/certificazioni/cde-manager', 'profilo bim specialist': '/servizi/certificazioni/bim-specialist',
  'servizio adatto': '/servizi#configuratore', 'gis web': '/servizi/gis/webgis-e-geoportali', 'prodotti e tecnologie it': '/prodotti/tecnologie-it', 'consulenza per le gare bim': '/servizi/bim/consulenza-per-bandi-di-gara-bim', 'realta virtuale per il bim': '/servizi/bim/realta-virtuale-e-xr-per-il-bim', 'soluzione adatta': '/servizi#configuratore',
};
// Prodotti di terze parti citati nel PDF senza pagina dedicata: portano alla pagina tecnologia che li descrive
const THIRD_PARTY = {
  'watchguard': '/prodotti/tecnologie-it', 'syneto': '/prodotti/tecnologie-it', 'maintenance connection': '/prodotti/accruent', 'meridian': '/prodotti/accruent',
  'redeye': '/prodotti/accruent', 'autodesk revit': '/prodotti/autodesk', 'autodesk navisworks': '/prodotti/autodesk', 'autodesk recap pro': '/prodotti/autodesk',
  'autodesk inventor': '/prodotti/autodesk', 'autodesk fusion': '/prodotti/autodesk', 'autodesk vault': '/prodotti/autodesk', 'autodesk fusion manage': '/prodotti/autodesk',
  'arcgis enterprise': '/prodotti/esri', 'arcgis online': '/prodotti/esri', 'utility network': '/prodotti/esri', 'gemon': '/prodotti/one-team',
  'exportsinfi': '/prodotti/one-team', 'gis web': '/prodotti/one-team/geomaster',
};
const CONTACT = /^(parla|parlaci|confrontati|richiedi|valuta|discuti|raccontaci|proponi|progetta|individua|contattaci|confronta i profili)/;
const NAV = /^(scopri|esplora|vai a|vai alla|vai ai|approfondisci|trova)\s+/;
const FILLER = new Set(['il', 'lo', 'la', 'i', 'gli', 'le', 'l', 'tutti', 'tutte', 'e', 'per', 'di', 'del', 'della', 'dei', 'degli', 'delle', 'una', 'un']);
const key = (s) => s.split(' ').filter((w) => !FILLER.has(w)).join(' ');
const ALIAS_K = Object.fromEntries(Object.entries(ALIAS).map(([k, v]) => [key(k), v]));
const THIRD_K = Object.fromEntries(Object.entries(THIRD_PARTY).map(([k, v]) => [key(k), v]));
const STOP = /^(il|lo|la|i|gli|le|l|tutti|tutte)\s+/;

const titleIndex = new Map();
for (const p of pages) {
  for (const k of [p.title, p.h1]) titleIndex.set(norm(k), p.route);
}
const anchor = (s) => '#' + norm(s).replace(/ /g, '-');

function resolve(label, page) {
  const n = norm(label);
  if (n === 'invia la richiesta') return { type: 'form-submit', target: null, confidence: 'alta' };
  if (n === 'indicazioni stradali') return { type: 'external-maps', target: 'maps', confidence: 'alta', note: 'Google Maps con l’indirizzo della sede' };
  if (n === 'invia la tua candidatura') return { type: 'mailto', target: 'mailto:risorseumane@oneteam.it', confidence: 'alta', note: 'Indirizzo indicato nel PDF' };
  if (/cordis/.test(n)) return { type: 'external', target: 'cordis', confidence: 'media', note: 'URL CORDIS del progetto da confermare' };
  if (/^scarica|canale di segnalazione/.test(n)) return { type: 'document', target: null, confidence: 'bassa', note: 'Documento/servizio da fornire da One Team (Modello 231, Codice Etico, whistleblowing)' };
  if (titleIndex.has(n)) return { type: 'internal', target: titleIndex.get(n), confidence: 'alta' };
  if (CONTACT.test(n)) return { type: 'contact', target: `/contatti?da=${encodeURIComponent(page.route)}`, confidence: 'alta' };
  let rest = n.replace(NAV, '');
  if (rest !== n || ALIAS_K[key(rest)]) {
    while (STOP.test(rest)) rest = rest.replace(STOP, '');
    if (ALIAS_K[key(rest)]) return { type: 'internal', target: ALIAS_K[key(rest)], confidence: 'alta' };
    if (THIRD_K[key(rest)]) return { type: 'internal-anchor', target: THIRD_K[key(rest)] + anchor(rest), confidence: 'media', note: 'Prodotto di terze parti senza pagina dedicata nel PDF: sezione nella pagina tecnologia' };
    if (titleIndex.has(rest)) return { type: 'internal', target: titleIndex.get(rest), confidence: 'alta' };
    const hit = pages.find((p) => norm(p.title).includes(rest) || norm(p.title).replace(/ – .*/, '') === rest);
    if (hit) return { type: 'internal', target: hit.route, confidence: 'media' };
  }
  return { type: 'unresolved', target: null, confidence: 'bassa' };
}

const links = [];
for (const p of pages) {
  for (const b of p.blocks) {
    if (b.type !== 'button') continue;
    const r = resolve(b.text, p);
    b.href = r.target; b.linkType = r.type; // annotazione usata dal sito
    links.push({ from: p.route, pageId: p.id, label: b.text, ...r });
  }
}
// Relazioni tra pagine (genitore/figli + collegamenti dai bottoni) per i blocchi "correlati"
const related = {};
for (const l of links) if (l.type.startsWith('internal')) {
  const to = l.target.split('#')[0];
  if (to !== l.from && byRoute[to]) (related[l.from] ||= new Set()).add(to);
}
fs.writeFileSync('content/pages.json', JSON.stringify(pages, null, 1));
fs.writeFileSync('INTERNAL-LINKING.json', JSON.stringify({
  rules: 'Vedi tools/build-links.mjs: alias espliciti, titoli di pagina, intento contatto → /contatti?da=<pagina>, prodotti di terze parti → pagina tecnologia.',
  summary: links.reduce((a, l) => ((a[l.type] = (a[l.type] || 0) + 1), a), {}),
  related: Object.fromEntries(Object.entries(related).map(([k, v]) => [k, [...v]])),
  buttons: links,
}, null, 1));
const un = links.filter((l) => l.type === 'unresolved');
console.log(JSON.stringify(links.reduce((a, l) => ((a[l.type] = (a[l.type] || 0) + 1), a), {})));
for (const u of un) console.log('NON RISOLTO:', u.pageId, u.label);
for (const u of links.filter((l) => l.confidence === 'media' && l.type === 'internal')) console.log('MEDIA:', u.label, '→', u.target);
```

<a id="f67"></a>
### 67. `tools/build-moodboard.mjs`

155 righe

```js
// Genera research/moodboard.html (statico, autonomo, nessuna libreria esterna).
// Uso: node tools/build-moodboard.mjs
import fs from 'node:fs';

const groups = [
  { id: 'hero', title: 'Hero e motion', note: 'Un gesto visivo forte, possibilmente incorniciato su fondo chiaro. Da evitare intro e gate.', items: [
    ['lusion-hero.png', 'Lusion', 'https://lusion.co/', 'Scena WebGL contenuta in un riquadro su fondo chiaro: il 3D resta un oggetto della pagina.'],
    ['lusion-scroll2.png', 'Lusion', 'https://lusion.co/', 'Il riquadro scorre via e lascia spazio a un display tipografico enorme.'],
    ['stripe-hero.png', 'Stripe', 'https://stripe.com/', 'Un solo gesto (gradiente WebGL) su bianco; H1 peso 300 con la seconda frase in tono.'],
    ['immersive-garden-scroll.png', 'Immersive Garden', 'https://immersive-g.com/', '3D monocromo bianco su bianco e serif editoriale: sofisticazione senza neon.'],
    ['bentley-hero.png', 'Bentley Systems', 'https://www.bentley.com/', 'Parola gigante in maschera sul video; header bianco flottante.'],
    ['kindle-energy-scroll2.png', 'Kindle Energy', 'https://www.kindle-energy.com/', 'Passaggio da foto reale a render isometrico: Physical to Digital.'],
    ['3ds-hero.png', 'Dassault Systèmes', 'https://www.3ds.com/', 'Voxel che si scompongono: metafora del virtual twin (Concept C).'],
    ['active-theory-scroll.png', 'Active Theory', 'https://activetheory.net/', 'Mondo WebGL navigabile: solo ispirazione, scroll e contenuti dentro il canvas (da evitare).'],
    ['unseen-hero.png', 'Unseen Studio', 'https://unseen.co/', 'Segno proprietario animato, ma con gate "Enter" obbligatorio (anti-pattern).'],
  ]},
  { id: 'type', title: 'Tipografia e composizione editoriale', note: 'Grotesk leggero con tracking negativo, mono per i dati, asimmetria su 12 colonne.', items: [
    ['locomotive-scroll.png', 'Locomotive', 'https://locomotive.ca/en', 'Lead paragraph in scala display, liste di link con filetti, composizione asimmetrica.'],
    ['locomotive-hero.png', 'Locomotive', 'https://locomotive.ca/en', 'Blocco a colore pieno alternato alle pagine bianche.'],
    ['arup-hero.png', 'Arup', 'https://www.arup.com/', 'Serif Spectral 68/75 px, tracking −4,76: tono umano per l’ingegneria.'],
    ['linear-hero.png', 'Linear', 'https://linear.app/', 'Inter 64/64 peso 510: titoli compatti come blocchi, prodotto reale come visual.'],
    ['ibm-hero.png', 'IBM', 'https://www.ibm.com/', 'Plex Sans peso 300 in blu, spigoli vivi, nessuna ombra.'],
    ['atalanta-hero.png', 'Atalanta', 'https://www.atalanta.tech/', 'Griglia a colonne visibile, evidenziazione per tono nel titolo.'],
    ['waabi-scroll2.png', 'Waabi', 'https://waabi.ai/', 'Display con interlinea < 1, news con data in mono.'],
    ['palantir-scroll.png', 'Palantir', 'https://www.palantir.com/', 'Indice tipografico numerato dei prodotti: alternativa alle card.'],
    ['studio-freight-hero.png', 'Studio Freight', 'https://studiofreight.com/', 'Griglia modulare con vuoti calcolati, mono per la navigazione.'],
    ['obys-scroll2.png', 'Obys', 'https://obys.agency/', 'Parentesi di inquadratura come mirino: segno riutilizzabile (crop mark).'],
  ]},
  { id: 'nav', title: 'Navigazione e mega menu', note: 'Pattern consigliato: due pannelli (macroaree a sinistra, servizi con descrizione a destra), prima voce già aperta.', items: [
    ['ibm-menu.png', 'IBM', 'https://www.ibm.com/', 'Due pannelli: categorie a sinistra, prodotti con descrizione su 3 colonne, "Explore all".'],
    ['mapbox-menu-sub.png', 'Mapbox', 'https://www.mapbox.com/', 'Due pannelli chiari e compatti; il pannello destro cambia in hover.'],
    ['siemens-menu-sub.png', 'Siemens', 'https://www.siemens.com/', 'Due pannelli su blu notte; righe nome | descrizione separate da filetti.'],
    ['siemens-menu.png', 'Siemens', 'https://www.siemens.com/', 'Da evitare: pannello destro vuoto finché non si sceglie una categoria.'],
    ['stripe-menu.png', 'Stripe', 'https://stripe.com/', 'Colonne per categoria, ogni voce con descrizione di una riga, card evento.'],
    ['autodesk-menu.png', 'Autodesk', 'https://www.autodesk.com/', 'Settore → collezione → top products, più colonna di servizi trasversali.'],
    ['bentley-menu.png', 'Bentley Systems', 'https://www.bentley.com/', 'Featured products e "Expand what you can do", con ricerca dentro il menu.'],
    ['hexagon-menu-sub.png', 'Hexagon', 'https://hexagon.com/', 'Tre pannelli con card editoriale; overlay a tutta altezza (pesante).'],
    ['3ds-menu.png', 'Dassault Systèmes', 'https://www.3ds.com/', 'Menu solo tipografico, prodotto con claim di una riga.'],
    ['esri-menu.png', 'Esri', 'https://www.esri.com/en-us/home', 'Navigare per capacità (Capabilities), non solo per prodotto.'],
    ['linear-menu.png', 'Linear', 'https://linear.app/', 'Pannello compatto: titolo e descrizione, link secondari a lato.'],
    ['arup-services-finder.png', 'Arup', 'https://www.arup.com/', 'Finder dei servizi: ricerca e filtri incrociati servizi × mercati.'],
    ['stripe-mobile-menu.png', 'Stripe (mobile)', 'https://stripe.com/', 'Drill-down con chevron, CTA fisse in basso.', 'm'],
    ['siemens-mobile-menu.png', 'Siemens (mobile)', 'https://www.siemens.com/', 'Drill-down su fondo blu notte.', 'm'],
    ['ibm-mobile-menu.png', 'IBM (mobile)', 'https://www.ibm.com/', 'Lista a livelli con chevron.', 'm'],
    ['esri-mobile-menu.png', 'Esri (mobile)', 'https://www.esri.com/en-us/home', 'Cinque voci, Sign In in fondo.', 'm'],
  ]},
  { id: 'data', title: 'Visualizzazione di dati e sistemi', note: 'Tratto tecnico su fondo chiaro, dati reali, wireframe e layer: il linguaggio di GIS, BIM e System Integration.', items: [
    ['eclipse-space-scroll.png', 'Eclipse Space', 'https://www.eclipse.space/', 'Disegno tecnico a linea (globo e orbite) su bianco: linguaggio CAD luminoso.'],
    ['mapbox-scroll2.png', 'Mapbox', 'https://www.mapbox.com/', 'Città isometrica a wireframe con pin: vicina alla motion GIS e BIM.'],
    ['mapbox-scroll.png', 'Mapbox', 'https://www.mapbox.com/', 'Mappe reali e UI di prodotto come prova tecnologica.'],
    ['cesium-scroll.png', 'Cesium', 'https://cesium.com/', '3D Tiles autentici (città, terreni) come argomento.'],
    ['esri-hero.png', 'Esri', 'https://www.esri.com/en-us/home', 'Città 3D con heatmap: contenuto giusto, palette viola da evitare.'],
    ['kindle-energy-scroll.png', 'Kindle Energy', 'https://www.kindle-energy.com/', 'Capitoli del ciclo di vita come navigazione e indicatore segmentato: Asset Lifecycle.'],
    ['hexagon-scroll2.png', 'Hexagon', 'https://hexagon.com/', 'Sezione blu con barre di avanzamento e citazione.'],
    ['stripe-scroll.png', 'Stripe', 'https://stripe.com/', 'Card dei casi di successo con logo e gradiente.'],
    ['linear-scroll2.png', 'Linear', 'https://linear.app/', 'Changelog come timeline orizzontale con nodi e date.'],
  ]},
  { id: 'product', title: 'Pagine prodotto e servizio', note: 'Storytelling a capitoli, sotto-navigazione sticky, fasce e mosaici invece di card identiche.', items: [
    ['apple-macbook-pro-proled-hero.png', 'Apple MacBook Pro', 'https://www.apple.com/macbook-pro/proled-xdr-display/', 'Eyebrow più titolo display, un’idea per schermata.'],
    ['apple-macbook-pro-proled-scroll.png', 'Apple MacBook Pro', 'https://www.apple.com/macbook-pro/proled-xdr-display/', 'Sotto-navigazione locale sticky (Overview, Tech Specs, Compare, Buy).'],
    ['apple-macbook-pro-hero.png', 'Apple MacBook Pro (scelta modello)', 'https://www.apple.com/macbook-pro/', 'Pagina di scelta tra due modelli: confronto chiaro.'],
    ['anduril-scroll.png', 'Anduril', 'https://www.anduril.com/', 'Prodotti come fasce orizzontali a tutta larghezza.'],
    ['foster-partners-scroll.png', 'Foster + Partners', 'https://www.fosterandpartners.com/', 'Mosaico asimmetrico delle discipline: modello per le 6 industrie.'],
    ['waabi-scroll.png', 'Waabi', 'https://waabi.ai/', 'La piattaforma spiegata in tre tile verticali.'],
    ['siemens-scroll.png', 'Siemens', 'https://www.siemens.com/', 'Card fotografiche con overlay e categoria in maiuscoletto.'],
    ['ibm-scroll.png', 'IBM', 'https://www.ibm.com/', 'Tile a spigolo vivo con pittogramma e freccia.'],
    ['autodesk-scroll.png', 'Autodesk', 'https://www.autodesk.com/', 'Casi cliente con loghi in pill, citazione e CTA.'],
    ['bentley-scroll.png', 'Bentley Systems', 'https://www.bentley.com/', 'Settori fotografici con descrizione (in carosello: da evitare).'],
    ['palantir-scroll2.png', 'Palantir', 'https://www.palantir.com/', 'CTA rettangolari grandi a fine pagina, footer denso di settori.'],
    ['arup-scroll2.png', 'Arup', 'https://www.arup.com/', 'Footer a colore pieno: modello per la CTA finale in blu.'],
  ]},
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const missing = [];
const section = g => `
<section id="${g.id}" aria-labelledby="h-${g.id}">
  <header class="sec-head"><h2 id="h-${g.id}">${esc(g.title)}</h2><p>${esc(g.note)}</p><span class="count">${g.items.length} schede</span></header>
  <div class="grid">
${g.items.map(([f, name, url, cap, m]) => { if (!fs.existsSync('research/screenshots/' + f)) missing.push(f); return `    <figure class="card${m ? ' mobile' : ''}">
      <a class="shot" href="./screenshots/${f}" target="_blank" rel="noopener"><img src="./screenshots/${f}" alt="${esc(name)}: ${esc(cap)}" loading="lazy" decoding="async"></a>
      <figcaption><span class="name">${esc(name)}</span><span class="cap">${esc(cap)}</span><a class="src" href="${url}" target="_blank" rel="noopener noreferrer">${esc(url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))} ↗</a></figcaption>
    </figure>`; }).join('\n')}
  </div>
</section>`;

const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moodboard One Team</title>
<meta name="description" content="Moodboard della creative research per il sito One Team (LU3G): screenshot di studio raggruppati per tema.">
<style>
:root{--bg:#ffffff;--panel:#f5f7fa;--ice:#eaf2fc;--ink:#152334;--muted:#4a5a70;--line:#d9e1ec;--blue:#005bc4;--navy:#071b38;--mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;--sans:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#071b38;--panel:#0c2448;--ice:#103c80;--ink:#eaf2fc;--muted:#a9bad3;--line:#1d3a66;--blue:#79b0f7}}
:root[data-theme="dark"]{--bg:#071b38;--panel:#0c2448;--ice:#103c80;--ink:#eaf2fc;--muted:#a9bad3;--line:#1d3a66;--blue:#79b0f7}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 var(--sans)}
.wrap{max-width:1440px;margin:0 auto;padding:0 clamp(16px,4vw,56px)}
.top{border-bottom:1px solid var(--line);padding:clamp(32px,6vw,72px) 0 28px}
.eyebrow{font:500 12px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 18px}
h1{font-size:clamp(2rem,1.2rem + 3vw,3.5rem);line-height:1.04;letter-spacing:-.03em;font-weight:500;margin:0;max-width:18ch}
.lead{max-width:62ch;color:var(--muted);font-size:clamp(1rem,.95rem + .3vw,1.15rem);margin:18px 0 0}
nav.toc{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
nav.toc ol{list-style:none;display:flex;gap:4px 22px;flex-wrap:wrap;margin:0;padding:12px 0;counter-reset:t}
nav.toc li{counter-increment:t;white-space:nowrap}
@media (max-width:700px){nav.toc ol{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
section{scroll-margin-top:52px}
nav.toc a{color:var(--ink);text-decoration:none;font-size:14px}
nav.toc a::before{content:"0" counter(t) " ";font:12px var(--mono);color:var(--blue)}
nav.toc a:hover,nav.toc a:focus-visible{color:var(--blue)}
section{padding:clamp(40px,6vw,80px) 0 8px;border-bottom:1px solid var(--line)}
.sec-head{display:grid;grid-template-columns:repeat(12,1fr);gap:8px 24px;align-items:end;margin-bottom:28px}
.sec-head h2{grid-column:span 5;font-size:clamp(1.5rem,1.1rem + 1.4vw,2.25rem);line-height:1.1;letter-spacing:-.02em;font-weight:500;margin:0}
.sec-head p{grid-column:6 / span 5;margin:0;color:var(--muted)}
.sec-head .count{grid-column:11 / span 2;text-align:right;font:12px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
@media (max-width:800px){.sec-head h2,.sec-head p,.sec-head .count{grid-column:1 / -1;text-align:left}}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:28px 24px;padding-bottom:48px}
.card{margin:0;display:flex;flex-direction:column;gap:10px}
.card.mobile .shot{aspect-ratio:auto;max-width:220px}
.card.mobile .shot img{height:auto;aspect-ratio:390/844;object-fit:cover}
.shot{display:block;border:1px solid var(--line);background:var(--panel);aspect-ratio:16/10;overflow:hidden}
.shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.shot:hover img,.shot:focus-visible img{transform:scale(1.02)}
@media (prefers-reduced-motion:reduce){.shot img{transition:none}}
.shot:focus-visible,.src:focus-visible,nav.toc a:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
figcaption{display:flex;flex-direction:column;gap:3px}
.name{font-weight:600;font-size:15px}
.cap{color:var(--muted);font-size:14px;line-height:1.45}
.src{font:12px var(--mono);color:var(--blue);text-decoration:none;word-break:break-all}
.src:hover{text-decoration:underline}
footer{padding:40px 0 64px;color:var(--muted);font-size:14px}
footer code{font-family:var(--mono);font-size:13px}
</style>
</head>
<body>
<header class="top"><div class="wrap">
  <p class="eyebrow">One Team · LU3G · Creative research · 27.11.2026</p>
  <h1>Moodboard delle reference</h1>
  <p class="lead">Screenshot di studio raccolti con Playwright su 28 siti (studi creativi, enterprise tech, engineering, GIS, energia, spazio, architettura). Clicca un’immagine per vederla a piena risoluzione. L’analisi completa è in <code>CREATIVE-RESEARCH.md</code>. Tutte le immagini appartengono ai rispettivi proprietari e sono usate solo come riferimento interno.</p>
</div></header>
<nav class="toc" aria-label="Temi"><div class="wrap"><ol>${groups.map(g => `<li><a href="#${g.id}">${esc(g.title)}</a></li>`).join('')}</ol></div></nav>
<main class="wrap">
${groups.map(section).join('\n')}
</main>
<footer class="wrap">Non accessibili: awwwards.com (403), cssdesignawards.com (502), pagine di dettaglio di land-book (challenge), zettajoule.com (timeout), resn.com (DNS, usato resn.co.nz). Script: <code>tools/analyze.mjs</code>, <code>tools/megamenu.mjs</code>, <code>tools/build-moodboard.mjs</code>.</footer>
</body>
</html>
`;
fs.writeFileSync('research/moodboard.html', html);
console.log('moodboard ok', groups.reduce((n, g) => n + g.items.length, 0), 'schede', missing.length ? 'MANCANTI: ' + missing.join(', ') : '');
```

<a id="f68"></a>
### 68. `tools/bundle-sniff.mjs`

16 righe

```js
// Rileva librerie dentro i bundle JS (firme testuali). node tools/bundle-sniff.mjs slug url
import { chromium } from 'playwright-core'; import fs from 'node:fs';
const [, , slug, url] = process.argv;
const sig = { gsap: /gsap|GreenSock/, ScrollTrigger: /ScrollTrigger/, SplitText: /SplitText/, Lenis: /lenis/i, three: /WebGLRenderer|three\.module|REVISION\s*=\s*"1\d\d"/, ogl: /\bogl\b|new Renderer\(\{.*dpr/, GLSL: /gl_FragColor|precision (high|medium)p float/, barba: /barba/i, swup: /swup/i, taxi: /@unseenco\/taxi|taxi\.js/i, lottie: /bodymovin|lottie/i, rive: /@rive-app|rive\.wasm/, motion: /framer-motion|motion\/react/, locomotive: /locomotive-scroll/, pixi: /PIXI\./, spline: /@splinetool/, swiper: /swiper/i, webgpu: /navigator\.gpu/ };
const found = {}; let bytes = 0;
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on('response', async r => { try { const ct = r.headers()['content-type'] || ''; if (!/javascript|ecmascript/.test(ct) && !/\.m?js(\?|$)/.test(r.url())) return; const t = await r.text(); bytes += t.length; for (const [k, re] of Object.entries(sig)) if (re.test(t)) found[k] = true; } catch {} });
try { await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 }); } catch {}
try { await p.waitForLoadState('networkidle', { timeout: 12000 }); } catch {}
await p.waitForTimeout(3000);
const inline = await p.evaluate(() => [...document.scripts].filter(s => !s.src).map(s => s.textContent).join('\n'));
for (const [k, re] of Object.entries(sig)) if (re.test(inline)) found[k] = true;
const res = { slug, url, jsKB: Math.round(bytes / 1024), libs: Object.keys(found) };
fs.writeFileSync(`research/data/${slug}.bundle.json`, JSON.stringify(res)); console.log(JSON.stringify(res));
await b.close();
```

<a id="f69"></a>
### 69. `tools/contact.mjs`

11 righe

```js
// Contact sheet di studio (uso interno): node tools/contact.mjs out.png slug1 slug2 ...
import { chromium } from 'playwright-core';
import path from 'node:path'; import fs from 'node:fs';
const [, , out, ...slugs] = process.argv;
const dir = path.resolve('research/screenshots');
const rows = slugs.map(s => `<div class=r><b>${s}</b>${['hero','scroll','scroll2','mobile','menu'].map(k=>fs.existsSync(`${dir}/${s}-${k}.png`)?`<img class=${k} src="file://${dir}/${s}-${k}.png">`:'').join('')}</div>`).join('');
const html = `<style>body{margin:0;font:14px sans-serif;background:#ddd}.r{display:flex;gap:6px;align-items:flex-start;padding:4px}b{width:90px}img{width:420px;border:1px solid #999}img.mobile{width:120px}</style>${rows}`;
fs.writeFileSync(process.env.SP + '/_cs.html', html);
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 1900, height: 400 } });
await p.goto('file://' + process.env.SP + '/_cs.html'); await p.waitForTimeout(500); await p.screenshot({ path: out, fullPage: true }); await b.close();
```

<a id="f70"></a>
### 70. `tools/export-conversation.mjs`

149 righe

````js
// Converte la trascrizione esportata dall'app (transcript.jsonl) in una cronologia Markdown completa.
// - messaggi dell'utente e risposte dell'assistente integrali, in ordine cronologico
// - chiamate agli strumenti con input completo (comandi, file scritti, modifiche) e risultati (testo lungo troncato)
// - immagini contenute nei risultati salvate come file e collegate con percorsi relativi
// - widget visivi (show_widget) salvati come file HTML
// Esclusi: ragionamento interno del modello (thinking) e promemoria di sistema automatici (system-reminder).
// Uso: node tools/export-conversation.mjs <transcript.jsonl> <cartella-output>
import fs from 'node:fs';
import path from 'node:path';

const [, , input, outDir] = process.argv;
const L = fs.readFileSync(input, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const imgDir = path.join(outDir, 'assets', 'immagini-conversazione');
const widgetDir = path.join(outDir, 'assets', 'widget');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(widgetDir, { recursive: true });

const strip = (s) => s.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '').trim();
const fence = (body, lang = '') => {
  const ticks = body.includes('```') ? '````' : '```';
  return `${ticks}${lang}\n${body}\n${ticks}`;
};
const langOf = (p = '') => ({ '.mjs': 'js', '.js': 'js', '.ts': 'ts', '.astro': 'astro', '.css': 'css', '.md': 'markdown', '.json': 'json', '.html': 'html', '.csv': 'csv', '.sh': 'bash' }[path.extname(p)] || '');
const MAXRES = 2500;
let imgN = 0, widgetN = 0;
const toolNames = new Map(); // tool_use_id → nome
const toolInputs = new Map(); // tool_use_id → input
const imageMeta = [];

function saveImage(src, label) {
  if (!src || src.type !== 'base64') return null;
  const ext = src.media_type === 'image/png' ? 'png' : src.media_type === 'image/webp' ? 'webp' : 'jpg';
  imgN++;
  const name = `img-${String(imgN).padStart(3, '0')}.${ext}`;
  fs.writeFileSync(path.join(imgDir, name), Buffer.from(src.data, 'base64'));
  return `![${label}](assets/immagini-conversazione/${name})`;
}

function renderToolUse(b) {
  const i = b.input || {};
  toolNames.set(b.id, b.name);
  toolInputs.set(b.id, i);
  const out = [`**Strumento:** \`${b.name}\`${i.description ? ` — ${i.description}` : ''}`];
  switch (b.name) {
    case 'Bash': out.push(fence(i.command, 'bash')); break;
    case 'Write': out.push(`File: \`${i.file_path}\``, fence(i.content ?? '', langOf(i.file_path))); break;
    case 'Edit': out.push(`File: \`${i.file_path}\`${i.replace_all ? ' (tutte le occorrenze)' : ''}`, 'Testo sostituito:', fence(i.old_string ?? '', langOf(i.file_path)), 'Nuovo testo:', fence(i.new_string ?? '', langOf(i.file_path))); break;
    case 'Read': out.push(`File: \`${i.file_path}\`${i.pages ? ` (pagine ${i.pages})` : ''}${i.offset ? ` (dalla riga ${i.offset})` : ''}`); break;
    case 'Agent': out.push(`Agente: ${i.description ?? ''} (${i.subagent_type ?? 'default'})`, 'Istruzioni complete:', fence(i.prompt ?? '', 'text')); break;
    case 'AskUserQuestion': out.push(fence(JSON.stringify(i.questions, null, 2), 'json')); break;
    case 'mcp__visualize__show_widget': {
      widgetN++;
      const name = `widget-${String(widgetN).padStart(2, '0')}-${(i.title || 'visual').replace(/[^a-z0-9_-]/gi, '_')}.html`;
      fs.writeFileSync(path.join(widgetDir, name), `<!doctype html><meta charset="utf-8"><title>${i.title}</title>\n${i.widget_code}`);
      out.push(`Widget visivo mostrato in chat: [${name}](assets/widget/${name}) (codice completo nel file).`);
      break;
    }
    case 'mcp__ccd_turn__wrap_up': out.push(`Riepilogo mostrato nel riquadro: ${i.recap ?? ''}${i.ask ? `\n\nDomanda: ${i.ask}` : ''}${i.actions ? `\n\nPulsanti: ${i.actions.map((a) => a.label || a.action).join(' · ')}` : ''}`); break;
    default: out.push(fence(JSON.stringify(i, null, 2).slice(0, 6000), 'json'));
  }
  return out.join('\n\n');
}

function renderToolResult(b) {
  const name = toolNames.get(b.tool_use_id) || 'strumento';
  const parts = Array.isArray(b.content) ? b.content : [{ type: 'text', text: String(b.content ?? '') }];
  const out = [`**Risultato** (\`${name}\`)${b.is_error ? ' — errore' : ''}:`];
  for (const p of parts) {
    if (p.type === 'text') {
      const t = p.text ?? '';
      out.push(fence(t.length > MAXRES ? t.slice(0, MAXRES) + `\n… [troncato: ${t.length} caratteri in totale]` : t, 'text'));
    } else if (p.type === 'image') {
      const inp = toolInputs.get(b.tool_use_id) || {};
      const md = saveImage(p.source, `Immagine restituita da ${name}${inp.file_path ? ': ' + path.basename(inp.file_path) : ''}`);
      if (md) { out.push(md); imageMeta.push({ file: `img-${String(imgN).padStart(3, '0')}`, tool: name, source: inp.file_path || inp.url || inp.action || '', turn: turns.length }); }
    }
  }
  return out.join('\n\n');
}

// ---- costruzione della cronologia, raggruppata per turno dell'utente ----
const turns = [];
let cur = null;
const snip = (t) => { const x = t.replace(/<pasted_content[^>]*>/, '[testo incollato] ').replace(/\s+/g, ' ').trim(); return x.length > 70 ? x.slice(0, 67) + '…' : x; };
const newTurn = (title, body, text = '') => { cur = { title: text ? `${title}: «${snip(text)}»` : title, blocks: [body] }; turns.push(cur); };
const add = (s) => { if (!cur) newTurn('Avvio sessione', ''); cur.blocks.push(s); };
let userN = 0;

for (const e of L) {
  if (e.isSidechain) continue;
  if (e.type === 'attachment' && e.attachment?.type === 'queued_command') {
    const p = e.attachment.prompt || '';
    if (p.startsWith('<agent-message')) add(`#### Report di un subagente (testo integrale)\n\n${fence(p.replace(/<\/?agent-message[^>]*>/g, '').trim(), 'text')}`);
    else if (p.startsWith('<task-notification')) add(`*Notifica automatica di fine attività in background.*`);
    else { userN++; newTurn(`Utente ${userN} (durante il lavoro)`, `### 👤 Utente — messaggio ${userN} (inviato mentre l'assistente lavorava)\n\n${fence(strip(p), 'text')}`, strip(p)); }
    continue;
  }
  if (e.type === 'user') {
    const c = e.message?.content;
    if (typeof c === 'string') {
      const t = strip(c);
      if (!t || t.startsWith('[Image:') || t.startsWith('<task-notification')) continue;
      userN++;
      newTurn(`Utente ${userN}`, `### 👤 Utente — messaggio ${userN}\n\n${fence(t, 'text')}`, t);
      continue;
    }
    if (Array.isArray(c)) {
      const texts = c.filter((b) => b.type === 'text').map((b) => strip(b.text)).filter(Boolean)
        .filter((t) => !t.startsWith('[Image:') && t !== 'Tool loaded.' && !t.startsWith('[SYSTEM NOTIFICATION'));
      for (const t of texts) {
        if (t.startsWith('Base directory for this skill')) { add(`*Caricamento delle istruzioni della skill (testo di sistema, ${t.length} caratteri, non riportato).*`); continue; }
        userN++;
        newTurn(`Utente ${userN}`, `### 👤 Utente — messaggio ${userN}\n\n${fence(t, 'text')}`, t);
      }
      for (const b of c) {
        if (b.type === 'tool_result') add(renderToolResult(b));
        if (b.type === 'image') { const md = saveImage(b.source, 'Immagine allegata'); if (md) add(md); }
      }
    }
    continue;
  }
  if (e.type === 'assistant') {
    for (const b of e.message?.content || []) {
      if (b.type === 'text' && b.text.trim()) add(`### 🤖 Assistente\n\n${b.text.trim()}`);
      if (b.type === 'tool_use') add(renderToolUse(b));
    }
  }
}

// ---- scrittura in più parti (≈ 450 KB ciascuna) ----
const parts = [];
let buf = [], size = 0;
turns.forEach((t, i) => {
  const md = `\n\n---\n\n<a id="turno-${i + 1}"></a>\n## Turno ${i + 1} — ${t.title}\n\n${t.blocks.filter(Boolean).join('\n\n')}`;
  if (size + md.length > 450000 && buf.length) { parts.push(buf); buf = []; size = 0; }
  buf.push({ i: i + 1, title: t.title, md }); size += md.length;
});
if (buf.length) parts.push(buf);
const index = [];
parts.forEach((p, k) => {
  const file = `01-cronologia-parte-${String(k + 1).padStart(2, '0')}.md`;
  const head = `# Cronologia completa — parte ${k + 1} di ${parts.length}\n\n[← Torna al README](README.md)${k > 0 ? ` · [Parte precedente](01-cronologia-parte-${String(k).padStart(2, '0')}.md)` : ''}${k < parts.length - 1 ? ` · [Parte successiva](01-cronologia-parte-${String(k + 2).padStart(2, '0')}.md)` : ''}\n\nTurni ${p[0].i}–${p[p.length - 1].i}. Testi integrali; i risultati degli strumenti oltre ${MAXRES} caratteri sono troncati (indicato nel testo).\n`;
  fs.writeFileSync(path.join(outDir, file), head + p.map((t) => t.md).join(''));
  p.forEach((t) => index.push({ file, i: t.i, title: t.title }));
});
fs.writeFileSync(path.join(outDir, 'indice-cronologia.json'), JSON.stringify(index, null, 1));
fs.writeFileSync(path.join(outDir, 'indice-immagini.json'), JSON.stringify(imageMeta, null, 1));
console.log({ turni: turns.length, messaggiUtente: userN, parti: parts.length, immagini: imgN, widget: widgetN });
````

<a id="f71"></a>
### 71. `tools/export-source.mjs`

14 righe

````js
// Raccoglie il codice sorgente definitivo del progetto in un unico Markdown (blocchi completi, nessuna omissione).
import fs from 'node:fs'; import path from 'node:path';
const [, , out] = process.argv;
const roots = ['astro.config.mjs', 'package.json', 'tsconfig.json', '.claude/launch.json', 'src', 'tools', 'tests', 'prototypes'];
const skip = /node_modules|\.DS_Store|\/assets\//;
const ext = { '.mjs': 'js', '.js': 'js', '.ts': 'ts', '.astro': 'astro', '.css': 'css', '.json': 'json', '.html': 'html' };
const files = [];
const walk = (p) => { if (skip.test(p) || !fs.existsSync(p)) return; const st = fs.statSync(p); if (st.isDirectory()) fs.readdirSync(p).sort().forEach((f) => walk(path.join(p, f))); else if (ext[path.extname(p)]) files.push(p); };
roots.forEach(walk);
const toc = files.map((f, i) => `${i + 1}. [\`${f}\`](#f${i + 1})`).join('\n');
const body = files.map((f, i) => { const c = fs.readFileSync(f, 'utf8'); const t = c.includes('```') ? '````' : '```'; return `<a id="f${i + 1}"></a>\n### ${i + 1}. \`${f}\`\n\n${c.split('\n').length} righe\n\n${t}${ext[path.extname(f)]}\n${c.replace(/\n$/, '')}\n${t}`; }).join('\n\n');
fs.writeFileSync(out, `# Codice sorgente completo (versione definitiva al ${new Date().toISOString().slice(0, 10)})\n\n[← Torna al README](README.md)\n\nTutti i file di codice del progetto \`one-team-website\`, integrali. Non inclusi: dipendenze (\`node_modules\`), file generati (\`dist/\`), dati di contenuto voluminosi (\`content/*.json\`, descritti in [02-documentazione-tecnica.md](02-documentazione-tecnica.md)) e asset binari.\n\n## Indice dei file (${files.length})\n\n${toc}\n\n${body}\n`);
console.log(files.length, 'file');
````

<a id="f72"></a>
### 72. `tools/extract-pdf.mjs`

68 righe

```js
// Estrae il testo del PDF editoriale pagina per pagina, ricostruendo le righe
// e annotando dimensione font, grassetto e colore (rosso = indicazione editoriale).
// Uso: node tools/extract-pdf.mjs materials/<file>.pdf research/pdf
import fs from 'node:fs';
import path from 'node:path';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

const [, , input, outDir] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(input)), useSystemFonts: true }).promise;
const OPS = pdfjs.OPS;
const pages = [];

for (let p = 1; p <= doc.numPages; p++) {
  const page = await doc.getPage(p);
  const content = await page.getTextContent();
  // Colori di riempimento in ordine di disegno del testo
  const ops = await page.getOperatorList();
  const colors = [];
  let fill = '#000000';
  for (let i = 0; i < ops.fnArray.length; i++) {
    const fn = ops.fnArray[i];
    if (fn === OPS.setFillRGBColor) {
      const a = ops.argsArray[i];
      fill = typeof a[0] === 'string' ? a[0] : '#' + a.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
    } else if (fn === OPS.setFillGray) {
      const g = Math.round(ops.argsArray[i][0] * 255).toString(16).padStart(2, '0');
      fill = '#' + g + g + g;
    } else if (fn === OPS.showText || fn === OPS.showSpacedText) {
      colors.push(fill);
    }
  }
  const styles = content.styles;
  const items = content.items.filter((it) => 'str' in it);
  // pdf.js produce un item per showText nella maggior parte dei casi: associamo per indice
  let ci = 0;
  const lines = [];
  let cur = null;
  for (const it of items) {
    if (it.str === '' && !it.hasEOL) continue;
    const y = Math.round(it.transform[5]);
    const size = Math.round(Math.hypot(it.transform[2], it.transform[3]) * 10) / 10;
    const font = styles[it.fontName]?.fontFamily || '';
    const color = colors[ci++] || '#000000';
    if (!cur || Math.abs(cur.y - y) > 2) {
      cur = { y, size, bold: /bold|black|semibold/i.test(it.fontName + font), colors: new Set(), text: '' };
      lines.push(cur);
    }
    cur.text += it.str;
    if (it.str.trim()) cur.colors.add(color);
    cur.size = Math.max(cur.size, size);
  }
  const out = lines
    .map((l) => ({ y: l.y, size: l.size, colors: [...l.colors], text: l.text.replace(/\s+/g, ' ').trim() }))
    .filter((l) => l.text);
  pages.push({ page: p, lines: out });
}

fs.writeFileSync(path.join(outDir, 'pages.json'), JSON.stringify(pages, null, 1));
const txt = pages
  .map((pg) => `\n===== PAGINA ${pg.page} =====\n` + pg.lines.map((l) => {
    const red = l.colors.some((c) => /^#(e|f|d|c)[0-9a-f]([0-3])[0-9a-f]([0-3])[0-9a-f]$/i.test(c));
    return `${red ? '[ROSSO] ' : ''}[${l.size}] ${l.text}`;
  }).join('\n'))
  .join('\n');
fs.writeFileSync(path.join(outDir, 'pages.txt'), txt);
console.log('pagine:', doc.numPages, 'colori trovati:', [...new Set(pages.flatMap((p) => p.lines.flatMap((l) => l.colors)))].join(' '));
```

<a id="f73"></a>
### 73. `tools/gallery.mjs`

15 righe

```js
// Esplora una galleria: screenshot + elenco link esterni/titoli. node tools/gallery.mjs slug url
import { chromium } from 'playwright-core'; import fs from 'node:fs';
const [, , slug, url] = process.argv;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
let status = null;
try { const r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 }); status = r?.status(); } catch (e) { status = e.message.split('\n')[0]; }
await p.waitForTimeout(5000);
for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(400); }
await p.screenshot({ path: `research/screenshots/gallery-${slug}.png` });
const links = await p.evaluate(() => [...document.querySelectorAll('a')].map(a => ({ t: (a.innerText || a.title || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 80), h: a.href })).filter(l => l.t && l.h.startsWith('http')));
fs.writeFileSync(`research/data/gallery-${slug}.json`, JSON.stringify({ url, status, title: await p.title(), links }, null, 1));
console.log(slug, status, await p.title(), links.length);
await b.close();
```

<a id="f74"></a>
### 74. `tools/ibm-shot.mjs`

14 righe

```js
// IBM: il click su "Required only" ricarica la pagina; qui si nascondono solo gli overlay (senza accettare nulla).
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome' });
for (const [vp, name] of [[{ width: 1440, height: 900 }, 'desk'], [{ width: 390, height: 844 }, 'mobile']]) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: name === 'mobile' ? 2 : 1 });
  await p.goto('https://www.ibm.com/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000);
  const info = await p.evaluate(() => { const out = []; document.querySelectorAll('body *').forEach(e => { const cs = getComputedStyle(e); if ((cs.position === 'fixed') && e.getBoundingClientRect().height > 80) { out.push(e.tagName + '#' + e.id + '.' + String(e.className).slice(0, 60)); e.style.setProperty('display', 'none', 'important'); } }); document.documentElement.style.overflow = 'auto'; document.body.style.overflow = 'auto'; return out; });
  console.log(name, info);
  await p.screenshot({ path: `research/screenshots/ibm-${name === 'desk' ? 'hero' : 'mobile'}.png` });
  if (name === 'desk') { await p.mouse.wheel(0, 2400); await p.waitForTimeout(1500); await p.screenshot({ path: 'research/screenshots/ibm-scroll.png' }); await p.mouse.wheel(0, 2400); await p.waitForTimeout(1500); await p.screenshot({ path: 'research/screenshots/ibm-scroll2.png' }); }
  await p.close();
}
await b.close();
```

<a id="f75"></a>
### 75. `tools/inventory.mjs`

42 righe

```js
// Genera CONTENT-INVENTORY.md a partire da content/pages.json.
import fs from 'node:fs';
const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8'));
const c = (p, t) => p.blocks.filter((b) => b.type === t).length;
const words = (p) => p.blocks.map((b) => [b.text, ...(b.items || []).flatMap((i) => [i.text, ...(i.desc || [])])].join(' ')).join(' ').split(/\s+/).filter(Boolean).length;
const rows = pages.map((p) => `| ${p.id} | ${p.title} | \`${p.route}\` | ${p.template} | ${p.parent ? `\`${p.parent}\`` : '—'} | ${p.pdfPages.join(', ')} | ${c(p, 'h2')} | ${c(p, 'h3')} | ${c(p, 'button')} | ${c(p, 'component')} | ${words(p)} |`);
const comps = pages.flatMap((p) => p.blocks.filter((b) => b.type === 'component').map((b) => `- **${p.id} ${p.title}**: ${b.text.replace(/\n/g, ' ')}`));
const tpl = pages.reduce((a, p) => ((a[p.template] = (a[p.template] || 0) + 1), a), {});
const md = `# CONTENT-INVENTORY — 100 pagine web

Fonte: \`materials/One-Team-Testi-del-sito-unificati.pdf\` (145 pagine editoriali). Generato da \`tools/inventory.mjs\`
dopo \`tools/extract-pdf.mjs\` → \`tools/parse-content.mjs\` → \`tools/build-links.mjs\`.

## Regole di estrazione
- Rimossi: intestazione "ONE TEAM / TESTI PER IL SITO", piè di pagina "LU3G · NOVEMBRE 2026 n", indice editoriale (pagine 1-6).
- Le diciture (h1), (h2), (h3), (bottone), (componente) diventano tipi di blocco e non compaiono come testo.
- I testi non sono stati riscritti né sintetizzati. Le righe a capo tipografiche sono ricomposte; gli a capo brevi
  (indirizzi, elenchi di campi) sono conservati.
- **H1 e title tag**: nel PDF ogni H1 termina con "| One Team" (es. "System Integrator e Digitalizzazione Aziendale | One Team").
  La stringa completa è usata come \`<title>\`; l'H1 visibile usa la parte prima di " | ". Decisione reversibile, da confermare con LU3G.
- I blocchi (componente) sono indicazioni progettuali: vengono realizzati come componenti, non stampati.

## Riepilogo
- Pagine: ${pages.length} · H1: ${pages.reduce((n, p) => n + c(p, 'h1'), 0)} · H2: ${pages.reduce((n, p) => n + c(p, 'h2'), 0)} · H3: ${pages.reduce((n, p) => n + c(p, 'h3'), 0)} · Bottoni: ${pages.reduce((n, p) => n + c(p, 'button'), 0)} · Componenti: ${pages.reduce((n, p) => n + c(p, 'component'), 0)}
- Template: ${Object.entries(tpl).map(([k, v]) => `${k} ${v}`).join(' · ')}

## Inventario
| ID | Titolo (indice PDF) | Route | Template | Genitore | Pag. PDF | H2 | H3 | Bottoni | Comp. | Parole |
|---|---|---|---|---|---|---|---|---|---|---|
${rows.join('\n')}

## Indicazioni (componente) presenti nel PDF
${comps.join('\n')}

## Collegamenti
Ogni bottone ha una destinazione risolta in \`INTERNAL-LINKING.json\` (regole in \`tools/build-links.mjs\`).
Collegamenti da verificare con One Team: schede CORDIS dei progetti europei (URL), documenti Modello 231 / Codice Etico /
canale di segnalazione, prodotti di terze parti senza pagina dedicata (portano alla sezione della pagina tecnologia).
`;
fs.writeFileSync('CONTENT-INVENTORY.md', md);
console.log('CONTENT-INVENTORY.md', rows.length, 'righe');
```

<a id="f76"></a>
### 76. `tools/megamenu.mjs`

33 righe

```js
// Apre il mega menu di una reference e lo fotografa. node tools/megamenu.mjs slug url "Label1|Label2" [suffix=menu] [mobile=0]
import { chromium } from 'playwright-core';
const [, , slug, url, labels, suffix = 'menu', mobile = '0'] = process.argv;
const re = new RegExp('^\\s*(' + labels + ')\\s*$', 'i');
const b = await chromium.launch({ channel: 'chrome' });
const isM = mobile === '1';
const ctx = await b.newContext(isM ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' } : { viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', locale: 'en-US' });
const p = await ctx.newPage();
try { await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); } catch (e) { console.log('goto', e.message.split('\n')[0]); }
try { await p.waitForLoadState('networkidle', { timeout: 10000 }); } catch {}
await p.waitForTimeout(3000);
for (const r of [/required only/i, /reject all/i, /rifiuta/i, /decline/i, /only necessary/i, /reject/i]) { try { const x = p.getByRole('button', { name: r }).first(); if (await x.isVisible({ timeout: 300 })) { await x.click({ timeout: 1500 }); await p.waitForTimeout(600); break; } } catch {} }
await p.addStyleTag({ content: '#onetrust-consent-sdk,#truste-consent-track,#consent_blackbar,.truste_overlay,.truste_box_overlay,#CybotCookiebotDialog,[class*=cookie-banner i],[class*=CookieConsent i],[aria-label*=cookie i][role=dialog],#usercentrics-root,[class*=geolocation i]{display:none!important}' }).catch(() => {});

if (process.env.CLOSE) { for (const r of [/^(stay|rimani|resta|annulla|cancel)/i, /^(close|chiudi)$/i]) { try { const x = p.getByRole('button', { name: r }).first(); if (await x.isVisible({ timeout: 500 })) { await x.click({ timeout: 1500, force: true }); await p.waitForTimeout(800); } } catch {} } }
let el = null;
for (const loc of [p.getByRole('button', { name: re }), p.getByRole('menuitem', { name: re }), p.getByRole('link', { name: re }), p.getByText(re)]) {
  const n = await loc.count().catch(() => 0);
  for (let i = 0; i < n && !el; i++) { const c = loc.nth(i); const bb = await c.boundingBox().catch(() => null); if (bb && bb.y < 200 && await c.isVisible().catch(() => false)) el = c; }
  if (el) break;
}
if (!el) { console.log(slug, 'label not found'); await p.screenshot({ path: `research/screenshots/${slug}-${suffix}-notfound.png` }); await b.close(); process.exit(0); }
if (!isM) { await el.hover({ force: true, timeout: 5000 }).catch(e => console.log("hover", e.message.split("\n")[0])); await p.waitForTimeout(1200); }
const exp = await el.getAttribute('aria-expanded').catch(() => null);
if (isM || exp === 'false' || process.env.CLICK) { await el.click({ timeout: 3000, force: true }).catch(e => console.log('click', e.message.split('\n')[0])); await p.waitForTimeout(1400); }
if (process.env.SUB) { // apre una sottovoce (pattern a due pannelli)
  const s = p.getByText(new RegExp('^\\s*(' + process.env.SUB + ')\\s*$', 'i')).first();
  try { if (isM) await s.click({ timeout: 2000 }); else await s.hover({ timeout: 2000 }); await p.waitForTimeout(1200); } catch (e) { console.log('sub', e.message.split('\n')[0]); }
}
await p.screenshot({ path: `research/screenshots/${slug}-${suffix}.png` });
console.log('ok', slug, suffix, 'expanded=', await el.getAttribute('aria-expanded').catch(() => null));
await b.close();
```

<a id="f77"></a>
### 77. `tools/package-lock.json`

2651 righe

```json
{
  "name": "tools",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "tools",
      "version": "1.0.0",
      "license": "ISC",
      "dependencies": {
        "fontkit": "^3.0.0",
        "lighthouse": "^13.6.0",
        "pdfjs-dist": "^4.10.38",
        "pngjs": "^7.0.0",
        "sharp": "^0.33.5"
      }
    },
    "node_modules/@emnapi/runtime": {
      "version": "1.11.3",
      "resolved": "https://registry.npmjs.org/@emnapi/runtime/-/runtime-1.11.3.tgz",
      "integrity": "sha512-Xz4Tpyki7XyrpbUK1jR1AhdAdaXyhhY4lZ3neLodmhpuWfy2PAQN5B46sAiU4liOXGLkHypn/qU+jvfWSCYYLA==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@formatjs/ecma402-abstract": {
      "version": "2.3.6",
      "resolved": "https://registry.npmjs.org/@formatjs/ecma402-abstract/-/ecma402-abstract-2.3.6.tgz",
      "integrity": "sha512-HJnTFeRM2kVFVr5gr5kH1XP6K0JcJtE7Lzvtr3FS/so5f1kpsqqqxy5JF+FRaO6H2qmcMfAUIox7AJteieRtVw==",
      "license": "MIT",
      "dependencies": {
        "@formatjs/fast-memoize": "2.2.7",
        "@formatjs/intl-localematcher": "0.6.2",
        "decimal.js": "^10.4.3",
        "tslib": "^2.8.0"
      }
    },
    "node_modules/@formatjs/fast-memoize": {
      "version": "2.2.7",
      "resolved": "https://registry.npmjs.org/@formatjs/fast-memoize/-/fast-memoize-2.2.7.tgz",
      "integrity": "sha512-Yabmi9nSvyOMrlSeGGWDiH7rf3a7sIwplbvo/dlz9WCIjzIQAfy1RMf4S0X3yG724n5Ghu2GmEl5NJIV6O9sZQ==",
      "license": "MIT",
      "dependencies": {
        "tslib": "^2.8.0"
      }
    },
    "node_modules/@formatjs/icu-messageformat-parser": {
      "version": "2.11.4",
      "resolved": "https://registry.npmjs.org/@formatjs/icu-messageformat-parser/-/icu-messageformat-parser-2.11.4.tgz",
      "integrity": "sha512-7kR78cRrPNB4fjGFZg3Rmj5aah8rQj9KPzuLsmcSn4ipLXQvC04keycTI1F7kJYDwIXtT2+7IDEto842CfZBtw==",
      "license": "MIT",
      "dependencies": {
        "@formatjs/ecma402-abstract": "2.3.6",
        "@formatjs/icu-skeleton-parser": "1.8.16",
        "tslib": "^2.8.0"
      }
    },
    "node_modules/@formatjs/icu-skeleton-parser": {
      "version": "1.8.16",
      "resolved": "https://registry.npmjs.org/@formatjs/icu-skeleton-parser/-/icu-skeleton-parser-1.8.16.tgz",
      "integrity": "sha512-H13E9Xl+PxBd8D5/6TVUluSpxGNvFSlN/b3coUp0e0JpuWXXnQDiavIpY3NnvSp4xhEMoXyyBvVfdFX8jglOHQ==",
      "license": "MIT",
      "dependencies": {
        "@formatjs/ecma402-abstract": "2.3.6",
        "tslib": "^2.8.0"
      }
    },
    "node_modules/@formatjs/intl-localematcher": {
      "version": "0.6.2",
      "resolved": "https://registry.npmjs.org/@formatjs/intl-localematcher/-/intl-localematcher-0.6.2.tgz",
      "integrity": "sha512-XOMO2Hupl0wdd172Y06h6kLpBz6Dv+J4okPLl4LPtzbr8f66WbIoy4ev98EBuZ6ZK4h5ydTN6XneT4QVpD7cdA==",
      "license": "MIT",
      "dependencies": {
        "tslib": "^2.8.0"
      }
    },
    "node_modules/@img/sharp-darwin-arm64": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-arm64/-/sharp-darwin-arm64-0.33.5.tgz",
      "integrity": "sha512-UT4p+iz/2H4twwAoLCqfA9UH5pI6DggwKEGuaPy7nCVQ8ZsiY5PIcrRvD1DzuY3qYL07NtIQcWnBSY/heikIFQ==",
      "cpu": [
        "arm64"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-arm64": "1.0.4"
      }
    },
    "node_modules/@img/sharp-darwin-x64": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-x64/-/sharp-darwin-x64-0.33.5.tgz",
      "integrity": "sha512-fyHac4jIc1ANYGRDxtiqelIbdWkIuQaI84Mv45KvGRRxSAa7o7d1ZKAOBaYbnepLC1WqxfpimdeWfvqqSGwR2Q==",
      "cpu": [
        "x64"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-x64": "1.0.4"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-arm64": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-arm64/-/sharp-libvips-darwin-arm64-1.0.4.tgz",
      "integrity": "sha512-XblONe153h0O2zuFfTAbQYAX2JhYmDHeWikp1LM9Hul9gVPjFY427k6dFEcOL72O01QxQsWi761svJ/ev9xEDg==",
      "cpu": [
        "arm64"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-x64": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-x64/-/sharp-libvips-darwin-x64-1.0.4.tgz",
      "integrity": "sha512-xnGR8YuZYfJGmWPvmlunFaWJsb9T/AO2ykoP3Fz/0X5XV2aoYBPkX6xqCQvUTKKiLddarLaxpzNe+b1hjeWHAQ==",
      "cpu": [
        "x64"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm/-/sharp-libvips-linux-arm-1.0.5.tgz",
      "integrity": "sha512-gvcC4ACAOPRNATg/ov8/MnbxFDJqf/pDePbBnuBDcjsI8PssmjoKMAz4LtLaVi+OnSb5FK/yIOamqDwGmXW32g==",
      "cpu": [
        "arm"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm64": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm64/-/sharp-libvips-linux-arm64-1.0.4.tgz",
      "integrity": "sha512-9B+taZ8DlyyqzZQnoeIvDVR/2F4EbMepXMc/NdVbkzsJbzkUjhXv/70GQJ7tdLA4YJgNP25zukcxpX2/SueNrA==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-s390x": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-s390x/-/sharp-libvips-linux-s390x-1.0.4.tgz",
      "integrity": "sha512-u7Wz6ntiSSgGSGcjZ55im6uvTrOxSIS8/dgoVMoiGE9I6JAfU50yH5BoDlYA1tcuGS7g/QNtetJnxA6QEsCVTA==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-x64": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-x64/-/sharp-libvips-linux-x64-1.0.4.tgz",
      "integrity": "sha512-MmWmQ3iPFZr0Iev+BAgVMb3ZyC4KeFc3jFxnNbEPas60e1cIfevbtuyf9nDGIzOaW9PdnDciJm+wFFaTlj5xYw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-arm64": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-arm64/-/sharp-libvips-linuxmusl-arm64-1.0.4.tgz",
      "integrity": "sha512-9Ti+BbTYDcsbp4wfYib8Ctm1ilkugkA/uscUn6UXK1ldpC1JjiXbLfFZtRlBhjPZ5o1NCLiDbg8fhUPKStHoTA==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-x64": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-x64/-/sharp-libvips-linuxmusl-x64-1.0.4.tgz",
      "integrity": "sha512-viYN1KX9m+/hGkJtvYYp+CCLgnJXwiQB39damAO7WMdKWlIhmYTfHjwSbQeUK/20vY154mwezd9HflVFM1wVSw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-linux-arm": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm/-/sharp-linux-arm-0.33.5.tgz",
      "integrity": "sha512-JTS1eldqZbJxjvKaAkxhZmBqPRGmxgu+qFKSInv8moZ2AmT5Yib3EQ1c6gp493HvrvV8QgdOXdyaIBrhvFhBMQ==",
      "cpu": [
        "arm"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm": "1.0.5"
      }
    },
    "node_modules/@img/sharp-linux-arm64": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm64/-/sharp-linux-arm64-0.33.5.tgz",
      "integrity": "sha512-JMVv+AMRyGOHtO1RFBiJy/MBsgz0x4AWrT6QoEVVTyh1E39TrCUpTRI7mx9VksGX4awWASxqCYLCV4wBZHAYxA==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm64": "1.0.4"
      }
    },
    "node_modules/@img/sharp-linux-s390x": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-s390x/-/sharp-linux-s390x-0.33.5.tgz",
      "integrity": "sha512-y/5PCd+mP4CA/sPDKl2961b+C9d+vPAveS33s6Z3zfASk2j5upL6fXVPZi7ztePZ5CuH+1kW8JtvxgbuXHRa4Q==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-s390x": "1.0.4"
      }
    },
    "node_modules/@img/sharp-linux-x64": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-x64/-/sharp-linux-x64-0.33.5.tgz",
      "integrity": "sha512-opC+Ok5pRNAzuvq1AG0ar+1owsu842/Ab+4qvU879ippJBHvyY5n2mxF1izXqkPYlGuP/M556uh53jRLJmzTWA==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-x64": "1.0.4"
      }
    },
    "node_modules/@img/sharp-linuxmusl-arm64": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-arm64/-/sharp-linuxmusl-arm64-0.33.5.tgz",
      "integrity": "sha512-XrHMZwGQGvJg2V/oRSUfSAfjfPxO+4DkiRh6p2AFjLQztWUuY/o8Mq0eMQVIY7HJ1CDQUJlxGGZRw1a5bqmd1g==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-arm64": "1.0.4"
      }
    },
    "node_modules/@img/sharp-linuxmusl-x64": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-x64/-/sharp-linuxmusl-x64-0.33.5.tgz",
      "integrity": "sha512-WT+d/cgqKkkKySYmqoZ8y3pxx7lx9vVejxW/W4DOFMYVSkErR+w7mf2u8m/y4+xHe7yY9DAXQMWQhpnMuFfScw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-x64": "1.0.4"
      }
    },
    "node_modules/@img/sharp-wasm32": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-wasm32/-/sharp-wasm32-0.33.5.tgz",
      "integrity": "sha512-ykUW4LVGaMcU9lu9thv85CbRMAwfeadCJHRsg2GmeRa/cJxsVY9Rbd57JcMxBkKHag5U/x7TSBpScF4U8ElVzg==",
      "cpu": [
        "wasm32"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later AND MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/runtime": "^1.2.0"
      },
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-ia32": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-ia32/-/sharp-win32-ia32-0.33.5.tgz",
      "integrity": "sha512-T36PblLaTwuVJ/zw/LaH0PdZkRz5rd3SmMHX8GSmR7vtNSP5Z6bQkExdSK7xGWyxLw4sUknBuugTelgw2faBbQ==",
      "cpu": [
        "ia32"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-x64": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-x64/-/sharp-win32-x64-0.33.5.tgz",
      "integrity": "sha512-MpY/o8/8kj+EcnxwvrP4aTJSWw/aZ7JIGR4aBeZkZw5B7/Jn+tY9/VNwtcoGmdT7GfggGIU4kygOMSbYnOrAbg==",
      "cpu": [
        "x64"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@isaacs/nonrecursive-glob-match": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@isaacs/nonrecursive-glob-match/-/nonrecursive-glob-match-1.1.0.tgz",
      "integrity": "sha512-GPm/Dbvk5RLmhRnxXIa7nTpK0xtl4E0wj0MslsuNiJ1FIROU+2+9lgUC/dgF7Ey4QCWhfEsgxilMRMCdHPfDfw==",
      "license": "BlueOak-1.0.0"
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "license": "MIT"
    },
    "node_modules/@napi-rs/canvas": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas/-/canvas-0.1.100.tgz",
      "integrity": "sha512-xglYA6q3XO5P3BNJYxVZ1IV7DLVjp1Py6nwag88YntrS+3vKHyYcMqXVS4ZztJmwz2uGvz1FWhI/4LgbR5uQDA==",
      "license": "MIT",
      "optional": true,
      "workspaces": [
        "e2e/*"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      },
      "optionalDependencies": {
        "@napi-rs/canvas-android-arm64": "0.1.100",
        "@napi-rs/canvas-darwin-arm64": "0.1.100",
        "@napi-rs/canvas-darwin-x64": "0.1.100",
        "@napi-rs/canvas-linux-arm-gnueabihf": "0.1.100",
        "@napi-rs/canvas-linux-arm64-gnu": "0.1.100",
        "@napi-rs/canvas-linux-arm64-musl": "0.1.100",
        "@napi-rs/canvas-linux-riscv64-gnu": "0.1.100",
        "@napi-rs/canvas-linux-x64-gnu": "0.1.100",
        "@napi-rs/canvas-linux-x64-musl": "0.1.100",
        "@napi-rs/canvas-win32-arm64-msvc": "0.1.100",
        "@napi-rs/canvas-win32-x64-msvc": "0.1.100"
      }
    },
    "node_modules/@napi-rs/canvas-android-arm64": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-android-arm64/-/canvas-android-arm64-0.1.100.tgz",
      "integrity": "sha512-hjhCKhntPv9+t4ckHymdx0phYNcVW+GKQR6Lzw2zE+pOVjOplSmtx9nNNknTjbEDLcuLZqA1y8ufKg1XfgftzQ==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-darwin-arm64": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-darwin-arm64/-/canvas-darwin-arm64-0.1.100.tgz",
      "integrity": "sha512-2PcswRaC7Ly645DGt88///zuFDhJxJYdKAs1uU3mfk1atYkXufgcgLfBpk6Tm12nCQBaNt1wpybuPZ4qOhTo8A==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-darwin-x64": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-darwin-x64/-/canvas-darwin-x64-0.1.100.tgz",
      "integrity": "sha512-ePNZtj7pNIva/siZMg+HmbeozkIjqUIYdoymH8HaA3qK7LfzFN4WMBM8G6HQ9ZC+H3+Dnn5pqtiXpgLykaPOhw==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-linux-arm-gnueabihf": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-arm-gnueabihf/-/canvas-linux-arm-gnueabihf-0.1.100.tgz",
      "integrity": "sha512-d5cDB48oWFGU8/XPhUOFAlySgb/VAu7D+s8fi55K1Pcfg8aPplHWqMgibhVLU8ky7Pyg/fuiVLz4Nf3JrSTuUA==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-linux-arm64-gnu": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-arm64-gnu/-/canvas-linux-arm64-gnu-0.1.100.tgz",
      "integrity": "sha512-rDxgxRu69RvDlX/bh9o22DxLsGr8EqsNgotL9+RwQE1S0b0cqeatqsw6aW45mukm0B42DIAaAacKaYQ8cqS1nw==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-linux-arm64-musl": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-arm64-musl/-/canvas-linux-arm64-musl-0.1.100.tgz",
      "integrity": "sha512-K3mDW66N+xT2/V439u1alFANiBUjdEx2gLiNYnCmUsva5jZMxWTjafBYwTzYK+EMFMHrUoabuU+T1BIP5CgbYQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-linux-riscv64-gnu": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-riscv64-gnu/-/canvas-linux-riscv64-gnu-0.1.100.tgz",
      "integrity": "sha512-mooqUBTIsccZpnoQC4NgrC1v6C1vof39etLNMnBwCY+p0gajWJvAHLGQ6g/gGyS5YrpDW+GefSN4+Cvcr08UWw==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-linux-x64-gnu": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-x64-gnu/-/canvas-linux-x64-gnu-0.1.100.tgz",
      "integrity": "sha512-1eCvkDCazm7FFhsT7DfGOdSaHgZVK3bt/dSBl5EWHOWmnz+I7j8tPseJqqD81NF+MH21jKUK4wQSDjN0mdhnTg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-linux-x64-musl": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-linux-x64-musl/-/canvas-linux-x64-musl-0.1.100.tgz",
      "integrity": "sha512-20arT6lnI19S68qNlii73TSEDbECNgzMz2EpldC1V3mZFuRkeujXkcebRk0LRJe9SEUAooYiLokfMViY8IX7yA==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-win32-arm64-msvc": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-win32-arm64-msvc/-/canvas-win32-arm64-msvc-0.1.100.tgz",
      "integrity": "sha512-DZFFT1wIAg37LJw37yhMRFfjATd3vTQzjZ1Yki8u2vhO6Hi5VE6BVaGQ1aaDu7xb4iMErz+9EOwjpS7xcxFeBw==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@napi-rs/canvas-win32-x64-msvc": {
      "version": "0.1.100",
      "resolved": "https://registry.npmjs.org/@napi-rs/canvas-win32-x64-msvc/-/canvas-win32-x64-msvc-0.1.100.tgz",
      "integrity": "sha512-MyT1j3mHC2+Lu4pBi9mKyMJhtP6U7k7EldY7sj/uS5gJA65gTXt8MefJQXLJo5d/vZbuWmfxzkEUNc/urV3pHA==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@opentelemetry/api": {
      "version": "1.10.0",
      "resolved": "https://registry.npmjs.org/@opentelemetry/api/-/api-1.10.0.tgz",
      "integrity": "sha512-lMkyes8iHrG+mk6WH7X70MdCLI2RS0FwNBY1PyQ8UemaijE2m5mv5A0Niy3HtbYTFrgkUEQjFMXmSAk2hQDuPQ==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8.0.0"
      }
    },
    "node_modules/@oxc-parser/binding-android-arm-eabi": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-android-arm-eabi/-/binding-android-arm-eabi-0.152.0.tgz",
      "integrity": "sha512-393VtirINkae4XHBTkq/yQxhOwEr4V+r0et37P2fp+sYZSdYgZTRDPo5Um8vBh0QjMZ+RmaMy4PP0qwr4cTMwA==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-android-arm64": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-android-arm64/-/binding-android-arm64-0.152.0.tgz",
      "integrity": "sha512-iYFcExATJNZ0rZj0o02THbD1Nc9jAW0nVgIQPee6ejbSASpbZXlIMw8jxtpzaG14JQTWwGSZ6U5dEtRJXE6V3Q==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-darwin-arm64": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-darwin-arm64/-/binding-darwin-arm64-0.152.0.tgz",
      "integrity": "sha512-fnU+DfUzi5/rFy0LzmipYRz06PAUUkOS8kCJQ3Eg6oqlunC1XZXoffFqxmdL51RmcbYtUG3P8DVG1U5fckoa2A==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-darwin-x64": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-darwin-x64/-/binding-darwin-x64-0.152.0.tgz",
      "integrity": "sha512-Y3U2okryWTs7hDld6UhjJwLNf8/do+x4g4C+1U5SiGwrTLwbO83WJYJA8+l9iFSilWBgnfpd/+U76tfeNxUHzA==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-freebsd-x64": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-freebsd-x64/-/binding-freebsd-x64-0.152.0.tgz",
      "integrity": "sha512-XkhkRrrPffEw+ZLv/d/5pEni0buxinm/E/N6fLbJCunD1DBbeCTtVP23ESV+4CWCWdSz397asks1ViGslpmWiQ==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-arm-gnueabihf": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-arm-gnueabihf/-/binding-linux-arm-gnueabihf-0.152.0.tgz",
      "integrity": "sha512-MLzsRRbdfmdzo6JEhbC1yKU9ItfvM8tEf18HM32jCiNYZEz6J3bRBRl3cTkKR0vBdrk9ZVlcARXtwHccs+epDA==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-arm-musleabihf": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-arm-musleabihf/-/binding-linux-arm-musleabihf-0.152.0.tgz",
      "integrity": "sha512-HHerTEJz7Iy10Ji6BGsk4gqG6PU0UzFuBu91jIEOX89FnrI5ECWSEr7BLpkYQhp7U0QFtMnBhNfQKI0hYZK78w==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-arm64-gnu": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-arm64-gnu/-/binding-linux-arm64-gnu-0.152.0.tgz",
      "integrity": "sha512-9Bb8GyzZ2uSLzRDZ27usaKokr07mxiBe2dDF5b6bd2janmaJTT1gL51UfP7AU30yFiXrJvcRyFKREAgKwZYs0w==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-arm64-musl": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-arm64-musl/-/binding-linux-arm64-musl-0.152.0.tgz",
      "integrity": "sha512-om7iDMUroI74A/lfRRWY9/Ev3VWrVsrUZ4tyvyh8raBey/sdcfyAD7tYWc+iykAiotnmftyKTpUKFr1QnaBrAQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-ppc64-gnu": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-ppc64-gnu/-/binding-linux-ppc64-gnu-0.152.0.tgz",
      "integrity": "sha512-Lf1OL2lMTqwDMFC6jnRb30B+WYHKV0XT+bPHcFM6xHtNVwxpobiTzUIvKH6a0LWpvfwyru8Yu6zCGHqqFHH+gg==",
      "cpu": [
        "ppc64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-riscv64-gnu": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-riscv64-gnu/-/binding-linux-riscv64-gnu-0.152.0.tgz",
      "integrity": "sha512-BYWSMQK+YJ9ZILStPcmmiSVq8KEG9Qdq/c4BHPC3rUEq/fEDCVjUIwdj5ZzjgZ9P9is9PKu0tcAXzq1ZXg4urQ==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-riscv64-musl": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-riscv64-musl/-/binding-linux-riscv64-musl-0.152.0.tgz",
      "integrity": "sha512-d2LqHNNNqdH185sRK5dPKWZu201JrNu9/CRFuVEuT+ht7n/QaVblEMWT9MALQPrDWYvhG10P+NSKJFquDWZ09w==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-s390x-gnu": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-s390x-gnu/-/binding-linux-s390x-gnu-0.152.0.tgz",
      "integrity": "sha512-8gBeHt5rA/8+pKhHl+zLggfa3L/V/L2at96p7ty6pBE7id6lFO19nFUc15u2PcjC4OYeYK465MKy1fhhbpFIGw==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-x64-gnu": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-x64-gnu/-/binding-linux-x64-gnu-0.152.0.tgz",
      "integrity": "sha512-ltgrSF6L+yPTVsIdaAyqKq3zTqzj/1VlNbxWZuxAe8flR3sWdyNsKvdXukoO8/ucJbLickhmieRBge+o/e8Ugw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-linux-x64-musl": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-linux-x64-musl/-/binding-linux-x64-musl-0.152.0.tgz",
      "integrity": "sha512-LcMp6BvrBnewSfdkLHoSqidhoAq4syKOTBV5TYHWd+2VnGkfD/nPRRVIzTBt/Lkbt7pfOFDGtkiTntFS0p6sQQ==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-openharmony-arm64": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-openharmony-arm64/-/binding-openharmony-arm64-0.152.0.tgz",
      "integrity": "sha512-jbhoMCslVxzRCRNQ8TSHxjYdSKRvk8O6ciLVDkahJvmyHDzBqba/bMQHM6ULKj/rgHNNbSzlIiakdx8SEfkJzA==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-win32-arm64-msvc": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-win32-arm64-msvc/-/binding-win32-arm64-msvc-0.152.0.tgz",
      "integrity": "sha512-JZYVlhv36mr/nertnRB7vchJECOBb1Lz6lltalILsB+o9M/is+H6BEDRLQKdqA4JKs6NjJszo46+iM5sfwj6jQ==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-win32-ia32-msvc": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-win32-ia32-msvc/-/binding-win32-ia32-msvc-0.152.0.tgz",
      "integrity": "sha512-1X9oganvVsunRH0lH10UU05N+H9atpX6WsOybByUjwnfcd3h/0tYwvuv16XuHglrIUOnxV2TodbLVEwwafd64g==",
      "cpu": [
        "ia32"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-parser/binding-win32-x64-msvc": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-parser/binding-win32-x64-msvc/-/binding-win32-x64-msvc-0.152.0.tgz",
      "integrity": "sha512-sw0M80/dn9rcpu+Rqqph/C+MjvDDce6MlXmFjsNQtPEymha0eJy3ml6+foSUTqFfpDIDyHZZ4eoJ43IoMe8bJw==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@oxc-project/types": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/@oxc-project/types/-/types-0.152.0.tgz",
      "integrity": "sha512-oM/5rLBm2tPkg0iBgkH/FOeR3PCDpY19GTgAZjMFM8h9WI9VW7cLgzp6nwtarYKmovavIQZ+Fe/RKX/8C8O/Rw==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      }
    },
    "node_modules/@paulirish/trace_engine": {
      "version": "0.0.67",
      "resolved": "https://registry.npmjs.org/@paulirish/trace_engine/-/trace_engine-0.0.67.tgz",
      "integrity": "sha512-AWZSKQDwbWKIO//xGvM8isSyDgEDZWDq12SbMQMxl6eE9ZgWaoc9n/2d7REjwcRANyA1Zjo1rVfJiSRFFGKUww==",
      "license": "BSD-3-Clause",
      "dependencies": {
        "third-party-web": "*"
      }
    },
    "node_modules/@puppeteer/browsers": {
      "version": "3.3.0",
      "resolved": "https://registry.npmjs.org/@puppeteer/browsers/-/browsers-3.3.0.tgz",
      "integrity": "sha512-ZiOVHQ5KmsinwZJMwRc/a3xsGHbi9dRuAyf2gq4i9J5vRaI4r7SSIaJUniF1JVClG+qNoVdtBBWfL08N9Oib6g==",
      "license": "Apache-2.0",
      "dependencies": {
        "modern-tar": "^0.8.6",
        "yargs": "^18.0.0"
      },
      "bin": {
        "browsers": "lib/main-cli.js"
      },
      "engines": {
        "node": ">=22.12.0"
      },
      "peerDependencies": {
        "proxy-agent": ">=8.0.1",
        "yauzl": "^2.10.0 || ^3.4.0"
      },
      "peerDependenciesMeta": {
        "proxy-agent": {
          "optional": true
        },
        "yauzl": {
          "optional": true
        }
      }
    },
    "node_modules/@sentry/bundler-plugins": {
      "version": "11.19.0",
      "resolved": "https://registry.npmjs.org/@sentry/bundler-plugins/-/bundler-plugins-11.19.0.tgz",
      "integrity": "sha512-3LV4rMfNEnlN7Cl+psHunf00xE78oml7x+IjyjFmGAuCAQlC2L8DUyzcV2k63oxAv/0M36RTNaSCN8R76DWhJw==",
      "license": "MIT",
      "dependencies": {
        "@sentry/core": "11.19.0",
        "dotenv": "^17.4.2",
        "glob": "^14.0.3",
        "magic-string": "~0.30.8 || ^1.0.0",
        "oxc-parser": "^0.152.0",
        "sentry": "^0.50.0"
      },
      "engines": {
        "node": ">=20.19.0 <22.0.0 || >=22.12.0 <23.0.0 || >=23.2.0"
      },
      "peerDependencies": {
        "rollup": ">=3.2.0",
        "webpack": ">=5.1.0"
      },
      "peerDependenciesMeta": {
        "rollup": {
          "optional": true
        },
        "webpack": {
          "optional": true
        }
      }
    },
    "node_modules/@sentry/conventions": {
      "version": "0.36.0",
      "resolved": "https://registry.npmjs.org/@sentry/conventions/-/conventions-0.36.0.tgz",
      "integrity": "sha512-FedIjtJSiTZa3VARAds2ok7Q9Xt2LjrZJ1SeaxMvGhRgMw4V+eOaECGa/JbJWe30tw6yehE1W7T4HmgK5XJRTQ==",
      "license": "MIT",
      "engines": {
        "node": ">=14"
      }
    },
    "node_modules/@sentry/core": {
      "version": "11.19.0",
      "resolved": "https://registry.npmjs.org/@sentry/core/-/core-11.19.0.tgz",
      "integrity": "sha512-5akJ7KtDY4FCcE1Wi7yMG+FZRZtb89ghEPUb/5ZKrwtt6w5Fki2PDzOBKPj9p9g9KK0EIX3vjTBNQcNPsAFBHA==",
      "license": "MIT",
      "dependencies": {
        "@sentry/conventions": "^0.36.0"
      },
      "engines": {
        "node": ">=20.19.0 <22.0.0 || >=22.12.0 <23.0.0 || >=23.2.0"
      }
    },
    "node_modules/@sentry/node": {
      "version": "11.19.0",
      "resolved": "https://registry.npmjs.org/@sentry/node/-/node-11.19.0.tgz",
      "integrity": "sha512-9iulG8K9B1BNeXUC3R45T+zBy4dUxutADfH6h72Kdk9pFAh3cnMSlfLgeMk6oH7AS0bUtoE6pRwzFC9Oe5j7tw==",
      "license": "MIT",
      "dependencies": {
        "@opentelemetry/api": "^1.9.1",
        "@sentry/bundler-plugins": "11.19.0",
        "@sentry/conventions": "^0.36.0",
        "@sentry/core": "11.19.0",
        "@sentry/opentelemetry": "11.19.0",
        "@sentry/server-runtime-injection": "11.19.0",
        "@sentry/server-utils": "11.19.0"
      },
      "engines": {
        "node": ">=20.19.0 <22.0.0 || >=22.12.0 <23.0.0 || >=23.2.0"
      }
    },
    "node_modules/@sentry/opentelemetry": {
      "version": "11.19.0",
      "resolved": "https://registry.npmjs.org/@sentry/opentelemetry/-/opentelemetry-11.19.0.tgz",
      "integrity": "sha512-+NAMAv9/fncRvfkmUKe2YamL4zm++qVBj6KxUsBIzVt+/E7qJ1ksPnzu516rMjl5lwh6I9xtTCR2UxutuPukkg==",
      "license": "MIT",
      "dependencies": {
        "@sentry/conventions": "^0.36.0",
        "@sentry/core": "11.19.0"
      },
      "engines": {
        "node": ">=20.19.0 <22.0.0 || >=22.12.0 <23.0.0 || >=23.2.0"
      },
      "peerDependencies": {
        "@opentelemetry/api": "^1.9.0"
      }
    },
    "node_modules/@sentry/server-runtime-injection": {
      "version": "11.19.0",
      "resolved": "https://registry.npmjs.org/@sentry/server-runtime-injection/-/server-runtime-injection-11.19.0.tgz",
      "integrity": "sha512-pscfOb2cXiJUDJ04A7p64dv3KP9xsXl/fG0qlhGZGqAqGTFlTk+jVzevKv3P/aPfPpgNrQWEm4HLJ4PPN5r4mQ==",
      "license": "MIT",
      "dependencies": {
        "@sentry/core": "11.19.0",
        "@sentry/server-utils": "11.19.0"
      },
      "engines": {
        "node": ">=20.19.0 <22.0.0 || >=22.12.0 <23.0.0 || >=23.2.0"
      }
    },
    "node_modules/@sentry/server-utils": {
      "version": "11.19.0",
      "resolved": "https://registry.npmjs.org/@sentry/server-utils/-/server-utils-11.19.0.tgz",
      "integrity": "sha512-s0kv5B/qVyh8J+uXwiqmvuO65iOnTMuXIeJfYJEvFzOTbE5N27MzgA8VfG25gFA5L9bORVdHQIf/vsm4XBsQYQ==",
      "license": "MIT",
      "dependencies": {
        "@opentelemetry/api": "^1.9.1",
        "@sentry/conventions": "^0.36.0",
        "@sentry/core": "11.19.0"
      },
      "engines": {
        "node": ">=20.19.0 <22.0.0 || >=22.12.0 <23.0.0 || >=23.2.0"
      }
    },
    "node_modules/@types/node": {
      "version": "26.6.11",
      "resolved": "https://registry.npmjs.org/@types/node/-/node-26.6.11.tgz",
      "integrity": "sha512-uUyQ2XLEz+EXh34lmS3GhKrkqn/8FU7KUiKRpk347At2bmnMVWss45yz8b4FG/tUtmV1tV/+TVkITItPROyeeQ==",
      "license": "MIT",
      "dependencies": {
        "undici-types": "~8.9.0"
      }
    },
    "node_modules/ajv": {
      "version": "8.20.0",
      "resolved": "https://registry.npmjs.org/ajv/-/ajv-8.20.0.tgz",
      "integrity": "sha512-Thbli+OlOj+iMPYFBVBfJ3OmCAnaSyNn4M1vz9T6Gka5Jt9ba/HIR56joy65tY6kx/FCF5VXNB819Y7/GUrBGA==",
      "license": "MIT",
      "dependencies": {
        "fast-deep-equal": "^3.1.3",
        "fast-uri": "^3.0.1",
        "json-schema-traverse": "^1.0.0",
        "require-from-string": "^2.0.2"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/epoberezkin"
      }
    },
    "node_modules/ajv-formats": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/ajv-formats/-/ajv-formats-3.0.1.tgz",
      "integrity": "sha512-8iUql50EUR+uUcdRQ3HDqa6EVyo3docL8g5WJ3FNcWmu62IbkGUue/pEyLBW8VGKKucTPgqeks4fIU1DA4yowQ==",
      "license": "MIT",
      "dependencies": {
        "ajv": "^8.0.0"
      },
      "peerDependencies": {
        "ajv": "^8.0.0"
      },
      "peerDependenciesMeta": {
        "ajv": {
          "optional": true
        }
      }
    },
    "node_modules/ansi-colors": {
      "version": "4.1.3",
      "resolved": "https://registry.npmjs.org/ansi-colors/-/ansi-colors-4.1.3.tgz",
      "integrity": "sha512-/6w/C21Pm1A7aZitlI5Ni/2J6FFQN8i1Cvz3kHABAAbw93v/NlvKdVOqz7CCWz/3iv/JplRSEEZ83XION15ovw==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/ansi-regex": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-5.0.1.tgz",
      "integrity": "sha512-quJQXlTSUGL2LH9SUXo8VwsY4soanhgo6LNSm84E1LBcE8s3O0wpdiRzyR9z/ZZJMlMWv37qOOb9pdJlMUEKFQ==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/ansi-styles": {
      "version": "6.2.3",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-6.2.3.tgz",
      "integrity": "sha512-4Dj6M28JB+oAH8kFkTLUo+a2jwOFkuqb3yucU0CANcRRUbxS0cP0nZYCGjcc3BNXwRIsUVmDGgzawme7zvJHvg==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/atomically": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/atomically/-/atomically-2.1.1.tgz",
      "integrity": "sha512-P4w9o2dqARji6P7MHprklbfiArZAWvo07yW7qs3pdljb3BWr12FIB7W+p0zJiuiVsUpRO0iZn1kFFcpPegg0tQ==",
      "license": "MIT",
      "dependencies": {
        "stubborn-fs": "^2.0.0",
        "when-exit": "^2.1.4"
      }
    },
    "node_modules/axe-core": {
      "version": "4.14.0",
      "resolved": "https://registry.npmjs.org/axe-core/-/axe-core-4.14.0.tgz",
      "integrity": "sha512-9WTZxEjsZ7b13TH8JPmbV2z8CHbl80/2hm3XPEG4JgNdQLK81IBRXmSxHfMAOkSqQeRxT/0dwNDz2GOm3zzpcQ==",
      "license": "MPL-2.0",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/balanced-match": {
      "version": "4.0.4",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-4.0.4.tgz",
      "integrity": "sha512-BLrgEcRTwX2o6gGxGOCNyMvGSp35YofuYzw9h1IMTRmKqttAZZVU67bdb9Pr2vUHA8+j3i2tJfjO6C6+4myGTA==",
      "license": "MIT",
      "engines": {
        "node": "18 || 20 || >=22"
      }
    },
    "node_modules/base64-js": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/base64-js/-/base64-js-1.5.1.tgz",
      "integrity": "sha512-AKpaYlHn8t4SVbOHCy+b5+KKgvR4vrsD8vbvrbiQJps7fKDTkjkDry6ji0rUJjC0kzbNePLwzxq8iypo41qeWA==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/brace-expansion": {
      "version": "5.1.0",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-5.1.0.tgz",
      "integrity": "sha512-aa11Dv491GKnYqxaul3aRJ0szew7yMJMfZPnqD44NjGrZXoj62l41OEDDpdpC4eE2P88vBFfLuSyRhpG91NUvg==",
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^4.0.2"
      },
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/brotli": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/brotli/-/brotli-2.1.0.tgz",
      "integrity": "sha512-4KAtOr4Z3jaIQlXy9AeuaVz1vPWTyZ6eiQYu4SsSz6VcUsV6Epz6kA3Vf7eTGTaspaqlnQLBqvkozKP5WyQMZQ==",
      "license": "MIT",
      "dependencies": {
        "base64-js": "^1.5.1"
      }
    },
    "node_modules/bundle-name": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/bundle-name/-/bundle-name-4.1.1.tgz",
      "integrity": "sha512-DdH81/zPLVS11EUgWq3tEu/xn+EzljlMYooDNdzWEnFha3R3NBMpMV1UqYIpjYHV/SgpFKMIX1Oh7o06SjM/oA==",
      "license": "MIT",
      "dependencies": {
        "run-applescript": "^7.0.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/chrome-launcher": {
      "version": "1.2.3",
      "resolved": "https://registry.npmjs.org/chrome-launcher/-/chrome-launcher-1.2.3.tgz",
      "integrity": "sha512-IpQuNUYnpXXq3VBRJInM7zTZDiAp/cu+zy0X74NjyQtFcZIQBbI64i0PYQO25wNwgmgw2cPBYitVmFz53N11Rg==",
      "license": "Apache-2.0",
      "dependencies": {
        "@types/node": "*",
        "escape-string-regexp": "^4.0.0",
        "is-wsl": "^2.2.0",
        "lighthouse-logger": "^2.0.1"
      },
      "bin": {
        "print-chrome-path": "bin/print-chrome-path.cjs"
      },
      "engines": {
        "node": ">=12.13.0"
      }
    },
    "node_modules/chromium-bidi": {
      "version": "157.0.8090-0",
      "resolved": "https://registry.npmjs.org/chromium-bidi/-/chromium-bidi-157.0.8090-0.tgz",
      "integrity": "sha512-KJw7IQgqXwxpJgJlEIPg5mr2ZoqA+jkTRtc5EABI7sUJ3bu3cpI7NuEBoj4Gn1AsF78CaT9So5WQWspK3/wYag==",
      "license": "Apache-2.0",
      "dependencies": {
        "mitt": "^3.0.1",
        "zod": "^4.6.5"
      },
      "engines": {
        "node": ">=20.19.0 <22.0.0 || >=22.12.0"
      },
      "peerDependencies": {
        "devtools-protocol": "*"
      }
    },
    "node_modules/cliui": {
      "version": "9.0.1",
      "resolved": "https://registry.npmjs.org/cliui/-/cliui-9.0.1.tgz",
      "integrity": "sha512-k7ndgKhwoQveBL+/1tqGJYNz097I7WOvwbmmU2AR5+magtbjPWQTS1C5vzGkBC8Ym8UWRzfKUzUUqFLypY4Q+w==",
      "license": "ISC",
      "dependencies": {
        "string-width": "^7.2.0",
        "strip-ansi": "^7.1.0",
        "wrap-ansi": "^9.0.0"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/cliui/node_modules/ansi-regex": {
      "version": "6.6.0",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-6.6.0.tgz",
      "integrity": "sha512-XZ5apbzreCbXSKwPjJstu8R0zOi247w3XYwWxtwBXgpZrCyc1Ka7p9/xY0A9/diMewmHbEKz+FIraWaEWjlN5g==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-regex?sponsor=1"
      }
    },
    "node_modules/cliui/node_modules/string-width": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-7.2.0.tgz",
      "integrity": "sha512-tsaTIkKW9b4N+AEj+SVA+WhJzV7/zMhcSu78mLKWSk7cXMOSHsBKFWUs0fWwq8QyK3MgJBQRX6Gbi4kYbdvGkQ==",
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^10.3.0",
        "get-east-asian-width": "^1.0.0",
        "strip-ansi": "^7.1.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/cliui/node_modules/strip-ansi": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-7.2.0.tgz",
      "integrity": "sha512-yDPMNjp4WyfYBkHnjIRLfca1i6KMyGCtsVgoKe/z1+6vukgaENdgGBZt+ZmKPc4gavvEZ5OgHfHdrazhgNyG7w==",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^6.2.2"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/strip-ansi?sponsor=1"
      }
    },
    "node_modules/color": {
      "version": "4.2.3",
      "resolved": "https://registry.npmjs.org/color/-/color-4.2.3.tgz",
      "integrity": "sha512-1rXeuUUiGGrykh+CeBdu5Ie7OJwinCgQY0bc7GCRxy5xVHy+moaqkpL/jqQq0MtQOeYcrqEz4abc5f0KtU7W4A==",
      "license": "MIT",
      "dependencies": {
        "color-convert": "^2.0.1",
        "color-string": "^1.9.0"
      },
      "engines": {
        "node": ">=12.5.0"
      }
    },
    "node_modules/color-convert": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/color-convert/-/color-convert-2.0.1.tgz",
      "integrity": "sha512-RRECPsj7iu/xb5oKYcsFHSppFNnsj/52OVTRKb4zP5onXwVF3zVmmToNcOfGC+CRDpfK/U584fMg38ZHCaElKQ==",
      "license": "MIT",
      "dependencies": {
        "color-name": "~1.1.4"
      },
      "engines": {
        "node": ">=7.0.0"
      }
    },
    "node_modules/color-name": {
      "version": "1.1.4",
      "resolved": "https://registry.npmjs.org/color-name/-/color-name-1.1.4.tgz",
      "integrity": "sha512-dOy+3AuW3a2wNbZHIuMZpTcgjGuLU/uBL/ubcZF9OXbDo8ff4O8yVp5Bf0efS8uEoYo5q4Fx7dY9OgQGXgAsQA==",
      "license": "MIT"
    },
    "node_modules/color-string": {
      "version": "1.9.1",
      "resolved": "https://registry.npmjs.org/color-string/-/color-string-1.9.1.tgz",
      "integrity": "sha512-shrVawQFojnZv6xM40anx4CkoDP+fZsw/ZerEMsW/pyzsRbElpsL/DBVW7q3ExxwusdNXI3lXpuhEZkzs8p5Eg==",
      "license": "MIT",
      "dependencies": {
        "color-name": "^1.0.0",
        "simple-swizzle": "^0.2.2"
      }
    },
    "node_modules/configstore": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/configstore/-/configstore-8.0.0.tgz",
      "integrity": "sha512-U51WPZg+o6FDFhBCV6yYFEspGMCoHvCgJSGFw9AwsW2u75gYBPoDlYca5XfDs4TdMUu3/y0R6FFdvvgyH31mKQ==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "atomically": "^2.1.0",
        "dot-prop": "^10.1.0",
        "graceful-fs": "^4.2.11",
        "is-safe-filename": "^0.1.0",
        "xdg-basedir": "^5.1.0"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/csp_evaluator": {
      "version": "1.1.8",
      "resolved": "https://registry.npmjs.org/csp_evaluator/-/csp_evaluator-1.1.8.tgz",
      "integrity": "sha512-EwOnfYuNbTytvbMKsLixTrRgnjOa0WZCxGy8A9nnSYAicrdwn+T/epU/yjgymmOxlgKnvH+8wXt+7p/8ak5Feg==",
      "license": "Apache-2.0"
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "resolved": "https://registry.npmjs.org/debug/-/debug-4.4.3.tgz",
      "integrity": "sha512-RGwwWnwQvkVfavKVt22FGLw+xYSdzARwm0ru6DhTVA3umU5hZc28V3kO4stgYryrTlLpuvgI9GiijltAjNbcqA==",
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/decimal.js": {
      "version": "10.6.0",
      "resolved": "https://registry.npmjs.org/decimal.js/-/decimal.js-10.6.0.tgz",
      "integrity": "sha512-YpgQiITW3JXGntzdUmyUR1V812Hn8T1YVXhCu+wO3OpS4eU9l4YdD3qjyiKdV6mvV29zapkMeD390UVEf2lkUg==",
      "license": "MIT"
    },
    "node_modules/default-browser": {
      "version": "5.5.1",
      "resolved": "https://registry.npmjs.org/default-browser/-/default-browser-5.5.1.tgz",
      "integrity": "sha512-m1pAzaJgZ/gssEqlOhJkPJp8Xly7QyW6xcrkUa2KKcDeDSEMP7X8xipU3snUcfisTQx0w1AGae+9UtJSfVnXGw==",
      "license": "MIT",
      "dependencies": {
        "bundle-name": "^4.1.0",
        "default-browser-id": "^5.0.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/default-browser-id": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/default-browser-id/-/default-browser-id-5.0.1.tgz",
      "integrity": "sha512-x1VCxdX4t+8wVfd1so/9w+vQ4vx7lKd2Qp5tDRutErwmR85OgmfX7RlLRMWafRMY7hbEiXIbudNrjOAPa/hL8Q==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/define-lazy-prop": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/define-lazy-prop/-/define-lazy-prop-3.0.0.tgz",
      "integrity": "sha512-N+MeXYoqr3pOgn8xfyRPREN7gHakLYjhsHhWGT3fWAiL4IkAt0iDw14QiiEm2bE30c5XX5q0FtAA3CK5f9/BUg==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/devtools-protocol": {
      "version": "0.0.1727723",
      "resolved": "https://registry.npmjs.org/devtools-protocol/-/devtools-protocol-0.0.1727723.tgz",
      "integrity": "sha512-laxmpDN+zItbpy5klVbHqBsZ38O2rC6VwI9W5daM11Pc3Dj2gruc2wwnHW48CB8wYiWHALDkA6vRg92U2cfdLA==",
      "license": "BSD-3-Clause"
    },
    "node_modules/dfa": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/dfa/-/dfa-2.0.0.tgz",
      "integrity": "sha512-4Z/ig4JY/6CyXaPvkjuJu7q5+6SikugixA/1wf/52A9Z+WOJr8NFKd60pv6KCwsdVdDmCCE3JrGwPFYxNcw8xw==",
      "license": "MIT"
    },
    "node_modules/dot-prop": {
      "version": "10.2.0",
      "resolved": "https://registry.npmjs.org/dot-prop/-/dot-prop-10.2.0.tgz",
      "integrity": "sha512-BTJ9aZYL3vCfZlZOBLy9v8TUqWGQ0pzFnygKwFZt5udj6viBoFIBviKPUoZLDCPn1FoXffv6McQFDenrm5Krfw==",
      "license": "MIT",
      "dependencies": {
        "type-fest": "^5.0.0"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/dotenv": {
      "version": "17.4.2",
      "resolved": "https://registry.npmjs.org/dotenv/-/dotenv-17.4.2.tgz",
      "integrity": "sha512-nI4U3TottKAcAD9LLud4Cb7b2QztQMUEfHbvhTH09bqXTxnSie8WnjPALV/WMCrJZ6UV/qHJ6L03OqO3LcdYZw==",
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://dotenvx.com"
      }
    },
    "node_modules/emoji-regex": {
      "version": "10.6.0",
      "resolved": "https://registry.npmjs.org/emoji-regex/-/emoji-regex-10.6.0.tgz",
      "integrity": "sha512-toUI84YS5YmxW219erniWD0CIVOo46xGKColeNQRgOzDorgBi1v4D71/OFzgD9GO2UGKIv1C3Sp8DAn0+j5w7A==",
      "license": "MIT"
    },
    "node_modules/enquirer": {
      "version": "2.4.1",
      "resolved": "https://registry.npmjs.org/enquirer/-/enquirer-2.4.1.tgz",
      "integrity": "sha512-rRqJg/6gd538VHvR3PSrdRBb/1Vy2YfzHqzvbhGIQpDRKIa4FgV/54b5Q1xYSxOOwKvjXweS26E0Q+nAMwp2pQ==",
      "license": "MIT",
      "dependencies": {
        "ansi-colors": "^4.1.1",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8.6"
      }
    },
    "node_modules/escalade": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz",
      "integrity": "sha512-WUj2qlxaQtO4g6Pq5c29GTcWGDyd8itL8zTlipgECz3JesAiiOKotd8JU6otB3PACgG6xkJUyVhboMS+bje/jA==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/escape-string-regexp": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/escape-string-regexp/-/escape-string-regexp-4.0.0.tgz",
      "integrity": "sha512-TtpcNJ3XAzx3Gq8sWRzJaVajRs0uVxA2YAkdb1jm2YkPz4G6egUFAyA3n5vtEIZefPk5Wa4UXbKuS5fKkJWdgA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/fast-deep-equal": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/fast-deep-equal/-/fast-deep-equal-3.1.3.tgz",
      "integrity": "sha512-f3qQ9oQy9j2AhBe/H9VC91wLmKBCCU/gDOnKNAYG5hswO7BLKj09Hc5HYNz9cGI++xlpDCIgDaitVs03ATR84Q==",
      "license": "MIT"
    },
    "node_modules/fast-uri": {
      "version": "3.1.9",
      "resolved": "https://registry.npmjs.org/fast-uri/-/fast-uri-3.1.9.tgz",
      "integrity": "sha512-hS/0Wt3Ya043oKXs0sIxrMpKQITXhMLIrVAKKXi4gozGC9v7YRWVnXIZzjNPTO02M9BdxLCWqK1yRXgNziVyJQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/fastify"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/fastify"
        }
      ],
      "license": "BSD-3-Clause"
    },
    "node_modules/fflate": {
      "version": "0.8.3",
      "resolved": "https://registry.npmjs.org/fflate/-/fflate-0.8.3.tgz",
      "integrity": "sha512-tbZNuJrLwGUp3zshBtdy4W+ORxZuIh8a5ilyIEQDC5rY1f3U20JMry0Ll3WBzU58EZKsEuJFXhb5gwv8CsPvgA==",
      "license": "MIT"
    },
    "node_modules/fontkit": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/fontkit/-/fontkit-3.0.0.tgz",
      "integrity": "sha512-sjSkmtEw6RYJcvEbd+LHHLp2HFDaXdAia2RTbaGcBu/5QaDhxz35249eH9G07E0PzrtlkPF9FYXHF6YXxcAa1w==",
      "license": "MIT",
      "dependencies": {
        "brotli": "^2.1.0",
        "dfa": "^2.0.0",
        "fflate": "^0.8.3",
        "restructure": "^3.0.2",
        "unicode-properties": "^2.0.1",
        "unicode-trie": "^3.0.0"
      }
    },
    "node_modules/get-caller-file": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/get-caller-file/-/get-caller-file-2.0.5.tgz",
      "integrity": "sha512-DyFP3BM/3YHTQOCUL/w0OZHR0lpKeGrxotcHWcqNEdnltqFwXVfhEBQ94eIo34AfQpo0rGki4cyIiftY06h2Fg==",
      "license": "ISC",
      "engines": {
        "node": "6.* || 8.* || >= 10.*"
      }
    },
    "node_modules/get-east-asian-width": {
      "version": "1.7.0",
      "resolved": "https://registry.npmjs.org/get-east-asian-width/-/get-east-asian-width-1.7.0.tgz",
      "integrity": "sha512-XjH1AECxf0giL2V1aU8vKyRR2ppRUb5c0EvT7zuJTokQ74bNo52zOtghqdWIqrhUD79fo3x0WfKZdOqxF6LG1Q==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/glob": {
      "version": "14.0.6",
      "resolved": "https://registry.npmjs.org/glob/-/glob-14.0.6.tgz",
      "integrity": "sha512-OwXjVP2svY5EyLY75Vek96C8qK43gqrt4xsZ+qSILdnaEiJPXkd62mcfUSNx/TQErQRdu5uM5kF67sfONragKw==",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "minimatch": "^11.0.5",
        "minipass": "^7.1.3",
        "path-scurry": "^3.0.0"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/graceful-fs": {
      "version": "4.2.12",
      "resolved": "https://registry.npmjs.org/graceful-fs/-/graceful-fs-4.2.12.tgz",
      "integrity": "sha512-iuyGF2E4oafQfPsRrG2wtY2ILupMhvtdrhzrxB+0VcjsPpSPttpfYdjnGFGsTi5MaJFjI1jOKHPQ6UTbTj9TAw==",
      "license": "BlueOak-1.0.0"
    },
    "node_modules/http-link-header": {
      "version": "1.1.4",
      "resolved": "https://registry.npmjs.org/http-link-header/-/http-link-header-1.1.4.tgz",
      "integrity": "sha512-xT3GPW6/ZbGuw4UvwHqErSCEjNUlwbQJuZn9/q5U4WEKfp2kENVCAlousG1zLxHeaQ/ffOHUNpWamvkbBW0eNw==",
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/image-ssim": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/image-ssim/-/image-ssim-0.2.0.tgz",
      "integrity": "sha512-W7+sO6/yhxy83L0G7xR8YAc5Z5QFtYEXXRV6EaE8tuYBZJnA3gVgp3q7X7muhLZVodeb9UfvjSbwt9VJwjIYAg==",
      "license": "MIT"
    },
    "node_modules/intl-messageformat": {
      "version": "10.7.18",
      "resolved": "https://registry.npmjs.org/intl-messageformat/-/intl-messageformat-10.7.18.tgz",
      "integrity": "sha512-m3Ofv/X/tV8Y3tHXLohcuVuhWKo7BBq62cqY15etqmLxg2DZ34AGGgQDeR+SCta2+zICb1NX83af0GJmbQ1++g==",
      "license": "BSD-3-Clause",
      "dependencies": {
        "@formatjs/ecma402-abstract": "2.3.6",
        "@formatjs/fast-memoize": "2.2.7",
        "@formatjs/icu-messageformat-parser": "2.11.4",
        "tslib": "^2.8.0"
      }
    },
    "node_modules/is-arrayish": {
      "version": "0.3.4",
      "resolved": "https://registry.npmjs.org/is-arrayish/-/is-arrayish-0.3.4.tgz",
      "integrity": "sha512-m6UrgzFVUYawGBh1dUsWR5M2Clqic9RVXC/9f8ceNlv2IcO9j9J/z8UoCLPqtsPBFNzEpfR3xftohbfqDx8EQA==",
      "license": "MIT"
    },
    "node_modules/is-docker": {
      "version": "2.2.1",
      "resolved": "https://registry.npmjs.org/is-docker/-/is-docker-2.2.1.tgz",
      "integrity": "sha512-F+i2BKsFrH66iaUFc0woD8sLy8getkwTwtOBjvs56Cx4CgJDeKQeqfz8wAYiSb8JOprWhHH5p77PbmYCvvUuXQ==",
      "license": "MIT",
      "bin": {
        "is-docker": "cli.js"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-in-ssh": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/is-in-ssh/-/is-in-ssh-1.0.0.tgz",
      "integrity": "sha512-jYa6Q9rH90kR1vKB6NM7qqd1mge3Fx4Dhw5TVlK1MUBqhEOuCagrEHMevNuCcbECmXZ0ThXkRm+Ymr51HwEPAw==",
      "license": "MIT",
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-inside-container": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/is-inside-container/-/is-inside-container-1.0.0.tgz",
      "integrity": "sha512-KIYLCCJghfHZxqjYBE7rEy0OBuTd5xCHS7tHVgvCLkx7StIoaxwNW3hCALgEUjFfeRk+MG/Qxmp/vtETEF3tRA==",
      "license": "MIT",
      "dependencies": {
        "is-docker": "^3.0.0"
      },
      "bin": {
        "is-inside-container": "cli.js"
      },
      "engines": {
        "node": ">=14.16"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-inside-container/node_modules/is-docker": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/is-docker/-/is-docker-3.0.0.tgz",
      "integrity": "sha512-eljcgEDlEns/7AXFosB5K/2nCM4P7FQPkGc/DWLy5rmFEWvZayGrik1d9/QIY5nJ4f9YsVvBkA6kJpHn9rISdQ==",
      "license": "MIT",
      "bin": {
        "is-docker": "cli.js"
      },
      "engines": {
        "node": "^12.20.0 || ^14.13.1 || >=16.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-safe-filename": {
      "version": "0.1.1",
      "resolved": "https://registry.npmjs.org/is-safe-filename/-/is-safe-filename-0.1.1.tgz",
      "integrity": "sha512-4SrR7AdnY11LHfDKTZY1u6Ga3RuxZdl3YKWWShO5iyuG5h8QS4GD2tOb04peBJ5I7pXbR+CGBNEhTcwK+FzN3g==",
      "license": "MIT",
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-wsl": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/is-wsl/-/is-wsl-2.2.0.tgz",
      "integrity": "sha512-fKzAra0rGJUUBwGBgNkHZuToZcn+TtXHpeCgmkMJMMYx1sQDYaCSyjJBSCa2nH1DGm7s3n1oBnohoVTBaN7Lww==",
      "license": "MIT",
      "dependencies": {
        "is-docker": "^2.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jpeg-js": {
      "version": "0.4.4",
      "resolved": "https://registry.npmjs.org/jpeg-js/-/jpeg-js-0.4.4.tgz",
      "integrity": "sha512-WZzeDOEtTOBK4Mdsar0IqEU5sMr3vSV2RqkAIzUEV2BHnUfKGyswWFPFwK5EeDo93K3FohSHbLAjj0s1Wzd+dg==",
      "license": "BSD-3-Clause"
    },
    "node_modules/js-library-detector": {
      "version": "6.7.0",
      "resolved": "https://registry.npmjs.org/js-library-detector/-/js-library-detector-6.7.0.tgz",
      "integrity": "sha512-c80Qupofp43y4cJ7+8TTDN/AsDwLi5oOm/plBrWI+iQt485vKXCco+yVmOwEgdo9VOdsYTuV0UlTeetVPTriXA==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/json-schema-traverse": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/json-schema-traverse/-/json-schema-traverse-1.0.0.tgz",
      "integrity": "sha512-NM8/P9n3XjXhIZn1lLhkFaACTOURQXjWhV4BA/RnOv8xvgqtqpAX9IO4mRQxSx1Rlo4tqzeqb0sOlruaOy3dug==",
      "license": "MIT"
    },
    "node_modules/lighthouse": {
      "version": "13.6.0",
      "resolved": "https://registry.npmjs.org/lighthouse/-/lighthouse-13.6.0.tgz",
      "integrity": "sha512-2/HUPUpQyGm01VEgYCUjSlNZY7Zkhk1v3QI4c7UTbnaoRB7HF0qYMPzzaiidNf5iqw5wnmtm9LpGawKKqCfLmg==",
      "license": "Apache-2.0",
      "dependencies": {
        "@paulirish/trace_engine": "0.0.67",
        "@sentry/node": "^11.8.0",
        "ajv-formats": "^3.0.1",
        "axe-core": "4.14.0",
        "chrome-launcher": "^1.2.2",
        "configstore": "^8.0.0",
        "csp_evaluator": "1.1.8",
        "devtools-protocol": "0.0.1727723",
        "enquirer": "^2.3.6",
        "http-link-header": "^1.1.1",
        "intl-messageformat": "^10.5.3",
        "js-library-detector": "^6.7.0",
        "lighthouse-logger": "^2.0.2",
        "lighthouse-stack-packs": "1.12.3",
        "open": "^11.0.4",
        "puppeteer-core": "^25.16.0",
        "robots-parser": "^3.0.1",
        "speedline-core": "^1.4.3",
        "third-party-web": "^0.30.0",
        "tldts-icann": "^7.4.19",
        "yargs": "^18.2.0",
        "yargs-parser": "^22.0.0"
      },
      "bin": {
        "chrome-debug": "core/scripts/manual-chrome-launcher.js",
        "lighthouse": "cli/index.js",
        "smokehouse": "cli/test/smokehouse/frontends/smokehouse-bin.js"
      },
      "engines": {
        "node": ">=22.19"
      }
    },
    "node_modules/lighthouse-logger": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/lighthouse-logger/-/lighthouse-logger-2.0.2.tgz",
      "integrity": "sha512-vWl2+u5jgOQuZR55Z1WM0XDdrJT6mzMP8zHUct7xTlWhuQs+eV0g+QL0RQdFjT54zVmbhLCP8vIVpy1wGn/gCg==",
      "license": "Apache-2.0",
      "dependencies": {
        "debug": "^4.4.1",
        "marky": "^1.2.2"
      }
    },
    "node_modules/lighthouse-stack-packs": {
      "version": "1.12.3",
      "resolved": "https://registry.npmjs.org/lighthouse-stack-packs/-/lighthouse-stack-packs-1.12.3.tgz",
      "integrity": "sha512-d8IsOpE83kbANgnM+Tp8+x6HcMpX9o2ITBiUERssgzAIFdZCQzs/f4k6D0DLQTE59enml9mbAOU52Wu35exWtg==",
      "license": "Apache-2.0"
    },
    "node_modules/lru-cache": {
      "version": "11.5.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-11.5.3.tgz",
      "integrity": "sha512-U4N8FgzmWxc8k1VH8Kr6lQg18U7Fjvby6wXHVRX/ZZ7IwWbRMgrRbP0Wrb5q5NVinryp4SQampHKdvtecItxUg==",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/magic-string": {
      "version": "1.4.5",
      "resolved": "https://registry.npmjs.org/magic-string/-/magic-string-1.4.5.tgz",
      "integrity": "sha512-oLLC2+YvQUfAa+vxoufE/yc1icb87M9iXIRqAoR/2EhE/8cb3SF/+Gi0c2By1B+5Vz2e2vQtUvHiu1+63Znh+w==",
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.6.0"
      }
    },
    "node_modules/marky": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/marky/-/marky-1.3.0.tgz",
      "integrity": "sha512-ocnPZQLNpvbedwTy9kNrQEsknEfgvcLMvOtz3sFeWApDq1MXH1TqkCIx58xlpESsfwQOnuBO9beyQuNGzVvuhQ==",
      "license": "Apache-2.0"
    },
    "node_modules/minimatch": {
      "version": "11.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-11.0.9.tgz",
      "integrity": "sha512-KCFkfyjqerNlSstjlhIGNXIKZGA/6O4V4RlhZ+Dsr621SPPw0mzlypE9D9ZOoPiVefHID+j7/XuMMlqfD/F60Q==",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "@isaacs/nonrecursive-glob-match": "^1.1.0",
        "brace-expansion": "^5.0.12"
      },
      "engines": {
        "node": "20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/minipass": {
      "version": "7.1.3",
      "resolved": "https://registry.npmjs.org/minipass/-/minipass-7.1.3.tgz",
      "integrity": "sha512-tEBHqDnIoM/1rXME1zgka9g6Q2lcoCkxHLuc7ODJ5BxbP5d4c2Z5cGgtXAku59200Cx7diuHTOYfSBD8n6mm8A==",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": ">=16 || 14 >=14.17"
      }
    },
    "node_modules/mitt": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/mitt/-/mitt-3.0.1.tgz",
      "integrity": "sha512-vKivATfr97l2/QBCYAkXYDbrIWPM2IIKEl7YPhjCvKlG3kE2gm+uBo6nEXK3M5/Ffh/FLpKExzOQ3JJoJGFKBw==",
      "license": "MIT"
    },
    "node_modules/modern-tar": {
      "version": "0.8.7",
      "resolved": "https://registry.npmjs.org/modern-tar/-/modern-tar-0.8.7.tgz",
      "integrity": "sha512-q17gyzLiCw2wf/Rcl5c3EA5ynB2hOHb5+qMpbaILOQBaTiBx9bumfXC5sMk0wQrVoLtlBhW77dJTnLArlczsGg==",
      "license": "MIT",
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "license": "MIT"
    },
    "node_modules/open": {
      "version": "11.0.4",
      "resolved": "https://registry.npmjs.org/open/-/open-11.0.4.tgz",
      "integrity": "sha512-++Zlftm0kVLPmzC06t6epuWmcRMDbI4z5P3NNX979WA/k23+NtSOynEGzsVfZwguKw2mi5umVgnBlJQMwRz4Pg==",
      "license": "MIT",
      "dependencies": {
        "default-browser": "^5.5.1",
        "define-lazy-prop": "^3.0.0",
        "is-in-ssh": "^1.0.0",
        "is-inside-container": "^1.0.0",
        "powershell-utils": "^0.2.1",
        "wsl-utils": "^1.0.0"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/oxc-parser": {
      "version": "0.152.0",
      "resolved": "https://registry.npmjs.org/oxc-parser/-/oxc-parser-0.152.0.tgz",
      "integrity": "sha512-ZztsZgaCWmPeKYMdoTT5e0oV/oxD1NeLWNR3kAtr/G707cUPYaaozRlVDHLCGnszHJRszN9mJwmPNpqgwloC0A==",
      "license": "MIT",
      "dependencies": {
        "@oxc-project/types": "^0.152.0"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      },
      "optionalDependencies": {
        "@oxc-parser/binding-android-arm-eabi": "0.152.0",
        "@oxc-parser/binding-android-arm64": "0.152.0",
        "@oxc-parser/binding-darwin-arm64": "0.152.0",
        "@oxc-parser/binding-darwin-x64": "0.152.0",
        "@oxc-parser/binding-freebsd-x64": "0.152.0",
        "@oxc-parser/binding-linux-arm-gnueabihf": "0.152.0",
        "@oxc-parser/binding-linux-arm-musleabihf": "0.152.0",
        "@oxc-parser/binding-linux-arm64-gnu": "0.152.0",
        "@oxc-parser/binding-linux-arm64-musl": "0.152.0",
        "@oxc-parser/binding-linux-ppc64-gnu": "0.152.0",
        "@oxc-parser/binding-linux-riscv64-gnu": "0.152.0",
        "@oxc-parser/binding-linux-riscv64-musl": "0.152.0",
        "@oxc-parser/binding-linux-s390x-gnu": "0.152.0",
        "@oxc-parser/binding-linux-x64-gnu": "0.152.0",
        "@oxc-parser/binding-linux-x64-musl": "0.152.0",
        "@oxc-parser/binding-openharmony-arm64": "0.152.0",
        "@oxc-parser/binding-win32-arm64-msvc": "0.152.0",
        "@oxc-parser/binding-win32-ia32-msvc": "0.152.0",
        "@oxc-parser/binding-win32-x64-msvc": "0.152.0"
      }
    },
    "node_modules/path-scurry": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-3.0.0.tgz",
      "integrity": "sha512-1pTbQqH1wIwMi/eleQ5leFTTCkzFsPcgXNjwOA8YGGW/W4/kHT3dssE7Z6NH+zuqNLOzOB0uaD61yl7cAcVhgg==",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^11.0.0",
        "minipass": "^7.1.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/pdfjs-dist": {
      "version": "4.10.38",
      "resolved": "https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-4.10.38.tgz",
      "integrity": "sha512-/Y3fcFrXEAsMjJXeL9J8+ZG9U01LbuWaYypvDW2ycW1jL269L3js3DVBjDJ0Up9Np1uqDXsDrRihHANhZOlwdQ==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=20"
      },
      "optionalDependencies": {
        "@napi-rs/canvas": "^0.1.65"
      }
    },
    "node_modules/pngjs": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/pngjs/-/pngjs-7.0.0.tgz",
      "integrity": "sha512-LKWqWJRhstyYo9pGvgor/ivk2w94eSjE3RGVuzLGlr3NmD8bf7RcYGze1mNdEHRP6TRP6rMuDHk5t44hnTRyow==",
      "license": "MIT",
      "engines": {
        "node": ">=14.19.0"
      }
    },
    "node_modules/powershell-utils": {
      "version": "0.2.1",
      "resolved": "https://registry.npmjs.org/powershell-utils/-/powershell-utils-0.2.1.tgz",
      "integrity": "sha512-C+y9x90UElAddDZmV4qOx9W53B61PO7cIqWz2dQsWlwswuq4mr8NEwytdGKboYbQlGZ3awrkTeNvcZiZNHnQ8A==",
      "license": "MIT",
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/puppeteer-core": {
      "version": "25.19.0",
      "resolved": "https://registry.npmjs.org/puppeteer-core/-/puppeteer-core-25.19.0.tgz",
      "integrity": "sha512-F4pw8kpSczJS3TCHBw7/qskDxv4cMj09oOv7BwhHGYOerxLF1Sk2t4tpWlLvy6Vx/mM6TuqkDj4j0j3PRN1FiA==",
      "license": "Apache-2.0",
      "dependencies": {
        "@puppeteer/browsers": "3.3.0",
        "chromium-bidi": "157.0.8090-0",
        "devtools-protocol": "0.0.1724436",
        "typed-query-selector": "^2.12.3",
        "webdriver-bidi-protocol": "1.0.2",
        "ws": "^8.23.0"
      },
      "engines": {
        "node": ">=22.12.0"
      }
    },
    "node_modules/puppeteer-core/node_modules/devtools-protocol": {
      "version": "0.0.1724436",
      "resolved": "https://registry.npmjs.org/devtools-protocol/-/devtools-protocol-0.0.1724436.tgz",
      "integrity": "sha512-GcO1782pvzpmY4pQO1zjr8WZ95Wv8GodOs0v5J9QWwLGulTzfYIYECEd9iUsnqJmcehu+VMKxZquvjY8T2jhAA==",
      "license": "BSD-3-Clause"
    },
    "node_modules/require-from-string": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/require-from-string/-/require-from-string-2.0.2.tgz",
      "integrity": "sha512-Xf0nWe6RseziFMu+Ap9biiUbmplq6S9/p+7w7YXP/JBHhrUDDUhwa+vANyubuqfZWTveU//DYVGsDG7RKL/vEw==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/restructure": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/restructure/-/restructure-3.0.2.tgz",
      "integrity": "sha512-gSfoiOEA0VPE6Tukkrr7I0RBdE0s7H1eFCDBk05l1KIQT1UIKNc5JZy6jdyW6eYH3aR3g5b3PuL77rq0hvwtAw==",
      "license": "MIT"
    },
    "node_modules/robots-parser": {
      "version": "3.1.2",
      "resolved": "https://registry.npmjs.org/robots-parser/-/robots-parser-3.1.2.tgz",
      "integrity": "sha512-smea6j7PZr2EACspuJLX6wlA1OfRSYcLjmMPiQOttvXaSjju8NLfi5xScYYM2tqz0011OUOYO+QDiLD1Z53UgA==",
      "license": "MIT",
      "engines": {
        "node": ">=10.0.0"
      }
    },
    "node_modules/run-applescript": {
      "version": "7.1.0",
      "resolved": "https://registry.npmjs.org/run-applescript/-/run-applescript-7.1.0.tgz",
      "integrity": "sha512-DPe5pVFaAsinSaV6QjQ6gdiedWDcRCbUuiQfQa2wmWV7+xC9bGulGI8+TdRmoFkAPaBXk8CrAbnlY2ISniJ47Q==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/sentry": {
      "version": "0.50.0",
      "resolved": "https://registry.npmjs.org/sentry/-/sentry-0.50.0.tgz",
      "integrity": "sha512-2BCdoK4xO3mN4c0QTXaMtJBJ9rjL5v1VawaV7Wd605hVWVrpZTipLbjGHEFavS8IliI0W68TGi8CuScbHALPjA==",
      "license": "FSL-1.1-Apache-2.0",
      "bin": {
        "sentry": "dist/bin.cjs"
      },
      "engines": {
        "node": ">=20.0"
      }
    },
    "node_modules/sharp": {
      "version": "0.33.5",
      "resolved": "https://registry.npmjs.org/sharp/-/sharp-0.33.5.tgz",
      "integrity": "sha512-haPVm1EkS9pgvHrQ/F3Xy+hgcuMV0Wm9vfIBSiwZ05k+xgb0PkBQpGsAA/oWdDobNaZTH5ppvHtzCFbnSEwHVw==",
      "hasInstallScript": true,
      "license": "Apache-2.0",
      "dependencies": {
        "color": "^4.2.3",
        "detect-libc": "^2.0.3",
        "semver": "^7.6.3"
      },
      "engines": {
        "node": "^18.17.0 || ^20.3.0 || >=21.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-darwin-arm64": "0.33.5",
        "@img/sharp-darwin-x64": "0.33.5",
        "@img/sharp-libvips-darwin-arm64": "1.0.4",
        "@img/sharp-libvips-darwin-x64": "1.0.4",
        "@img/sharp-libvips-linux-arm": "1.0.5",
        "@img/sharp-libvips-linux-arm64": "1.0.4",
        "@img/sharp-libvips-linux-s390x": "1.0.4",
        "@img/sharp-libvips-linux-x64": "1.0.4",
        "@img/sharp-libvips-linuxmusl-arm64": "1.0.4",
        "@img/sharp-libvips-linuxmusl-x64": "1.0.4",
        "@img/sharp-linux-arm": "0.33.5",
        "@img/sharp-linux-arm64": "0.33.5",
        "@img/sharp-linux-s390x": "0.33.5",
        "@img/sharp-linux-x64": "0.33.5",
        "@img/sharp-linuxmusl-arm64": "0.33.5",
        "@img/sharp-linuxmusl-x64": "0.33.5",
        "@img/sharp-wasm32": "0.33.5",
        "@img/sharp-win32-ia32": "0.33.5",
        "@img/sharp-win32-x64": "0.33.5"
      }
    },
    "node_modules/simple-swizzle": {
      "version": "0.2.4",
      "resolved": "https://registry.npmjs.org/simple-swizzle/-/simple-swizzle-0.2.4.tgz",
      "integrity": "sha512-nAu1WFPQSMNr2Zn9PGSZK9AGn4t/y97lEm+MXTtUDwfP0ksAIX4nO+6ruD9Jwut4C49SB1Ws+fbXsm/yScWOHw==",
      "license": "MIT",
      "dependencies": {
        "is-arrayish": "^0.3.1"
      }
    },
    "node_modules/speedline-core": {
      "version": "1.4.3",
      "resolved": "https://registry.npmjs.org/speedline-core/-/speedline-core-1.4.3.tgz",
      "integrity": "sha512-DI7/OuAUD+GMpR6dmu8lliO2Wg5zfeh+/xsdyJZCzd8o5JgFUjCeLsBDuZjIQJdwXS3J0L/uZYrELKYqx+PXog==",
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "image-ssim": "^0.2.0",
        "jpeg-js": "^0.4.1"
      },
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/string-width": {
      "version": "8.3.0",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-8.3.0.tgz",
      "integrity": "sha512-ZbmZM0JCihQN91dWnxoipT2KOEyHqEyfRXUyjuRhW8b/xnqPDoq4gWEVApTVa9db2wN8mmoikgFBbjh71+cGeQ==",
      "license": "MIT",
      "dependencies": {
        "get-east-asian-width": "^1.5.0",
        "strip-ansi": "^7.1.2"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/string-width/node_modules/ansi-regex": {
      "version": "6.6.0",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-6.6.0.tgz",
      "integrity": "sha512-XZ5apbzreCbXSKwPjJstu8R0zOi247w3XYwWxtwBXgpZrCyc1Ka7p9/xY0A9/diMewmHbEKz+FIraWaEWjlN5g==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-regex?sponsor=1"
      }
    },
    "node_modules/string-width/node_modules/strip-ansi": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-7.2.0.tgz",
      "integrity": "sha512-yDPMNjp4WyfYBkHnjIRLfca1i6KMyGCtsVgoKe/z1+6vukgaENdgGBZt+ZmKPc4gavvEZ5OgHfHdrazhgNyG7w==",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^6.2.2"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/strip-ansi?sponsor=1"
      }
    },
    "node_modules/strip-ansi": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-6.0.1.tgz",
      "integrity": "sha512-Y38VPSHcqkFrCpFnQ9vuSXmquuv5oXOKpGeT6aGrr3o3Gc9AlVa6JBfUSOCnbxGGZF+/0ooI7KrPuUSztUdU5A==",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/stubborn-fs": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/stubborn-fs/-/stubborn-fs-2.0.0.tgz",
      "integrity": "sha512-Y0AvSwDw8y+nlSNFXMm2g6L51rBGdAQT20J3YSOqxC53Lo3bjWRtr2BKcfYoAf352WYpsZSTURrA0tqhfgudPA==",
      "license": "MIT",
      "dependencies": {
        "stubborn-utils": "^1.0.1"
      }
    },
    "node_modules/stubborn-utils": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/stubborn-utils/-/stubborn-utils-1.0.2.tgz",
      "integrity": "sha512-zOh9jPYI+xrNOyisSelgym4tolKTJCQd5GBhK0+0xJvcYDcwlOoxF/rnFKQ2KRZknXSG9jWAp66fwP6AxN9STg==",
      "license": "MIT"
    },
    "node_modules/tagged-tag": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/tagged-tag/-/tagged-tag-1.0.0.tgz",
      "integrity": "sha512-yEFYrVhod+hdNyx7g5Bnkkb0G6si8HJurOoOEgC8B/O0uXLHlaey/65KRv6cuWBNhBgHKAROVpc7QyYqE5gFng==",
      "license": "MIT",
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/third-party-web": {
      "version": "0.30.0",
      "resolved": "https://registry.npmjs.org/third-party-web/-/third-party-web-0.30.0.tgz",
      "integrity": "sha512-p+PfyL5U0ediGzvwPzMSdD9MnC8rHW6nWJJVLIQvqN7RsSqfaZ+7n4c9GILqH36EYR0eXB9CzAeCRnKFr/9uJg==",
      "license": "MIT"
    },
    "node_modules/tldts-core": {
      "version": "7.6.2",
      "resolved": "https://registry.npmjs.org/tldts-core/-/tldts-core-7.6.2.tgz",
      "integrity": "sha512-/ZG+gignPzfgtpWNnbS7AKcU1ptt9jDqhIlr7vHOaw/Psz6HjXyB2CeFS3RrUGYwER/Q4F6IS8+9rZuYfRUz+Q==",
      "license": "MIT"
    },
    "node_modules/tldts-icann": {
      "version": "7.6.2",
      "resolved": "https://registry.npmjs.org/tldts-icann/-/tldts-icann-7.6.2.tgz",
      "integrity": "sha512-xtZ62BXEfho4L6yDZMJaKRwHXulmb/9brafttNkXk883WtIB3FzYmgSccerDyR4Gt+9oP9qC7A4D8hcDrYBj2Q==",
      "license": "MIT",
      "dependencies": {
        "tldts-core": "^7.6.2"
      }
    },
    "node_modules/tslib": {
      "version": "2.9.1",
      "resolved": "https://registry.npmjs.org/tslib/-/tslib-2.9.1.tgz",
      "integrity": "sha512-a4Ux9VKuIMHsOS7ENbEq6hK2ZGYIT27Rtl0E4eD9KqwxhKiQeMZE/9xb3IdYwWaSOyIBQLExhQgXDTYoiCxnWA==",
      "license": "0BSD"
    },
    "node_modules/type-fest": {
      "version": "5.10.0",
      "resolved": "https://registry.npmjs.org/type-fest/-/type-fest-5.10.0.tgz",
      "integrity": "sha512-NoSdpq/WEiAg5sjmBkmV/hfxv6HJH4NqPNrqjtSO5CwRmpsDfaf4begxW34KdJykH/l1yHtwBWQkCRdoXO8mPA==",
      "license": "(MIT OR CC0-1.0)",
      "dependencies": {
        "tagged-tag": "^1.0.0"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/typed-query-selector": {
      "version": "2.12.4",
      "resolved": "https://registry.npmjs.org/typed-query-selector/-/typed-query-selector-2.12.4.tgz",
      "integrity": "sha512-lF6/OY655DSWZeuNovde8TZhju6QyC0Xtav57b07oZQ1EQvfSowA3+WfLEhvFJOc9sVfAtW5hie1lGIppOqbpQ==",
      "license": "MIT"
    },
    "node_modules/undici-types": {
      "version": "8.9.0",
      "resolved": "https://registry.npmjs.org/undici-types/-/undici-types-8.9.0.tgz",
      "integrity": "sha512-KTDyRTYX8sWmKXAikPHHSyc63CRPETMctyjKFupcC6OBLXT3xsN0e9aF7m+mIXutFWpUXuedtowG7iLOzp0kQg==",
      "license": "MIT"
    },
    "node_modules/unicode-properties": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/unicode-properties/-/unicode-properties-2.0.2.tgz",
      "integrity": "sha512-7MWOxBC6aT/+xeMKjdnp3GEuAMLmu0uRGD3jAN3PrGnjKynnellVkvQ6OYdeSIBwSdo67+zvgs1//7Qenb9iSA==",
      "license": "MIT",
      "dependencies": {
        "unicode-trie": "^3.0.0"
      }
    },
    "node_modules/unicode-trie": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/unicode-trie/-/unicode-trie-3.0.0.tgz",
      "integrity": "sha512-Cy+7EIpopVQ7ZCVZ8dFo1fmTk1lHMNxY62SeEhxsVEmISZEryEGgKSLzz6z6pquJXXopamfpi2AzsDCJ7KmAOA==",
      "license": "MIT",
      "dependencies": {
        "fflate": "^0.8.3"
      },
      "engines": {
        "node": ">=20.17.0"
      }
    },
    "node_modules/webdriver-bidi-protocol": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/webdriver-bidi-protocol/-/webdriver-bidi-protocol-1.0.2.tgz",
      "integrity": "sha512-nghazPI+J5RrLZ+qb6vMjC6l1/tnwqr2muVEax4Ufd6eIdcjeqNnhLsAxTG9s+7Zf4umgf0DrEwDC8CoU91nAA==",
      "license": "Apache-2.0"
    },
    "node_modules/when-exit": {
      "version": "2.1.5",
      "resolved": "https://registry.npmjs.org/when-exit/-/when-exit-2.1.5.tgz",
      "integrity": "sha512-VGkKJ564kzt6Ms1dbgPP/yuIoQCrsFAnRbptpC5wOEsDaNsbCB2bnfnaA8i/vRs5tjUSEOtIuvl9/MyVsvQZCg==",
      "license": "MIT"
    },
    "node_modules/wrap-ansi": {
      "version": "9.0.2",
      "resolved": "https://registry.npmjs.org/wrap-ansi/-/wrap-ansi-9.0.2.tgz",
      "integrity": "sha512-42AtmgqjV+X1VpdOfyTGOYRi0/zsoLqtXQckTmqTeybT+BDIbM/Guxo7x3pE2vtpr1ok6xRqM9OpBe+Jyoqyww==",
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^6.2.1",
        "string-width": "^7.0.0",
        "strip-ansi": "^7.1.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/chalk/wrap-ansi?sponsor=1"
      }
    },
    "node_modules/wrap-ansi/node_modules/ansi-regex": {
      "version": "6.6.0",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-6.6.0.tgz",
      "integrity": "sha512-XZ5apbzreCbXSKwPjJstu8R0zOi247w3XYwWxtwBXgpZrCyc1Ka7p9/xY0A9/diMewmHbEKz+FIraWaEWjlN5g==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-regex?sponsor=1"
      }
    },
    "node_modules/wrap-ansi/node_modules/string-width": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-7.2.0.tgz",
      "integrity": "sha512-tsaTIkKW9b4N+AEj+SVA+WhJzV7/zMhcSu78mLKWSk7cXMOSHsBKFWUs0fWwq8QyK3MgJBQRX6Gbi4kYbdvGkQ==",
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^10.3.0",
        "get-east-asian-width": "^1.0.0",
        "strip-ansi": "^7.1.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/wrap-ansi/node_modules/strip-ansi": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-7.2.0.tgz",
      "integrity": "sha512-yDPMNjp4WyfYBkHnjIRLfca1i6KMyGCtsVgoKe/z1+6vukgaENdgGBZt+ZmKPc4gavvEZ5OgHfHdrazhgNyG7w==",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^6.2.2"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/strip-ansi?sponsor=1"
      }
    },
    "node_modules/ws": {
      "version": "8.23.0",
      "resolved": "https://registry.npmjs.org/ws/-/ws-8.23.0.tgz",
      "integrity": "sha512-wCkmX8QMOrKjgO8HW2WyDbTSGeqkocxgDzS9iR79rEAexty6/2qzilx3Ag8Tqf9ykop3irLKle0MtVn5qjVnoQ==",
      "license": "MIT",
      "engines": {
        "node": ">=10.0.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": ">=5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/wsl-utils": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/wsl-utils/-/wsl-utils-1.0.1.tgz",
      "integrity": "sha512-c16PKLIRxBYpR3jSWsdS7SFp0COm5SOQdiFjY818dYFHJbMGuLBszpF07LBWmOS1uzrHa9VGdynsEgoeKy0oOQ==",
      "license": "MIT",
      "dependencies": {
        "is-wsl": "^3.1.0",
        "powershell-utils": "^0.2.0"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/wsl-utils/node_modules/is-wsl": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/is-wsl/-/is-wsl-3.1.1.tgz",
      "integrity": "sha512-e6rvdUCiQCAuumZslxRJWR/Doq4VpPR82kqclvcS0efgt430SlGIk05vdCN58+VrzgtIcfNODjozVielycD4Sw==",
      "license": "MIT",
      "dependencies": {
        "is-inside-container": "^1.0.0"
      },
      "engines": {
        "node": ">=16"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/xdg-basedir": {
      "version": "5.1.0",
      "resolved": "https://registry.npmjs.org/xdg-basedir/-/xdg-basedir-5.1.0.tgz",
      "integrity": "sha512-GCPAHLvrIH13+c0SuacwvRYj2SxJXQ4kaVTT5xgL3kPrz56XxkF21IGhjSE1+W0aw7gpBWRGXLCPnPby6lSpmQ==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/y18n": {
      "version": "5.0.8",
      "resolved": "https://registry.npmjs.org/y18n/-/y18n-5.0.8.tgz",
      "integrity": "sha512-0pfFzegeDWJHJIAmTLRP2DwHjdF5s7jo9tuztdQxAhINCdvS+3nGINqPd00AphqJR/0LhANUS6/+7SCb98YOfA==",
      "license": "ISC",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/yargs": {
      "version": "18.2.0",
      "resolved": "https://registry.npmjs.org/yargs/-/yargs-18.2.0.tgz",
      "integrity": "sha512-9OpKOLeaoNFecEp7P6iYbzze/5CqWoH7N3SMs/6y1XF4nMvFMspEGZzJ6uFi9MmQwXhyzqYoSEKO3tvA3Z/o2w==",
      "license": "MIT",
      "dependencies": {
        "cliui": "^9.0.1",
        "escalade": "^3.1.1",
        "get-caller-file": "^2.0.5",
        "string-width": "^8.2.1",
        "y18n": "^5.0.5",
        "yargs-parser": "^22.0.0"
      },
      "engines": {
        "node": "^20.19.0 || ^22.12.0 || >=23"
      }
    },
    "node_modules/yargs-parser": {
      "version": "22.0.0",
      "resolved": "https://registry.npmjs.org/yargs-parser/-/yargs-parser-22.0.0.tgz",
      "integrity": "sha512-rwu/ClNdSMpkSrUb+d6BRsSkLUq1fmfsY6TOpYzTwvwkg1/NRG85KBy3kq++A8LKQwX6lsu+aWad+2khvuXrqw==",
      "license": "ISC",
      "engines": {
        "node": "^20.19.0 || ^22.12.0 || >=23"
      }
    },
    "node_modules/zod": {
      "version": "4.6.7",
      "resolved": "https://registry.npmjs.org/zod/-/zod-4.6.7.tgz",
      "integrity": "sha512-g8W2D2kU6a8untc053fX1uVBKzM7yqAxW/3zwk83+6RyF2+SKOuV+c0wBDhUwzV1PaGapmZH+rmcUzPf+3CGwg==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/colinhacks"
      }
    }
  }
}
```

<a id="f78"></a>
### 78. `tools/package.json`

21 righe

```json
{
  "name": "tools",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {
    "fontkit": "^3.0.0",
    "lighthouse": "^13.6.0",
    "pdfjs-dist": "^4.10.38",
    "pngjs": "^7.0.0",
    "sharp": "^0.33.5"
  }
}
```

<a id="f79"></a>
### 79. `tools/parse-content.mjs`

190 righe

```js
// Converte l'estrazione grezza del PDF (research/pdf/pages.json) in contenuti strutturati.
// Output: content/pages.json (blocchi per pagina) e SITEMAP.json (alberatura).
// Le diciture (h1)/(h2)/(h3)/(bottone)/(componente) diventano tipi di blocco e non compaiono come testo.
import fs from 'node:fs';

const raw = JSON.parse(fs.readFileSync('research/pdf/pages.json', 'utf8'));

// ---------- 1. Indice editoriale (pagine PDF 2-6) ----------
const index = [];
let group = null;
for (const pg of raw.slice(1, 6)) {
  for (const l of pg.lines) {
    if (l.size === 13) group = l.text;
    const m = l.text.match(/^(.+?)\s*\.{3,}\s*(\d+)$/);
    if (m && l.size === 10.5) index.push({ group, title: m[1].trim(), pdfPage: +m[2] });
  }
}

// ---------- 2. Righe del corpo, senza intestazioni e piè di pagina ----------
const body = [];
for (const pg of raw.slice(6)) {
  pg.lines.forEach((l, i) => {
    if (l.size === 8.5) return; // intestazione "ONE TEAM / TESTI PER IL SITO" e "LU3G · NOVEMBRE 2026 n"
    const prev = pg.lines[i - 1];
    const gap = prev && prev.size !== 8.5 ? prev.y - l.y : 99; // primo elemento di pagina = nuovo blocco
    body.push({ ...l, page: pg.page, gap });
  });
}

// ---------- 3. Suddivisione in pagine web ----------
const pages = [];
let cur = null;
for (const l of body) {
  if (l.size === 9) {
    const entry = index.find((e) => e.pdfPage === l.page);
    cur = { label: l.text, pdfPage: l.page, pdfPages: [l.page], indexTitle: entry?.title, group: entry?.group, lines: [] };
    pages.push(cur);
    continue;
  }
  if (!cur) continue;
  if (!cur.pdfPages.includes(l.page)) cur.pdfPages.push(l.page);
  cur.lines.push(l);
}

// ---------- 4. Blocchi ----------
const MARK = /^\((h1|h2|h3|bottone|componente)\)\s*/;
const joinLine = (a, b, prevLen) => {
  // Le righe brevi sono a capo intenzionali (indirizzi, elenchi di campi); le lunghe sono a capo tipografici
  if (prevLen < 62 && !/[,;:]$/.test(a)) return a + '\n' + b;
  if (/-$/.test(a) && !/ -$/.test(a)) return a + b; // parola sillabata
  return a + ' ' + b;
};

function toBlocks(lines) {
  const blocks = [];
  let last = null;
  for (const l of lines) {
    const m = l.text.match(MARK);
    const text = l.text.replace(MARK, '');
    const isBullet = !m && /^•\s*/.test(text);
    const headingCont = last && !m && !isBullet && ['h1', 'h2'].includes(last.type) && l.size === last._size && l.gap <= 24;
    const sameBlock = headingCont || (last && !m && !isBullet && l.gap <= 15.5 && l.size === last._size);
    if (sameBlock) {
      if (last.type === 'list') {
        const it = last.items[last.items.length - 1];
        if (it.desc.length) it.desc[it.desc.length - 1] = joinLine(it.desc[it.desc.length - 1], text, last._len);
        else it.text = joinLine(it.text, text, last._len);
      } else last.text = headingCont ? `${last.text} ${text}` : joinLine(last.text, text, last._len);
      last._len = l.text.length;
      continue;
    }
    if (m) {
      const type = { h1: 'h1', h2: 'h2', h3: 'h3', bottone: 'button', componente: 'component' }[m[1]];
      last = { type, text, _size: l.size, _len: l.text.length };
      blocks.push(last);
      continue;
    }
    if (/^•\s*/.test(text)) {
      const item = { text: text.replace(/^•\s*/, ''), desc: [] };
      if (last && last.type === 'list' && l.size === last._size) last.items.push(item);
      else { last = { type: 'list', items: [item], _size: l.size }; blocks.push(last); }
      last._len = l.text.length;
      continue;
    }
    // Paragrafo che segue immediatamente una voce di elenco: descrizione della voce
    // (es. "• Intelligenza Artificiale" / "AI & MCP Server e LLM On Premise" / descrizione)
    if (last && last.type === 'list' && (l.gap <= 20 || l.gap === 99) && l.size === last._size && blocks[blocks.length - 1] === last && last._listDesc !== false) {
      const it = last.items[last.items.length - 1];
      // Solo se la voce è breve (un'etichetta) consideriamo il testo successivo come sua descrizione
      if (it.text.length < 70 && !/[.:]$/.test(it.text)) { it.desc.push(text); last._len = l.text.length; continue; }
    }
    last = { type: 'p', text, _size: l.size, _len: l.text.length };
    blocks.push(last);
  }
  // Un'eventuale riga di componente su più righe resta nel blocco componente
  return blocks.map(({ _size, _len, _listDesc, ...b }) => {
    if (b.items) b.items = b.items.map((it) => (it.desc.length ? it : { text: it.text }));
    return b;
  });
}

// ---------- 5. Slug, percorsi e gerarchia ----------
const slugify = (s) => s.toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/&/g, ' ').replace(/['’]/g, '-')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const SECTION_BASE = {
  'Home': '', 'Servizi': '/servizi', 'Industrie': '/industrie', 'Prodotti': '/prodotti',
  'Progetti & Innovazione': '/progetti-innovazione', 'Risorse': '/risorse', 'One Team': '/one-team', 'Contatti': '/contatti',
};
// Slug brevi e parlanti per le macroaree (le pagine figlie stanno sotto la propria macroarea)
const MACRO_SLUG = {
  'BIM': 'bim', 'GIS': 'gis', 'Manufacturing': 'manufacturing', 'Asset Management': 'asset-management',
  'System Integration & Sviluppo': 'system-integration-sviluppo', 'Soluzioni IT': 'soluzioni-it',
  'Formazione': 'formazione', 'Certificazioni': 'certificazioni',
};
const ONE_TEAM_PRODUCTS = ['BIP – BIM Inspect Platform', 'Geomaster', 'Forma Reflect', 'AutoDoks', 'BOMer', 'PlanMaster', 'Vault Catalog', 'Encoder', 'Transmittal'];
const EU_PROJECTS = ['BIM4EEB', 'INFINITE', 'ECOFACT', 'BuildON', 'CRETE VALLEY', 'RETIME', 'INTEGRATES'];
const SHORT = { // slug più brevi dove il titolo d'indice è lungo
  'Servizi BIM e BIM Management': '', 'BIP – BIM Inspect Platform': 'bip', 'News e approfondimenti': 'news',
  'Eventi e webinar': 'eventi', 'Prodotti One Team': 'one-team', 'Certificazioni e riconoscimenti': 'certificazioni-riconoscimenti',
};

const out = pages.map((p, i) => {
  const [section, macro] = p.label.split(' / ');
  const blocks = toBlocks(p.lines);
  const h1Full = blocks.find((b) => b.type === 'h1')?.text || p.indexTitle;
  const title = p.indexTitle;
  let route; let parent = null; let template; let category = section;
  const own = SHORT[title] ?? slugify(title);

  if (section === 'Home') { route = '/'; template = 'home'; }
  else if (section === 'Contatti') { route = '/contatti'; template = 'contact'; }
  else if (section === 'Servizi' && !macro) { route = '/servizi'; template = 'hub'; }
  else if (section === 'Servizi') {
    const base = `/servizi/${MACRO_SLUG[macro]}`;
    const isMacro = title === macro || (macro === 'BIM' && title === 'Servizi BIM e BIM Management');
    route = isMacro ? base : `${base}/${own}`;
    template = isMacro ? 'service-area' : (macro === 'Certificazioni' && title !== 'Certificazioni BIM' ? 'certification' : 'service');
    parent = isMacro ? '/servizi' : base; category = `Servizi / ${macro}`;
  } else if (section === 'Industrie') {
    route = title === 'Industrie' ? '/industrie' : `/industrie/${own}`;
    template = title === 'Industrie' ? 'hub' : 'industry'; parent = title === 'Industrie' ? null : '/industrie';
  } else if (section === 'Prodotti') {
    if (title === 'Prodotti') { route = '/prodotti'; template = 'hub'; }
    else if (ONE_TEAM_PRODUCTS.includes(title)) { route = `/prodotti/one-team/${own}`; template = 'product'; parent = '/prodotti/one-team'; }
    else { route = `/prodotti/${own}`; template = 'technology'; parent = '/prodotti'; }
  } else if (section === 'Progetti & Innovazione') {
    if (title === 'Progetti & Innovazione') { route = '/progetti-innovazione'; template = 'hub'; }
    else if (EU_PROJECTS.includes(title)) { route = `/progetti-innovazione/progetti-europei/${own}`; template = 'eu-project'; parent = '/progetti-innovazione/progetti-europei'; }
    else { route = `/progetti-innovazione/${own}`; template = title === 'Case Studies' ? 'archive' : 'listing'; parent = '/progetti-innovazione'; }
  } else if (section === 'Risorse') {
    route = title === 'Risorse' ? '/risorse' : `/risorse/${own}`;
    template = title === 'Risorse' ? 'hub' : 'archive'; parent = title === 'Risorse' ? null : '/risorse';
  } else if (section === 'One Team') {
    route = `/one-team/${own}`; template = 'institutional'; parent = null;
  }
  if (parent === undefined) parent = null;
  if (['/prodotti/one-team', '/prodotti/autodesk', '/prodotti/esri', '/prodotti/accruent', '/prodotti/tecnologie-it'].includes(route)) template = route === '/prodotti/one-team' ? 'listing' : 'technology';
  if (route === '/progetti-innovazione/progetti-europei') template = 'listing';

  const [h1, seoSuffix] = h1Full.split(/\s+\|\s+/);
  const firstP = blocks.find((b) => b.type === 'p')?.text?.replace(/\n/g, ' ') || '';
  const description = firstP.length > 158 ? firstP.slice(0, 155).replace(/\s+\S*$/, '') + '…' : firstP;
  return {
    id: `p${String(i + 1).padStart(3, '0')}`,
    title, navLabel: title, slug: route.split('/').pop() || 'home', route, section, macro: macro || null, category,
    parent, template, h1, seo: { title: h1Full, description }, pdfPage: p.pdfPage, pdfPages: p.pdfPages, blocks,
  };
});

// Gerarchia per l'alberatura
for (const p of out) p.children = out.filter((c) => c.parent === p.route).map((c) => c.route);

fs.mkdirSync('content', { recursive: true });
fs.writeFileSync('content/pages.json', JSON.stringify(out, null, 1));
const sitemap = {
  generatedFrom: 'materials/One-Team-Testi-del-sito-unificati.pdf',
  totalPages: out.length,
  menu: Object.keys(SECTION_BASE),
  pages: out.map(({ id, title, route, section, macro, parent, template, pdfPage, children, h1 }) => ({ id, title, h1, route, section, macro, parent, template, pdfPage, children })),
};
fs.writeFileSync('SITEMAP.json', JSON.stringify(sitemap, null, 1));

// ---------- 6. Controlli ----------
const dup = out.map((p) => p.route).filter((r, i, a) => a.indexOf(r) !== i);
const count = (t) => out.reduce((n, p) => n + p.blocks.filter((b) => b.type === t).length, 0);
console.log({ pages: out.length, indexEntries: index.length, duplicateRoutes: dup, h1: count('h1'), h2: count('h2'), h3: count('h3'), buttons: count('button'), components: count('component'), unmatched: out.filter((p) => !p.title).map((p) => p.pdfPage) });
```

<a id="f80"></a>
### 80. `tools/qa-browser.mjs`

41 righe

```js
// QA nel browser (Playwright + Chrome di sistema) sul sito compilato servito in locale.
// Per ogni pagina e larghezza: errori console/JS, richieste fallite, overflow orizzontale, immagini rotte,
// un solo H1, focus visibile sul primo elemento. Uso: node tools/qa-browser.mjs [baseUrl] [larghezze]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:4500';
const widths = (process.argv[3] || '1440,390').split(',').map(Number);
const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8')).map((p) => p.route).concat(['/design-system']);
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 760 ? 844 : 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const r of pages) {
    const errors = []; const failed = [];
    const onConsole = (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); };
    const onErr = (e) => errors.push('pageerror: ' + e.message.slice(0, 200));
    const onFail = (q) => { if (!/google|gstatic/.test(q.url())) failed.push(q.url().replace(base, '')); };
    const onResp = (s) => { if (s.status() >= 400 && s.url().startsWith(base)) failed.push(`${s.status()} ${s.url().replace(base, '')}`); };
    page.on('console', onConsole); page.on('pageerror', onErr); page.on('requestfailed', onFail); page.on('response', onResp);
    await page.goto(base + r, { waitUntil: 'networkidle', timeout: 30000 }).catch((e) => errors.push('goto ' + e.message));
    const info = await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 900) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      await new Promise((r) => setTimeout(r, 200));
      const docW = document.documentElement.scrollWidth, vw = window.innerWidth;
      const wide = docW > vw + 1 ? [...document.querySelectorAll('body *')].filter((el) => { const b = el.getBoundingClientRect(); return b.right > vw + 1 && getComputedStyle(el).position !== 'fixed'; }).slice(0, 4).map((el) => el.tagName.toLowerCase() + '.' + [...el.classList].join('.')) : [];
      const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('loading') !== 'lazy').map((i) => i.getAttribute('src'));
      return { overflow: docW - vw, wide, broken, h1: document.querySelectorAll('main h1').length };
    });
    page.off('console', onConsole); page.off('pageerror', onErr); page.off('requestfailed', onFail); page.off('response', onResp);
    results.push({ route: r, width: w, ...info, errors, failed: [...new Set(failed)] });
  }
  await ctx.close();
}
await browser.close();
const bad = results.filter((x) => x.overflow > 1 || x.errors.length || x.failed.length || x.broken.length || x.h1 !== 1);
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/qa-browser.json', JSON.stringify({ base, widths, checked: results.length, issues: bad }, null, 1));
console.log(`controlli: ${results.length}, con problemi: ${bad.length}`);
bad.slice(0, 25).forEach((b) => console.log(`- ${b.width}px ${b.route}: overflow ${b.overflow}${b.wide.length ? ' [' + b.wide.join(' ') + ']' : ''} errori ${b.errors.length} ${b.errors[0] || ''} fallite ${b.failed.slice(0, 2).join(' ')} img ${b.broken.length} h1 ${b.h1}`));
```

<a id="f81"></a>
### 81. `tools/shot.mjs`

19 righe

```js
// Screenshot con Playwright e Chrome di sistema.
// Uso: node tools/shot.mjs <url> <out.png> [larghezza=1440] [altezza=900] [fullPage=1]
import { chromium } from 'playwright-core';
const [, , url, out, w = '1440', h = '900', full = '1'] = process.argv;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, reducedMotion: process.env.RM === '1' ? 'reduce' : 'no-preference' });
try {
  await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
} catch (e) { console.error('goto:', e.message); }
await page.waitForTimeout(+(process.env.WAIT || 1500));
if (full === '1') { // scorre per attivare lazy load e animazioni in ingresso
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(800);
}
if (process.env.SCROLLTO) { await page.evaluate((sel) => document.querySelector(sel)?.scrollIntoView({ block: 'start' }), process.env.SCROLLTO); await page.waitForTimeout(+(process.env.WAIT2 || 2500)); }
await page.screenshot({ path: out, fullPage: full === '1' });
await browser.close();
console.log('ok', out);
```

<a id="f82"></a>
### 82. `tools/static-server.mjs`

11 righe

```js
// Server statico minimale per prototipi e moodboard (radice: progetto). Uso: node tools/static-server.mjs [porta]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve('.'); const port = +process.argv[2] || 4400;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.avif': 'image/avif' };
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(root, p); if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404).end('404'); return; } res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(d); });
}).listen(port, () => console.log('http://localhost:' + port));
```

<a id="f83"></a>
### 83. `tools/trim-logos.mjs`

28 righe

```js
// Ritaglia i margini vuoti dei loghi partner per la fascia a scorrimento della Home.
// Crea copie in public/assets/partners/marquee/ (gli originali restano invariati) e aggiorna content/assets.json
// con le chiavi "marquee.<partner>". Uso: node tools/trim-logos.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = require('./node_modules/sharp');
const assets = JSON.parse(fs.readFileSync('content/assets.json', 'utf8'));
const keys = JSON.parse(process.argv[2]);
fs.mkdirSync('public/assets/partners/marquee', { recursive: true });
for (const k of keys) {
  const a = assets[k]; if (!a) { console.log('manca', k); continue; }
  const src = path.join('public', a.src);
  const name = k.replace(/^(partner|badge)\./, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  const out = `public/assets/partners/marquee/${name}.png`;
  // trim: rimuove bordi uniformi (bianco o trasparente) con una piccola tolleranza
  const img = sharp(src).trim({ threshold: 18 });
  const { data, info } = await img.png().toBuffer({ resolveWithObject: true });
  // margine di sicurezza di 4% per non tagliare il marchio a filo
  const pad = Math.round(Math.max(info.width, info.height) * 0.04);
  await sharp(data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toFile(out);
  const m = await sharp(out).metadata();
  assets['marquee.' + name] = { ...a, src: out.replace(/^public/, ''), webp: undefined, width: m.width, height: m.height, source: a.source, note: `Copia ritagliata di ${a.src} per la fascia loghi` };
  console.log(k.padEnd(28), `${a.width}x${a.height} → ${m.width}x${m.height}`);
}
fs.writeFileSync('content/assets.json', JSON.stringify(assets, null, 1));
```

<a id="f84"></a>
### 84. `tools/validate-content.mjs`

89 righe

```js
// Validazione statica sul sito generato (dist/):
// 1) ogni pagina del PDF esiste come HTML; 2) ogni testo del PDF (H1-H3, paragrafi, voci, bottoni) è presente;
// 3) nessuna dicitura editoriale (h1)/(bottone)/... è visibile; 4) un solo H1; 5) collegamenti interni validi.
// Output: CONTENT-VALIDATION.md e reports/links.json. Uso: node tools/validate-content.mjs
import fs from 'node:fs';
import path from 'node:path';

const pages = JSON.parse(fs.readFileSync('content/pages.json', 'utf8'));
const dist = 'dist';
const fileFor = (route) => path.join(dist, route === '/' ? 'index.html' : route.slice(1) + '/index.html');
const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ');
const norm = (s) => decode(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const visibleText = (html) => norm(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '));

const rows = []; const problems = [];
let totalStrings = 0, found = 0;
const allHrefs = new Map();
for (const p of pages) {
  const f = fileFor(p.route);
  if (!fs.existsSync(f)) { problems.push({ page: p.id, route: p.route, issue: 'Pagina non generata' }); rows.push([p.id, p.route, 'MANCANTE', '', '']); continue; }
  const html = fs.readFileSync(f, 'utf8');
  const body = html.split(/<main[^>]*>/)[1]?.split('</main>')[0] ?? html;
  const text = visibleText(body);
  const strings = [];
  for (const b of p.blocks) {
    if (b.type === 'component') continue; // indicazione progettuale, non testo
    if (b.type === 'h1') strings.push(['h1', p.h1]);
    else if (b.type === 'list') b.items.forEach((i) => { strings.push(['voce', i.text]); (i.desc ?? []).forEach((d) => strings.push(['voce', d])); });
    else strings.push([b.type, b.text]);
  }
  const missing = [];
  for (const [t, s] of strings) {
    totalStrings++;
    // le righe brevi (indirizzi) possono essere divise su più elementi: si confronta riga per riga
    const parts = s.split('\n').map(norm).filter(Boolean);
    let ok = parts.every((x) => text.includes(x));
    if (!ok && t === 'voce' && / · /.test(s)) ok = s.split(' · ').map(norm).every((x) => text.includes(x));
    if (ok) found++; else missing.push(`${t}: ${s.slice(0, 90)}`);
  }
  const h1s = (body.match(/<h1[\s>]/g) || []).length;
  const markers = text.match(/\((h1|h2|h3|bottone|componente)\)/g);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = /<meta name="description"/.test(html);
  if (missing.length) problems.push({ page: p.id, route: p.route, issue: `${missing.length} testi non trovati`, missing });
  if (h1s !== 1) problems.push({ page: p.id, route: p.route, issue: `H1 presenti: ${h1s}` });
  if (markers) problems.push({ page: p.id, route: p.route, issue: `Diciture editoriali visibili: ${markers.join(', ')}` });
  if (!desc) problems.push({ page: p.id, route: p.route, issue: 'Meta description mancante' });
  rows.push([p.id, p.route, missing.length ? `${strings.length - missing.length}/${strings.length}` : `${strings.length}/${strings.length}`, h1s, decode(title ?? '')]);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) { const h = m[1]; if (!allHrefs.has(h)) allHrefs.set(h, new Set()); allHrefs.get(h).add(p.route); }
}
// collegamenti interni
const broken = [];
for (const [h, from] of allHrefs) {
  if (/\.(png|jpe?g|webp|svg|woff2|xml|txt|json|css|js|ico)$/i.test(h) || h.startsWith('/_astro/')) { if (!fs.existsSync(path.join(dist, h))) broken.push({ href: h, from: [...from] }); continue; }
  const f = h === '/' ? path.join(dist, 'index.html') : path.join(dist, h.replace(/\/$/, ''), 'index.html');
  if (!fs.existsSync(f)) broken.push({ href: h, from: [...from].slice(0, 5) });
}
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/links.json', JSON.stringify({ checked: allHrefs.size, broken }, null, 1));
const titles = rows.map((r) => r[4]); const dupTitles = titles.filter((t, i) => t && titles.indexOf(t) !== i);
const md = `# CONTENT-VALIDATION

Generato da \`tools/validate-content.mjs\` sul sito compilato (\`dist/\`) il ${new Date().toISOString().slice(0, 10)}.
Confronto programmatico tra i testi estratti dal PDF (\`content/pages.json\`) e il testo visibile dell'HTML di ogni pagina,
ignorando solo indicazioni editoriali e differenze di formattazione (spazi, apostrofi tipografici, a capo).

## Riepilogo
- Pagine attese: ${pages.length} · generate: ${rows.filter((r) => r[2] !== 'MANCANTE').length}
- Testi verificati: ${found}/${totalStrings} (${((found / totalStrings) * 100).toFixed(2)}%)
- Pagine con H1 ≠ 1: ${problems.filter((p) => p.issue.startsWith('H1')).length}
- Diciture editoriali visibili: ${problems.filter((p) => p.issue.startsWith('Diciture')).length}
- Title duplicati: ${dupTitles.length}
- Collegamenti interni distinti verificati: ${allHrefs.size} · non funzionanti: ${broken.length}

## Problemi
${problems.length ? problems.map((p) => `- **${p.page}** \`${p.route}\`: ${p.issue}${p.missing ? '\n' + p.missing.map((m) => `  - ${m}`).join('\n') : ''}`).join('\n') : 'Nessun problema rilevato.'}
${broken.length ? '\n## Collegamenti non funzionanti\n' + broken.map((b) => `- \`${b.href}\` da ${b.from.join(', ')}`).join('\n') : ''}

## Dettaglio per pagina
| ID | Route | Testi trovati | H1 | Title |
|---|---|---|---|---|
${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}
`;
fs.writeFileSync('CONTENT-VALIDATION.md', md);
console.log(`pagine ${rows.length}, testi ${found}/${totalStrings}, problemi ${problems.length}, link rotti ${broken.length}`);
problems.slice(0, 15).forEach((p) => console.log(' -', p.page, p.route, p.issue, (p.missing || []).slice(0, 3).join(' || ')));
broken.slice(0, 10).forEach((b) => console.log(' ! link', b.href, b.from.slice(0, 2).join(',')));
```

<a id="f85"></a>
### 85. `tests/functional.mjs`

123 righe

```js
// Test funzionali end-to-end (Playwright + Chrome di sistema) sul sito compilato.
// Uso: node tests/functional.mjs [baseUrl]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:4500';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
const test = async (name, fn, viewport = { width: 1440, height: 900 }) => {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  try { const detail = await fn(page); if (errors.length) throw new Error('JS: ' + errors[0]); results.push({ name, ok: true, detail }); }
  catch (e) { results.push({ name, ok: false, detail: e.message }); }
  await ctx.close();
};
const expect = (c, m) => { if (!c) throw new Error(m); };

await test('Ricerca: sinonimo "manutenzione" trova il servizio CMMS/EAM', async (p) => {
  await p.goto(base + '/'); await p.keyboard.press('/');
  await p.fill('[data-search-input]', 'manutenzione impianti'); await p.waitForTimeout(400);
  const hits = await p.$$eval('.search-hit', (a) => a.map((x) => x.getAttribute('href')));
  expect(hits.some((h) => h.includes('cmms-eam')), 'CMMS non trovato: ' + hits.slice(0, 5));
  return `${hits.length} risultati, primo ${hits[0]}`;
});
await test('Ricerca: acronimo "PDM" e stato senza risultati', async (p) => {
  await p.goto(base + '/servizi'); await p.click('.hdr-search');
  await p.fill('[data-search-input]', 'PDM'); await p.waitForTimeout(400);
  const first = await p.$eval('.search-hit', (a) => a.getAttribute('href'));
  expect(first.includes('pdm'), 'primo risultato ' + first);
  await p.fill('[data-search-input]', 'xqzwv'); await p.waitForTimeout(400);
  expect(await p.isVisible('.search-empty'), 'stato vuoto assente');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  expect(await p.isHidden('[data-search]'), 'overlay non chiuso con Esc');
  return 'ok';
});
await test('Mega menu Servizi: hover apre, cambio macroarea aggiorna il pannello', async (p) => {
  await p.goto(base + '/'); await p.hover('[data-trigger="0"]'); await p.waitForTimeout(400);
  expect(await p.isVisible('#mega-0'), 'pannello non aperto');
  await p.hover('[data-area="1"]'); await p.waitForTimeout(250);
  const head = await p.$eval('[data-sub="1"] .mega-sub-head', (e) => e.textContent.trim());
  expect(await p.isVisible('[data-sub="1"]') && head === 'GIS', 'pannello GIS non visibile');
  await p.click('[data-sub="1"] .mega-sub-list a >> nth=0'); await p.waitForLoadState();
  expect(p.url().includes('/servizi/gis/'), 'navigazione fallita ' + p.url());
  return p.url().replace(base, '');
});
await test('Mega menu: tastiera (Tab, Freccia giù, Esc)', async (p) => {
  await p.goto(base + '/'); await p.focus('[data-trigger="1"]'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200);
  expect(await p.isVisible('#mega-1'), 'Industrie non aperto con freccia');
  const focused = await p.evaluate(() => document.activeElement?.closest('#mega-1') !== null);
  expect(focused, 'focus non nel pannello');
  await p.keyboard.press('Escape'); await p.waitForTimeout(250);
  expect(await p.isHidden('#mega-1'), 'Esc non chiude');
  expect(await p.evaluate(() => document.activeElement?.dataset.trigger === '1'), 'focus non restituito al trigger');
  return 'ok';
});
await test('Configuratore: percorso completo e contesto nel modulo contatti', async (p) => {
  await p.goto(base + '/servizi#configuratore');
  await p.check('input[name=needs][value=maintenance]'); await p.check('input[name=needs][value=connect]');
  await p.click('[data-cfg-next]'); await p.check('input[name=techs][value=erp]');
  await p.click('[data-cfg-next]'); await p.check('input[name=sector][value=chem]');
  await p.click('[data-cfg-next]'); await p.check('input[name=goal][value=implementation]');
  await p.click('[data-cfg-next]'); await p.waitForTimeout(300);
  const recs = await p.$$eval('.cfg-rec a', (a) => a.map((x) => x.getAttribute('href')));
  expect(recs.length >= 3 && recs.some((r) => r.includes('asset-management')), 'raccomandazioni: ' + recs);
  await p.click('[data-cfg-contact]'); await p.waitForLoadState(); await p.waitForTimeout(300);
  const msg = await p.inputValue('#f-msg');
  expect(msg.includes('manutenzione') && msg.includes('Servizi suggeriti'), 'contesto non riportato');
  return recs.join(' | ');
});
await test('Contatti: contesto di provenienza, validazione, nessun invio simulato', async (p) => {
  await p.goto(base + '/servizi/bim/scan-to-bim'); await p.click('.phero-ctas a.btn-primary'); await p.waitForLoadState();
  const ctx = await p.textContent('[data-context-text]');
  expect(ctx.includes('Scan to BIM'), 'contesto: ' + ctx);
  expect(await p.isChecked('input[name=area][value=BIM]'), 'area BIM non preselezionata');
  await p.click('.cform button[type=submit]'); await p.waitForTimeout(200);
  expect(await p.isVisible('#e-nome'), 'errore nome non mostrato');
  const focusedId = await p.evaluate(() => document.activeElement?.id); expect(focusedId === 'f-nome', 'focus non sul primo errore: ' + focusedId);
  await p.fill('#f-nome', 'Test'); await p.fill('#f-cognome', 'Prova'); await p.fill('#f-azienda', 'Azienda'); await p.fill('#f-email', 'non-valida');
  await p.click('.cform button[type=submit]'); expect(await p.isVisible('#e-email'), 'email non validata');
  await p.fill('#f-email', 'test@azienda.it'); await p.locator('#f-email').blur(); await p.waitForTimeout(250); await p.click('label.choice:has-text("Vorrei parlare di un progetto")'); expect(await p.isChecked('input[name=aiuto][value="Vorrei parlare di un progetto"]'), 'scelta non selezionabile'); await p.fill('#f-msg', 'Richiesta di prova per il test.'); await p.check('input[name=privacy]');
  await p.click('.cform button[type=submit]'); await p.waitForTimeout(200);
  const st = await p.textContent('[data-status]');
  expect(/non è stata inviata/.test(st), 'stato: ' + st);
  return 'contesto "' + ctx + '"';
});
await test('Menu mobile: apertura, livelli, navigazione', async (p) => {
  await p.goto(base + '/'); await p.click('[data-burger]'); await p.waitForTimeout(200);
  await p.click('[data-open-level="l-0"]'); await p.click('[data-open-level="l-0-1"]');
  const items = await p.$$eval('[data-level="l-0-1"] .mnav-row', (a) => a.length);
  expect(items >= 5, 'voci GIS ' + items);
  await p.click('[data-level="l-0-1"] .mnav-row >> nth=0'); await p.waitForLoadState();
  expect(p.url().includes('/servizi/gis/'), p.url());
  return `${items} servizi GIS`;
}, { width: 390, height: 844 });
await test('Home: tab esigenze da tastiera', async (p) => {
  await p.goto(base + '/'); await p.focus('#need-0'); await p.keyboard.press('ArrowDown');
  expect(await p.getAttribute('#need-1', 'aria-selected') === 'true' && await p.isVisible('#needp-1'), 'tab non cambiato');
  return 'ok';
});
await test('Diagramma System Integration: selezione nodo', async (p) => {
  await p.goto(base + '/'); await p.click('[data-node="erp"]'); await p.waitForTimeout(200);
  const on = await p.$$eval('.sid-edge.is-on', (e) => e.length); const st = await p.textContent('[data-si-status]');
  expect(on >= 2 && st.includes('ERP'), `archi ${on}, stato ${st}`);
  return st;
});
await test('Accesso diretto e refresh di un URL profondo', async (p) => {
  const r = await p.goto(base + '/progetti-innovazione/progetti-europei/ecofact'); await p.reload();
  expect(r.status() === 200 && (await p.textContent('h1')).includes('ECOFACT'), 'status ' + r.status());
  return 'ok';
});
await test('Filtri archivio news', async (p) => {
  await p.goto(base + '/risorse/news'); await p.click('[data-filter="GIS"]');
  const vis = await p.$$eval('[data-topic]', (a) => a.filter((x) => !x.hidden).map((x) => x.dataset.topic));
  expect(vis.length > 0 && vis.every((t) => t === 'GIS'), 'filtro: ' + vis);
  return `${vis.length} articoli GIS`;
});

await browser.close();
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/functional.json', JSON.stringify(results, null, 1));
results.forEach((r) => console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}  — ${r.detail}`));
console.log(`${results.filter((r) => r.ok).length}/${results.length} superati`);
```

<a id="f86"></a>
### 86. `prototypes/engine.js`

64 righe

```js
// Mini motore 3D per Canvas 2D: proiezione prospettica, rotazione camera, primitive a linee e punti.
// Usato dai prototipi della hero; nessuna dipendenza.
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const seq = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

export function mulberry(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export class Stage {
  constructor(canvas, opts = {}) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.yaw = opts.yaw ?? -0.62; this.pitch = opts.pitch ?? 0.52; this.dist = opts.dist ?? 1600; this.scale = opts.scale ?? 1;
    this.cx = 0.5; this.cy = 0.55; this.tyaw = this.yaw; this.tpitch = this.pitch;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.resize(); new ResizeObserver(() => this.resize()).observe(canvas);
  }
  resize() { const r = this.c.getBoundingClientRect(); this.w = r.width; this.h = r.height; this.c.width = Math.round(r.width * this.dpr); this.c.height = Math.round(r.height * this.dpr); this.unit = Math.min(this.w, this.h * 1.35) / 1000 * this.scale; }
  begin() { const { ctx } = this; ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.clearRect(0, 0, this.w, this.h); this.yaw = lerp(this.yaw, this.tyaw, 0.06); this.pitch = lerp(this.pitch, this.tpitch, 0.06); this.cy_ = Math.cos(this.yaw); this.sy_ = Math.sin(this.yaw); this.cp_ = Math.cos(this.pitch); this.sp_ = Math.sin(this.pitch); }
  // x: est, y: alto, z: sud
  p(x, y, z) {
    const X = x * this.cy_ - z * this.sy_; const Z0 = x * this.sy_ + z * this.cy_;
    const Y = y * this.cp_ - Z0 * this.sp_; const Z = y * this.sp_ + Z0 * this.cp_;
    const f = this.dist / (this.dist + Z);
    return [this.w * this.cx + X * f * this.unit, this.h * this.cy - Y * f * this.unit, Z, f];
  }
  line(a, b, color, width = 1, alpha = 1) { const { ctx } = this; const A = this.p(...a), B = this.p(...b); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.globalAlpha = 1; }
  // linea disegnata parzialmente (t 0..1) — per animazioni di tracciamento
  lineT(a, b, t, color, width = 1, alpha = 1) { if (t <= 0) return; const e = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; this.line(a, e, color, width, alpha); }
  poly(pts, fill, stroke, width = 1, alpha = 1) { const { ctx } = this; ctx.globalAlpha = alpha; ctx.beginPath(); pts.forEach((q, i) => { const P = this.p(...q); i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); }); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); } ctx.globalAlpha = 1; }
  dot(q, r, color, alpha = 1) { const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.fill(); ctx.globalAlpha = 1; return P; }
  ring(q, r, color, width = 1, alpha = 1) { const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; return P; }
  label(q, text, color, size = 11, align = 'left', dx = 8, dy = 4, alpha = 1) { const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `500 ${size}px "Mona Sans Mono", ui-monospace, monospace`; ctx.textAlign = align; ctx.fillText(text, P[0] + dx, P[1] + dy); ctx.globalAlpha = 1; return P; }
  // parallelepipedo a spigoli; t controlla il tracciamento progressivo degli spigoli
  box(x, y, z, w, h, d, color, width = 1, t = 1, alpha = 1) {
    const v = [[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d], [x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]];
    const e = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [7, 4]];
    e.forEach(([a, b], i) => { const k = clamp(t * e.length - i, 0, 1); this.lineT(v[a], v[b], k, color, width, alpha); });
    return v;
  }
  pointer(el, amount = 0.12) {
    const onMove = (ev) => { const r = el.getBoundingClientRect(); const nx = (ev.clientX - r.left) / r.width - 0.5; const ny = (ev.clientY - r.top) / r.height - 0.5; this.tyaw = this.baseYaw + nx * amount * 2; this.tpitch = this.basePitch + ny * amount; };
    this.baseYaw = this.yaw; this.basePitch = this.pitch;
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', () => { this.tyaw = this.baseYaw; this.tpitch = this.basePitch; });
  }
}

/** Avvia il ciclo di disegno solo quando visibile e rispetta prefers-reduced-motion (disegna lo stato finale statico) */
export function run(canvas, draw, { duration = 0 } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, visible = true, t0 = performance.now();
  const frame = (now) => { draw((now - t0) / 1000, reduce); if (!reduce && visible) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } }).observe(canvas);
  if (reduce) { requestAnimationFrame(() => draw(duration || 99, true)); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else if (!reduce && visible) raf = requestAnimationFrame(frame); });
  raf = requestAnimationFrame(frame);
}

export const C = { navy: '#041e42', blue7: '#103c80', blue6: '#005bc4', blue4: '#368ef5', blue3: '#7fb6f8', blue2: '#bcd8fb', ice: '#eaf2fc', grey: '#8a9bb0', line: '#c9d6e6' };
```

<a id="f87"></a>
### 87. `prototypes/hero-a.html`

30 righe

```html
<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Concept A — Connected Digital World · prototipo hero One Team</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="hero.css">
</head>
<body>
<header class="hdr"><img src="assets/logo-oneteam.png" alt="One Team" width="300" height="85">
  <nav aria-label="Principale"><span>Servizi</span><span>Industrie</span><span>Prodotti</span><span>Progetti &amp; Innovazione</span><span>Risorse</span><span>One Team</span></nav>
  <a class="cta" href="#">Contatti</a></header>
<main>
<section class="hero" aria-labelledby="h1">
  <canvas class="scene" aria-hidden="true"></canvas>
  <div class="copy">
    <h1 id="h1">System Integrator e Digitalizzazione Aziendale</h1>
    <p class="intro">One Team affianca aziende e organizzazioni nella digitalizzazione dei processi, integrando tecnologie, dati e applicazioni in ambito BIM, GIS, Manufacturing, Asset Management e IT. Competenze specialistiche, sviluppo software e System Integration permettono di trasformare ecosistemi digitali complessi in soluzioni connesse, accessibili e operative.</p>
    <div class="ctas"><a class="btn btn-primary" href="#">Scopri i servizi</a><a class="btn btn-ghost" href="#">Parla con un esperto</a></div>
  </div>
  <nav class="ticker" aria-label="Macroaree dei servizi"><ul>
    <li><a href="#">BIM</a></li><li><a href="#">GIS</a></li><li><a href="#">Manufacturing</a></li><li><a href="#">Asset Management</a></li>
    <li><a href="#">System Integration &amp; Sviluppo</a></li><li><a href="#">Soluzioni IT</a></li><li><a href="#">Formazione</a></li><li><a href="#">Certificazioni</a></li></ul></nav>
</section>
</main>
<div class="proto-bar"><a href="hero-a.html" aria-current="page">A</a><a href="hero-b.html">B</a><a href="hero-c.html">C</a></div>
<script type="module" src="scene-a.js"></script>
</body>
</html>
```

<a id="f88"></a>
### 88. `prototypes/hero-b.html`

30 righe

```html
<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Concept B — Physical to Digital · prototipo hero One Team</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="hero.css">
</head>
<body>
<header class="hdr"><img src="assets/logo-oneteam.png" alt="One Team" width="300" height="85">
  <nav aria-label="Principale"><span>Servizi</span><span>Industrie</span><span>Prodotti</span><span>Progetti &amp; Innovazione</span><span>Risorse</span><span>One Team</span></nav>
  <a class="cta" href="#">Contatti</a></header>
<main>
<section class="hero" aria-labelledby="h1">
  <canvas class="scene" aria-hidden="true"></canvas>
  <div class="copy">
    <h1 id="h1">System Integrator e Digitalizzazione Aziendale</h1>
    <p class="intro">One Team affianca aziende e organizzazioni nella digitalizzazione dei processi, integrando tecnologie, dati e applicazioni in ambito BIM, GIS, Manufacturing, Asset Management e IT. Competenze specialistiche, sviluppo software e System Integration permettono di trasformare ecosistemi digitali complessi in soluzioni connesse, accessibili e operative.</p>
    <div class="ctas"><a class="btn btn-primary" href="#">Scopri i servizi</a><a class="btn btn-ghost" href="#">Parla con un esperto</a></div>
  </div>
  <nav class="ticker" aria-label="Macroaree dei servizi"><ul>
    <li><a href="#">BIM</a></li><li><a href="#">GIS</a></li><li><a href="#">Manufacturing</a></li><li><a href="#">Asset Management</a></li>
    <li><a href="#">System Integration &amp; Sviluppo</a></li><li><a href="#">Soluzioni IT</a></li><li><a href="#">Formazione</a></li><li><a href="#">Certificazioni</a></li></ul></nav>
</section>
</main>
<div class="proto-bar"><a href="hero-a.html">A</a><a href="hero-b.html" aria-current="page">B</a><a href="hero-c.html">C</a></div>
<script type="module" src="scene-b.js"></script>
</body>
</html>
```

<a id="f89"></a>
### 89. `prototypes/hero-c.html`

30 righe

```html
<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Concept C — Digital Intelligence Layers · prototipo hero One Team</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="hero.css">
</head>
<body>
<header class="hdr"><img src="assets/logo-oneteam.png" alt="One Team" width="300" height="85">
  <nav aria-label="Principale"><span>Servizi</span><span>Industrie</span><span>Prodotti</span><span>Progetti &amp; Innovazione</span><span>Risorse</span><span>One Team</span></nav>
  <a class="cta" href="#">Contatti</a></header>
<main>
<section class="hero" aria-labelledby="h1">
  <canvas class="scene" aria-hidden="true"></canvas>
  <div class="copy">
    <h1 id="h1">System Integrator e Digitalizzazione Aziendale</h1>
    <p class="intro">One Team affianca aziende e organizzazioni nella digitalizzazione dei processi, integrando tecnologie, dati e applicazioni in ambito BIM, GIS, Manufacturing, Asset Management e IT. Competenze specialistiche, sviluppo software e System Integration permettono di trasformare ecosistemi digitali complessi in soluzioni connesse, accessibili e operative.</p>
    <div class="ctas"><a class="btn btn-primary" href="#">Scopri i servizi</a><a class="btn btn-ghost" href="#">Parla con un esperto</a></div>
  </div>
  <nav class="ticker" aria-label="Macroaree dei servizi"><ul>
    <li><a href="#">BIM</a></li><li><a href="#">GIS</a></li><li><a href="#">Manufacturing</a></li><li><a href="#">Asset Management</a></li>
    <li><a href="#">System Integration &amp; Sviluppo</a></li><li><a href="#">Soluzioni IT</a></li><li><a href="#">Formazione</a></li><li><a href="#">Certificazioni</a></li></ul></nav>
</section>
</main>
<div class="proto-bar"><a href="hero-a.html">A</a><a href="hero-b.html">B</a><a href="hero-c.html" aria-current="page">C</a></div>
<script type="module" src="scene-c.js"></script>
</body>
</html>
```

<a id="f90"></a>
### 90. `prototypes/hero.css`

39 righe

```css
@import url('../src/styles/tokens.css');
@import url('../src/styles/base.css');
@font-face { font-family: 'Mona Sans'; font-weight: 200 900; font-stretch: 75% 125%; src: url('../public/fonts/mona-sans-latin.woff2') format('woff2'); }
@font-face { font-family: 'Mona Sans Mono'; font-weight: 200 900; src: url('../public/fonts/mona-sans-mono-vf.woff2') format('woff2'); }

.proto-bar { position: fixed; z-index: 100; right: 12px; bottom: 12px; display: flex; gap: 6px; font: 500 12px var(--font-mono); }
.proto-bar a { background: var(--navy-900); color: #fff; padding: 6px 10px; text-decoration: none; border-radius: 2px; }
.proto-bar a[aria-current] { background: var(--blue-400); }

.hdr { position: absolute; inset: 0 0 auto 0; z-index: 10; height: var(--header-h); display: flex; align-items: center; justify-content: space-between; padding-inline: var(--gutter); }
.hdr img { height: 30px; width: auto; }
.hdr nav { display: flex; gap: 2rem; font-size: 0.9375rem; font-weight: 520; }
.hdr nav span { color: var(--ink); }
.hdr .cta { background: var(--navy-900); color: #fff; padding: 0.6rem 1rem; font-size: 0.875rem; font-weight: 560; }
@media (max-width: 900px) { .hdr nav { display: none; } }

.hero { position: relative; min-height: 100svh; display: grid; grid-template-rows: 1fr auto; overflow: hidden; background: linear-gradient(180deg, #fff 0%, #fff 55%, var(--blue-100) 100%); }
.hero canvas.scene { position: absolute; inset: 0; width: 100%; height: 100%; }
.hero .copy { position: relative; z-index: 2; align-self: start; padding: calc(var(--header-h) + clamp(2.5rem, 8vh, 6rem)) var(--gutter) 0; max-width: 1440px; width: 100%; margin-inline: auto; display: grid; grid-template-columns: repeat(12, 1fr); column-gap: var(--col-gap); pointer-events: none; }
.hero h1 { grid-column: 1 / span 8; font-size: var(--fs-display); line-height: 0.98; font-stretch: 116%; font-weight: 590; letter-spacing: -0.04em; color: var(--navy-900); }
.hero .intro { grid-column: 1 / span 5; margin-top: clamp(1.5rem, 3vh, 2.25rem); font-size: var(--fs-lead); line-height: 1.5; color: var(--text); }
.hero .ctas { grid-column: 1 / span 6; display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; pointer-events: auto; }
.btn { display: inline-flex; align-items: center; gap: 0.75rem; min-height: 48px; padding: 0 1.25rem; font-weight: 580; font-size: 1rem; text-decoration: none; border-radius: var(--radius-s); }
.btn-primary { background: var(--blue-600); color: #fff; }
.btn-ghost { color: var(--navy-900); box-shadow: inset 0 0 0 1px var(--line-strong); background: rgba(255,255,255,.7); }
.ticker { position: relative; z-index: 2; border-top: 1px solid var(--line); background: rgba(255,255,255,0.72); backdrop-filter: blur(6px); }
.ticker ul { list-style: none; margin: 0 auto; padding: 0 var(--gutter); max-width: 1440px; display: grid; grid-template-columns: repeat(8, 1fr); }
.ticker li a { display: block; padding: 1.1rem 0.25rem 1.2rem; font-size: 0.875rem; font-weight: 560; color: var(--navy-900); text-decoration: none; border-right: 1px solid var(--line); padding-left: 0.9rem; }
.ticker li:first-child a { padding-left: 0; }
.ticker li:last-child a { border-right: 0; }
.ticker small { display: block; font: 450 11px var(--font-mono); color: var(--grey-600); margin-bottom: 0.2rem; }
@media (max-width: 900px) {
  .hero h1 { grid-column: 1 / -1; font-stretch: 108%; }
  .hero .intro, .hero .ctas { grid-column: 1 / -1; }
  .ticker ul { grid-template-columns: repeat(4, 1fr); }
  .ticker li:nth-child(4) a { border-right: 0; }
}
@media (max-width: 760px) { .hero .copy { grid-template-columns: 1fr; } .ticker ul { grid-template-columns: repeat(2, 1fr); } .ticker li a { border-bottom: 1px solid var(--line); } }
```

<a id="f91"></a>
### 91. `prototypes/scene-a.js`

124 righe

```js
// Concept A — Connected Digital World
// Un territorio (griglia + curve di livello) su cui si tracciano edifici, un ponte e uno stabilimento;
// sopra, un livello di nodi dati si accende e si collega a un nodo centrale di integrazione.
import { Stage, run, C, seq, easeOut, lerp, mulberry, TAU, clamp } from './engine.js';

const canvas = document.querySelector('canvas.scene');
const s = new Stage(canvas, { yaw: -0.72, pitch: 0.5, dist: 2200, scale: 0.8 });
s.cx = 0.735; s.cy = 0.66;
s.pointer(canvas.parentElement, 0.08);

const rnd = mulberry(7);
// curve di livello: anelli irregolari attorno a un rilievo
const contours = Array.from({ length: 7 }, (_, k) => {
  const r0 = 40 + k * 26; const ph = rnd() * TAU;
  return Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * TAU; const r = r0 * (1 + 0.16 * Math.sin(a * 3 + ph) + 0.08 * Math.sin(a * 5 + k)); return [-230 + Math.cos(a) * r * 1.25, 0, -120 + Math.sin(a) * r]; });
});
const buildings = [
  { x: 60, z: -170, w: 70, d: 60, h: 210, floors: 9 },
  { x: 150, z: -150, w: 54, d: 54, h: 140, floors: 6 },
  { x: 40, z: -80, w: 110, d: 46, h: 80, floors: 3 },
];
const nodes = [
  { id: 'BIM', p: [110, 330, -130], base: [110, 210, -130] },
  { id: 'GIS', p: [-250, 250, -120], base: [-230, 0, -120] },
  { id: 'Manufacturing', p: [250, 250, 150], base: [250, 120, 150] },
  { id: 'Infrastrutture', p: [-120, 230, 190], base: [-120, 70, 190] },
  { id: 'Asset Management', p: [40, 220, 120], base: [40, 30, 120] },
  { id: 'IoT', p: [330, 300, -40], base: [330, 0, -40] },
];
const hub = { id: 'System Integration', p: [-60, 500, 60] };

function drawGrid(t) {
  const a = easeOut(seq(t, 0, 1.2));
  for (let i = -8; i <= 8; i++) {
    const fade = 1 - Math.abs(i) / 9;
    s.line([i * 50, 0, -400], [i * 50, 0, 400], C.line, 1, a * fade * 0.8);
    s.line([-400, 0, i * 50], [400, 0, i * 50], C.line, 1, a * fade * 0.8);
  }
}
function drawContours(t) {
  contours.forEach((ring, k) => {
    const tk = easeOut(seq(t, 0.3 + k * 0.12, 1.6 + k * 0.12));
    const n = Math.floor(ring.length * tk);
    for (let i = 0; i < n; i++) s.line(ring[i], ring[(i + 1) % ring.length], k % 3 === 0 ? C.blue6 : C.blue3, k % 3 === 0 ? 1.2 : 1, 0.85);
  });
}
function drawBuildings(t) {
  buildings.forEach((b, i) => {
    const tb = easeOut(seq(t, 0.7 + i * 0.25, 2.1 + i * 0.25));
    const hh = b.h * tb; if (hh > 1) { s.poly([[b.x, 0, b.z + b.d], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(188,216,251,0.38)', null); s.poly([[b.x + b.w, 0, b.z], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x + b.w, hh, b.z]], 'rgba(127,182,248,0.26)', null); s.poly([[b.x, hh, b.z], [b.x + b.w, hh, b.z], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(255,255,255,0.9)', null); }
    s.box(b.x, 0, b.z, b.w, b.h * tb, b.d, C.navy, 1.3, 1);
    for (let f = 1; f < b.floors; f++) {
      const y = (b.h / b.floors) * f; if (y > b.h * tb) break;
      s.line([b.x, y, b.z + b.d], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55);
      s.line([b.x + b.w, y, b.z], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55);
    }
  });
}
function drawBridge(t) {
  const tb = easeOut(seq(t, 1.1, 2.6));
  const x0 = -330, x1 = 60, z = 200, deck = 60;
  s.lineT([x0, deck, z], [x1, deck, z], tb, C.navy, 1.6);
  s.lineT([x0, deck, z + 24], [x1, deck, z + 24], tb, C.navy, 1);
  const N = 24;
  for (let i = 0; i < N; i++) {
    const u0 = i / N, u1 = (i + 1) / N; if (u1 > tb) break;
    const arc = (u) => [lerp(x0, x1, u), deck + Math.sin(u * Math.PI) * 110, z + 12];
    s.line(arc(u0), arc(u1), C.blue6, 1.4);
    if (i % 2 === 0) s.line(arc(u0), [arc(u0)[0], deck, z + 12], C.blue3, 0.8, 0.8);
  }
  [x0, x1].forEach((x) => s.line([x, 0, z + 12], [x, deck, z + 12], C.navy, 1.2, tb));
}
function drawFactory(t) {
  const tf = easeOut(seq(t, 1.4, 2.9));
  const x = 200, z = 110, w = 140, d = 80, h = 50;
  s.box(x, 0, z, w, h * tf, d, C.navy, 1.3);
  // copertura a shed
  for (let i = 0; i < 4; i++) {
    const xa = x + (w / 4) * i, xb = xa + w / 4; const yy = h * tf;
    s.lineT([xa, yy, z], [xa, yy + 26, z], tf, C.navy, 1.1); s.lineT([xa, yy + 26, z], [xb, yy, z], tf, C.navy, 1.1);
    s.lineT([xa, yy + 26, z], [xa, yy + 26, z + d], tf, C.blue6, 0.8, 0.7);
  }
  // silo
  const cx = 370, cz = 120, r = 22, H = 120 * tf;
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * TAU, a1 = ((i + 1) / 24) * TAU;
    s.line([cx + Math.cos(a0) * r, 0, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, 0, cz + Math.sin(a1) * r], C.navy, 1);
    s.line([cx + Math.cos(a0) * r, H, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, H, cz + Math.sin(a1) * r], C.navy, 1);
  }
  s.line([cx - r, 0, cz], [cx - r, H, cz], C.navy, 1); s.line([cx + r, 0, cz], [cx + r, H, cz], C.navy, 1);
}
const arcPt = (a, b, u, lift = 60) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * lift, lerp(a[2], b[2], u)];
function drawData(t, time) {
  const tn = seq(t, 2.3, 3.2);
  nodes.forEach((n, i) => {
    const k = easeOut(clamp(tn * 1.6 - i * 0.1, 0, 1)); if (k <= 0) return;
    // verticale tratteggiata dal dato fisico al nodo
    const segs = 14; for (let j = 0; j < segs; j += 2) { const u0 = j / segs, u1 = (j + 1) / segs; if (u1 > k) break; s.line([n.base[0], lerp(n.base[1], n.p[1], u0), n.base[2]], [n.base[0], lerp(n.base[1], n.p[1], u1), n.base[2]], C.blue4, 1, 0.7); }
    s.dot(n.p, 4.5, C.blue6, k); s.ring(n.p, 9 + 2 * Math.sin(time * 2 + i), C.blue4, 1, 0.5 * k);
    s.label(n.p, n.id, C.navy, 11, 'left', 12, 4, k);
  });
  const th = easeOut(seq(t, 2.8, 3.6));
  if (th > 0) { s.dot(hub.p, 7, C.navy, th); s.ring(hub.p, 16, C.blue4, 1.2, 0.7 * th); s.ring(hub.p, 26 + 3 * Math.sin(time * 1.4), C.blue3, 1, 0.4 * th); s.label(hub.p, hub.id, C.navy, 12, 'left', 22, 5, th); }
  // archi nodo → hub con pacchetti di dati
  nodes.forEach((n, i) => {
    const ta = easeOut(seq(t, 3.0 + i * 0.12, 4.0 + i * 0.12)); if (ta <= 0) return;
    const N = 30; for (let j = 0; j < N * ta; j++) s.line(arcPt(n.p, hub.p, j / N), arcPt(n.p, hub.p, (j + 1) / N), C.blue4, 1.1, 0.75);
    if (ta >= 1) {
      for (let q = 0; q < 2; q++) { const u = ((time * 0.22 + i * 0.17 + q * 0.5) % 1); const dir = (i + q) % 2 ? u : 1 - u; s.dot(arcPt(n.p, hub.p, dir), 2.6, C.blue6, 0.95); }
    }
  });
  // collegamenti laterali tra domini (interoperabilità)
  const pairs = [[0, 1], [0, 4], [2, 5], [3, 1], [2, 4]];
  pairs.forEach(([a, b], i) => {
    const tl = easeOut(seq(t, 3.6 + i * 0.1, 4.4 + i * 0.1)); if (tl <= 0) return;
    const N = 24; for (let j = 0; j < N * tl; j += 2) s.line(arcPt(nodes[a].p, nodes[b].p, j / N, 20), arcPt(nodes[a].p, nodes[b].p, (j + 1) / N, 20), C.blue3, 1, 0.55);
  });
}

run(canvas, (time, reduce) => {
  s.begin();
  drawGrid(time); drawContours(time); drawBuildings(time); drawBridge(time); drawFactory(time); drawData(time, time);
}, { duration: 6 });
```

<a id="f92"></a>
### 92. `prototypes/scene-b.js`

103 righe

```js
// Concept B — Physical to Digital
// Un edificio viene "rilevato" (nuvola di punti con piano di scansione), diventa wireframe, poi modello
// informativo con solai; infine sotto di esso si separano i livelli cartografici collegati al modello.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from './engine.js';

const canvas = document.querySelector('canvas.scene');
const s = new Stage(canvas, { yaw: -0.6, pitch: 0.42, dist: 2400, scale: 0.92 });
s.cx = 0.7; s.cy = 0.6;
s.pointer(canvas.parentElement, 0.1);
const rnd = mulberry(11);

// volumi: basamento + torre arretrata
const vols = [
  { x: -120, z: -90, w: 240, d: 180, h: 96, floors: 3 },
  { x: -80, z: -60, w: 150, d: 120, h: 230, y0: 96, floors: 7 },
];
// campionamento punti sulle facce visibili (+ rumore da rilievo)
const pts = [];
vols.forEach((v) => {
  const y0 = v.y0 || 0; const faces = [
    (u, w) => [v.x + u * v.w, y0 + w * v.h, v.z + v.d],
    (u, w) => [v.x + v.w, y0 + w * v.h, v.z + u * v.d],
    (u, w) => [v.x + u * v.w, y0 + w * v.h, v.z],
    (u, w) => [v.x, y0 + w * v.h, v.z + u * v.d],
    (u, w) => [v.x + u * v.w, y0 + v.h, v.z + w * v.d],
  ];
  faces.forEach((f, fi) => { const n = fi === 4 ? 260 : 520; for (let i = 0; i < n; i++) { const q = f(rnd(), rnd()); pts.push([q[0] + (rnd() - 0.5) * 3, q[1] + (rnd() - 0.5) * 3, q[2] + (rnd() - 0.5) * 3, rnd()]); } });
});
// punti del terreno attorno (rilievo del contesto)
for (let i = 0; i < 900; i++) { const a = rnd() * TAU, r = 150 + rnd() * 230; pts.push([Math.cos(a) * r * 1.2, (rnd() - 0.5) * 2, Math.sin(a) * r, rnd()]); }

// livelli cartografici sotto l'edificio
const layerY = [-70, -150, -230];
const contourRings = Array.from({ length: 6 }, (_, k) => { const r0 = 60 + k * 34, ph = rnd() * TAU; return Array.from({ length: 56 }, (_, i) => { const a = (i / 56) * TAU; const r = r0 * (1 + 0.14 * Math.sin(a * 3 + ph)); return [130 + Math.cos(a) * r, 0, 40 + Math.sin(a) * r * 0.8]; }); });
const roads = [[[-380, 0, 30], [380, 0, 10]], [[-60, 0, -300], [-20, 0, 300]], [[160, 0, -300], [250, 0, 300]], [[-380, 0, -180], [380, 0, -220]]];
const parcels = Array.from({ length: 9 }, () => { const x = -340 + rnd() * 560, z = -260 + rnd() * 420; return [x, z, 50 + rnd() * 70, 40 + rnd() * 60]; });

function plane(y, alpha, t) {
  const E = 360 * easeOut(t);
  s.poly([[-E, y, -280], [E, y, -280], [E, y, 280], [-E, y, 280]], 'rgba(234,242,252,0.55)', C.line, 1, alpha);
}

run(canvas, (time, reduce) => {
  s.begin();
  const t = time;
  const scanY = lerp(-10, 340, easeInOut(seq(t, 0.2, 2.8)));      // piano di scansione
  const kWire = easeOut(seq(t, 2.4, 4.0));
  const kSolid = easeOut(seq(t, 3.8, 5.0));
  const kSplit = easeInOut(seq(t, 5.0, 7.0));
  const ctx = s.ctx;

  // livelli GIS che si separano (disegnati per primi: sono "sotto")
  if (kSplit > 0) {
    layerY.forEach((y, i) => {
      const yy = y * kSplit; const a = kSplit;
      plane(yy, a * 0.9, kSplit);
      if (i === 0) { roads.forEach(([p, q]) => s.line([p[0], yy, p[2]], [q[0], yy, q[2]], C.blue6, 2.2, a * 0.85)); }
      if (i === 1) { contourRings.forEach((ring, k) => { for (let j = 0; j < ring.length; j++) { const p = ring[j], q = ring[(j + 1) % ring.length]; s.line([p[0], yy, p[2]], [q[0], yy, q[2]], k % 2 ? C.blue3 : C.blue6, 1, a * 0.85); } }); }
      if (i === 2) { parcels.forEach(([x, z, w, d]) => s.poly([[x, yy, z], [x + w, yy, z], [x + w, yy, z + d], [x, yy, z + d]], null, C.blue7, 1, a * 0.6)); for (let g = -6; g <= 6; g++) { s.line([g * 60, yy, -280], [g * 60, yy, 280], C.line, 1, a * 0.7); } }
    });
    // collegamenti verticali modello ↔ livelli
    [[-120, -90], [120, 90], [120, -90], [-120, 90]].forEach(([x, z], i) => { for (let j = 0; j < 12; j += 2) { const y0 = lerp(0, layerY[2] * kSplit, j / 12), y1 = lerp(0, layerY[2] * kSplit, (j + 1) / 12); s.line([x, y0, z], [x, y1, z], C.blue4, 1, 0.8 * kSplit); } layerY.forEach((y) => s.dot([x, y * kSplit, z], 2.5, C.blue6, kSplit)); });
    s.label([360 * kSplit, layerY[0] * kSplit, 280], 'Reti e infrastrutture', C.navy, 11, 'left', 10, 4, kSplit);
    s.label([360 * kSplit, layerY[1] * kSplit, 280], 'Territorio', C.navy, 11, 'left', 10, 4, kSplit);
    s.label([360 * kSplit, layerY[2] * kSplit, 280], 'Urbanistica', C.navy, 11, 'left', 10, 4, kSplit);
  }

  // superfici del modello (solido) e solai
  if (kSolid > 0) {
    vols.forEach((v) => {
      const y0 = v.y0 || 0;
      s.poly([[v.x, y0, v.z + v.d], [v.x + v.w, y0, v.z + v.d], [v.x + v.w, y0 + v.h, v.z + v.d], [v.x, y0 + v.h, v.z + v.d]], 'rgba(188,216,251,0.42)', null, 1, kSolid);
      s.poly([[v.x + v.w, y0, v.z], [v.x + v.w, y0, v.z + v.d], [v.x + v.w, y0 + v.h, v.z + v.d], [v.x + v.w, y0 + v.h, v.z]], 'rgba(127,182,248,0.32)', null, 1, kSolid);
      s.poly([[v.x, y0 + v.h, v.z], [v.x + v.w, y0 + v.h, v.z], [v.x + v.w, y0 + v.h, v.z + v.d], [v.x, y0 + v.h, v.z + v.d]], 'rgba(234,242,252,0.8)', null, 1, kSolid);
      for (let f = 1; f < v.floors; f++) { const y = y0 + (v.h / v.floors) * f; s.line([v.x, y, v.z + v.d], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); s.line([v.x + v.w, y, v.z], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); }
    });
    // elemento selezionato con richiamo (informazioni associate)
    const sel = [70, 96 + 33 * 4, 60]; const P = s.dot(sel, 4, C.blue6, kSolid);
    const ctx2 = s.ctx; ctx2.globalAlpha = kSolid; ctx2.strokeStyle = C.navy; ctx2.lineWidth = 1; ctx2.beginPath(); ctx2.moveTo(P[0], P[1]); ctx2.lineTo(P[0] + 60, P[1] - 60); ctx2.lineTo(P[0] + 170, P[1] - 60); ctx2.stroke();
    ctx2.fillStyle = C.navy; ctx2.font = '500 11px "Mona Sans Mono", monospace'; ctx2.fillText('Modello BIM', P[0] + 64, P[1] - 66); ctx2.globalAlpha = 1;
  }

  // wireframe
  if (kWire > 0) vols.forEach((v) => s.box(v.x, v.y0 || 0, v.z, v.w, v.h, v.d, C.navy, 1.3, kWire));
  // colonne strutturali
  if (kWire > 0.5) for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) { const x = -120 + i * 80, z = -90 + j * 90; s.line([x, 0, z], [x, 96, z], C.blue6, 0.8, (kWire - 0.5) * 2 * 0.6); }

  // nuvola di punti
  const fadePts = 1 - 0.75 * kWire - 0.2 * kSolid;
  ctx.fillStyle = C.blue6;
  for (const q of pts) {
    if (q[1] > scanY) continue;
    const near = clamp(1 - (scanY - q[1]) / 26, 0, 1);
    const P = s.p(q[0], q[1], q[2]);
    ctx.globalAlpha = clamp((0.35 + 0.55 * q[3]) * fadePts + near * 0.6, 0, 1);
    ctx.fillStyle = near > 0.2 ? C.blue4 : C.blue6;
    const r = 1.1 * P[3] + near * 1.2; ctx.fillRect(P[0] - r / 2, P[1] - r / 2, r, r);
  }
  ctx.globalAlpha = 1;
  // piano di scansione
  if (t < 3.1) { const a = 1 - seq(t, 2.6, 3.1); s.poly([[-260, scanY, -200], [260, scanY, -200], [260, scanY, 200], [-260, scanY, 200]], 'rgba(54,142,245,0.07)', C.blue4, 1, a); s.label([260, scanY, 200], 'Nuvola di punti', C.navy, 11, 'left', 10, 4, a); }
}, { duration: 8 });
```

<a id="f93"></a>
### 93. `prototypes/scene-c.js`

58 righe

```js
// Concept C — Digital Intelligence Layers
// Sei livelli informativi (uno per ambito) partono compattati, si separano, si collegano con fasci verticali
// e restano "in respiro" con flussi di dati che li attraversano.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from './engine.js';

const canvas = document.querySelector('canvas.scene');
const s = new Stage(canvas, { yaw: -0.785, pitch: 0.56, dist: 2600, scale: 0.95 });
s.cx = 0.7; s.cy = 0.6;
s.pointer(canvas.parentElement, 0.1);
const rnd = mulberry(5);
const H = 170; // semilato del livello

const contour = Array.from({ length: 5 }, (_, k) => { const r0 = 26 + k * 26, ph = rnd() * 6; return Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * TAU; const r = r0 * (1 + 0.15 * Math.sin(a * 3 + ph)); return [Math.cos(a) * r - 20, Math.sin(a) * r + 10]; }); });
const assets = Array.from({ length: 30 }, (_, i) => [-130 + (i % 6) * 52, -110 + Math.floor(i / 6) * 55, rnd()]);
const mesh = Array.from({ length: 14 }, () => [(rnd() - 0.5) * 280, (rnd() - 0.5) * 280]);
const meshEdges = []; mesh.forEach((a, i) => { mesh.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1])]).filter(([j]) => j > i).sort((x, y) => x[1] - y[1]).slice(0, 2).forEach(([j]) => meshEdges.push([i, j])); });

const layers = [
  { id: 'GIS', draw: (y, a) => contour.forEach((r, k) => { for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; s.line([p[0], y, p[1]], [q[0], y, q[1]], k % 2 ? C.blue3 : C.blue6, 1, a); } }) },
  { id: 'BIM', draw: (y, a) => { const L = [[-120, -120, 120, -120], [120, -120, 120, 120], [120, 120, -120, 120], [-120, 120, -120, -120], [-120, -20, 40, -20], [40, -120, 40, 120], [40, 40, 120, 40], [-40, -20, -40, 120]]; L.forEach(([x1, z1, x2, z2]) => s.line([x1, y, z1], [x2, y, z2], C.navy, 1.4, a)); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) s.poly([[i * 80 - 5, y, j * 80 - 5], [i * 80 + 5, y, j * 80 - 5], [i * 80 + 5, y, j * 80 + 5], [i * 80 - 5, y, j * 80 + 5]], C.blue6, null, 1, a * 0.8); } },
  { id: 'Manufacturing', draw: (y, a) => { const ring = (r, col, w) => { for (let i = 0; i < 48; i++) { const a0 = (i / 48) * TAU, a1 = ((i + 1) / 48) * TAU; s.line([Math.cos(a0) * r, y, Math.sin(a0) * r], [Math.cos(a1) * r, y, Math.sin(a1) * r], col, w, a); } }; ring(120, C.navy, 1.4); ring(70, C.blue6, 1.2); ring(30, C.navy, 1.2); for (let k = 0; k < 8; k++) { const ang = (k / 8) * TAU; const cx = Math.cos(ang) * 96, cz = Math.sin(ang) * 96; for (let i = 0; i < 16; i++) { const a0 = (i / 16) * TAU, a1 = ((i + 1) / 16) * TAU; s.line([cx + Math.cos(a0) * 8, y, cz + Math.sin(a0) * 8], [cx + Math.cos(a1) * 8, y, cz + Math.sin(a1) * 8], C.blue6, 1, a); } } } },
  { id: 'Asset Management', draw: (y, a, time) => assets.forEach(([x, z, r], i) => { s.poly([[x - 9, y, z - 9], [x + 9, y, z - 9], [x + 9, y, z + 9], [x - 9, y, z + 9]], null, C.blue7, 1, a * 0.8); if (r > 0.55) s.dot([x, y, z], 3.2, r > 0.86 ? C.blue4 : C.blue6, a * (0.6 + 0.4 * Math.sin(time * 2 + i))); }) },
  { id: 'Soluzioni IT', draw: (y, a) => { meshEdges.forEach(([i, j]) => s.line([mesh[i][0], y, mesh[i][1]], [mesh[j][0], y, mesh[j][1]], C.blue6, 1, a * 0.9)); mesh.forEach((m) => s.dot([m[0], y, m[1]], 3, C.navy, a)); } },
  { id: 'System Integration', draw: (y, a, time) => { const n = 7; const hub = [0, y, 0]; for (let k = 0; k < n; k++) { const ang = (k / n) * TAU + 0.3; const p = [Math.cos(ang) * 120, y, Math.sin(ang) * 120]; s.line(hub, p, C.blue4, 1.2, a); s.dot(p, 4, C.blue6, a); const u = (time * 0.4 + k / n) % 1; s.dot([lerp(p[0], 0, u), y, lerp(p[2], 0, u)], 2.4, C.blue4, a); } s.dot(hub, 7, C.navy, a); s.ring(hub, 15, C.blue4, 1, a * 0.6); } },
];

run(canvas, (time, reduce) => {
  s.begin();
  const kIn = easeOut(seq(time, 0, 1.4));
  const kSplit = easeInOut(seq(time, 1.2, 3.4));
  const breathe = reduce ? 0 : Math.sin(time * 0.6) * 0.04 * seq(time, 3.4, 4.4);
  const gap = lerp(10, 74, kSplit) * (1 + breathe);
  const base = -((layers.length - 1) * gap) / 2 + 40;

  // fasci verticali (sotto i piani, disegnati prima)
  const kBeam = easeOut(seq(time, 2.8, 4.0));
  const corners = [[-H, -H], [H, -H], [H, H], [-H, H]];
  if (kBeam > 0) {
    const yTop = base + (layers.length - 1) * gap;
    corners.forEach(([x, z]) => s.line([x, base, z], [x, lerp(base, yTop, kBeam), z], C.line, 1, 0.9));
    [[0, 0], [60, -40], [-80, 70]].forEach(([x, z], i) => {
      s.line([x, base, z], [x, lerp(base, yTop, kBeam), z], C.blue4, 1.2, 0.7);
      if (kBeam >= 1 && !reduce) { for (let q = 0; q < 2; q++) { const u = (time * 0.28 + i * 0.3 + q * 0.5) % 1; s.dot([x, lerp(base, yTop, i % 2 ? 1 - u : u), z], 3, C.blue6, 0.95); } }
    });
  }

  layers.forEach((L, i) => {
    const y = base + i * gap;
    const a = clamp(kIn * 1.4 - i * 0.08, 0, 1);
    const rot = (i - 2.5) * 0.04 * kSplit; const cr = Math.cos(rot), sr = Math.sin(rot);
    const pts = corners.map(([x, z]) => [x * cr - z * sr, y, x * sr + z * cr]);
    s.poly(pts, i === layers.length - 1 ? 'rgba(4,30,66,0.06)' : 'rgba(255,255,255,0.86)', C.line, 1, a);
    s.poly(pts, 'rgba(234,242,252,0.5)', null, 1, a * 0.6);
    L.draw(y, a * (0.35 + 0.65 * kSplit), time);
    s.label([pts[1][0], y, pts[1][2]], L.id, C.navy, 11, 'left', 12, 4, a * kSplit);
  });
}, { duration: 6 });
```
