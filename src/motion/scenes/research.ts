// @ts-nocheck
// Sfondo "Progetti di ricerca & Innovazione": un globo di nodi collegati che riprende il simbolo del logo One Team
// (sfera di connessioni) e lo trasforma in un knowledge graph. Si traccia all'ingresso e poi ruota di continuo su se stesso.
import { Stage, run, C, seq, easeOut, lerp, TAU, clamp } from '../engine';

export default function research(canvas: HTMLCanvasElement, pinned = false) {
  // pinned: il canvas occupa tutta la sezione e il globo è disegnato grande al centro (il CSS lo sposta e lo riduce)
  const s = new Stage(canvas, { yaw: 0, pitch: 0.18, dist: 2600, scale: pinned ? 1.15 : 1.25 });
  s.cx = pinned ? 0.5 : 0.56; s.cy = 0.5;
  s.pointer(canvas.closest('section') || canvas.parentElement, 0.08);
  const R = 300;
  // nodi distribuiti sulla sfera (spirale di Fibonacci)
  const N = 84;
  const base = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2; const r = Math.sqrt(1 - y * y); const th = i * 2.399963;
    return [Math.cos(th) * r * R, y * R, Math.sin(th) * r * R];
  });
  // archi del grafo: ogni nodo ai due vicini più prossimi
  const edges = [];
  base.forEach((a, i) => base.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])]).filter(([j]) => j > i).sort((x, y) => x[1] - y[1]).slice(0, 3).forEach(([j]) => edges.push([i, j])));
  // nodi "progetto" evidenziati (hub del grafo)
  const hubs = [6, 23, 41, 58, 71];
  const rot = (p, a) => [p[0] * Math.cos(a) - p[2] * Math.sin(a), p[1], p[0] * Math.sin(a) + p[2] * Math.cos(a)];

  run(canvas, (t, reduce) => {
    s.begin();
    const k = easeOut(seq(t, 0, 2.2));
    const a = reduce ? 0.6 : 0.6 + t * 0.12; // rotazione continua sull'asse verticale
    const P = base.map((p) => rot(p, a));
    // meridiani e parallelo, come nel simbolo del logo
    const M = 64;
    for (const off of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) {
      for (let i = 0; i < M * k; i++) {
        const u0 = (i / M) * TAU, u1 = ((i + 1) / M) * TAU;
        const p0 = rot([Math.cos(u0) * R * Math.cos(off), Math.sin(u0) * R, Math.cos(u0) * R * Math.sin(off)], a);
        const p1 = rot([Math.cos(u1) * R * Math.cos(off), Math.sin(u1) * R, Math.cos(u1) * R * Math.sin(off)], a);
        s.line(p0, p1, C.blue3, 1, 0.45);
      }
    }
    for (let i = 0; i < M * k; i++) { const u0 = (i / M) * TAU, u1 = ((i + 1) / M) * TAU; s.line([Math.cos(u0) * R, 0, Math.sin(u0) * R], [Math.cos(u1) * R, 0, Math.sin(u1) * R], C.blue3, 1, 0.35); }
    // archi del grafo: più chiari dietro, più marcati davanti
    edges.forEach(([i, j], n) => {
      const ke = clamp(k * 1.6 - (n / edges.length) * 0.6, 0, 1); if (ke <= 0) return;
      const front = (P[i][2] + P[j][2]) / 2 < 0;
      s.lineT(P[i], P[j], ke, front ? C.blue6 : C.blue3, front ? 1.1 : 0.9, front ? 0.85 : 0.4);
    });
    s.flush();
    // nodi
    P.forEach((p, i) => {
      const kn = clamp(k * 1.4 - (i / N) * 0.4, 0, 1); if (kn <= 0) return;
      const front = p[2] < 0;
      if (hubs.includes(i)) { s.dot(p, 6, C.navy, kn * (front ? 1 : 0.5)); s.ring(p, 13, C.blue4, 1, kn * (front ? 0.7 : 0.3)); }
      else s.dot(p, front ? 3.2 : 2.4, front ? C.blue6 : C.blue3, kn * (front ? 0.95 : 0.55));
    });
    // un impulso che percorre alcuni archi tra hub
    if (!reduce && t > 2.4) {
      hubs.forEach((h, n) => {
        const e = edges.find(([i, j]) => i === h || j === h); if (!e) return;
        const u = ((t - 2.4) * 0.35 + n * 0.2) % 1; const [i, j] = e[0] === h ? e : [e[1], e[0]];
        const q = [lerp(P[i][0], P[j][0], u), lerp(P[i][1], P[j][1], u), lerp(P[i][2], P[j][2], u)];
        s.dot(q, 2.6, C.blue4, 0.9);
      });
    }
  }, { duration: 14, loop: true, stage: s }); // loop: ruota sempre (si ferma solo fuori schermo)
}
