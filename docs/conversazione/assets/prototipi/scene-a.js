// Concept A — Connected Digital World
// Un territorio (griglia + curve di livello) su cui si tracciano edifici, un ponte e uno stabilimento;
// sopra, un livello di nodi dati si accende e si collega a un nodo centrale di integrazione.
import { Stage, run, C, seq, easeOut, lerp, mulberry, TAU, clamp } from './engine.js';

const canvas = document.querySelector('canvas.scene');
const s = new Stage(canvas, { yaw: -0.72, pitch: 0.5, dist: 2200, scale: 0.8 });
s.cx = 0.735; s.cy = 0.66;
s.pointer(canvas.parentElement, 0.08);

const rnd = mulberry(7);
// curve di livello: anelli irregolari attorno a un rilievo
const contours = Array.from({ length: 7 }, (_, k) => {
  const r0 = 40 + k * 26; const ph = rnd() * TAU;
  return Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * TAU; const r = r0 * (1 + 0.16 * Math.sin(a * 3 + ph) + 0.08 * Math.sin(a * 5 + k)); return [-230 + Math.cos(a) * r * 1.25, 0, -120 + Math.sin(a) * r]; });
});
const buildings = [
  { x: 60, z: -170, w: 70, d: 60, h: 210, floors: 9 },
  { x: 150, z: -150, w: 54, d: 54, h: 140, floors: 6 },
  { x: 40, z: -80, w: 110, d: 46, h: 80, floors: 3 },
];
const nodes = [
  { id: 'BIM', p: [110, 330, -130], base: [110, 210, -130] },
  { id: 'GIS', p: [-250, 250, -120], base: [-230, 0, -120] },
  { id: 'Manufacturing', p: [250, 250, 150], base: [250, 120, 150] },
  { id: 'Infrastrutture', p: [-120, 230, 190], base: [-120, 70, 190] },
  { id: 'Asset Management', p: [40, 220, 120], base: [40, 30, 120] },
  { id: 'IoT', p: [330, 300, -40], base: [330, 0, -40] },
];
const hub = { id: 'System Integration', p: [-60, 500, 60] };

