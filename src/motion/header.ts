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
      const hold = +(header.dataset.holdUntil || 0); // la hero scenografica tiene l'header visibile
      if (goingDown && y > 280 && y > hold) header.classList.add('is-hidden');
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
