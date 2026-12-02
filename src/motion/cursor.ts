// Indicatore del cursore sempre visibile (richiesta LU3G 02/12): sulle zone chiare diventa blu scuro,
// su quelle scure resta bianco. Si legge il primo colore di fondo non trasparente sotto il puntatore.
export function initCursorContrast() {
  if (!matchMedia('(pointer: fine)').matches) return;
  const root = document.documentElement;
  let x = 0, y = 0, raf = 0, lastEl: Element | null = null;
  const lum = (c: string) => {
    const m = c.match(/[\d.]+/g); if (!m) return null;
    const [r, g, b, a = '1'] = m; if (+a < 0.5) return null;
    return (0.2126 * +r + 0.7152 * +g + 0.0722 * +b) / 255;
  };
  const check = () => {
    raf = 0;
    const el = document.elementFromPoint(x, y);
    if (!el || el === lastEl) return;
    lastEl = el;
    let light = false;
    for (let n: Element | null = el; n; n = n.parentElement) {
      if (n.tagName === 'IMG' || n.tagName === 'VIDEO' || n.tagName === 'CANVAS' && !n.hasAttribute('aria-hidden')) { light = false; break; }
      const l = lum(getComputedStyle(n).backgroundColor);
      if (l !== null) { light = l > 0.6; break; }
    }
    root.classList.toggle('cursor-on-light', light);
  };
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  addEventListener('scroll', () => { lastEl = null; if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
}