function drawGrid(t) {
  const a = easeOut(seq(t, 0, 1.2));
  for (let i = -8; i <= 8; i++) {
    const fade = 1 - Math.abs(i) / 9;
    s.line([i * 50, 0, -400], [i * 50, 0, 400], C.line, 1, a * fade * 0.8);
    s.line([-400, 0, i * 50], [400, 0, i * 50], C.line, 1, a * fade * 0.8);
  }
}
function drawContours(t) {
  contours.forEach((ring, k) => {
    const tk = easeOut(seq(t, 0.3 + k * 0.12, 1.6 + k * 0.12));
    const n = Math.floor(ring.length * tk);
    for (let i = 0; i < n; i++) s.line(ring[i], ring[(i + 1) % ring.length], k % 3 === 0 ? C.blue6 : C.blue3, k % 3 === 0 ? 1.2 : 1, 0.85);
  });
}
function drawBuildings(t) {
  buildings.forEach((b, i) => {
    const tb = easeOut(seq(t, 0.7 + i * 0.25, 2.1 + i * 0.25));
    const hh = b.h * tb; if (hh > 1) { s.poly([[b.x, 0, b.z + b.d], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(188,216,251,0.38)', null); s.poly([[b.x + b.w, 0, b.z], [b.x + b.w, 0, b.z + b.d], [b.x + b.w, hh, b.z + b.d], [b.x + b.w, hh, b.z]], 'rgba(127,182,248,0.26)', null); s.poly([[b.x, hh, b.z], [b.x + b.w, hh, b.z], [b.x + b.w, hh, b.z + b.d], [b.x, hh, b.z + b.d]], 'rgba(255,255,255,0.9)', null); }
    s.box(b.x, 0, b.z, b.w, b.h * tb, b.d, C.navy, 1.3, 1);
    for (let f = 1; f < b.floors; f++) {
      const y = (b.h / b.floors) * f; if (y > b.h * tb) break;
      s.line([b.x, y, b.z + b.d], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55);
      s.line([b.x + b.w, y, b.z], [b.x + b.w, y, b.z + b.d], C.blue6, 0.8, 0.55);
    }
  });
}
function drawBridge(t) {
  const tb = easeOut(seq(t, 1.1, 2.6));
  const x0 = -330, x1 = 60, z = 200, deck = 60;
  s.lineT([x0, deck, z], [x1, deck, z], tb, C.navy, 1.6);
  s.lineT([x0, deck, z + 24], [x1, deck, z + 24], tb, C.navy, 1);
  const N = 24;
  for (let i = 0; i < N; i++) {
    const u0 = i / N, u1 = (i + 1) / N; if (u1 > tb) break;
    const arc = (u) => [lerp(x0, x1, u), deck + Math.sin(u * Math.PI) * 110, z + 12];
    s.line(arc(u0), arc(u1), C.blue6, 1.4);
    if (i % 2 === 0) s.line(arc(u0), [arc(u0)[0], deck, z + 12], C.blue3, 0.8, 0.8);
  }
  [x0, x1].forEach((x) => s.line([x, 0, z + 12], [x, deck, z + 12], C.navy, 1.2, tb));
}
function drawFactory(t) {
  const tf = easeOut(seq(t, 1.4, 2.9));
  const x = 200, z = 110, w = 140, d = 80, h = 50;
  s.box(x, 0, z, w, h * tf, d, C.navy, 1.3);
  // copertura a shed
  for (let i = 0; i < 4; i++) {
    const xa = x + (w / 4) * i, xb = xa + w / 4; const yy = h * tf;
    s.lineT([xa, yy, z], [xa, yy + 26, z], tf, C.navy, 1.1); s.lineT([xa, yy + 26, z], [xb, yy, z], tf, C.navy, 1.1);
    s.lineT([xa, yy + 26, z], [xa, yy + 26, z + d], tf, C.blue6, 0.8, 0.7);
  }
  // silo
  const cx = 370, cz = 120, r = 22, H = 120 * tf;
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * TAU, a1 = ((i + 1) / 24) * TAU;
    s.line([cx + Math.cos(a0) * r, 0, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, 0, cz + Math.sin(a1) * r], C.navy, 1);
    s.line([cx + Math.cos(a0) * r, H, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, H, cz + Math.sin(a1) * r], C.navy, 1);
  }
  s.line([cx - r, 0, cz], [cx - r, H, cz], C.navy, 1); s.line([cx + r, 0, cz], [cx + r, H, cz], C.navy, 1);
}
const arcPt = (a, b, u, lift = 60) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * lift, lerp(a[2], b[2], u)];
function drawData(t, time) {
  const tn = seq(t, 2.3, 3.2);
  nodes.forEach((n, i) => {
    const k = easeOut(clamp(tn * 1.6 - i * 0.1, 0, 1)); if (k <= 0) return;
    // verticale tratteggiata dal dato fisico al nodo
    const segs = 14; for (let j = 0; j < segs; j += 2) { const u0 = j / segs, u1 = (j + 1) / segs; if (u1 > k) break; s.line([n.base[0], lerp(n.base[1], n.p[1], u0), n.base[2]], [n.base[0], lerp(n.base[1], n.p[1], u1), n.base[2]], C.blue4, 1, 0.7); }
    s.dot(n.p, 4.5, C.blue6, k); s.ring(n.p, 9 + 2 * Math.sin(time * 2 + i), C.blue4, 1, 0.5 * k);
    s.label(n.p, n.id, C.navy, 11, 'left', 12, 4, k);
  });
  const th = easeOut(seq(t, 2.8, 3.6));
  if (th > 0) { s.dot(hub.p, 7, C.navy, th); s.ring(hub.p, 16, C.blue4, 1.2, 0.7 * th); s.ring(hub.p, 26 + 3 * Math.sin(time * 1.4), C.blue3, 1, 0.4 * th); s.label(hub.p, hub.id, C.navy, 12, 'left', 22, 5, th); }
  // archi nodo → hub con pacchetti di dati
  nodes.forEach((n, i) => {
    const ta = easeOut(seq(t, 3.0 + i * 0.12, 4.0 + i * 0.12)); if (ta <= 0) return;
    const N = 30; for (let j = 0; j < N * ta; j++) s.line(arcPt(n.p, hub.p, j / N), arcPt(n.p, hub.p, (j + 1) / N), C.blue4, 1.1, 0.75);
    if (ta >= 1) {
      for (let q = 0; q < 2; q++) { const u = ((time * 0.22 + i * 0.17 + q * 0.5) % 1); const dir = (i + q) % 2 ? u : 1 - u; s.dot(arcPt(n.p, hub.p, dir), 2.6, C.blue6, 0.95); }
    }
  });
  // collegamenti laterali tra domini (interoperabilità)
  const pairs = [[0, 1], [0, 4], [2, 5], [3, 1], [2, 4]];
  pairs.forEach(([a, b], i) => {
    const tl = easeOut(seq(t, 3.6 + i * 0.1, 4.4 + i * 0.1)); if (tl <= 0) return;
    const N = 24; for (let j = 0; j < N * tl; j += 2) s.line(arcPt(nodes[a].p, nodes[b].p, j / N, 20), arcPt(nodes[a].p, nodes[b].p, (j + 1) / N, 20), C.blue3, 1, 0.55);
  });
}

run(canvas, (time, reduce) => {
  s.begin();
  drawGrid(time); drawContours(time); drawBuildings(time); drawBridge(time); drawFactory(time); drawData(time, time);
}, { duration: 6 });
