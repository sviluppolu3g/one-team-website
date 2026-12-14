// @ts-nocheck
// Encoder: un componente meccanico al centro; le parti si separano e ricevono un codice,
// rappresentato da segmenti a barre che si compongono accanto a ciascuna parte.
import { Stage, run, C, seq, easeOut, lerp, mulberry } from '../engine';

export default function encoder(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.75, pitch: 0.5, dist: 2600, scale: 1.9 });
  s.cx = 0.42; s.cy = 0.62;
  s.pointer(canvas.parentElement, 0.08);
  const rnd = mulberry(7);
  const parts = [[-60, 0, -60, 120, 40, 120], [-45, 40, -45, 90, 50, 90], [-25, 90, -25, 50, 60, 50]];
  const codes = parts.map(() => Array.from({ length: 14 }, () => 1 + Math.floor(rnd() * 3)));
  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1));
    for (let i = -4; i <= 4; i++) { s.line([i * 60, 0, -260], [i * 60, 0, 260], C.line, 1, 0.4 * kIn); s.line([-260, 0, i * 60], [260, 0, i * 60], C.line, 1, 0.4 * kIn); }
    const ex = easeOut(seq(t, 1.2, 2.6));
    parts.forEach(([x, y, z, w, h, d], i) => {
      const k = easeOut(seq(t, 0.2 + i * 0.25, 1.2 + i * 0.25)); if (k <= 0) return;
      const yy = y + ex * i * 45;
      s.poly([[x, yy + h, z], [x + w, yy + h, z], [x + w, yy + h, z + d], [x, yy + h, z + d]], 'rgba(188,216,251,0.45)', null);
      s.box(x, yy, z, w, h, d, C.navy, 1.3, k);
      const kc = easeOut(seq(t, 2.2 + i * 0.3, 3.2 + i * 0.3)); if (kc <= 0) return;
      const bx = 130, by = yy + h / 2; let off = 0;
      s.line([x + w, by, z + d / 2], [bx - 10, by, z + d / 2], C.blue4, 1, 0.6 * kc);
      codes[i].forEach((wd, j) => { if (j / codes[i].length > kc) return; s.line([bx + off, by - 16, z + d / 2], [bx + off, by + 16, z + d / 2], j % 3 === 0 ? C.blue6 : C.blue3, wd * 1.4); off += wd * 3 + 3; });
    });
    if (!reduce && t > 4) { const u = (t * 0.3) % 1; s.dot([lerp(-80, 220, u), 0, 160], 3, C.blue4, 0.9); }
  }, { duration: 14, stage: s });
}
