// @ts-nocheck
// Manufacturing — Exploded View: un gruppo flangia-albero-cuscinetto si scompone lungo l'asse,
// con quote e richiami ai componenti come in un modello CAD.
import { Stage, run, C, seq, easeOut, easeInOut, lerp, TAU } from '../engine';

export default function manufacturing(canvas: HTMLCanvasElement) {
  const s = new Stage(canvas, { yaw: -0.55, pitch: 0.35, dist: 2400, scale: 1.25 });
  s.cx = 0.5; s.cy = 0.56;
  s.pointer(canvas.parentElement, 0.1);
  // parti: anelli coassiali lungo l'asse x
  const parts = [
    { x: -40, r1: 150, r0: 40, w: 26, holes: 8, label: 'Flangia', off: -190 },
    { x: 10, r1: 70, r0: 40, w: 50, label: 'Cuscinetto', off: -60 },
    { x: 80, r1: 40, r0: 0, w: 220, label: 'Albero', off: 70 },
    { x: 130, r1: 110, r0: 40, w: 20, holes: 6, label: 'Coperchio', off: 230 },
  ];
  const N = 48;
  const ring = (x, r, a, col, w = 1) => { for (let i = 0; i < N; i++) { const a0 = (i / N) * TAU, a1 = ((i + 1) / N) * TAU; s.line([x, Math.cos(a0) * r, Math.sin(a0) * r], [x, Math.cos(a1) * r, Math.sin(a1) * r], col, w, a); } };
  const disc = (x, r, fill, a) => { const pts = Array.from({ length: N }, (_, i) => { const q = (i / N) * TAU; return [x, Math.cos(q) * r, Math.sin(q) * r]; }); s.poly(pts, fill, null, 1, a); };

  run(canvas, (t) => {
    s.begin();
    const kIn = easeOut(seq(t, 0, 1.6));
    const kEx = easeInOut(seq(t, 1.4, 3.4));
    // asse
    s.line([-320, 0, 0], [400, 0, 0], C.blue4, 1, 0.6 * kIn);
    parts.forEach((p, idx) => {
      const x = lerp(p.x, p.x + p.off, kEx);
      const a = Math.min(1, kIn * 1.3 - idx * 0.1);
      if (a <= 0) return;
      disc(x, p.r1, 'rgba(234,242,252,0.7)', a);
      ring(x, p.r1, a, C.navy, 1.4); ring(x + p.w, p.r1, a, C.navy, 1.1);
      if (p.r0) { ring(x, p.r0, a, C.blue6, 1); ring(x + p.w, p.r0, a, C.blue6, 0.8); }
      // generatrici
      for (let k = 0; k < 8; k++) { const q = (k / 8) * TAU; s.line([x, Math.cos(q) * p.r1, Math.sin(q) * p.r1], [x + p.w, Math.cos(q) * p.r1, Math.sin(q) * p.r1], C.navy, 1, a * 0.8); }
      if (p.holes) for (let h = 0; h < p.holes; h++) { const q = (h / p.holes) * TAU; const cy = Math.cos(q) * (p.r1 - 22), cz = Math.sin(q) * (p.r1 - 22); for (let i = 0; i < 16; i++) { const a0 = (i / 16) * TAU, a1 = ((i + 1) / 16) * TAU; s.line([x, cy + Math.cos(a0) * 7, cz + Math.sin(a0) * 7], [x, cy + Math.cos(a1) * 7, cz + Math.sin(a1) * 7], C.blue6, 1, a); } }
      // richiamo
      if (kEx > 0.6) { const top = [x + p.w / 2, p.r1 + 40, 0]; s.line([x + p.w / 2, p.r1, 0], top, C.grey, 1, (kEx - 0.6) * 2.5); s.dot([x + p.w / 2, p.r1, 0], 2.6, C.blue6, (kEx - 0.6) * 2.5); s.label(top, p.label, C.navy, 11, 'center', 0, -8, (kEx - 0.6) * 2.5); }
    });
    // quota complessiva
    if (kEx > 0.8) { const a = (kEx - 0.8) * 5; const y = -190; const x0 = parts[0].x + parts[0].off, x1 = parts[3].x + parts[3].off + parts[3].w; s.line([x0, y, 0], [x1, y, 0], C.blue6, 1, a); s.line([x0, y - 10, 0], [x0, y + 10, 0], C.blue6, 1, a); s.line([x1, y - 10, 0], [x1, y + 10, 0], C.blue6, 1, a); }
  }, { duration: 4, stage: s });
}
