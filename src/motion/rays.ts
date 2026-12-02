// Hero: fasci di luce che seguono il movimento del mouse (sostituisce il "neon" che scorreva, richiesta LU3G 02/12).
// Canvas 2D, fusione additiva. Ogni fascio è una catena di punti che insegue il puntatore con un'inerzia diversa:
// il ritardo tra i fasci crea le scie luminose. Senza mouse il bersaglio deriva lentamente da solo.
export function initRays(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  let W = 0, H = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  // bersaglio (puntatore) e fasci
  const target = { x: W * 0.62, y: H * 0.55 }, pointer = { x: target.x, y: target.y, active: false, last: 0 };
  const N = 9, LEN = 64;
  type Beam = { pts: { x: number; y: number }[]; k: number; off: number; hue: number; w: number };
  const beams: Beam[] = Array.from({ length: N }, (_, i) => ({
    pts: Array.from({ length: LEN }, () => ({ x: target.x, y: target.y })),
    k: 0.035 + i * 0.012,           // velocità d'inseguimento della testa
    off: (i - (N - 1) / 2) * 0.9,  // sfasamento della deriva laterale
    hue: 205 + i * 4,              // blu → azzurro
    w: 1.2 + (i % 3) * 0.9,
  }));

  addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) { pointer.active = false; return; }
    pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.active = true; pointer.last = performance.now();
  }, { passive: true });

  let visible = true, raf = 0;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }).observe(canvas);

  // un unico tracciato morbido per passata; l'intensità sfuma dalla testa alla coda con un gradiente lineare
  const drawBeam = (b: Beam) => {
    const p = b.pts, head = p[0], tail = p[p.length - 1];
    if (Math.hypot(head.x - tail.x, head.y - tail.y) < 2) return;
    const passes: [number, number, number][] = [[22, 0.06, 60], [7, 0.14, 70], [1.1, 0.85, 93]];
    for (const [mul, alpha, light] of passes) {
      const grad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
      grad.addColorStop(0, `hsla(${b.hue}, 95%, ${light}%, ${alpha})`);
      grad.addColorStop(0.35, `hsla(${b.hue}, 95%, ${light}%, ${alpha * 0.55})`);
      grad.addColorStop(1, `hsla(${b.hue}, 95%, ${light}%, 0)`);
      ctx.strokeStyle = grad; ctx.lineWidth = b.w * mul;
      ctx.beginPath(); ctx.moveTo(head.x, head.y);
      for (let i = 1; i < p.length - 1; i++) { const mx = (p[i].x + p[i + 1].x) / 2, my = (p[i].y + p[i + 1].y) / 2; ctx.quadraticCurveTo(p[i].x, p[i].y, mx, my); }
      ctx.stroke();
    }
  };

  function frame(now: number) {
    raf = 0;
    if (!visible) return;
    const t = now / 1000;
    // senza movimento recente il bersaglio deriva su una traiettoria morbida
    const idle = !pointer.active || now - pointer.last > 2500;
    const ix = W * (0.62 + 0.18 * Math.sin(t * 0.31)), iy = H * (0.52 + 0.16 * Math.sin(t * 0.47 + 1.3));
    target.x += ((idle ? ix : pointer.x) - target.x) * 0.08;
    target.y += ((idle ? iy : pointer.y) - target.y) * 0.08;

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    // bagliore morbido attorno al bersaglio
    const g = ctx.createRadialGradient(target.x, target.y, 0, target.x, target.y, Math.max(W, H) * 0.28);
    g.addColorStop(0, 'rgba(120, 180, 255, 0.16)'); g.addColorStop(1, 'rgba(120, 180, 255, 0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    for (const b of beams) {
      const head = b.pts[0];
      const sway = 24 * Math.sin(t * 0.9 + b.off * 1.7);
      head.x += (target.x + b.off * 22 - head.x) * b.k;
      head.y += (target.y + sway - head.y) * b.k;
      for (let i = 1; i < b.pts.length; i++) {
        const a = b.pts[i], prev = b.pts[i - 1];
        a.x += (prev.x - a.x) * 0.22; a.y += (prev.y - a.y) * 0.22;
      }
      drawBeam(b);
    }
    ctx.globalCompositeOperation = 'source-over';
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
}
