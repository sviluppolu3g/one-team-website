// @ts-nocheck
// Motore isometrico per le illustrazioni degli header delle pagine prodotto principali (LU3G 14/12).
// Volumi pieni con facce sfumate (blu/viola su fondo blu), nuvole, connettori; ordinamento del pittore.
// La scena riceve p (0..1, costruzione guidata dallo scroll) e t (secondi, per i piccoli movimenti continui).
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const ease = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
export const seg = (p, a, b) => ease((p - a) / (b - a));
const C30 = Math.cos(Math.PI / 6), S30 = 0.5;

export const PAL = {
  top: ['#6d7cf6', '#b39cf7'], right: ['#3b4fd8', '#8c7cf2'], left: ['#0c1f6e', '#2c3fb9'],
  edge: 'rgba(214, 224, 255, 0.55)', slot: 'rgba(170, 180, 255, 0.55)', line: '#a48cf5', node: '#c4b5fd',
  ice: ['rgba(255,255,255,0.95)', 'rgba(205,216,245,0.92)'], ground: 'rgba(127, 182, 248, 0.16)',
};

export class Iso {
  constructor(canvas, opts = {}) {
    this.c = canvas; this.ctx = canvas.getContext('2d'); this.items = [];
    this.zoom = opts.zoom ?? 1; this.ox = opts.ox ?? 0.5; this.oy = opts.oy ?? 0.56;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.resize(); new ResizeObserver(() => this.resize()).observe(canvas);
  }
  resize() { const r = this.c.getBoundingClientRect(); this.w = r.width; this.h = r.height; this.c.width = Math.round(r.width * this.dpr); this.c.height = Math.round(r.height * this.dpr); this.u = (Math.min(this.w, this.h * 1.25) / 760) * this.zoom; }
  P(x, y, z) { return [this.w * this.ox + (x - z) * C30 * this.u, this.h * this.oy + ((x + z) * S30 - y) * this.u]; }
  // ogni elemento entra nella lista con una profondità; flush() li disegna dal più lontano al più vicino
  // ordine: prima per quota di appoggio (ciò che poggia sopra viene dopo), poi per profondità
  add(depth, fn, y = 0) { this.items.push([Math.floor(y / 4) * 1e5 + depth, fn]); }
  begin() { const { ctx } = this; ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.clearRect(0, 0, this.w, this.h); this.items = []; }
  flush() { this.items.sort((a, b) => a[0] - b[0]); for (const [, fn] of this.items) { this.ctx.save(); fn(this.ctx); this.ctx.restore(); } this.items = []; }
  poly(ctx, pts) { ctx.beginPath(); pts.forEach((q, i) => { const [X, Y] = this.P(...q); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); }
  grad(ctx, a, b, cols) { const A = this.P(...a), B = this.P(...b); const g = ctx.createLinearGradient(A[0], A[1], B[0], B[1]); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); return g; }
  // parallelepipedo pieno; slots: righe orizzontali sulle facce (armadi rack, piani)
  box(x, y, z, w, h, d, o = {}) {
    if (h <= 0.5 || (o.alpha ?? 1) <= 0.01) return;
    const pal = o.pal ?? PAL; const a = o.alpha ?? 1;
    this.add(o.depth ?? x + w / 2 + z + d / 2, (ctx) => {
      ctx.globalAlpha = a; ctx.lineJoin = 'round';
      const y1 = y + h;
      // stile delle grafiche d'area: volumi trasparenti con spigoli luminosi
      this.poly(ctx, [[x + w, y, z], [x + w, y, z + d], [x + w, y1, z + d], [x + w, y1, z]]); ctx.fillStyle = 'rgba(54, 142, 245, 0.10)'; ctx.fill();
      this.poly(ctx, [[x, y, z + d], [x + w, y, z + d], [x + w, y1, z + d], [x, y1, z + d]]); ctx.fillStyle = 'rgba(4, 30, 66, 0.55)'; ctx.fill();
      this.poly(ctx, [[x, y1, z], [x + w, y1, z], [x + w, y1, z + d], [x, y1, z + d]]); ctx.fillStyle = o.hi ? 'rgba(127, 182, 248, 0.32)' : 'rgba(188, 216, 251, 0.12)'; ctx.fill();
      ctx.lineWidth = 1;
      if (o.slots) {
        ctx.strokeStyle = 'rgba(127, 182, 248, 0.45)';
        for (let i = 1; i < o.slots; i++) { const yy = y + (h * i) / o.slots; ctx.beginPath(); let A = this.P(x + w, yy, z + 4), B = this.P(x + w, yy, z + d - 4); ctx.moveTo(...A); ctx.lineTo(...B); A = this.P(x + 4, yy, z + d); B = this.P(x + w - 4, yy, z + d); ctx.moveTo(...A); ctx.lineTo(...B); ctx.stroke(); }
      }
      ctx.strokeStyle = '#7fb6f8'; ctx.lineWidth = 1.1;
      this.poly(ctx, [[x, y, z + d], [x + w, y, z + d], [x + w, y, z]]); ctx.stroke();
      ctx.beginPath(); let A = this.P(x + w, y, z), B = this.P(x + w, y1, z); ctx.moveTo(...A); ctx.lineTo(...B); A = this.P(x + w, y, z + d); B = this.P(x + w, y1, z + d); ctx.moveTo(...A); ctx.lineTo(...B); A = this.P(x, y, z + d); B = this.P(x, y1, z + d); ctx.moveTo(...A); ctx.lineTo(...B); ctx.stroke();
      ctx.strokeStyle = '#bcd8fb'; ctx.lineWidth = 1.3;
      this.poly(ctx, [[x, y1, z], [x + w, y1, z], [x + w, y1, z + d], [x, y1, z + d]]); ctx.stroke();
    }, o.layer ?? y);
  }
  // cilindro verticale pieno (serbatoi, nodi dei connettori, perni)
  cyl(cx, y, cz, r, h, o = {}) {
    if ((o.alpha ?? 1) <= 0.01) return;
    const pal = o.pal ?? PAL; const a = o.alpha ?? 1; const N = 28;
    this.add(o.depth ?? cx + cz, (ctx) => {
      ctx.globalAlpha = a;
      const ring = (yy) => Array.from({ length: N }, (_, i) => { const t = (i / N) * Math.PI * 2; return [cx + r * Math.cos(t), yy, cz + r * Math.sin(t)]; });
      const L = this.P(cx - r * 0.7071, y, cz + r * 0.7071), R = this.P(cx + r * 0.7071, y, cz - r * 0.7071);
      const bottom = ring(y), top = ring(y + h);
      // fianco: metà anteriore dell'ellisse inferiore + metà anteriore di quella superiore
      const front = (pts) => pts.filter((q) => (q[0] - cx) + (q[2] - cz) >= -0.01);
      ctx.beginPath();
      const fb = front(bottom).map((q) => this.P(...q)).sort((m, n) => m[0] - n[0]);
      const ft = front(top).map((q) => this.P(...q)).sort((m, n) => n[0] - m[0]);
      [...fb, ...ft].forEach(([X, Y], i) => (i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y))); ctx.closePath();
      ctx.fillStyle = 'rgba(4, 30, 66, 0.55)'; ctx.fill(); ctx.fillStyle = 'rgba(54, 142, 245, 0.10)'; ctx.fill();
      ctx.strokeStyle = '#7fb6f8'; ctx.lineWidth = 1.1; ctx.beginPath(); fb.forEach(([X, Y], i) => (i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y))); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(...fb[0]); ctx.lineTo(...ft[ft.length - 1]); ctx.moveTo(...fb[fb.length - 1]); ctx.lineTo(...ft[0]); ctx.stroke();
      this.poly(ctx, top); ctx.fillStyle = 'rgba(188, 216, 251, 0.12)'; ctx.fill();
      ctx.strokeStyle = '#bcd8fb'; ctx.lineWidth = 1.3; this.poly(ctx, top); ctx.stroke();
    }, o.layer ?? y);
  }
  // lastra sottile semitrasparente (livelli cartografici, schede, documenti)
  plate(x, y, z, w, d, o = {}) {
    if ((o.alpha ?? 1) <= 0.01) return;
    this.add(o.depth ?? x + w / 2 + z + d / 2, (ctx) => {
      ctx.globalAlpha = o.alpha ?? 1;
      this.poly(ctx, [[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d]]);
      ctx.fillStyle = o.fill ?? 'rgba(127, 182, 248, 0.22)'; ctx.fill();
      ctx.strokeStyle = o.stroke ?? 'rgba(188, 216, 251, 0.8)'; ctx.lineWidth = 1; ctx.stroke();
      if (o.grid) { ctx.strokeStyle = 'rgba(188, 216, 251, 0.3)'; ctx.beginPath(); for (let i = 1; i < o.grid; i++) { let A = this.P(x + (w * i) / o.grid, y, z), B = this.P(x + (w * i) / o.grid, y, z + d); ctx.moveTo(...A); ctx.lineTo(...B); A = this.P(x, y, z + (d * i) / o.grid); B = this.P(x + w, y, z + (d * i) / o.grid); ctx.moveTo(...A); ctx.lineTo(...B); } ctx.stroke(); }
      if (o.lines) { ctx.strokeStyle = 'rgba(234, 242, 252, 0.75)'; ctx.lineWidth = 1.4; ctx.beginPath(); for (let i = 0; i < o.lines; i++) { const zz = z + d * (0.25 + i * 0.18); const A = this.P(x + w * 0.15, y, zz), B = this.P(x + w * (i % 2 ? 0.6 : 0.82), y, zz); ctx.moveTo(...A); ctx.lineTo(...B); } ctx.stroke(); }
    }, o.layer ?? y);
  }
  // nuvola: gruppo di sfere chiare
  cloud(x, y, z, s, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0.01) return;
    const puffs = [[0, 0, 0, 1], [-0.9, -0.15, 0.4, 0.75], [0.95, -0.2, -0.3, 0.8], [0.3, 0.45, 0.2, 0.7], [-0.3, -0.2, -0.8, 0.65]];
    this.add(o.depth ?? x + z, (ctx) => {
      ctx.globalAlpha = a;
      // contorno luminoso: prima i bordi, poi il riempimento copre le linee interne
      const C = puffs.map(([dx, dy, dz, r]) => { const [X, Y] = this.P(x + dx * s, y + dy * s, z + dz * s); return [X, Y, r * s * this.u]; });
      ctx.strokeStyle = '#bcd8fb'; ctx.lineWidth = 2.6; C.forEach(([X, Y, R]) => { ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.stroke(); });
      ctx.fillStyle = '#0a2f66'; C.forEach(([X, Y, R]) => { ctx.beginPath(); ctx.arc(X, Y, R - 0.6, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = 'rgba(127, 182, 248, 0.08)'; C.forEach(([X, Y, R]) => { ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.fill(); });
    }, o.layer ?? 4000);
  }
  // connettore a terra con nodi e impulso che lo percorre
  wire(pts, k, t, o = {}) {
    if (k <= 0) return;
    this.add(o.depth ?? 0, (ctx) => {
      ctx.globalAlpha = o.alpha ?? 1; ctx.strokeStyle = o.color ?? '#7fb6f8'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      const L = pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[2] - pts[i][2]), 0); let left = L * k;
      ctx.beginPath(); const S = this.P(...pts[0]); ctx.moveTo(...S);
      for (let i = 1; i < pts.length && left > 0; i++) { const a = pts[i - 1], b = pts[i]; const l = Math.hypot(b[0] - a[0], b[2] - a[2]); const f = Math.min(1, left / l); const E = this.P(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f); ctx.lineTo(...E); left -= l; }
      ctx.stroke(); ctx.setLineDash([]);
      pts.forEach((q, i) => { if (i / (pts.length - 1) > k + 0.001) return; const [X, Y] = this.P(...q); ctx.fillStyle = '#368ef5'; ctx.beginPath(); ctx.ellipse(X, Y, 6 * this.u * 1.4, 3.5 * this.u * 1.4, 0, 0, Math.PI * 2); ctx.fill(); });
      if (k >= 1 && t != null) { const u = (t * 0.25 + (o.phase ?? 0)) % 1; let d = L * u; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; const l = Math.hypot(b[0] - a[0], b[2] - a[2]); if (d <= l) { const f = d / l; const [X, Y] = this.P(a[0] + (b[0] - a[0]) * f, a[1], a[2] + (b[2] - a[2]) * f); ctx.fillStyle = '#ffffff'; ctx.shadowColor = '#c4b5fd'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(X, Y, 3, 0, Math.PI * 2); ctx.fill(); break; } d -= l; } }
    }, -40);
  }
  // ombra a terra morbida sotto la scena
  floor(r, a = 1) {
    this.add(-1e6, (ctx) => { const [X, Y] = this.P(0, 0, 0); const g = ctx.createRadialGradient(X, Y, 0, X, Y, r * this.u); g.addColorStop(0, `rgba(127, 182, 248, ${0.2 * a})`); g.addColorStop(1, 'rgba(127, 182, 248, 0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(X, Y, r * this.u, r * this.u * 0.55, 0, 0, Math.PI * 2); ctx.fill(); }, -80);
  }
}

// collega una scena alla sezione header: p segue lo scroll (sezione agganciata) o, su mobile, il tempo
export function mountIsoHero(hero: HTMLElement, canvas: HTMLCanvasElement, draw: (S: Iso, p: number, t: number) => void, opts = {}) {
  const S = new Iso(canvas, opts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pinned = () => hero.classList.contains('is-pinned');
  let visible = true, raf = 0; const t0 = performance.now();
  const progress = (t) => {
    if (reduce) return 1;
    if (pinned()) { const r = hero.getBoundingClientRect(); const span = Math.max(1, hero.offsetHeight - innerHeight); return clamp(0.2 + (-r.top / span) * 0.95, 0, 1); }
    return clamp(t / 3.2, 0, 1);
  };
  const frame = (now) => { const t = (now - t0) / 1000; S.begin(); draw(S, progress(t), reduce ? null : t); S.flush(); if (visible && !reduce) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); }).observe(hero);
  new ResizeObserver(() => { if (reduce) { S.begin(); draw(S, 1, null); S.flush(); } }).observe(canvas);
  raf = requestAnimationFrame(frame);
  canvas.closest('figure')?.classList.add('is-live');
}
