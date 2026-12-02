// Fasci di luce che seguono il movimento del mouse (richiesta LU3G 02/12).
// Un solo "motore" per tutta la pagina: i fasci vivono in coordinate di viewport e ogni canvas registrato
// (hero, blocco valore, ricerca, CTA finale, footer) ne disegna la porzione che lo attraversa.
// Così i fasci passano da una sezione blu all'altra senza stacco, come se fossero un'unica superficie.
// Canvas 2D, fusione additiva. Ogni fascio è una catena di punti che insegue il puntatore con un'inerzia diversa.
type Layer = { c: HTMLCanvasElement; ctx: CanvasRenderingContext2D; w: number; h: number; on: boolean };
type Beam = { pts: { x: number; y: number }[]; k: number; off: number; hue: number; w: number };

const layers: Layer[] = [];
let started = false;

export function initRays(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  const L: Layer = { c: canvas, ctx, w: 0, h: 0, on: false };
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    L.w = r.width; L.h = r.height;
    canvas.width = Math.round(L.w * DPR); canvas.height = Math.round(L.h * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([en]) => { L.on = en.isIntersecting; if (L.on) kick(); }).observe(canvas);
  layers.push(L);
  if (!started) { started = true; start(DPR); }
}

let kick = () => {};

function start(DPR: number) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vw = () => innerWidth, vh = () => innerHeight;
  const target = { x: vw() * 0.62, y: vh() * 0.55 }, pointer = { x: target.x, y: target.y, active: false, last: 0 };
  const N = 9, LEN = 40;
  const beams: Beam[] = Array.from({ length: N }, (_, i) => ({
    pts: Array.from({ length: LEN }, () => ({ x: target.x, y: target.y })),
    k: 0.035 + i * 0.012,           // velocità d'inseguimento della testa
    off: (i - (N - 1) / 2) * 0.9,  // sfasamento della deriva laterale
    hue: 205 + i * 4,              // blu → azzurro
    w: 1.2 + (i % 3) * 0.9,
  }));

  // il puntatore guida i fasci solo quando si trova sopra una zona con i fasci
  addEventListener('pointermove', (e) => {
    const over = layers.some((l) => { if (!l.on) return false; const r = l.c.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
    pointer.active = over;
    if (over) { pointer.x = e.clientX; pointer.y = e.clientY; pointer.last = performance.now(); }
  }, { passive: true });
  // durante lo scroll il mouse resta fermo sullo schermo: i fasci restano dove sono in viewport e scorrono tra le sezioni

  const passes: [number, number, number][] = [[22, 0.06, 60], [7, 0.14, 70], [1.1, 0.85, 93]];
  const drawBeam = (ctx: CanvasRenderingContext2D, b: Beam) => {
    const p = b.pts, head = p[0], tail = p[p.length - 1];
    if (Math.hypot(head.x - tail.x, head.y - tail.y) < 2) return;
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

  let raf = 0;
  kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function frame(now: number) {
    raf = 0;
    const live = layers.filter((l) => l.on);
    if (!live.length) return;
    const t = now / 1000, W = vw(), H = vh();
    const idle = !pointer.active || now - pointer.last > 2500;
    const ix = W * (0.62 + 0.18 * Math.sin(t * 0.31)), iy = H * (0.52 + 0.16 * Math.sin(t * 0.47 + 1.3));
    target.x += ((idle ? ix : pointer.x) - target.x) * 0.08;
    target.y += ((idle ? iy : pointer.y) - target.y) * 0.08;

    for (const b of beams) {
      const head = b.pts[0];
      const sway = 24 * Math.sin(t * 0.9 + b.off * 1.7);
      head.x += (target.x + b.off * 22 - head.x) * b.k;
      head.y += (target.y + sway - head.y) * b.k;
      for (let i = 1; i < b.pts.length; i++) {
        const a = b.pts[i], prev = b.pts[i - 1];
        a.x += (prev.x - a.x) * 0.3; a.y += (prev.y - a.y) * 0.3;
      }
    }

    for (const l of live) {
      const r = l.c.getBoundingClientRect(), ctx = l.ctx;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, l.w, l.h);
      ctx.translate(-r.left, -r.top);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      const R = Math.max(W, H) * 0.28;
      if (target.y + R > r.top && target.y - R < r.bottom) {
        const g = ctx.createRadialGradient(target.x, target.y, 0, target.x, target.y, R);
        g.addColorStop(0, 'rgba(120, 180, 255, 0.16)'); g.addColorStop(1, 'rgba(120, 180, 255, 0)');
        ctx.fillStyle = g; ctx.fillRect(r.left, r.top, l.w, l.h);
      }
      for (const b of beams) drawBeam(ctx, b);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  kick();
}
