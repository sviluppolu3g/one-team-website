// Mini motore 3D per Canvas 2D: proiezione prospettica, rotazione camera, primitive a linee e punti.
// Usato dai prototipi della hero; nessuna dipendenza.
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const seq = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

export function mulberry(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export class Stage {
  constructor(canvas, opts = {}) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.yaw = opts.yaw ?? -0.62; this.pitch = opts.pitch ?? 0.52; this.dist = opts.dist ?? 1600; this.scale = opts.scale ?? 1;
    this.cx = 0.5; this.cy = 0.55; this.tyaw = this.yaw; this.tpitch = this.pitch;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.resize(); new ResizeObserver(() => this.resize()).observe(canvas);
  }
  resize() { const r = this.c.getBoundingClientRect(); this.w = r.width; this.h = r.height; this.c.width = Math.round(r.width * this.dpr); this.c.height = Math.round(r.height * this.dpr); this.unit = Math.min(this.w, this.h * 1.35) / 1000 * this.scale; }
  begin() { const { ctx } = this; ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.clearRect(0, 0, this.w, this.h); this.yaw = lerp(this.yaw, this.tyaw, 0.06); this.pitch = lerp(this.pitch, this.tpitch, 0.06); this.cy_ = Math.cos(this.yaw); this.sy_ = Math.sin(this.yaw); this.cp_ = Math.cos(this.pitch); this.sp_ = Math.sin(this.pitch); }
  // x: est, y: alto, z: sud
  p(x, y, z) {
    const X = x * this.cy_ - z * this.sy_; const Z0 = x * this.sy_ + z * this.cy_;
    const Y = y * this.cp_ - Z0 * this.sp_; const Z = y * this.sp_ + Z0 * this.cp_;
    const f = this.dist / (this.dist + Z);
    return [this.w * this.cx + X * f * this.unit, this.h * this.cy - Y * f * this.unit, Z, f];
  }
  line(a, b, color, width = 1, alpha = 1) { const { ctx } = this; const A = this.p(...a), B = this.p(...b); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.globalAlpha = 1; }
  // linea disegnata parzialmente (t 0..1) — per animazioni di tracciamento
  lineT(a, b, t, color, width = 1, alpha = 1) { if (t <= 0) return; const e = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; this.line(a, e, color, width, alpha); }
  poly(pts, fill, stroke, width = 1, alpha = 1) { const { ctx } = this; ctx.globalAlpha = alpha; ctx.beginPath(); pts.forEach((q, i) => { const P = this.p(...q); i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); }); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); } ctx.globalAlpha = 1; }
  dot(q, r, color, alpha = 1) { const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.fill(); ctx.globalAlpha = 1; return P; }
  ring(q, r, color, width = 1, alpha = 1) { const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; return P; }
  label(q, text, color, size = 11, align = 'left', dx = 8, dy = 4, alpha = 1) { const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `500 ${size}px "Mona Sans Mono", ui-monospace, monospace`; ctx.textAlign = align; ctx.fillText(text, P[0] + dx, P[1] + dy); ctx.globalAlpha = 1; return P; }
  // parallelepipedo a spigoli; t controlla il tracciamento progressivo degli spigoli
  box(x, y, z, w, h, d, color, width = 1, t = 1, alpha = 1) {
    const v = [[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d], [x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]];
    const e = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [7, 4]];
    e.forEach(([a, b], i) => { const k = clamp(t * e.length - i, 0, 1); this.lineT(v[a], v[b], k, color, width, alpha); });
    return v;
  }
  pointer(el, amount = 0.12) {
    const onMove = (ev) => { const r = el.getBoundingClientRect(); const nx = (ev.clientX - r.left) / r.width - 0.5; const ny = (ev.clientY - r.top) / r.height - 0.5; this.tyaw = this.baseYaw + nx * amount * 2; this.tpitch = this.basePitch + ny * amount; };
    this.baseYaw = this.yaw; this.basePitch = this.pitch;
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', () => { this.tyaw = this.baseYaw; this.tpitch = this.basePitch; });
  }
}

/** Avvia il ciclo di disegno solo quando visibile e rispetta prefers-reduced-motion (disegna lo stato finale statico) */
export function run(canvas, draw, { duration = 0 } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, visible = true, t0 = performance.now();
  const frame = (now) => { draw((now - t0) / 1000, reduce); if (!reduce && visible) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } }).observe(canvas);
  if (reduce) { requestAnimationFrame(() => draw(duration || 99, true)); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else if (!reduce && visible) raf = requestAnimationFrame(frame); });
  raf = requestAnimationFrame(frame);
}

export const C = { navy: '#041e42', blue7: '#103c80', blue6: '#005bc4', blue4: '#368ef5', blue3: '#7fb6f8', blue2: '#bcd8fb', ice: '#eaf2fc', grey: '#8a9bb0', line: '#c9d6e6' };
