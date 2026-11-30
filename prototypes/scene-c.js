// Concept C — Digital Intelligence Layers
// Sei livelli informativi (uno per ambito) partono compattati, si separano, si collegano con fasci verticali
// e restano "in respiro" con flussi di dati che li attraversano.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from './engine.js';

const canvas = document.querySelector('canvas.scene');
const s = new Stage(canvas, { yaw: -0.785, pitch: 0.56, dist: 2600, scale: 0.95 });
s.cx = 0.7; s.cy = 0.6;
s.pointer(canvas.parentElement, 0.1);
const rnd = mulberry(5);
const H = 170; // semilato del livello

const contour = Array.from({ length: 5 }, (_, k) => { const r0 = 26 + k * 26, ph = rnd() * 6; return Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * TAU; const r = r0 * (1 + 0.15 * Math.sin(a * 3 + ph)); return [Math.cos(a) * r - 20, Math.sin(a) * r + 10]; }); });
const assets = Array.from({ length: 30 }, (_, i) => [-130 + (i % 6) * 52, -110 + Math.floor(i / 6) * 55, rnd()]);
const mesh = Array.from({ length: 14 }, () => [(rnd() - 0.5) * 280, (rnd() - 0.5) * 280]);
const meshEdges = []; mesh.forEach((a, i) => { mesh.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1])]).filter(([j]) => j > i).sort((x, y) => x[1] - y[1]).slice(0, 2).forEach(([j]) => meshEdges.push([i, j])); });

const layers = [
  { id: 'GIS', draw: (y, a) => contour.forEach((r, k) => { for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; s.line([p[0], y, p[1]], [q[0], y, q[1]], k % 2 ? C.blue3 : C.blue6, 1, a); } }) },
  { id: 'BIM', draw: (y, a) => { const L = [[-120, -120, 120, -120], [120, -120, 120, 120], [120, 120, -120, 120], [-120, 120, -120, -120], [-120, -20, 40, -20], [40, -120, 40, 120], [40, 40, 120, 40], [-40, -20, -40, 120]]; L.forEach(([x1, z1, x2, z2]) => s.line([x1, y, z1], [x2, y, z2], C.navy, 1.4, a)); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) s.poly([[i * 80 - 5, y, j * 80 - 5], [i * 80 + 5, y, j * 80 - 5], [i * 80 + 5, y, j * 80 + 5], [i * 80 - 5, y, j * 80 + 5]], C.blue6, null, 1, a * 0.8); } },
  { id: 'Manufacturing', draw: (y, a) => { const ring = (r, col, w) => { for (let i = 0; i < 48; i++) { const a0 = (i / 48) * TAU, a1 = ((i + 1) / 48) * TAU; s.line([Math.cos(a0) * r, y, Math.sin(a0) * r], [Math.cos(a1) * r, y, Math.sin(a1) * r], col, w, a); } }; ring(120, C.navy, 1.4); ring(70, C.blue6, 1.2); ring(30, C.navy, 1.2); for (let k = 0; k < 8; k++) { const ang = (k / 8) * TAU; const cx = Math.cos(ang) * 96, cz = Math.sin(ang) * 96; for (let i = 0; i < 16; i++) { const a0 = (i / 16) * TAU, a1 = ((i + 1) / 16) * TAU; s.line([cx + Math.cos(a0) * 8, y, cz + Math.sin(a0) * 8], [cx + Math.cos(a1) * 8, y, cz + Math.sin(a1) * 8], C.blue6, 1, a); } } } },
  { id: 'Asset Management', draw: (y, a, time) => assets.forEach(([x, z, r], i) => { s.poly([[x - 9, y, z - 9], [x + 9, y, z - 9], [x + 9, y, z + 9], [x - 9, y, z + 9]], null, C.blue7, 1, a * 0.8); if (r > 0.55) s.dot([x, y, z], 3.2, r > 0.86 ? C.blue4 : C.blue6, a * (0.6 + 0.4 * Math.sin(time * 2 + i))); }) },
  { id: 'Soluzioni IT', draw: (y, a) => { meshEdges.forEach(([i, j]) => s.line([mesh[i][0], y, mesh[i][1]], [mesh[j][0], y, mesh[j][1]], C.blue6, 1, a * 0.9)); mesh.forEach((m) => s.dot([m[0], y, m[1]], 3, C.navy, a)); } },
  { id: 'System Integration', draw: (y, a, time) => { const n = 7; const hub = [0, y, 0]; for (let k = 0; k < n; k++) { const ang = (k / n) * TAU + 0.3; const p = [Math.cos(ang) * 120, y, Math.sin(ang) * 120]; s.line(hub, p, C.blue4, 1.2, a); s.dot(p, 4, C.blue6, a); const u = (time * 0.4 + k / n) % 1; s.dot([lerp(p[0], 0, u), y, lerp(p[2], 0, u)], 2.4, C.blue4, a); } s.dot(hub, 7, C.navy, a); s.ring(hub, 15, C.blue4, 1, a * 0.6); } },
];

run(canvas, (time, reduce) => {
  s.begin();
  const kIn = easeOut(seq(time, 0, 1.4));
  const kSplit = easeInOut(seq(time, 1.2, 3.4));
  const breathe = reduce ? 0 : Math.sin(time * 0.6) * 0.04 * seq(time, 3.4, 4.4);
  const gap = lerp(10, 74, kSplit) * (1 + breathe);
  const base = -((layers.length - 1) * gap) / 2 + 40;

  // fasci verticali (sotto i piani, disegnati prima)
  const kBeam = easeOut(seq(time, 2.8, 4.0));
  const corners = [[-H, -H], [H, -H], [H, H], [-H, H]];
  if (kBeam > 0) {
    const yTop = base + (layers.length - 1) * gap;
    corners.forEach(([x, z]) => s.line([x, base, z], [x, lerp(base, yTop, kBeam), z], C.line, 1, 0.9));
    [[0, 0], [60, -40], [-80, 70]].forEach(([x, z], i) => {
      s.line([x, base, z], [x, lerp(base, yTop, kBeam), z], C.blue4, 1.2, 0.7);
      if (kBeam >= 1 && !reduce) { for (let q = 0; q < 2; q++) { const u = (time * 0.28 + i * 0.3 + q * 0.5) % 1; s.dot([x, lerp(base, yTop, i % 2 ? 1 - u : u), z], 3, C.blue6, 0.95); } }
    });
  }

  layers.forEach((L, i) => {
    const y = base + i * gap;
    const a = clamp(kIn * 1.4 - i * 0.08, 0, 1);
    const rot = (i - 2.5) * 0.04 * kSplit; const cr = Math.cos(rot), sr = Math.sin(rot);
    const pts = corners.map(([x, z]) => [x * cr - z * sr, y, x * sr + z * cr]);
    s.poly(pts, i === layers.length - 1 ? 'rgba(4,30,66,0.06)' : 'rgba(255,255,255,0.86)', C.line, 1, a);
    s.poly(pts, 'rgba(234,242,252,0.5)', null, 1, a * 0.6);
    L.draw(y, a * (0.35 + 0.65 * kSplit), time);
    s.label([pts[1][0], y, pts[1][2]], L.id, C.navy, 11, 'left', 12, 4, a * kSplit);
  });
}, { duration: 6 });
