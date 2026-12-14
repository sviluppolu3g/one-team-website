// @ts-nocheck
// PlanMaster: diagramma di Gantt su un piano; le barre delle attività crescono nel tempo,
// le dipendenze si collegano e una linea di avanzamento scorre sul piano.
import { Stage, run, C, seq, easeOut, lerp } from '../engine';

export default function planmaster(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.7, pitch: 0.55, dist: 2600, scale: 1.75 });
  s.cx = 0.5; s.cy = 0.58;
  s.pointer(canvas.parentElement, 0.08);
  const rows = [[0, 2], [1.5, 2.2], [3, 1.6], [3.4, 2.6], [5.2, 1.4], [6, 2]];
  const U = 46, Z = (i) => -150 + i * 60, X = (v) => -230 + v * U;
  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.2));
    for (let i = 0; i <= 10; i++) s.line([X(i), 0, -180], [X(i), 0, 190], C.line, 1, 0.45 * kIn);
    for (let i = 0; i <= rows.length; i++) s.line([X(0), 0, Z(i) - 30], [X(10), 0, Z(i) - 30], C.line, 1, 0.45 * kIn);
    rows.forEach(([a, d], i) => {
      const k = easeOut(seq(t, 0.5 + i * 0.22, 1.5 + i * 0.22)); if (k <= 0) return;
      const x0 = X(a), x1 = X(a + d * k), h = 22, z = Z(i);
      s.poly([[x0, h, z - 14], [x1, h, z - 14], [x1, h, z + 14], [x0, h, z + 14]], i % 2 ? 'rgba(127,182,248,0.5)' : 'rgba(188,216,251,0.55)', C.blue6, 1.1);
      s.box(x0, 0, z - 14, x1 - x0, h, 28, C.navy, 1, k);
      if (i > 0 && k >= 1) { const [pa, pd] = rows[i - 1]; s.line([X(pa + pd), h, Z(i - 1) + 14], [X(pa + pd), h, z - 14], C.blue4, 1, 0.7); s.dot([X(a), h, z], 3.2, C.blue6, 1); }
    });
    const u = reduce ? 0.55 : 0.5 + 0.45 * Math.sin(t * 0.25);
    const xn = lerp(X(0), X(10), u) ; const kn = easeOut(seq(t, 2, 3));
    s.line([xn, 0, -190], [xn, 70, -190], C.blue4, 1.4, kn); s.line([xn, 0, -190], [xn, 0, 200], C.blue4, 1.4, kn); s.dot([xn, 70, -190], 4, C.blue4, kn);
  }, { duration: 16, stage: s });
}
