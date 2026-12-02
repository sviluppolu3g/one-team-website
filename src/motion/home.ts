// Home: scena della hero, indice servizi con anteprima, selettore esigenze (tab accessibili).
import { initRays } from './rays';
export function initHome() {
  document.querySelectorAll<HTMLCanvasElement>('[data-hero-rays]').forEach((c) => initRays(c));
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-scene]');
  const heroSec = document.querySelector<HTMLElement>('[data-hero]');
  // Entrata scenografica: solo desktop e senza "riduci movimento"
  const pinHero = !!heroSec && matchMedia('(min-width: 961px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let buildP = 0; // 0..1: avanzamento della costruzione della scena, dallo scroll
  if (pinHero && heroSec) {
    heroSec.classList.add('is-pinned');
    const header = document.querySelector<HTMLElement>('[data-header]');
    const big = heroSec.querySelector<HTMLElement>('.hhero-biglogo')!;
    const cl = (x: number) => Math.min(1, Math.max(0, x));
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const seg = (p: number, a: number, b: number) => ease(cl((p - a) / (b - a)));
    let fly = { dx: 0, dy: 0, k: 1, off: 0 };
    const measure = () => {
      const target = document.querySelector<HTMLElement>('.hdr-logo img');
      big.style.transform = 'translate(-50%, -50%)';
      // Misure indipendenti dalla posizione di scroll (anche dopo un ricaricamento a metà pagina):
      // a sezione agganciata il palco è in alto (top 0), il logo grande è al centro del palco,
      // il logo dell'header è misurato rispetto all'header (che potrebbe essere nascosto in quel momento).
      const stage = big.offsetParent as HTMLElement | null;
      const b = big.getBoundingClientRect(); const t = target?.getBoundingClientRect();
      const hr = header?.getBoundingClientRect();
      if (stage && t && b.width) {
        const sr = stage.getBoundingClientRect();
        const bx = sr.left + stage.offsetWidth / 2, by = stage.offsetHeight / 2;
        const tx = t.left + t.width / 2, ty = t.top - (hr ? hr.top : 0) + t.height / 2;
        // off: all'inizio il logo è spostato a destra così che il globo (13,9% della larghezza) sia al centro dello schermo
        fly = { dx: tx - bx, dy: ty - by, k: t.height / b.height, off: b.width * (0.5 - 0.139) };
      }
      if (header) header.dataset.holdUntil = String(heroSec.offsetTop + heroSec.offsetHeight - innerHeight);
    };
    let ticking = false;
    const upd = () => {
      ticking = false;
      const r = heroSec.getBoundingClientRect();
      const p = cl(-r.top / Math.max(1, heroSec.offsetHeight - innerHeight));
      // 1) le lettere si compongono al centro (il logo scivola da "globo al centro" a "logo al centro")
      const c = cl((p - 0.01) / 0.15);
      heroSec.style.setProperty('--compose', c.toFixed(4));
      const x0 = fly.off * (1 - ease(c));
      // 2) a logo completo si ingrandisce verso chi guarda, come se uscisse dallo schermo (seguendo lo scroll),
      //    poi ricompare nell'header in alto a sinistra
      heroSec.style.setProperty('--fill', cl((p - 0.13) / 0.1).toFixed(4)); // le lettere si riempiono di bianco dal basso
      const z = cl((p - 0.24) / 0.15);
      const zi = z * z * z; // accelera: parte piano e poi "esce" velocemente
      big.style.transform = `translate(calc(-50% + ${x0.toFixed(1)}px), -50%) scale(${(1 + 9 * zi).toFixed(4)})`;
      big.style.opacity = String(cl(1 - (z - 0.55) / 0.45));
      heroSec.style.setProperty('--logo', z.toFixed(4));
      const f = z;
      buildP = cl((p - 0.4) / 0.26); // la scena si costruisce
      heroSec.style.setProperty('--build', buildP.toFixed(4));
      heroSec.style.setProperty('--move', seg(p, 0.64, 0.82).toFixed(4)); // scena → in trasparenza sotto il testo
      heroSec.style.setProperty('--text', seg(p, 0.74, 0.95).toFixed(4)); // compare il testo
      document.documentElement.classList.toggle('hero-logo-docked', f >= 0.97);
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', () => { measure(); upd(); });
    measure(); upd();
  }
  // Globo 3D del logo (entrata della hero): sfera a fil di ferro con meridiani, paralleli e nodi come nel simbolo,
  // ruota su se stessa sull'asse verticale. Il logo ufficiale resta nell'header.
  const g3 = heroSec?.querySelector<HTMLCanvasElement>('[data-globe3d]');
  if (pinHero && g3) {
    const ctx = g3.getContext('2d')!;
    const ink = getComputedStyle(document.documentElement).getPropertyValue('--navy-900').trim() || '#041e42';
    let W = 0, H = 0, dpr = 1;
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = g3.clientWidth; H = g3.clientHeight; g3.width = W * dpr; g3.height = H * dpr; };
    new ResizeObserver(size).observe(g3); size();
    const TAU = Math.PI * 2, tilt = 0.32;
    const proj = (x: number, y: number, z: number, a: number) => { // rotazione Y (a) + inclinazione X (tilt)
      const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a);
      const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
      return [x1, y2, z2];
    };
    const curve = (pt: (u: number) => number[], a: number, R: number, cx: number, cy: number, lw: number) => {
      const N = 72; let prev: number[] | null = null;
      for (let i = 0; i <= N; i++) {
        const [x, y, z] = proj(...(pt((i / N) * TAU) as [number, number, number]), a);
        const q = [cx + x * R, cy - y * R, z];
        if (prev) { ctx.globalAlpha = (prev[2] + q[2]) / 2 > 0 ? 0.28 : 1; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
        prev = q;
      }
    };
    const draw = (now: number) => {
      const a = (now / 1000) * (TAU / 7); // un giro ogni 7 s
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = 'round';
      const R = H * 0.415, cx = W * 0.515, cy = H * 0.491, lw = Math.max(1, H * 0.016);
      ctx.globalAlpha = 1; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); // contorno
      for (const m of [0, Math.PI / 3, (2 * Math.PI) / 3]) curve((u) => [Math.cos(u) * Math.cos(m), Math.sin(u), Math.cos(u) * Math.sin(m)], a, R, cx, cy, lw * 0.9);
      for (const lat of [-0.42, 0.18, 0.62]) { const r = Math.cos(lat), y = Math.sin(lat); curve((u) => [Math.cos(u) * r, y, Math.sin(u) * r], a, R, cx, cy, lw * 0.9); }
      // nodi agli incroci tra meridiani e paralleli
      for (const m of [0, Math.PI / 3, (2 * Math.PI) / 3]) for (const lat of [0.18, 0.62, -0.42]) for (const side of [0, Math.PI]) {
        const [x, y, z] = proj(Math.cos(lat) * Math.cos(m + side), Math.sin(lat), Math.cos(lat) * Math.sin(m + side), a);
        ctx.globalAlpha = z > 0 ? 0.3 : 1; ctx.beginPath(); ctx.arc(cx + x * R, cy - y * R, lw * 1.7, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!document.documentElement.classList.contains('hero-logo-docked')) requestAnimationFrame(draw); else setTimeout(() => requestAnimationFrame(draw), 300);
    };
    requestAnimationFrame(draw);
  }
  if (canvas) {
    let doneAt = -1;
    // tempo della scena: durante l'entrata segue lo scroll (0 → 4,6 s di costruzione), poi scorre normale
    const time = (t: number) => { if (buildP < 1) { doneAt = -1; return buildP * 4.6; } if (doneAt < 0) doneAt = t; return 4.6 + (t - doneAt); };
    const start = async () => {
      await document.fonts?.load('500 11px "Mona Sans Mono"').catch(() => {});
      (await import('./scenes/hero')).default(canvas, pinHero ? { pinned: true, time } : {});
      canvas.classList.add('is-live');
    };
    // dopo il primo paint: il testo della hero (LCP) non aspetta la scena
    const later = () => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 300));
    document.readyState === 'complete' ? later() : addEventListener('load', later, { once: true });
  }

  // Indice servizi: hover/focus su una macroarea mostra la sua motion graphic
  document.querySelectorAll<HTMLElement>('[data-services-index]').forEach((box) => {
    const items = [...box.querySelectorAll<HTMLElement>('[data-idx]')];
    const panels = [...box.querySelectorAll<HTMLElement>('[data-panel-idx]')];
    const show = (i: number) => {
      items.forEach((it, k) => it.classList.toggle('is-active', k === i));
      panels.forEach((p, k) => { const was = !p.hidden; p.hidden = k !== i; if (k === i && !was) { p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); } });
      import('./area-graphics').then((m) => m.mountAreaGraphics());
    };
    items.forEach((it, i) => { it.addEventListener('pointerenter', () => show(i)); it.querySelector('a')?.addEventListener('focus', () => show(i)); });
    show(0);
  });

}

