// Configuratore — PRESENTAZIONE. La logica è in lib/configurator.ts.
import { recommend, NEEDS, TECHS, SECTORS, GOALS, type Answers } from '../lib/configurator';

export function initConfigurator() {
  document.querySelectorAll<HTMLElement>('[data-cfg]').forEach((root) => {
    if (root.dataset.ready) return; root.dataset.ready = '1';
    const titles: Record<string, string> = JSON.parse(root.dataset.titles || '{}');
    root.classList.add('is-js');
    root.querySelectorAll<HTMLElement>('[data-js-only]').forEach((el) => (el.hidden = false));
    root.querySelectorAll<HTMLElement>('[data-nojs]').forEach((el) => (el.hidden = true));
    const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
    const dots = [...root.querySelectorAll<HTMLElement>('[data-step-dot]')];
    const nav = root.querySelector<HTMLElement>('[data-cfg-nav]')!;
    const back = root.querySelector<HTMLButtonElement>('[data-cfg-back]')!;
    const next = root.querySelector<HTMLButtonElement>('[data-cfg-next]')!;
    const count = root.querySelector<HTMLElement>('[data-cfg-count]')!;
    const result = root.querySelector<HTMLElement>('[data-cfg-result]')!;
    root.querySelector<HTMLElement>('[data-cfg-steps]')!.hidden = false;
    nav.hidden = false;
    let cur = 0;

    const answers = (): Answers => ({
      needs: [...root.querySelectorAll<HTMLInputElement>('input[name=needs]:checked')].map((i) => i.value),
      techs: [...root.querySelectorAll<HTMLInputElement>('input[name=techs]:checked')].map((i) => i.value),
      sector: root.querySelector<HTMLInputElement>('input[name=sector]:checked')?.value ?? null,
      goal: root.querySelector<HTMLInputElement>('input[name=goal]:checked')?.value ?? null,
    });
    const update = () => {
      const a = answers();
      const n = [a.needs.length, a.techs.length, a.sector ? 1 : 0, a.goal ? 1 : 0][cur];
      count.textContent = cur === 0 ? (n ? `${n} ${n === 1 ? 'esigenza selezionata' : 'esigenze selezionate'}` : 'Seleziona almeno un’esigenza') : n ? '' : 'Facoltativo';
      next.disabled = cur === 0 && !a.needs.length;
      next.querySelector('span')!.textContent = cur === 3 ? 'Mostra i risultati' : n || cur === 0 ? 'Avanti' : 'Salta';
    };
    const show = (i: number) => {
      cur = i;
      steps.forEach((s, k) => { s.hidden = k !== i; if (k === i) { s.classList.remove('enter'); void s.offsetWidth; s.classList.add('enter'); } });
      dots.forEach((d, k) => { d.classList.toggle('is-done', k < i); d.toggleAttribute('aria-current', k === i); if (k === i) d.setAttribute('aria-current', 'step'); });
      back.hidden = i === 0; result.hidden = true; nav.hidden = false;
      update();
    };
    const finish = () => {
      const a = answers();
      const out = recommend(a, (r) => titles[r]);
      const recs = root.querySelector<HTMLElement>('[data-cfg-recs]')!;
      recs.innerHTML = out.items.map((r) => `<li class="cfg-rec"><a href="${r.route}"><span class="cfg-rec-title">${titles[r.route]}</span><span class="cfg-rec-why">${r.reasons.slice(0, 3).map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(' · ')}</span></a></li>`).join('');
      const sec = root.querySelector<HTMLElement>('[data-cfg-sector]')!;
      if (out.sector) { sec.hidden = false; sec.innerHTML = `Approfondisci anche <a href="${out.sector.route}">${out.sector.label}</a>.`; } else sec.hidden = true;
      steps.forEach((s) => (s.hidden = true)); nav.hidden = true; result.hidden = false;
      dots.forEach((d) => { d.classList.add('is-done'); d.removeAttribute('aria-current'); });
      const summary = [
        a.needs.map((id) => NEEDS.find((n) => n.id === id)!.label).join('; '),
        a.techs.length ? 'Tecnologie: ' + a.techs.map((id) => TECHS.find((t) => t.id === id)!.label).join(', ') : '',
        a.sector ? 'Settore: ' + SECTORS.find((s) => s.id === a.sector)!.label : '',
        a.goal ? 'Obiettivo: ' + GOALS.find((g) => g.id === a.goal)!.label : '',
      ].filter(Boolean).join('\n');
      const areaMap: Record<string, string> = { bim: 'BIM', territory: 'GIS', maintenance: 'Asset Management', protect: 'Soluzioni IT', skills: 'Formazione', connect: 'System Integration & Sviluppo', apps: 'System Integration & Sviluppo', twin: 'System Integration & Sviluppo', ai: 'System Integration & Sviluppo' };
      sessionStorage.setItem('ot-configuratore', JSON.stringify({ summary, services: out.items.map((r) => titles[r.route]), area: areaMap[a.needs[0]] }));
      result.focus({ preventScroll: true });
      result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    };
    root.addEventListener('change', update);
    next.addEventListener('click', () => (cur < 3 ? show(cur + 1) : finish()));
    back.addEventListener('click', () => show(Math.max(0, cur - 1)));
    root.querySelector('[data-cfg-restart]')!.addEventListener('click', () => { root.querySelectorAll<HTMLInputElement>('input').forEach((i) => (i.checked = false)); show(0); steps[0].querySelector<HTMLElement>('input')?.focus(); });
    show(0);
  });
}
