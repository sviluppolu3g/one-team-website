// @ts-nocheck
// Formazione: livelli di competenza come piani sfalsati; percorsi (Autodesk, Esri, BIM Management) salgono
// di livello in livello. Linguaggio umano e tecnologico, senza icone generiche.
import { Stage, run, C, seq, easeOut, lerp } from '../engine';

export default function training(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.72, pitch: 0.48, dist: 2600, scale: 1.15 });
  s.cx = 0.5; s.cy = 0.66;
  s.pointer(canvas.parentElement, 0.08);
  const steps = 4; const paths = [{ l: 'Autodesk', z: -90 }, { l: 'Esri', z: 0 }, { l: 'BIM Management', z: 90 }];
  const X = (i) => -230 + i * 130, Y = (i) => i * 55;
  run(canvas, (t, reduce) => {
    s.begin();
    for (let i = 0; i < steps; i++) {
      const k = easeOut(seq(t, i * 0.25, 1 + i * 0.25)); if (k <= 0) continue;
      const x = X(i), y = Y(i) * k;
      s.poly([[x, y, -150], [x + 130, y, -150], [x + 130, y, 150], [x, y, 150]], i % 2 ? 'rgba(234,242,252,0.8)' : 'rgba(255,255,255,0.9)', C.line, 1, k);
      s.line([x + 130, y, -150], [x + 130, y, 150], C.navy, 1.2, k);
      if (i > 0) s.line([x, Y(i - 1) * k, 150], [x, y, 150], C.line, 1, k);
    }
    paths.forEach((p, j) => {
      const k = easeOut(seq(t, 1.2 + j * 0.2, 2.6 + j * 0.2)); if (k <= 0) return;
      const pts = Array.from({ length: steps }, (_, i) => [X(i) + 65, Y(i), p.z]);
      for (let i = 0; i < steps - 1; i++) { const u = Math.min(1, Math.max(0, k * (steps - 1) - i)); if (u <= 0) break; s.lineT(pts[i], pts[i + 1], u, C.blue6, 1.4); }
      pts.forEach((q, i) => { if (k * (steps - 1) >= i - 0.01) s.dot(q, 4.2, i === steps - 1 ? C.navy : C.blue6, 1); });
      s.label(pts[steps - 1], p.l, C.navy, 11, 'left', 12, 4, k);
      if (!reduce && k >= 1) { const u = ((t * 0.18 + j * 0.3) % 1) * (steps - 1); const i = Math.floor(u), f = u - i; s.dot([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f), p.z], 2.6, C.blue4, 0.95); }
    });
  }, { duration: 14, stage: s });
}
