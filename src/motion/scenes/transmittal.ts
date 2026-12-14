// @ts-nocheck
// Transmittal: pile di elaborati presso diverse organizzazioni; i documenti partono lungo archi
// verso i destinatari e ogni consegna viene registrata con un segno sul nodo.
import { Stage, run, C, seq, easeOut, lerp, TAU } from '../engine';

export default function transmittal(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.72, pitch: 0.55, dist: 2600, scale: 1.55 });
  s.cx = 0.5; s.cy = 0.6;
  s.pointer(canvas.parentElement, 0.08);
  const hub = [0, 0, 0];
  const nodes = [[-230, 0, -120], [230, 0, -140], [-200, 0, 170], [220, 0, 150]];
  const sheet = (x, y, z, color, a = 1) => s.poly([[x - 26, y, z - 34], [x + 26, y, z - 34], [x + 26, y, z + 34], [x - 26, y, z + 34]], 'rgba(234,242,252,0.65)', color, 1, a);
  const arc = (a, b, u) => [lerp(a[0], b[0], u), Math.sin(u * Math.PI) * 120, lerp(a[2], b[2], u)];
  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.2));
    for (let i = 0; i < 48 * kIn; i++) { const a0 = (i / 48) * TAU, a1 = ((i + 1) / 48) * TAU; s.line([Math.cos(a0) * 300, 0, Math.sin(a0) * 260], [Math.cos(a1) * 300, 0, Math.sin(a1) * 260], C.line, 1, 0.5); }
    for (let l = 0; l < 6; l++) { const k = easeOut(seq(t, 0.3 + l * 0.12, 1 + l * 0.12)); if (k > 0) sheet(hub[0], l * 8 * k, hub[2], C.navy, k); }
    nodes.forEach((n, i) => {
      const k = easeOut(seq(t, 0.8 + i * 0.2, 1.8 + i * 0.2)); if (k <= 0) return;
      for (let j = 0; j < 20; j++) { const u0 = j / 20, u1 = (j + 0.5) / 20; s.line(arc(hub, n, u0), arc(hub, n, u1), C.blue3, 1, 0.5 * k); }
      s.dot(n, 5, C.blue6, k); s.ring(n, 12, C.blue4, 1, 0.5 * k);
      const sent = reduce ? 1 : Math.min(1, Math.max(0, (t - 2.5 - i * 0.6) * 0.5));
      if (sent > 0 && sent < 1) { const p = arc(hub, n, sent); sheet(p[0], p[1], p[2], C.blue6); }
      if (sent >= 1) { s.ring(n, 20, C.blue6, 1.4, 0.8); s.line([n[0] - 6, 0, n[2]], [n[0] - 1, 0, n[2] + 6], C.navy, 1.6); s.line([n[0] - 1, 0, n[2] + 6], [n[0] + 9, 0, n[2] - 8], C.navy, 1.6); }
    });
  }, { duration: 12, stage: s });
}
