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
    orbit(root, () => locked !== null || root.classList.contains('has-active'));
  });
}

// Orbita lenta 3D: la rete ruota piano attorno all'hub, come vista in prospettiva.
// Ogni nodo parte dalla sua posizione del disegno (angolo e distanza dall'hub), poi gira su un'ellisse:
// i nodi "dietro" (in alto) si rimpiccioliscono e sfumano, quelli "davanti" (in basso) crescono.
// Linee, punti ed etichette seguono i nodi. Si ferma quando un nodo è selezionato o la sezione non è visibile.
function orbit(root: HTMLElement, paused: () => boolean) {
  const W = 1000, H = 560, HX = 50, HY = 50;
  const lis = [...root.querySelectorAll<HTMLLIElement>('.sid-nodes li')];
  const btns = lis.map((li) => li.querySelector<HTMLElement>('[data-node]')!);
  const ids = btns.map((b) => b.dataset.node!);
  const base = lis.map((li) => ({ x: parseFloat(li.style.left), y: parseFloat(li.style.top) }));
  const nodes = base.map((p, i) => {
    const dx = (p.x - HX) / 45, dy = (p.y - HY) / 45;
    return { a: Math.atan2(dy, dx), r: Math.min(1.05, Math.hypot(dx, dy)), bob: (i % 3 - 1) * 2.2 };
  });
  const dotEls = Object.fromEntries([...root.querySelectorAll<SVGGElement>('.sid-dot')].map((d) => [d.dataset.id!, [...d.querySelectorAll('circle')]]));
  const edges = [...root.querySelectorAll<SVGGElement>('.sid-edge')].map((g) => ({ g, a: g.dataset.a!, b: g.dataset.b!, paths: [...g.querySelectorAll('path')], hub: g.classList.contains('sid-edge-hub') }));
  const curve = (a: number[], b: number[], bend: number) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; const dx = b[0] - a[0], dy = b[1] - a[1]; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${(mx - dy * bend).toFixed(1)} ${(my + dx * bend).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
  const hubPx = [(HX / 100) * W, (HY / 100) * H];
  let phi = 0, last = 0, visible = false;
  // l'SVG mantiene le proporzioni (letterbox): converto le coordinate del disegno in % del contenitore
  let fit = { sx: 1, sy: 1, ox: 0, oy: 0 };
  const measure = () => { const cw = root.clientWidth, ch = root.clientHeight; if (!cw || !ch) return; const k = Math.min(cw / W, ch / H); fit = { sx: (W * k) / cw, sy: (H * k) / ch, ox: (cw - W * k) / 2 / cw * 100, oy: (ch - H * k) / 2 / ch * 100 }; };
  measure(); addEventListener('resize', measure);
  const pos: Record<string, { x: number; y: number; d: number }> = {};
  const frame = (t: number) => {
    const dt = last ? Math.min(64, t - last) : 0; last = t;
    if (!paused()) phi += dt * (Math.PI * 2 / 70000); // un giro ogni 70 s
    nodes.forEach((n, i) => {
      const ang = n.a + phi;
      const depth = Math.sin(ang); // -1 dietro (in alto) … +1 davanti (in basso)
      const x = HX + Math.cos(ang) * n.r * 45;
      const y = HY + depth * n.r * 42 + n.bob;
      pos[ids[i]] = { x, y, d: depth };
      const k = 0.78 + 0.22 * (depth + 1) / 2;
      lis[i].style.left = (fit.ox + x * fit.sx).toFixed(2) + '%';
      lis[i].style.top = (fit.oy + y * fit.sy).toFixed(2) + '%';
      lis[i].style.transform = `translate(-50%, -50%) scale(${k.toFixed(3)})`;
      lis[i].style.opacity = (0.5 + 0.5 * (depth + 1) / 2).toFixed(3);
      lis[i].style.zIndex = String(Math.round((depth + 1) * 10));
      const c = dotEls[ids[i]];
      if (c) { const px = (x / 100) * W, py = (y / 100) * H; c[0].setAttribute('cx', px.toFixed(1)); c[0].setAttribute('cy', py.toFixed(1)); c[0].setAttribute('r', (16 * k).toFixed(1)); c[1].setAttribute('cx', px.toFixed(1)); c[1].setAttribute('cy', py.toFixed(1)); c[1].setAttribute('r', (5.5 * k).toFixed(1)); (c[0].parentNode as SVGGElement).style.opacity = (0.45 + 0.55 * (depth + 1) / 2).toFixed(3); }
    });
    edges.forEach((e) => {
      const A = pos[e.a]; if (!A) return;
      const pa = [(A.x / 100) * W, (A.y / 100) * H];
      const B = e.hub ? null : pos[e.b];
      const pb = e.hub ? hubPx : B ? [(B.x / 100) * W, (B.y / 100) * H] : null; if (!pb) return;
      const d = curve(pa, pb, e.hub ? 0.08 : 0.18);
      e.paths.forEach((p) => p.setAttribute('d', d));
      const depth = e.hub ? A.d : (A.d + B!.d) / 2;
      e.g.style.opacity = (0.4 + 0.6 * (depth + 1) / 2).toFixed(3);
    });
    if (visible) requestAnimationFrame(frame); else last = 0;
  };
  new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(frame); }).observe(root);
}
