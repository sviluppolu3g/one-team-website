// @ts-nocheck
// Hero Home — Concept A "Connected Digital World" (selezionato, vedi CREATIVE-RESEARCH.md › Valutazione hero).
// Territorio con curve di livello, edifici, ponte e stabilimento si tracciano; sopra, i nodi dei domini si
// accendono e confluiscono nel nodo di System Integration. Su mobile la scena è più compatta.
import { Stage, run, C, seq, easeOut, lerp, mulberry, TAU, clamp } from '../engine';

export default function hero(canvas: HTMLCanvasElement, opts: { pinned?: boolean; time?: (t: number) => number } = {}) {
  // pinned: entrata scenografica, la scena è disegnata al centro (il CSS la sposta a destra) e il tempo
  // di costruzione è pilotato dallo scroll tramite opts.time.
  const mobile = () => canvas.clientWidth < 760;
  const s = new Stage(canvas, { yaw: -0.72, pitch: 0.5, dist: 2200, scale: 0.8 });
  const place = () => { if (mobile()) { s.cx = 0.52; s.cy = 0.62; s.scale = 1.08; } else if (opts.pinned) { s.cx = 0.5; s.cy = 0.72; s.scale = 0.84; } else { s.cx = 0.72; s.cy = 0.64; s.scale = 0.8; } s.resize(); };
  place(); new ResizeObserver(place).observe(canvas);
  s.pointer(canvas.closest('section') || canvas.parentElement, 0.07);
  const rnd = mulberry(7);
  const contours = Array.from({ length: 7 }, (_, k) => { const r0 = 40 + k * 26; const ph = rnd() * TAU; return Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * TAU; const r = r0 * (1 + 0.16 * Math.sin(a * 3 + ph) + 0.08 * Math.sin(a * 5 + k)); return [-200 + Math.cos(a) * r * 1.2, 0, -110 + Math.sin(a) * r]; }); });
  const buildings = [{ x: 60, z: -170, w: 70, d: 60, h: 210, floors: 9 }, { x: 150, z: -150, w: 54, d: 54, h: 140, floors: 6 }, { x: 40, z: -80, w: 110, d: 46, h: 80, floors: 3 }];
  const nodes = [
    { id: 'BIM', p: [190, 300, -175], base: [100, 210, -140] }, { id: 'GIS', p: [-250, 240, -110], base: [-200, 0, -110] },
    { id: 'Manufacturing', p: [270, 240, 150], base: [270, 76, 150] }, { id: 'Infrastrutture', p: [-150, 220, 210], base: [-150, 60, 212] },
    { id: 'Asset Management', p: [60, 210, 110], base: [60, 0, 110] }, { id: 'IoT', p: [330, 300, -40], base: [330, 0, -40] },
  ];
  const hub = { id: 'System Integration', p: [-120, 520, 40] };
  const arcPt = (a, b, u, lift = 60) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * lift, lerp(a[2], b[2], u)];

  run(canvas, (t0, reduce) => {
    const t = opts.time ? opts.time(t0) : t0;
    s.begin();
    const small = mobile();
    const ga = easeOut(seq(t, 0, 1.2));
    for (let i = -8; i <= 8; i++) { const f = 1 - Math.abs(i) / 9; s.line([i * 50, 0, -400], [i * 50, 0, 400], C.line, 1, ga * f * 0.75); s.line([-400, 0, i * 50], [400, 0, i * 50], C.line, 1, ga * f * 0.75); }
    contours.forEach((ring, k) => { const tk = easeOut(seq(t, 0.3 + k * 0.12, 1.6 + k * 0.12)); const n = Math.floor(ring.length * tk); for (let i = 0; i < n; i++) s.line(ring[i], ring[(i + 1) % ring.length], k % 3 === 0 ? C.blue6 : C.blue3, k % 3 === 0 ? 1.2 : 1, 0.85); });
    buildings.forEach((b, i) => {
      const tb = easeOut(seq(t, 0.7 + i * 0.25, 2.1 + i * 0.25)); const hh = b.h * tb;
      if (hh > 1) { s.poly([[b.x, 0, b.z + b.d], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(188,216,251,0.38)', null); s.poly([[b.x + b.w, 0, b.z], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x + b.w, hh, b.z]], 'rgba(127,182,248,0.26)', null); s.poly([[b.x, hh, b.z], [b.x + b.w, hh, b.z], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(255,255,255,0.92)', null); }
      s.box(b.x, 0, b.z, b.w, hh, b.d, C.navy, 1.3, 1);
      for (let f = 1; f < b.floors; f++) { const y = (b.h / b.floors) * f; if (y > hh) break; s.line([b.x, y, b.z + b.d], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55); s.line([b.x + b.w, y, b.z], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55); }
    });
    // ponte
    const tb = easeOut(seq(t, 1.1, 2.6)); const x0 = -330, x1 = 30, z = 200, deck = 60;
    s.lineT([x0, deck, z], [x1, deck, z], tb, C.navy, 1.6); s.lineT([x0, deck, z + 24], [x1, deck, z + 24], tb, C.navy, 1);
    for (let i = 0; i < 24; i++) { const u0 = i / 24, u1 = (i + 1) / 24; if (u1 > tb) break; const arc = (u) => [lerp(x0, x1, u), deck + Math.sin(u * Math.PI) * 110, z + 12]; s.line(arc(u0), arc(u1), C.blue6, 1.4); if (i % 2 === 0) s.line(arc(u0), [arc(u0)[0], deck, z + 12], C.blue3, 0.8, 0.8); }
    [x0, x1].forEach((x) => s.line([x, 0, z + 12], [x, deck, z + 12], C.navy, 1.2, tb));
    // stabilimento + silo
    const tf = easeOut(seq(t, 1.4, 2.9)); const fx = 200, fz = 110, fw = 140, fd = 80, fh = 50;
    s.poly([[fx, 0, fz + fd], [fx + fw, 0, fz + fd], [fx + fw, fh * tf, fz + fd], [fx, fh * tf, fz + fd]], 'rgba(188,216,251,0.3)', null);
    s.box(fx, 0, fz, fw, fh * tf, fd, C.navy, 1.3);
    for (let i = 0; i < 4; i++) { const xa = fx + (fw / 4) * i, xb = xa + fw / 4, yy = fh * tf; s.lineT([xa, yy, fz], [xa, yy + 26, fz], tf, C.navy, 1.1); s.lineT([xa, yy + 26, fz], [xb, yy, fz], tf, C.navy, 1.1); s.lineT([xa, yy + 26, fz], [xa, yy + 26, fz + fd], tf, C.blue6, 0.8, 0.7); }
    const cx = 340, cz = 70, r = 22, H = 120 * tf;
    for (let i = 0; i < 24; i++) { const a0 = (i / 24) * TAU, a1 = ((i + 1) / 24) * TAU; s.line([cx + Math.cos(a0) * r, 0, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, 0, cz + Math.sin(a1) * r], C.navy, 1); s.line([cx + Math.cos(a0) * r, H, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, H, cz + Math.sin(a1) * r], C.navy, 1); }
    s.line([cx - r, 0, cz], [cx - r, H, cz], C.navy, 1); s.line([cx + r, 0, cz], [cx + r, H, cz], C.navy, 1);
    // livello dati
    const tn = seq(t, 2.3, 3.2);
    nodes.forEach((n, i) => {
      const k = easeOut(clamp(tn * 1.6 - i * 0.1, 0, 1)); if (k <= 0) return;
      for (let j = 0; j < 14; j += 2) { const u0 = j / 14, u1 = (j + 1) / 14; if (u1 > k) break; s.line([n.base[0], lerp(n.base[1], n.p[1], u0), n.base[2]], [n.base[0], lerp(n.base[1], n.p[1], u1), n.base[2]], C.blue4, 1, 0.7); }
      s.dot(n.p, 4.5, C.blue6, k); s.ring(n.p, 9 + (reduce ? 0 : 2 * Math.sin(t * 2 + i)), C.blue4, 1, 0.5 * k);
      if (!small) s.label(n.p, n.id, C.navy, 11, 'left', 12, 4, k);
    });
    const th = easeOut(seq(t, 2.8, 3.6));
    if (th > 0) { s.dot(hub.p, 7, C.navy, th); s.ring(hub.p, 16, C.blue4, 1.2, 0.7 * th); s.ring(hub.p, 26 + (reduce ? 0 : 3 * Math.sin(t * 1.4)), C.blue3, 1, 0.4 * th); s.label(hub.p, hub.id, C.navy, small ? 10 : 12, 'left', 22, 5, th); }
    nodes.forEach((n, i) => {
      const ta = easeOut(seq(t, 3.0 + i * 0.12, 4.0 + i * 0.12)); if (ta <= 0) return;
      for (let j = 0; j < 30 * ta; j++) s.line(arcPt(n.p, hub.p, j / 30), arcPt(n.p, hub.p, (j + 1) / 30), C.blue4, 1.1, 0.75);
      if (ta >= 1 && !reduce) for (let q = 0; q < 2; q++) { const u = (t * 0.22 + i * 0.17 + q * 0.5) % 1; s.dot(arcPt(n.p, hub.p, (i + q) % 2 ? u : 1 - u), 2.6, C.blue6, 0.95); }
    });
    [[0, 1], [0, 4], [2, 5], [3, 1], [2, 4]].forEach(([a, b], i) => { const tl = easeOut(seq(t, 3.6 + i * 0.1, 4.4 + i * 0.1)); if (tl <= 0) return; for (let j = 0; j < 24 * tl; j += 2) s.line(arcPt(nodes[a].p, nodes[b].p, j / 24, 20), arcPt(nodes[a].p, nodes[b].p, (j + 1) / 24, 20), C.blue3, 1, 0.55); });
  }, { duration: 16, loop: !!opts.pinned, stage: s });
}
