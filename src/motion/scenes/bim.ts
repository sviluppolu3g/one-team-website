// @ts-nocheck
// BIM — Physical to Digital: rilievo (nuvola di punti) → wireframe → modello informativo con solai e informazioni.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, mulberry, TAU, clamp } from '../engine';

export default function bim(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.6, pitch: 0.42, dist: 2400, scale: 1.25 });
  s.cx = 0.5; s.cy = 0.7;
  s.pointer(canvas.parentElement, 0.1);
  const rnd = mulberry(11);
  const vols = [
    { x: -120, z: -90, w: 240, d: 180, h: 96, floors: 3, y0: 0 },
    { x: -80, z: -60, w: 150, d: 120, h: 230, y0: 96, floors: 7 },
  ];
  const pts = [];
  vols.forEach((v) => {
    const faces = [
      (u, w) => [v.x + u * v.w, v.y0 + w * v.h, v.z + v.d], (u, w) => [v.x + v.w, v.y0 + w * v.h, v.z + u * v.d],
      (u, w) => [v.x + u * v.w, v.y0 + w * v.h, v.z], (u, w) => [v.x, v.y0 + w * v.h, v.z + u * v.d], (u, w) => [v.x + u * v.w, v.y0 + v.h, v.z + w * v.d],
    ];
    faces.forEach((f, fi) => { const n = fi === 4 ? 220 : 440; for (let i = 0; i < n; i++) { const q = f(rnd(), rnd()); pts.push([q[0] + (rnd() - 0.5) * 3, q[1] + (rnd() - 0.5) * 3, q[2] + (rnd() - 0.5) * 3, rnd()]); } });
  });
  for (let i = 0; i < 700; i++) { const a = rnd() * TAU, r = 150 + rnd() * 200; pts.push([Math.cos(a) * r * 1.2, 0, Math.sin(a) * r, rnd()]); }

  run(canvas, (t) => {
    s.begin();
    const ctx = s.ctx;
    const scanY = lerp(-10, 340, easeInOut(seq(t, 0.1, 2.4)));
    const kWire = easeOut(seq(t, 2.0, 3.6));
    const kSolid = easeOut(seq(t, 3.4, 4.6));
    // griglia di base
    for (let i = -5; i <= 5; i++) { s.line([i * 60, 0, -300], [i * 60, 0, 300], C.line, 1, 0.6); s.line([-300, 0, i * 60], [300, 0, i * 60], C.line, 1, 0.6); }
    if (kSolid > 0) vols.forEach((v) => {
      s.poly([[v.x, v.y0, v.z + v.d], [v.x + v.w, v.y0, v.z + v.d], [v.x + v.w, v.y0 + v.h, v.z + v.d], [v.x, v.y0 + v.h, v.z + v.d]], 'rgba(188,216,251,0.42)', null, 1, kSolid);
      s.poly([[v.x + v.w, v.y0, v.z], [v.x + v.w, v.y0, v.z + v.d], [v.x + v.w, v.y0 + v.h, v.z + v.d], [v.x + v.w, v.y0 + v.h, v.z]], 'rgba(127,182,248,0.32)', null, 1, kSolid);
      s.poly([[v.x, v.y0 + v.h, v.z], [v.x + v.w, v.y0 + v.h, v.z], [v.x + v.w, v.y0 + v.h, v.z + v.d], [v.x, v.y0 + v.h, v.z + v.d]], 'rgba(234,242,252,0.85)', null, 1, kSolid);
      for (let f = 1; f < v.floors; f++) { const y = v.y0 + (v.h / v.floors) * f; s.line([v.x, y, v.z + v.d], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); s.line([v.x + v.w, y, v.z], [v.x + v.w, y, v.z + v.d], C.blue6, 1, 0.7 * kSolid); }
    });
    if (kWire > 0) vols.forEach((v) => s.box(v.x, v.y0, v.z, v.w, v.h, v.d, C.navy, 1.3, kWire));
    if (kWire > 0.5) for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) { const x = -120 + i * 80, z = -90 + j * 90; s.line([x, 0, z], [x, 96, z], C.blue6, 0.8, (kWire - 0.5) * 1.2); }
    s.flush();
    const fade = 1 - 0.78 * kWire;
    for (const q of pts) {
      if (q[1] > scanY) continue;
      const near = clamp(1 - (scanY - q[1]) / 26, 0, 1);
      const P = s.p(q[0], q[1], q[2]);
      ctx.globalAlpha = clamp((0.35 + 0.55 * q[3]) * fade + near * 0.6, 0, 1);
      ctx.fillStyle = near > 0.2 ? C.blue4 : C.blue6;
      const r = 1.1 * P[3] + near * 1.2; ctx.fillRect(P[0] - r / 2, P[1] - r / 2, r, r);
    }
    ctx.globalAlpha = 1;
    if (t < 2.8) { const a = 1 - seq(t, 2.3, 2.8); s.poly([[-240, scanY, -190], [240, scanY, -190], [240, scanY, 190], [-240, scanY, 190]], 'rgba(54,142,245,0.07)', C.blue4, 1, a); s.label([240, scanY, 190], 'Nuvola di punti', C.navy, 11, 'left', 10, 4, a); }
    if (kSolid > 0) {
      const P = s.dot([70, 228, 60], 4, C.blue6, kSolid);
      ctx.globalAlpha = kSolid; ctx.strokeStyle = C.navy; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(P[0] + 46, P[1] - 46); ctx.lineTo(P[0] + 150, P[1] - 46); ctx.stroke();
      ctx.fillStyle = C.navy; ctx.font = '500 11px "Mona Sans Mono", monospace'; ctx.fillText('Modello BIM', P[0] + 50, P[1] - 52); ctx.globalAlpha = 1;
    }
  }, { duration: 6, stage: s });
}
