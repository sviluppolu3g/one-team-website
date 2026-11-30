// @ts-nocheck
// Mini motore 3D per Canvas 2D condiviso dalle motion graphic (hero e aree). Origine: prototypes/engine.js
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
    this.cx = 0.5; this.cy = 0.55; this.tyaw = this.yaw; this.tpitch = this.pitch; this.batch = new Map();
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
  line(a, b, color, width = 1, alpha = 1) {
    if (alpha <= 0.01) return;
    const A = this.p(...a), B = this.p(...b);
    const key = color + '|' + width + '|' + Math.round(alpha * 20) / 20;
    let g = this.batch.get(key); if (!g) { g = []; this.batch.set(key, g); }
    g.push(A[0], A[1], B[0], B[1]);
  }
  flush() {
    if (!this.batch.size) return; const { ctx } = this;
    for (const [key, g] of this.batch) { const [color, width, alpha] = key.split('|'); ctx.globalAlpha = +alpha; ctx.strokeStyle = color; ctx.lineWidth = +width; ctx.beginPath(); for (let i = 0; i < g.length; i += 4) { ctx.moveTo(g[i], g[i + 1]); ctx.lineTo(g[i + 2], g[i + 3]); } ctx.stroke(); }
    ctx.globalAlpha = 1; this.batch.clear();
  }
  // linea disegnata parzialmente (t 0..1) — per animazioni di tracciamento
  lineT(a, b, t, color, width = 1, alpha = 1) { if (t <= 0) return; const e = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; this.line(a, e, color, width, alpha); }
  poly(pts, fill, stroke, width = 1, alpha = 1) { if (fill && DARK) fill = fill.replace(/rgba\((255,\s*255,\s*255|234,\s*242,\s*252),/, 'rgba(4,25,56,'); this.flush(); const { ctx } = this; ctx.globalAlpha = alpha; ctx.beginPath(); pts.forEach((q, i) => { const P = this.p(...q); i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); }); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); } ctx.globalAlpha = 1; }
  dot(q, r, color, alpha = 1) { this.flush(); const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.fill(); ctx.globalAlpha = 1; return P; }
  ring(q, r, color, width = 1, alpha = 1) { this.flush(); const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.arc(P[0], P[1], r * P[3], 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; return P; }
  label(q, text, color, size = 11, align = 'left', dx = 8, dy = 4, alpha = 1) { this.flush(); const { ctx } = this; const P = this.p(...q); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `500 ${size}px "Mona Sans Mono", ui-monospace, monospace`; ctx.textAlign = align; ctx.fillText(text, P[0] + dx, P[1] + dy); ctx.globalAlpha = 1; return P; }
  // parallelepipedo a spigoli; t controlla il tracciamento progressivo degli spigoli
  box(x, y, z, w, h, d, color, width = 1, t = 1, alpha = 1) {
    const v = [[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d], [x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]];
    const e = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [7, 4]];
    e.forEach(([a, b], i) => { const k = clamp(t * e.length - i, 0, 1); this.lineT(v[a], v[b], k, color, width, alpha); });
    return v;
  }
  pointer(el, amount = 0.12) {
    const onMove = (ev) => { if (ev.pointerType && ev.pointerType !== 'mouse') return; const r = el.getBoundingClientRect(); const nx = (ev.clientX - r.left) / r.width - 0.5; const ny = (ev.clientY - r.top) / r.height - 0.5; this.tyaw = this.baseYaw + nx * amount * 2; this.tpitch = this.basePitch + ny * amount; this.onMove && this.onMove(); };
    this.baseYaw = this.yaw; this.basePitch = this.pitch;
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', () => { this.tyaw = this.baseYaw; this.tpitch = this.basePitch; this.onMove && this.onMove(); });
  }
}

/**
 * Avvia il ciclo di disegno solo quando visibile; rispetta prefers-reduced-motion (disegna lo stato finale statico).
 * loop:false → dopo "duration" il ciclo si ferma e riparte solo per il parallasse del puntatore (nessun consumo a riposo).
 */
export function run(canvas, draw, { duration = 0, loop = false, stage = null } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, visible = true, running = false; const t0 = performance.now();
  const settled = () => !loop && (performance.now() - t0) / 1000 > duration + 0.5 && (!stage || (Math.abs(stage.yaw - stage.tyaw) < 0.0008 && Math.abs(stage.pitch - stage.tpitch) < 0.0008));
  const frame = (now) => { draw((now - t0) / 1000, reduce); stage && stage.flush(); if (!reduce && visible && !settled()) raf = requestAnimationFrame(frame); else running = false; };
  const kick = () => { if (reduce || !visible || running) return; running = true; raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); else { cancelAnimationFrame(raf); running = false; } }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); running = false; } else kick(); });
  new ResizeObserver(() => { if (reduce) { draw(duration || 99, true); stage && stage.flush(); } else kick(); }).observe(canvas);
  if (stage) stage.onMove = kick;
  if (reduce) requestAnimationFrame(() => { draw(duration || 99, true); stage && stage.flush(); }); else kick();
  return kick;
}

const DARK = typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark';
export const C = { navy: '#041e42', blue7: '#103c80', blue6: '#005bc4', blue4: '#368ef5', blue3: '#7fb6f8', blue2: '#bcd8fb', ice: '#eaf2fc', grey: '#8a9bb0', line: '#c9d6e6' };

// Tema scuro di prova (html[data-theme="dark"]): i tratti a inchiostro navy diventano chiari,
// i piani bianchi/ghiaccio dei disegni prendono il blu di fondo (#01193a).
if (DARK) {
  Object.assign(C, { navy: '#f2f6fc', blue7: '#bcd8fb', blue6: '#7fb6f8', blue4: '#7fb6f8', blue3: '#bcd8fb', blue2: '#2a4c7d', ice: '#041938', grey: '#6f86a6', line: '#2a4470' });
}
