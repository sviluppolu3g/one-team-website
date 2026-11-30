// Modulo contatti: contesto di provenienza, validazione accessibile, stati di caricamento ed errore.
// Senza endpoint configurato NON simula l'invio: lo dichiara esplicitamente.
const AREA_BY_ROUTE: [RegExp, string][] = [
  [/^\/servizi\/bim|architettura|\/bip|forma-reflect/, 'BIM'], [/^\/servizi\/gis|territorio|geomaster|\/esri/, 'GIS'],
  [/^\/servizi\/manufacturing|manifatturiera|chimica|autodoks|bomer|planmaster|vault-catalog|encoder/, 'Manufacturing'],
  [/asset-management|accruent|transmittal/, 'Asset Management'], [/system-integration/, 'System Integration & Sviluppo'],
  [/soluzioni-it|tecnologie-it/, 'Soluzioni IT'], [/formazione/, 'Formazione'], [/certificazion/, 'Certificazioni'],
  [/progetti|ricerca/, 'Ricerca e Sviluppo / Innovazione'],
];

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-cform]');
  if (!form) return;
  const qs = new URLSearchParams(location.search);
  const da = qs.get('da'); const richiesta = qs.get('richiesta');
  let cfg: any = null; try { cfg = JSON.parse(sessionStorage.getItem('ot-configuratore') || 'null'); } catch {}
  const ctxBox = form.querySelector<HTMLElement>('[data-context]')!;
  const parts = [da, richiesta].filter(Boolean) as string[];
  if (qs.get('configuratore') && cfg) parts.push('Configuratore delle esigenze');
  if (parts.length) {
    ctxBox.hidden = false;
    ctxBox.querySelector('[data-context-text]')!.textContent = parts.join(' — ');
    (ctxBox.querySelector('input[name=contesto]') as HTMLInputElement).value = parts.join(' — ');
    const key = (qs.get('p') || da || '').toLowerCase();
    const area = AREA_BY_ROUTE.find(([re]) => re.test(key))?.[1] ?? cfg?.area;
    if (area) { const r = form.querySelector<HTMLInputElement>(`input[name=area][value="${CSS.escape(area)}"]`); if (r) r.checked = true; }
    if (/esperto|consulen|confront|parla/i.test(richiesta || '')) { const r = form.querySelector<HTMLInputElement>('input[name=aiuto][value="Ho bisogno di consulenza"]'); if (r) r.checked = true; }
    if (cfg && qs.get('configuratore')) {
      const msg = form.querySelector<HTMLTextAreaElement>('#f-msg')!;
      msg.value = `Esigenza indicata nel configuratore:\n${cfg.summary}\n\nServizi suggeriti: ${cfg.services.join(', ')}\n\n`;
    }
  }

  const err = (id: string, text: string | null) => {
    const el = form.querySelector<HTMLElement>('#' + id); if (!el) return;
    el.hidden = false; el.textContent = text ?? ''; el.classList.toggle('is-on', !!text);
  };
  const fields: [string, string, (v: string, f: HTMLFormElement) => string | null][] = [
    ['f-nome', 'e-nome', (v) => (v.trim() ? null : 'Inserisci il tuo nome.')],
    ['f-cognome', 'e-cognome', (v) => (v.trim() ? null : 'Inserisci il tuo cognome.')],
    ['f-azienda', 'e-azienda', (v) => (v.trim() ? null : 'Inserisci il nome della tua azienda o organizzazione.')],
    ['f-email', 'e-email', (v) => (!v.trim() ? 'Inserisci la tua email aziendale.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'L’indirizzo email non è valido: controlla che contenga “@” e un dominio, es. nome@azienda.it.')],
    ['f-tel', 'e-tel', (v) => (!v.trim() || /^[+\d][\d\s./-]{5,}$/.test(v) ? null : 'Il numero di telefono contiene caratteri non validi.')],
    ['f-msg', 'e-msg', (v) => (v.trim().length >= 10 ? null : 'Descrivi brevemente la tua richiesta (almeno 10 caratteri).')],
  ];
  const validate = (focus: boolean) => {
    let first: HTMLElement | null = null;
    for (const [fid, eid, check] of fields) {
      const input = form.querySelector<HTMLInputElement>('#' + fid)!; const m = check(input.value, form);
      err(eid, m); input.setAttribute('aria-invalid', String(!!m)); if (m) input.setAttribute('aria-describedby', eid); else input.removeAttribute('aria-describedby');
      if (m && !first) first = input;
    }
    const radio = (name: string, eid: string, text: string) => { const ok = !!form.querySelector(`input[name=${name}]:checked`); err(eid, ok ? null : text); if (!ok && !first) first = form.querySelector<HTMLElement>(`input[name=${name}]`); };
    radio('area', 'e-area', 'Seleziona un’area di interesse.');
    radio('aiuto', 'e-aiuto', 'Indica come possiamo aiutarti.');
    const priv = form.querySelector<HTMLInputElement>('input[name=privacy]')!;
    err('e-privacy', priv.checked ? null : 'Per inviare la richiesta è necessario il consenso privacy.');
    if (!priv.checked && !first) first = priv;
    if (focus && first) (first as HTMLElement).focus();
    return !first;
  };
  // rivalidazione per singolo campo all'uscita (solo se era in errore): nessuno spostamento del resto del modulo
  fields.forEach(([fid, eid, check]) => {
    const input = form.querySelector<HTMLInputElement>('#' + fid)!;
    input.addEventListener('blur', () => {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      const m = check(input.value, form); err(eid, m); input.setAttribute('aria-invalid', String(!!m));
    });
  });
  form.querySelectorAll<HTMLInputElement>('input[type=radio], input[name=privacy]').forEach((el) => el.addEventListener('change', () => {
    if (el.name === 'area') err('e-area', null); if (el.name === 'aiuto') err('e-aiuto', null); if (el.name === 'privacy' && el.checked) err('e-privacy', null);
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = form.querySelector<HTMLElement>('[data-status]')!;
    const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const label = btn.querySelector<HTMLElement>('[data-label]')!;
    status.className = 'cform-status';
    if (!validate(true)) { status.textContent = 'Controlla i campi evidenziati.'; status.classList.add('is-error'); return; }
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      status.textContent = 'Ambiente di revisione: l’invio non è ancora collegato a un sistema di ricezione, quindi la richiesta non è stata inviata. I dati inseriti sono validi.';
      status.classList.add('is-warning'); return;
    }
    btn.disabled = true; label.textContent = 'Invio in corso…'; btn.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); status.textContent = 'Richiesta inviata. Il team One Team ti contatterà al più presto.'; status.classList.add('is-ok');
    } catch {
      status.textContent = 'Non è stato possibile inviare la richiesta. Riprova tra qualche minuto oppure scrivi a oneteam@oneteam.it.'; status.classList.add('is-error');
    } finally { btn.disabled = false; label.textContent = 'Invia la richiesta'; btn.removeAttribute('aria-busy'); }
  });
}
