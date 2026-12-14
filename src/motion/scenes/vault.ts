// @ts-nocheck
// Vault Catalog: un archivio (vault) da cui salgono le schede del catalogo, disposte a griglia;
// una scheda alla volta si solleva ed evidenzia i propri dati.
import { Stage, run, C, seq, easeOut, lerp } from '../engine';

export default function vault(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.68, pitch: 0.5, dist: 2600, scale: 1.3 });
  s.cx = 0.5; s.cy = 0.62;
  s.pointer(canvas.parentElement, 0.08);
  const W = 90, D = 120, G = 26;
  run(canvas, (t, reduce) => {
    s.begin();
    const kv = easeOut(seq(t, 0, 1.2));
    s.box(-200, -70, -200, 400, 50 * kv, 400, C.navy, 1.2, kv);
    for (let i = -3; i <= 3; i++) s.line([i * 55, -20, -200], [i * 55, -20, 200], C.line, 1, 0.4 * kv);
    const hi = reduce ? 4 : Math.floor(t * 0.6) % 9;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const i = r * 3 + c; const k = easeOut(seq(t, 0.6 + i * 0.12, 1.6 + i * 0.12)); if (k <= 0) continue;
      const x = -((W * 3 + G * 2) / 2) + c * (W + G), z = -((D * 3 + G * 2) / 2) + r * (D + G);
      const lift = (i === hi && t > 2.4 ? 60 : 0) + 20 + 30 * k;
      const y = lerp(-20, lift, k);
      s.poly([[x, y, z], [x + W, y, z], [x + W, y, z + D], [x, y, z + D]], i === hi && t > 2.4 ? 'rgba(127,182,248,0.55)' : 'rgba(234,242,252,0.6)', i === hi && t > 2.4 ? C.blue6 : C.blue3, 1.1, k);
      for (let l = 0; l < 3; l++) s.line([x + 12, y, z + 24 + l * 22], [x + W - 12 - l * 14, y, z + 24 + l * 22], C.blue6, 1, 0.7 * k);
      s.line([x + W / 2, -20, z + D / 2], [x + W / 2, y, z + D / 2], C.blue3, 1, 0.35 * k);
    }
  }, { duration: 16, stage: s });
}
