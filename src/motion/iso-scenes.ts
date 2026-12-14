// @ts-nocheck
// Cinque illustrazioni isometriche per gli header delle pagine prodotto principali (LU3G 14/12).
// Si costruiscono seguendo lo scroll (p 0..1); t anima impulsi e piccoli movimenti continui.
import { seg, PAL } from './iso';

const drop = (k, h = 160) => (1 - k) * h; // gli elementi scendono in posizione mentre compaiono

// Prodotti One Team: una piattaforma con nove moduli applicativi che si innestano uno alla volta
function oneTeam(S, p, t) {
  S.floor(420);
  const kb = seg(p, 0, 0.18);
  S.box(-200, 0, -200, 400, 22 * kb + 0.6, 400, { alpha: kb, slots: 0 });
  for (let i = 0; i < 9; i++) {
    const r = Math.floor(i / 3), c = i % 3; const k = seg(p, 0.14 + i * 0.065, 0.3 + i * 0.065);
    const x = -170 + c * 120, z = -170 + r * 120; const h = [90, 130, 70, 110, 160, 90, 70, 120, 100][i];
    const bob = t != null && k >= 1 ? Math.sin(t * 1.2 + i) * 3 : 0;
    S.box(x, 22 + drop(k, 220) + bob, z, 90, h, 90, { alpha: k, slots: h > 100 ? 3 : 2 });
  }
  const kw = seg(p, 0.75, 0.95);
  S.wire([[-260, 0, 240], [-150, 0, 240], [-150, 0, 300], [60, 0, 300]], kw, t);
  S.wire([[240, 0, -260], [240, 0, -120], [300, 0, -120], [300, 0, 80]], kw, t, { phase: 0.5 });
  S.cloud(-250, 120 + drop(seg(p, 0.55, 0.8), -80), 180, 48, { alpha: seg(p, 0.55, 0.8) });
  S.cloud(230, 230 + drop(seg(p, 0.65, 0.9), -80), -210, 58, { alpha: seg(p, 0.65, 0.9) });
}

// Autodesk: un edificio che cresce piano per piano, un componente meccanico e un tratto di infrastruttura
function autodesk(S, p, t) {
  S.floor(460);
  const kr = seg(p, 0, 0.2);
  // strada / infrastruttura in primo piano
  S.box(-180, 0, 170, 480 * kr + 1, 8, 70, { alpha: kr });
  for (let i = 0; i < 5; i++) S.plate(-160 + i * 95, 8.5, 200, 50, 10, { alpha: kr, fill: 'rgba(234,242,252,0.7)', stroke: 'rgba(234,242,252,0)' });
  // edificio: piani e pilastri
  const floors = 7;
  for (let f = 0; f < floors; f++) {
    const k = seg(p, 0.12 + f * 0.07, 0.26 + f * 0.07); const y = f * 44;
    S.box(-150, y + drop(k, 120), -170, 210, 10, 170, { alpha: k });
    if (f < floors - 1) [[-150, -170], [50, -170], [-150, -10], [50, -10], [-50, -90]].forEach(([x, z]) => S.box(x, y + 10 + drop(k, 120), z, 10, 34, 10, { alpha: k * 0.95 }));
  }
  // componente meccanico: cilindri impilati (ingranaggio stilizzato)
  const km = seg(p, 0.55, 0.85); const spin = t != null ? t * 0.6 : 0;
  S.cyl(200, drop(km, 140), -40, 70, 26, { alpha: km });
  S.cyl(200, 26 + drop(km, 180), -40, 44, 40, { alpha: km });
  for (let i = 0; i < 8; i++) { const a = spin + (i / 8) * Math.PI * 2; S.box(200 + Math.cos(a) * 76 - 7, drop(km, 140), -40 + Math.sin(a) * 76 - 7, 14, 22, 14, { alpha: km }); }
  S.wire([[110, 0, 120], [200, 0, 120], [200, 0, 40]], seg(p, 0.85, 1), t);
  S.cloud(-260, 260, -60, 50, { alpha: seg(p, 0.7, 0.95) });
}

