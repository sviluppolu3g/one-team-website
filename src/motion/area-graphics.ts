// Monta le motion graphic d'area solo quando entrano in viewport (caricamento differito per scena).
const SCENES: Record<string, () => Promise<{ default: (canvas: HTMLCanvasElement, opts: { level: string }) => void }>> = {
  bim: () => import('./scenes/bim'),
  gis: () => import('./scenes/gis'),
  manufacturing: () => import('./scenes/manufacturing'),
  asset: () => import('./scenes/asset'),
  integration: () => import('./scenes/integration'),
  it: () => import('./scenes/it'),
  training: () => import('./scenes/training'),
  certification: () => import('./scenes/certification'),
  // grafiche dedicate ad alcuni prodotti One Team (LU3G 14/12: header tutti diversi)
  planmaster: () => import('./scenes/planmaster'),
  vault: () => import('./scenes/vault'),
  encoder: () => import('./scenes/encoder'),
  transmittal: () => import('./scenes/transmittal'),
};

export function mountAreaGraphics() {
  const figs = [...document.querySelectorAll<HTMLElement>('[data-area-graphic]:not([data-mounted])')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach(async (e) => {
      if (!e.isIntersecting) return;
      const fig = e.target as HTMLElement; io.unobserve(fig);
      const load = SCENES[fig.dataset.areaGraphic!] ?? SCENES.integration;
      await document.fonts?.load('500 11px "Mona Sans Mono"').catch(() => {});
      const mod = await load();
      mod.default(fig.querySelector('canvas')!, { level: fig.dataset.level || 'expressive' });
      fig.classList.add('is-live');
    });
  }, { rootMargin: '200px' });
  figs.forEach((f) => { f.dataset.mounted = '1'; io.observe(f); });
}
