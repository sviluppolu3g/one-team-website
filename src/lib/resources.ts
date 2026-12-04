// Risorse (richiesta LU3G 04/12): articoli con pagina interna, eventi con calendario e filtri.
// Solo dati reali da content/dynamic.json; gli eventi di esempio del calendario sono marcati e disattivabili (DEMO_EVENTS).
import { dynamic } from './content';

const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const fromUrl = (u: string) => { try { const p = new URL(u).pathname.split('/').filter(Boolean); return p[p.length - 1]; } catch { return ''; } };

export type Article = { slug: string; title: string; date?: string; category?: string; tags: string[]; excerpt?: string; url: string; source?: string; image?: string };
const seen = new Set<string>();
export const articles: Article[] = [...dynamic.news]
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  .map((n) => {
    let s = slugify(fromUrl(n.url) || n.title) || slugify(n.title);
    while (seen.has(s)) s += '-2';
    seen.add(s);
    return { slug: s, title: n.title, date: n.date, category: n.category, tags: n.tags ?? (n.category ? [n.category] : []), excerpt: n.excerpt ?? undefined, url: n.url, source: n.source, image: n.image ?? undefined };
  });
export const articleHref = (a: Article) => `/risorse/news/${a.slug}`;
export const articlesFor = (topic?: string) => (topic ? articles.filter((a) => a.category === topic || a.tags.includes(topic)) : articles);
export const BLOG_OF: Record<string, string> = { BIM: '/risorse/bim-blog', GIS: '/risorse/gis-blog', Manufacturing: '/risorse/manufacturing-blog' };
export const fmtDate = (d?: string) => (d ? new Date(d).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

// ---- eventi ----
const TAG: Record<string, string[]> = {
  'live-event': ['Live event'], 'eventi-formazione': ['Formazione'], webcast: ['Webcast'],
  BIM: ['BIM'], Manufacturing: ['Manufacturing'], 'BIM/Manufacturing': ['BIM', 'Manufacturing'], 'Infrastrutture/Acqua': ['Infrastrutture'],
};
export type Ev = { title: string; date: string; mode?: string; location?: string; url?: string; image?: string; tags: string[]; demo?: boolean };
const modeTag = (m?: string) => (m?.startsWith('Online') ? 'Online' : m?.startsWith('In presenza') ? 'In presenza' : undefined);
const toEv = (e: any): Ev => ({ title: e.title, date: e.date, mode: e.mode ?? undefined, location: e.location ?? undefined, url: e.url, image: e.image ?? undefined,
  tags: [...new Set([modeTag(e.mode), ...(e.category ?? []).flatMap((c: string) => TAG[c] ?? [])].filter(Boolean) as string[])] });
const today = new Date().toISOString().slice(0, 10);
export const pastEvents: Ev[] = dynamic.events.filter((e) => e.date && e.date < today).sort((a, b) => b.date.localeCompare(a.date)).map(toEv);
export const realFuture: Ev[] = dynamic.events.filter((e) => e.date && e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).map(toEv);

// Calendario simulato (richiesta LU3G 04/12): eventi DI ESEMPIO, chiaramente marcati, finché non ci sono eventi futuri reali.
export const DEMO_EVENTS = true;
const addDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const demo: Ev[] = [
  { title: 'Evento di esempio · Webinar BIM', date: addDays(9), mode: 'Online (webinar)', tags: ['Online', 'BIM'], demo: true },
  { title: 'Evento di esempio · Live event GIS', date: addDays(16), mode: 'In presenza', location: 'Milano', tags: ['In presenza', 'Live event'], demo: true },
  { title: 'Evento di esempio · Corso Manufacturing', date: addDays(30), mode: 'Online (webinar)', tags: ['Online', 'Formazione', 'Manufacturing'], demo: true },
  { title: 'Evento di esempio · Webcast Asset Management', date: addDays(44), mode: 'Online (webinar)', tags: ['Online', 'Webcast'], demo: true },
];
export const futureEvents: Ev[] = realFuture.length || !DEMO_EVENTS ? realFuture : demo;