// Esri: territorio a tasselli, isolati estrusi, livelli cartografici sospesi e segnaposto
function esri(S, p, t) {
  S.floor(480);
  const N = 6, T = 80;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const k = seg(p, 0 + (r + c) * 0.02, 0.15 + (r + c) * 0.02);
    S.box(-240 + c * T, 0, -240 + r * T, T - 4, 6, T - 4, { alpha: k, pal: (r + c) % 2 ? undefined : { ...PAL, top: ['#4a5ee6', '#7d8df5'] } });
  }
  const blocks = [[1, 1, 70], [1, 2, 120], [2, 1, 90], [2, 2, 170], [3, 2, 110], [2, 3, 80], [3, 3, 140], [4, 3, 60], [3, 4, 95], [1, 4, 50]];
  blocks.forEach(([r, c, h], i) => { const k = seg(p, 0.2 + i * 0.04, 0.38 + i * 0.04); S.box(-240 + c * T + 14, 6, -240 + r * T + 14, T - 32, h * k + 0.6, T - 32, { alpha: k, slots: h > 100 ? 3 : 0 }); });
  // livelli cartografici che si separano sopra il territorio
  [0, 1, 2].forEach((i) => { const k = seg(p, 0.55 + i * 0.1, 0.75 + i * 0.1); const fl = t != null ? Math.sin(t * 0.8 + i) * 4 : 0; S.plate(-240, 240 + i * 55 + drop(k, -60) + fl, -240, N * T - 4, N * T - 4, { alpha: k * 0.9, grid: 6, fill: ['rgba(127,182,248,0.14)', 'rgba(164,140,245,0.16)', 'rgba(188,216,251,0.12)'][i] }); });
  // segnaposto
  [[-120, 40], [80, -60], [140, 120]].forEach(([x, z], i) => { const k = seg(p, 0.45 + i * 0.08, 0.6 + i * 0.08); const y = 180 + drop(k, -120); S.cyl(x, y, z, 4, 40, { alpha: k }); S.cyl(x, y + 40, z, 14, 14, { alpha: k }); });
}

// Accruent: impianto con serbatoi e macchine, tubazioni, schede di lavoro e documenti tecnici sospesi
function accruent(S, p, t) {
  S.floor(460);
  const kb = seg(p, 0, 0.16);
  S.box(-260, 0, -220, 520, 10 * kb + 0.5, 440, { alpha: kb * 0.9 });
  const k1 = seg(p, 0.1, 0.3), k2 = seg(p, 0.18, 0.38);
  S.cyl(-150, 10 + drop(k1), -110, 60, 170, { alpha: k1 }); S.cyl(-20, 10 + drop(k2), -140, 50, 130, { alpha: k2 });
  const k3 = seg(p, 0.28, 0.48);
  S.box(60, 10 + drop(k3), -150, 140, 90, 110, { alpha: k3, slots: 3 });
  const k4 = seg(p, 0.36, 0.56);
  S.box(-200, 10 + drop(k4), 40, 120, 60, 90, { alpha: k4, slots: 2 }); S.cyl(-140, 70 + drop(k4), 85, 18, 40, { alpha: k4 });
  // tubazioni
  const kp = seg(p, 0.45, 0.65);
  S.box(-95, 90, -120, 120 * kp + 1, 12, 12, { alpha: kp }); S.box(30, 70, -140, 40 * kp + 1, 12, 12, { alpha: kp });
  // documenti e ordini di lavoro sospesi
  [[120, 60], [170, 100], [220, 140]].forEach(([x, z], i) => { const k = seg(p, 0.6 + i * 0.08, 0.78 + i * 0.08); const fl = t != null ? Math.sin(t + i) * 5 : 0; S.plate(x, 150 + i * 30 + drop(k, -80) + fl, z, 90, 120, { alpha: k, fill: 'rgba(234,242,252,0.88)', stroke: 'rgba(164,140,245,0.9)', lines: 4 }); });
  S.wire([[-260, 0, 260], [-60, 0, 260], [-60, 0, 180], [100, 0, 180]], seg(p, 0.8, 1), t);
  S.cloud(-280, 280, -200, 46, { alpha: seg(p, 0.7, 0.95) });
}

// Tecnologie IT: armadi rack, un rack che si compone a moduli, nuvole e connettori (sul modello del riferimento)
function it(S, p, t) {
  S.floor(480);
  const racks = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) racks.push([r, c]);
  racks.forEach(([r, c], i) => { const k = seg(p, 0.02 + i * 0.035, 0.2 + i * 0.035); const h = 200 + ((r * 7 + c * 3) % 4) * 18; S.box(-260 + c * 72, 0, -280 + r * 110, 64, h * k + 0.6, 64, { alpha: Math.min(1, k * 1.5), slots: 6 }); });
  // rack modulare che si assembla
  [0, 1, 2].forEach((i) => { const k = seg(p, 0.45 + i * 0.1, 0.62 + i * 0.1); const gap = t != null && k >= 1 ? 6 + Math.sin(t * 1.4 + i) * 4 : 6; S.box(110, i * (70 + gap) + drop(k, 200), 40, 80, 70, 80, { alpha: k, slots: 2 }); });
  S.wire([[-300, 0, 230], [-200, 0, 230], [-200, 0, 290], [40, 0, 290]], seg(p, 0.7, 0.9), t);
  S.wire([[150, 0, 150], [150, 0, 260], [260, 0, 260], [260, 0, 160]], seg(p, 0.75, 0.95), t, { phase: 0.4 });
  S.cloud(-300, 60, 160, 60, { alpha: seg(p, 0.5, 0.75) });
  S.cloud(250, 150, -120, 70, { alpha: seg(p, 0.6, 0.85) });
  S.cloud(-80, 250, -320, 55, { alpha: seg(p, 0.7, 0.95) });
}

export const ISO_SCENES = { 'one-team': oneTeam, autodesk, esri, accruent, it };
