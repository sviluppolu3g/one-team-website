// @ts-nocheck
// System Integration — Connected Intelligence: piattaforme su due livelli (dati fisici / applicazioni)
// collegate da un nodo di integrazione, con pacchetti di dati in transito in entrambe le direzioni.
import { Stage, run, C, seq, easeOut, lerp, TAU } from '../engine';

export default function integration(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.78, pitch: 0.5, dist: 2600, scale: 1.15 });
  s.cx = 0.5; s.cy = 0.58;
  s.pointer(canvas.parentElement, 0.1);
  const lower = ['BIM', 'GIS', 'IoT', 'CMMS', 'EAM'];
  const upper = ['ERP', 'Digital Twin', 'AI', 'Data platform', 'Applicazioni Enterprise'];
  const ring = (labels, r, y, rot) => labels.map((l, i) => { const a = (i / labels.length) * TAU + rot; return { l, p: [Math.cos(a) * r, y, Math.sin(a) * r] }; });
  const A = ring(lower, 230, 0, 0.3), B = ring(upper, 190, 220, 0.9);
  const hub = [0, 110, 0];
  const arc = (a, b, u, lift = 30) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * lift, lerp(a[2], b[2], u)];

  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.4));
    // piani dei due livelli
    [0, 220].forEach((y, i) => { const E = i ? 230 : 270; s.poly([[-E, y, -E], [E, y, -E], [E, y, E], [-E, y, E]], i ? 'rgba(234,242,252,0.5)' : 'rgba(255,255,255,0.7)', C.line, 1, kIn); });
    for (let g = -4; g <= 4; g++) { s.line([g * 67, 0, -270], [g * 67, 0, 270], C.line, 1, 0.45 * kIn); s.line([-270, 0, g * 67], [270, 0, g * 67], C.line, 1, 0.45 * kIn); }
    const kHub = easeOut(seq(t, 0.6, 1.6));
    [...A, ...B].forEach((n, i) => {
      const k = easeOut(seq(t, 0.9 + i * 0.07, 2.2 + i * 0.07)); if (k <= 0) return;
      const M = 26; for (let j = 0; j < M * k; j++) s.line(arc(n.p, hub, j / M), arc(n.p, hub, (j + 1) / M), C.blue4, 1.1, 0.75);
      if (!reduce && k >= 1) for (let q = 0; q < 2; q++) { const u = (t * 0.25 + i * 0.13 + q * 0.5) % 1; s.dot(arc(n.p, hub, (i + q) % 2 ? u : 1 - u), 2.6, C.blue6, 0.95); }
      s.dot(n.p, 5, C.blue6, k); s.ring(n.p, 11, C.blue4, 1, 0.4 * k); s.label(n.p, n.l, C.navy, 11, 'left', 14, 4, k);
    });
    s.dot(hub, 8, C.navy, kHub); s.ring(hub, 18, C.blue4, 1.2, 0.7 * kHub); s.ring(hub, 30 + (reduce ? 0 : 3 * Math.sin(t * 1.5)), C.blue3, 1, 0.45 * kHub);
  }, { duration: 14, stage: s });
}
