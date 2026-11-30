// Concept B — Physical to Digital
// Un edificio viene "rilevato" (nuvola di punti con piano di scansione), diventa wireframe, poi modello
// informativo con solai; infine sotto di esso si separano i livelli cartografici collegati al modello.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from './engine.js';

const canvas = document.querySelector('canvas.scene');
const s = new Stage(canvas, { yaw: -0.6, pitch: 0.42, dist: 2400, scale: 0.92 });
s.cx = 0.7; s.cy = 0.6;
s.pointer(canvas.parentElement, 0.1);
const rnd = mulberry(11);

// volumi: basamento + torre arretrata
const vols = [
  { x: -120, z: -90, w: 240, d: 180, h: 96, floors: 3 },
  { x: -80, z: -60, w: 150, d: 120, h: 230, y0: 96, floors: 7 },
];
// campionamento punti sulle facce visibili (+ rumore da rilievo)
const pts = [];
vols.forEach((v) => {
  const y0 = v.y0 || 0; const faces = [
    (u, w) => [v.x + u * v.w, y0 + w * v.h, v.z + v.d],
    (u, w) => [v.x + v.w, y0 + w * v.h, v.z + u * v.d],
    (u, w) => [v.x + u * v.w, y0 + w * v.h, v.z],
    (u, w) => [v.x, y0 + w * v.h, v.z + u * v.d],
    (u, w) => [v.x + u * v.w, y0 + v.h, v.z + w * v.d],
  ];
  faces.forEach((f, fi) => { const n = fi === 4 ? 260 : 520; for (let i = 0; i < n; i++) { const q = f(rnd(), rnd()); pts.push([q[0] + (rnd() - 0.5) * 3, q[1] + (rnd() - 0.5) * 3, q[2] + (rnd() - 0.5) * 3, rnd()]); } });
});
// punti del terreno attorno (rilievo del contesto)
for (let i = 0; i < 900; i++) { const a = rnd() * TAU, r = 150 + rnd() * 230; pts.push([Math.cos(a) * r * 1.2, (rnd() - 0.5) * 2, Math.sin(a) * r, rnd()]); }

// livelli cartografici sotto l'edificio
const layerY = [-70, -150, -230];
const contourRings = Array.from({ length: 6 }, (_, k) => { const r0 = 60 + k * 34, ph = rnd() * TAU; return Array.from({ length: 56 }, (_, i) => { const a = (i / 56) * TAU; const r = r0 * (1 + 0.14 * Math.sin(a * 3 + ph)); return [130 + Math.cos(a) * r, 0, 40 + Math.sin(a) * r * 0.8]; }); });
const roads = [[[-380, 0, 30], [380, 0, 10]], [[-60, 0, -300], [-20, 0, 300]], [[160, 0, -300], [250, 0, 300]], [[-380, 0, -180], [380, 0, -220]]];
const parcels = Array.from({ length: 9 }, () => { const x = -340 + rnd() * 560, z = -260 + rnd() * 420; return [x, z, 50 + rnd() * 70, 40 + rnd() * 60]; });

function plane(y, alpha, t) {
  const E = 360 * easeOut(t);
  s.poly([[-E, y, -280], [E, y, -280], [E, y, 280], [-E, y, 280]], 'rgba(234,242,252,0.55)', C.line, 1, alpha);
}

