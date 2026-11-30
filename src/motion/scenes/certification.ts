// @ts-nocheck
// Certificazioni: quattro profili BIM (UNI 11337) come pilastri di requisiti che si completano e vengono
// verificati in sequenza. Linguaggio preciso e istituzionale; animazione breve, poi statica.
import { Stage, run, C, seq, easeOut, lerp } from '../engine';

export default function certification(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.62, pitch: 0.42, dist: 2600, scale: 1.2 });
  s.cx = 0.5; s.cy = 0.7;
  s.pointer(canvas.parentElement, 0.06);
  const profiles = ['BIM Specialist', 'BIM Coordinator', 'CDE Manager', 'BIM Manager'];
  run(canvas, (t) => {
    s.begin();
    for (let g = -5; g <= 5; g++) { s.line([g * 60, 0, -220], [g * 60, 0, 220], C.line, 1, 0.45); }
    profiles.forEach((p, i) => {
      const x = -210 + i * 140, h = 120 + i * 40;
      const k = easeOut(seq(t, 0.2 + i * 0.25, 1.4 + i * 0.25)); if (k <= 0) return;
      const hh = h * k;
      s.poly([[x, 0, 40], [x + 70, 0, 40], [x + 70, hh, 40], [x, hh, 40]], 'rgba(188,216,251,0.4)', null);
      s.poly([[x + 70, 0, -20], [x + 70, 0, 40], [x + 70, hh, 40], [x + 70, hh, -20]], 'rgba(127,182,248,0.28)', null);
      s.box(x, 0, -20, 70, hh, 60, C.navy, 1.3);
      // requisiti: tacche che si spuntano
      const n = 3 + i;
      for (let r = 0; r < n; r++) { const y = (hh / (n + 1)) * (r + 1); const done = seq(t, 1.6 + i * 0.25 + r * 0.08, 1.8 + i * 0.25 + r * 0.08); s.line([x + 10, y, 40], [x + 46, y, 40], done > 0 ? C.blue6 : C.grey, 1, 0.9); if (done > 0) s.dot([x + 56, y, 40], 2.6, C.blue4, done); }
      s.label([x + 35, hh, 10], p, C.navy, 11, 'center', 0, -14, easeOut(seq(t, 1.2 + i * 0.25, 2 + i * 0.25)));
    });
  }, { duration: 3.4, stage: s });
}
