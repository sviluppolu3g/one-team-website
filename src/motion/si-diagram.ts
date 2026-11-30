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