run(canvas, (time, reduce) => {
  s.begin();
  const t = time;
  const scanY = lerp(-10, 340, easeInOut(seq(t, 0.2, 2.8)));      // piano di scansione
  const kWire = easeOut(seq(t, 2.4, 4.0));
  const kSolid = easeOut(seq(t, 3.8, 5.0));
  const kSplit = easeInOut(seq(t, 5.0, 7.0));
  const ctx = s.ctx;

  // livelli GIS che si separano (disegnati per primi: sono "sotto")
  if (kSplit > 0) {
    layerY.forEach((y, i) => {
      const yy = y * kSplit; const a = kSplit;
      plane(yy, a * 0.9, kSplit);
      if (i === 0) { roads.forEach(([p, q]) => s.line([p[0], yy, p[2]], [q[0], yy, q[2]], C.blue6, 2.2, a * 0.85)); }
      if (i === 1) { contourRings.forEach((ring, k) => { for (let j = 0; j < ring.length; j++) { const p = ring[j], q = ring[(j + 1) % ring.length]; s.line([p[0], yy, p[2]], [q[0], yy, q[2]], k % 2 ? C.blue3 : C.blue6, 1, a * 0.85); } }); }
      if (i === 2) { parcels.forEach(([x, z, w, d]) => s.poly([[x, yy, z], [x + w, yy, z], [x + w, yy, z + d], [x, yy, z + d]], null, C.blue7, 1, a * 0.6)); for (let g = -6; g <= 6; g++) { s.line([g * 60, yy, -280], [g * 60, yy, 280], C.line, 1, a * 0.7); } }
    });
    // collegamenti verticali modello ↔ livelli
    [[-120, -90], [120, 90], [120, -90], [-120, 90]].forEach(([x, z], i) => { for (let j = 0; j < 12; j += 2) { const y0 = lerp(0, layerY[2] * kSplit, j / 12), y1 = lerp(0, layerY[2] * kSplit, (j + 1) / 12); s.line([x, y0, z], [x, y1, z], C.blue4, 1, 0.8 * kSplit); } layerY.forEach((y) => s.dot([x, y * kSplit, z], 2.5, C.blue6, kSplit)); });
    s.label([360 * kSplit, layerY[0] * kSplit, 280], 'Reti e infrastrutture', C.navy, 11, 'left', 10, 4, kSplit);
    s.label([360 * kSplit, layerY[1] * kSplit, 280], 'Territorio', C.navy, 11, 'left', 10, 4, kSplit);
    s.label([360 * kSplit, layerY[2] * kSplit, 280], 'Urbanistica', C.navy, 11, 'left', 10, 4, kSplit);
  }

  // superfici del modello (solido) e solai
  if (kSolid > 0) {
    vols.forEach((v) => {
      const y0 = v.y0 || 0;
      s.poly([[v.x, y0, v.z + v.d], [v.x + v.w, y0, v.z + v.d], [v.x + v.w, y0 + v.h, v.z + v.d], [v.x, y0 + v.h, v.z + v.d]], 'rgba(188,216,251,0.42)', null, 1, kSolid);
      s.poly([[v.x + v.w, y0, v.z], [v.x + v.w, y0, v.z + v.d], [v.x + v.w, y0 + v.h, v.z + v.d], [v.x + v.w, y0 + v.h, v.z]], 'rgba(127,182,248,0.32)', null, 1, kSolid);
      s.poly([[v.x, y0 + v.h, v.z], [v.x + v.w, y0 + v.h, v.z], [v.x + v.w, y0 + v.h, v.z + v.d], [v.x, y0 + v.h, v.z + v.d]], 'rgba(234,242,252,0.8)', null, 1, kSolid);
      for (let f = 1; f < v.floors; f++) { const y = y0 + (v.h / v.floors) * f; s.line([v.x, y, v.z + v.d], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); s.line([v.x + v.w, y, v.z], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); }
    });
    // elemento selezionato con richiamo (informazioni associate)
    const sel = [70, 96 + 33 * 4, 60]; const P = s.dot(sel, 4, C.blue6, kSolid);
    const ctx2 = s.ctx; ctx2.globalAlpha = kSolid; ctx2.strokeStyle = C.navy; ctx2.lineWidth = 1; ctx2.beginPath(); ctx2.moveTo(P[0], P[1]); ctx2.lineTo(P[0] + 60, P[1] - 60); ctx2.lineTo(P[0] + 170, P[1] - 60); ctx2.stroke();
    ctx2.fillStyle = C.navy; ctx2.font = '500 11px "Mona Sans Mono", monospace'; ctx2.fillText('Modello BIM', P[0] + 64, P[1] - 66); ctx2.globalAlpha = 1;
  }

  // wireframe
  if (kWire > 0) vols.forEach((v) => s.box(v.x, v.y0 || 0, v.z, v.w, v.h, v.d, C.navy, 1.3, kWire));
  // colonne strutturali
  if (kWire > 0.5) for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) { const x = -120 + i * 80, z = -90 + j * 90; s.line([x, 0, z], [x, 96, z], C.blue6, 0.8, (kWire - 0.5) * 2 * 0.6); }

  // nuvola di punti
  const fadePts = 1 - 0.75 * kWire - 0.2 * kSolid;
  ctx.fillStyle = C.blue6;
  for (const q of pts) {
    if (q[1] > scanY) continue;
    const near = clamp(1 - (scanY - q[1]) / 26, 0, 1);
    const P = s.p(q[0], q[1], q[2]);
    ctx.globalAlpha = clamp((0.35 + 0.55 * q[3]) * fadePts + near * 0.6, 0, 1);
    ctx.fillStyle = near > 0.2 ? C.blue4 : C.blue6;
    const r = 1.1 * P[3] + near * 1.2; ctx.fillRect(P[0] - r / 2, P[1] - r / 2, r, r);
  }
  ctx.globalAlpha = 1;
  // piano di scansione
  if (t < 3.1) { const a = 1 - seq(t, 2.6, 3.1); s.poly([[-260, scanY, -200], [260, scanY, -200], [260, scanY, 200], [-260, scanY, 200]], 'rgba(54,142,245,0.07)', C.blue4, 1, a); s.label([260, scanY, 200], 'Nuvola di punti', C.navy, 11, 'left', 10, 4, a); }
}, { duration: 8 });
