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
