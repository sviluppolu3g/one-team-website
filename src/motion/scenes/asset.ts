// @ts-nocheck
// Asset Management — Asset Lifecycle: un asset al centro, collegato in un ciclo a documentazione,
// manutenzione, dati operativi, sensori e informazioni tecniche; un impulso percorre il ciclo.
import { Stage, run, C, seq, easeOut, lerp, TAU } from '../engine';

export default function asset(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.75, pitch: 0.62, dist: 2600, scale: 1.2 });
  s.cx = 0.5; s.cy = 0.55;
  s.pointer(canvas.parentElement, 0.08);
  const items = ['Documentazione', 'Manutenzione', 'Dati operativi', 'Sensori', 'Informazioni tecniche'];
  const R = 210;
  const pos = (i) => { const a = (i / items.length) * TAU - Math.PI / 2; return [Math.cos(a) * R, 0, Math.sin(a) * R]; };

  run(canvas, (t, reduce) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.6));
    // anello del ciclo di vita
    const N = 90; for (let i = 0; i < N * kIn; i++) { const a0 = (i / N) * TAU, a1 = ((i + 1) / N) * TAU; s.line([Math.cos(a0) * R, 0, Math.sin(a0) * R], [Math.cos(a1) * R, 0, Math.sin(a1) * R], C.blue3, 1.2); }
    for (let i = -4; i <= 4; i++) { s.line([i * 70, 0, -300], [i * 70, 0, 300], C.line, 1, 0.5 * kIn); s.line([-300, 0, i * 70], [300, 0, i * 70], C.line, 1, 0.5 * kIn); }
    // asset: pompa/macchina stilizzata (parallelepipedo + cilindro)
    const h = 90 * easeOut(seq(t, 0.3, 1.6));
    s.poly([[-50, 0, 40], [50, 0, 40], [50, h, 40], [-50, h, 40]], 'rgba(188,216,251,0.45)', null);
    s.poly([[50, 0, -40], [50, 0, 40], [50, h, 40], [50, h, -40]], 'rgba(127,182,248,0.3)', null);
    s.box(-50, 0, -40, 100, h, 80, C.navy, 1.4);
    for (let i = 0; i < 24; i++) { const a0 = (i / 24) * TAU, a1 = ((i + 1) / 24) * TAU; s.line([Math.cos(a0) * 24, h, Math.sin(a0) * 24], [Math.cos(a1) * 24, h, Math.sin(a1) * 24], C.navy, 1.1); s.line([Math.cos(a0) * 24, h + 40, Math.sin(a0) * 24], [Math.cos(a1) * 24, h + 40, Math.sin(a1) * 24], C.navy, 1.1); }
    s.line([-24, h, 0], [-24, h + 40, 0], C.navy, 1); s.line([24, h, 0], [24, h + 40, 0], C.navy, 1);
    // nodi del ciclo con collegamento all'asset
    items.forEach((label, i) => {
      const k = easeOut(seq(t, 0.8 + i * 0.15, 1.8 + i * 0.15)); if (k <= 0) return;
      const p = pos(i);
      for (let j = 0; j < 10; j += 2) s.line([lerp(0, p[0], j / 10), 40, lerp(0, p[2], j / 10)], [lerp(0, p[0], (j + 1) / 10), 40, lerp(0, p[2], (j + 1) / 10)], C.blue4, 1, 0.6 * k);
      s.dot(p, 5, C.blue6, k); s.ring(p, 11, C.blue4, 1, 0.5 * k);
      s.label(p, label, C.navy, 11, 'left', 14, 4, k);
    });
    // impulso che percorre il ciclo
    if (!reduce && t > 2.6) { const u = ((t - 2.6) * 0.12) % 1; const a = u * TAU - Math.PI / 2; s.dot([Math.cos(a) * R, 0, Math.sin(a) * R], 4, C.blue4, 0.95); s.ring([Math.cos(a) * R, 0, Math.sin(a) * R], 10, C.blue4, 1, 0.4); }
  }, { duration: 14, stage: s });
}
