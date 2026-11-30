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
