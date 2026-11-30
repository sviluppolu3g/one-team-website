// @ts-nocheck
// GIS — Layered Geography: griglia geografica, curve di livello, reti e infrastrutture su livelli che si separano
// e si ricompongono seguendo lo scroll (senza alterarlo).
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from '../engine';

export default function gis(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.7, pitch: 0.55, dist: 2600, scale: 1.2 });
  s.cx = 0.5; s.cy = 0.52;
  s.pointer(canvas.parentElement, 0.08);
  const rnd = mulberry(23);
  const contours = Array.from({ length: 7 }, (_, k) => { const r0 = 30 + k * 30, ph = rnd() * TAU; return Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * TAU; const r = r0 * (1 + 0.16 * Math.sin(a * 3 + ph) + 0.06 * Math.sin(a * 7)); return [40 + Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.9 - 20]; }); });
  const roads = [[[-260, 30], [260, -10]], [[-40, -240], [-10, 240]], [[120, -240], [190, 240]], [[-260, -150], [260, -170]]];
  const nodes = Array.from({ length: 12 }, () => [(rnd() - 0.5) * 460, (rnd() - 0.5) * 420]);
  const edges = []; nodes.forEach((a, i) => nodes.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1])]).filter(([j]) => j > i).sort((x, y) => x[1] - y[1]).slice(0, 2).forEach(([j]) => edges.push([i, j])));
  const parcels = Array.from({ length: 10 }, () => [-240 + rnd() * 400, -220 + rnd() * 340, 40 + rnd() * 70, 30 + rnd() * 60]);
  const E = 260;
  const layer = (y, a) => s.poly([[-E, y, -E], [E, y, -E], [E, y, E], [-E, y, E]], 'rgba(255,255,255,0.82)', C.line, 1, a);
  const layerTint = (y, a) => s.poly([[-E, y, -E], [E, y, -E], [E, y, E], [-E, y, E]], 'rgba(234,242,252,0.55)', null, 1, a);
  const fig = canvas.parentElement;
  let scrollK = 0.5;
  const onScroll = () => { const r = fig.getBoundingClientRect(); scrollK = clamp(1 - (r.top + r.height * 0.5) / innerHeight, 0, 1); };
  onScroll();

  const kick = run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.4));
    // separazione: cresce entrando, massima a metà viewport, si ricompone uscendo
    const timeSplit = easeInOut(seq(t, 0.6, 2.4));
    const k = reduce ? 0.8 : timeSplit * (0.45 + 0.55 * Math.sin(Math.PI * clamp(scrollK * 1.15, 0, 1)));
    const gap = lerp(8, 92, k);
    const ys = [-1.5, -0.5, 0.5, 1.5].map((m) => m * gap);
    // livello 1: catasto / particelle + griglia geografica
    layer(ys[0], kIn); layerTint(ys[0], kIn * 0.6);
    for (let g = -4; g <= 4; g++) { s.line([g * 60, ys[0], -E], [g * 60, ys[0], E], C.line, 1, kIn); s.line([-E, ys[0], g * 60], [E, ys[0], g * 60], C.line, 1, kIn); }
    parcels.forEach(([x, z, w, d]) => s.poly([[x, ys[0], z], [x + w, ys[0], z], [x + w, ys[0], z + d], [x, ys[0], z + d]], null, C.blue7, 1, kIn * 0.55));
    // livello 2: curve di livello
    layer(ys[1], kIn);
    contours.forEach((ring, j) => { for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; s.line([p[0], ys[1], p[1]], [q[0], ys[1], q[1]], j % 3 === 0 ? C.blue6 : C.blue3, j % 3 === 0 ? 1.3 : 1, kIn); } });
    // livello 3: infrastrutture
    layer(ys[2], kIn);
    roads.forEach(([p, q]) => { s.line([p[0], ys[2], p[1]], [q[0], ys[2], q[1]], C.navy, 2.4, kIn); s.line([p[0], ys[2], p[1] + 6], [q[0], ys[2], q[1] + 6], C.blue3, 1, kIn); });
    // livello 4: reti tecnologiche (nodi e collegamenti)
    layer(ys[3], kIn);
    edges.forEach(([i, j]) => s.line([nodes[i][0], ys[3], nodes[i][1]], [nodes[j][0], ys[3], nodes[j][1]], C.blue6, 1.1, kIn));
    nodes.forEach((n, i) => s.dot([n[0], ys[3], n[1]], 3.2, i % 4 ? C.navy : C.blue4, kIn));
    // spigoli verticali (registrazione dei livelli: stesse coordinate)
    [[-E, -E], [E, -E], [E, E], [-E, E]].forEach(([x, z]) => s.line([x, ys[0], z], [x, ys[3], z], C.blue4, 1, 0.5 * k));
    s.label([E, ys[3], E], 'Reti', C.navy, 11, 'left', 12, 4, k);
    s.label([E, ys[2], E], 'Infrastrutture', C.navy, 11, 'left', 12, 4, k);
    s.label([E, ys[1], E], 'Territorio', C.navy, 11, 'left', 12, 4, k);
    s.label([E, ys[0], E], 'Urbanistica', C.navy, 11, 'left', 12, 4, k);
  }, { duration: 3, stage: s });
  // la separazione dei livelli segue lo scroll: si ridisegna solo quando la pagina scorre
  addEventListener('scroll', () => { onScroll(); kick(); }, { passive: true });
}
