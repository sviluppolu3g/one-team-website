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