// CTA finale: le linee si tracciano quando la sezione entra in viewport
const cta = document.querySelector<HTMLElement>('.hcta');
if (cta) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { cta.classList.add('is-in'); o.disconnect(); } }, { threshold: 0.3 }).observe(cta);

// Sezione "Trasformiamo…": la linea blu parte dal titolo e si allunga seguendo lo scroll (lo scroll resta nativo).
// Con prefers-reduced-motion la linea è mostrata intera (--p non impostato = 1).
const lineSec = document.querySelector<HTMLElement>('[data-scroll-line]');
if (lineSec && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const grid = lineSec.querySelector<HTMLElement>('.hvalue-grid')!;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = grid.getBoundingClientRect(); const vh = innerHeight;
    // 0 quando il titolo entra nella metà bassa dello schermo, 1 quando la fine del testo arriva a ~60% dell'altezza
    const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / Math.max(1, r.height - vh * 0.15 + vh * 0.0)));
    grid.style.setProperty('--p', p.toFixed(4));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
}

// Banda servizi: pausa affidabile su puntatore e focus (oltre a :hover), e sospensione fuori dal viewport
const marquee = document.querySelector<HTMLElement>('[data-marquee]');
if (marquee) {
  const pause = (v: boolean) => marquee.classList.toggle('is-paused', v);
  marquee.addEventListener('pointerenter', () => pause(true));
  marquee.addEventListener('pointerleave', () => pause(false));
  marquee.addEventListener('focusin', () => pause(true));
  marquee.addEventListener('focusout', () => pause(false));
  new IntersectionObserver(([e]) => marquee.classList.toggle('is-offscreen', !e.isIntersecting)).observe(marquee);
}

