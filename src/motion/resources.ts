// Risorse: filtri + "Mostra altri" sugli archivi, calendario dei prossimi appuntamenti.
export function initResources() {
  document.querySelectorAll<HTMLElement>('[data-rs-archive]').forEach((root) => {
    const per = Number(root.dataset.page || 6);
    const items = [...root.querySelectorAll<HTMLElement>('[data-topic]')];
    const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-f]')];
    const more = root.querySelector<HTMLButtonElement>('[data-more]');
    const empty = root.querySelector<HTMLElement>('[data-empty]');
    let f = '*'; let shown = per;
    const match = (it: HTMLElement) => f === '*' || (it.dataset.topic ?? '').split('|').includes(f);
    const render = () => {
      const ok = items.filter(match);
      items.forEach((it) => { it.hidden = true; });
      ok.forEach((it, i) => { it.hidden = i >= shown; });
      if (more) more.hidden = ok.length <= shown;
      if (empty) empty.hidden = ok.length > 0;
    };
    chips.forEach((c) => c.addEventListener('click', () => { chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c))); f = c.dataset.f || '*'; shown = per; render(); }));
    more?.addEventListener('click', () => { const first = items.filter(match)[shown]; shown += per; render(); first?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }); });
    render();
  });

  document.querySelectorAll<HTMLElement>('[data-cal]').forEach((cal) => {
    const evs: { date: string; title: string }[] = JSON.parse(cal.dataset.events || '[]');
    const grid = cal.querySelector<HTMLElement>('[data-cal-grid]')!;
    const label = cal.querySelector<HTMLElement>('[data-cal-month]')!;
    const items = [...cal.querySelectorAll<HTMLElement>('[data-cal-list] [data-date]')];
    const first = evs[0]?.date ? new Date(evs[0].date) : new Date();
    let y = first.getFullYear(); let m = first.getMonth();
    const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const todayIso = iso(new Date());
    const pick = (d: string) => { items.forEach((it) => it.classList.toggle('is-on', it.dataset.date === d)); const it = items.find((x) => x.dataset.date === d); it?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    const draw = () => {
      label.textContent = new Date(y, m, 1).toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
      const start = (new Date(y, m, 1).getDay() + 6) % 7; const days = new Date(y, m + 1, 0).getDate();
      grid.innerHTML = '';
      for (let i = 0; i < start; i++) grid.appendChild(document.createElement('span'));
      for (let d = 1; d <= days; d++) {
        const ds = iso(new Date(y, m, d)); const has = evs.filter((e) => e.date === ds);
        const el = document.createElement(has.length ? 'button' : 'span');
        el.className = 'rs-cal-day' + (has.length ? ' has-ev' : '') + (ds === todayIso ? ' is-today' : '') + (ds < todayIso ? ' is-past' : '');
        el.textContent = String(d);
        if (has.length) { (el as HTMLButtonElement).type = 'button'; el.setAttribute('aria-label', `${d}: ${has.map((e) => e.title).join(', ')}`); el.addEventListener('click', () => pick(ds)); }
        grid.appendChild(el);
      }
    };
    cal.querySelector('[data-cal-prev]')?.addEventListener('click', () => { m--; if (m < 0) { m = 11; y--; } draw(); });
    cal.querySelector('[data-cal-next]')?.addEventListener('click', () => { m++; if (m > 11) { m = 0; y++; } draw(); });
    draw();
  });
}
