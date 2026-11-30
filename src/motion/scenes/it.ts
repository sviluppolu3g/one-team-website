// @ts-nocheck
// Soluzioni IT — Digital Infrastructure: rack di server, postazioni e rete; un perimetro tratteggiato
// (sicurezza perimetrale) e copie di backup replicate verso un secondo sito. Nessun lucchetto.
import { Stage, run, C, seq, easeOut, lerp, TAU } from '../engine';

export default function it(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.68, pitch: 0.5, dist: 2600, scale: 1.15 });
  s.cx = 0.5; s.cy = 0.6;
  s.pointer(canvas.parentElement, 0.08);
  const racks = [[-120, -60], [-60, -60], [0, -60]];
  const clients = [[-200, 140], [-80, 170], [40, 160], [150, 120]];
  const backup = [230, -150];

  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.6));
    for (let g = -5; g <= 5; g++) { s.line([g * 60, 0, -300], [g * 60, 0, 300], C.line, 1, 0.45 * kIn); s.line([-300, 0, g * 60], [300, 0, g * 60], C.line, 1, 0.45 * kIn); }
    // perimetro
    const kP = easeOut(seq(t, 1.2, 2.4));
    const P = [[-260, 0, -140], [80, 0, -140], [80, 0, 230], [-260, 0, 230]];
    for (let e = 0; e < 4; e++) { const a = P[e], b = P[(e + 1) % 4]; const M = 30; for (let j = 0; j < M * kP; j += 2) s.line([lerp(a[0], b[0], j / M), 0, lerp(a[2], b[2], j / M)], [lerp(a[0], b[0], (j + 1) / M), 0, lerp(a[2], b[2], (j + 1) / M)], C.blue6, 1.4); }
    s.label([-260, 0, 230], 'Sicurezza perimetrale', C.navy, 11, 'left', 6, 18, kP);
    // rack
    racks.forEach(([x, z], i) => {
      const h = 150 * easeOut(seq(t, 0.2 + i * 0.15, 1.4 + i * 0.15));
      s.poly([[x, 0, z + 40], [x + 44, 0, z + 40], [x + 44, h, z + 40], [x, h, z + 40]], 'rgba(188,216,251,0.45)', null);
      s.box(x, 0, z, 44, h, 40, C.navy, 1.2);
      for (let u = 1; u < 8; u++) { const y = (h / 8) * u; s.line([x + 4, y, z + 40], [x + 40, y, z + 40], C.blue6, 0.8, 0.7); if (!reduce && ((u + i + Math.floor(t * 2)) % 5 === 0)) s.dot([x + 36, y - 6, z + 40], 1.8, C.blue4, 0.9); }
    });
    // postazioni collegate
    clients.forEach(([x, z], i) => {
      const k = easeOut(seq(t, 0.8 + i * 0.12, 1.8 + i * 0.12)); if (k <= 0) return;
      s.box(x - 16, 0, z - 10, 32, 22, 20, C.navy, 1, k);
      s.line([x, 22, z], [-38, 150, -40], C.blue4, 1, 0.5 * k);
      if (!reduce && k >= 1) { const u = (t * 0.3 + i * 0.25) % 1; s.dot([lerp(x, -38, u), lerp(22, 150, u), lerp(z, -40, u)], 2.4, C.blue6, 0.9); }
    });
    // replica di backup verso il secondo sito
    const kB = easeOut(seq(t, 1.8, 2.8));
    if (kB > 0) {
      s.box(backup[0], 0, backup[1], 50, 70, 46, C.navy, 1.2, kB);
      const a = [44, 120, -40], b = [backup[0] + 25, 70, backup[1] + 23];
      const M = 24; for (let j = 0; j < M * kB; j += 2) s.line([lerp(a[0], b[0], j / M), lerp(a[1], b[1], j / M) + Math.sin((j / M) * Math.PI) * 60, lerp(a[2], b[2], j / M)], [lerp(a[0], b[0], (j + 1) / M), lerp(a[1], b[1], (j + 1) / M) + Math.sin(((j + 1) / M) * Math.PI) * 60, lerp(a[2], b[2], (j + 1) / M)], C.blue4, 1.2);
      s.label(b, 'Backup', C.navy, 11, 'left', 30, 4, kB);
      if (!reduce) { const u = (t * 0.2) % 1; s.dot([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 60, lerp(a[2], b[2], u)], 3, C.blue6, 0.95); }
    }
  }, { duration: 14, stage: s });
}