// Carosello delle esigenze: frecce, trascinamento col mouse, swipe nativo, tastiera (frecce sulla traccia)
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((car) => {
  const track = car.querySelector<HTMLElement>('[data-car-track]')!;
  const prev = car.querySelector<HTMLButtonElement>('[data-car-prev]')!;
  const next = car.querySelector<HTMLButtonElement>('[data-car-next]')!;
  const count = car.querySelector<HTMLElement>('[data-car-count]')!;
  const cards = [...track.children] as HTMLElement[];
  const step = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || '0');
  const update = () => {
    const i = Math.round(track.scrollLeft / step());
    count.textContent = `${Math.min(i + 1, cards.length)} / ${cards.length}`;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.target !== track) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  // trascinamento col mouse (su touch lo swipe è nativo)
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - startX; if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-dragging'); } track.scrollLeft = startLeft - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (moved) { track.classList.remove('is-dragging'); const i = Math.round(track.scrollLeft / step()); track.scrollTo({ left: i * step(), behavior: 'smooth' }); } });
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  addEventListener('resize', update); update();
});

// Sfondo della sezione ricerca: caricato solo quando entra in viewport (desktop)
const resBg = document.querySelector<HTMLCanvasElement>('[data-research-bg]');
if (resBg && matchMedia('(min-width: 961px)').matches) {
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return; io.disconnect();
    (await import('./scenes/research')).default(resBg, resBg.closest('.hres')?.classList.contains('is-pinned')); resBg.classList.add('is-live');
  }, { rootMargin: '200px' });
  io.observe(resBg);

  // Scroll "agganciato": globo grande al centro → piccolo a destra, poi compare il testo.
  // Lo scroll resta naturale (nessun hijacking): la sezione è solo più alta e il contenuto è sticky.
  const sec = resBg.closest<HTMLElement>('.hres');
  if (sec && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sec.classList.add('is-pinned');
    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const cl = (x: number) => Math.min(1, Math.max(0, x));
    let ticking = false;
    const upd = () => {
      ticking = false;
      const r = sec.getBoundingClientRect();
      const p = cl(-r.top / Math.max(1, sec.offsetHeight - innerHeight));
      sec.style.setProperty('--g', ease(cl((p - 0.08) / 0.55)).toFixed(4));
      sec.style.setProperty('--t', ease(cl((p - 0.38) / 0.4)).toFixed(4));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd); upd();
  }
}

// Loghi partner: pausa fuori dal viewport (oltre a :hover nel CSS)
const logoMarquee = document.querySelector<HTMLElement>('[data-logo-marquee]');
if (logoMarquee) new IntersectionObserver(([e]) => logoMarquee.classList.toggle('is-offscreen', !e.isIntersecting)).observe(logoMarquee);
