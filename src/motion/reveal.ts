// Reveal editoriali (Livello 3). Il contenuto è visibile di default: si "armano" solo gli elementi che al
// caricamento sono sotto la piega, così non c'è mai un lampo di contenuto nascosto né testo invisibile senza JS.
// Rispetta prefers-reduced-motion. Gli elementi con data-reveal="stagger" rivelano i figli in sequenza.
export function initReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const vh = innerHeight;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
  els.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) return; // già visibile: nessuna animazione
    el.classList.add('is-armed');
    if (el.dataset.reveal === 'stagger') [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))));
    io.observe(el);
  });
}
