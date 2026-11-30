// Configuratore delle esigenze — LOGICA (separata dalla presentazione).
// Tutte le voci provengono dal PDF; le associazioni sono una tabella esplicita, verificabile e modificabile qui.
// Nessuna "intelligenza artificiale": punteggi deterministici sommati dalle risposte.

// Passo 1 — "Parti dal problema che vuoi risolvere" (pagina Servizi, PDF p. 12)
export const NEEDS = [
  { id: 'connect', label: 'collegare applicazioni che oggi non comunicano tra loro', services: { '/servizi/system-integration-sviluppo': 5, '/servizi/asset-management/consulenza-e-integrazione-dei-sistemi': 3, '/servizi/gis/analisi-dei-processi-e-dei-sistemi-gis': 2 } },
  { id: 'centralize', label: 'centralizzare dati e documentazione tecnica', services: { '/servizi/asset-management/gestione-della-documentazione-tecnica': 5, '/servizi/manufacturing/implementazione-pdm': 4, '/servizi/bim/bim-management-e-cde': 3, '/servizi/bim/bim-document-management': 2 } },
  { id: 'design', label: 'digitalizzare progettazione infrastrutturale, edile e meccanica', services: { '/servizi/bim/modellazione-bim-per-edifici-e-infrastrutture': 4, '/servizi/bim/bim-implementation': 3, '/servizi/manufacturing/formazione-e-assistenza-cad': 4, '/servizi/formazione/formazione-autodesk-per-il-building-e-le-infrastrutture': 2, '/servizi/formazione/formazione-autodesk-per-la-progettazione-meccanica-e-la-produzione': 2 } },
  { id: 'bim', label: 'introdurre o evolvere processi BIM', services: { '/servizi/bim/bim-implementation': 5, '/servizi/bim/project-coaching-e-training-on-the-job-bim': 4, '/servizi/bim/bim-management-e-cde': 3, '/servizi/formazione/formazione-per-il-bim-management': 2, '/servizi/certificazioni/certificazioni-bim': 1 } },
  { id: 'territory', label: 'gestire territorio, reti e asset geografici', services: { '/servizi/gis': 4, '/servizi/gis/webgis-e-geoportali': 4, '/servizi/gis/gis-per-utilities-sinfi-e-utility-network': 4, '/servizi/gis/progettazione-di-banche-dati-gis': 3, '/servizi/formazione/formazione-esri-per-il-gis': 1 } },
  { id: 'maintenance', label: 'organizzare manutenzione e gestione degli asset', services: { '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': 5, '/servizi/asset-management': 3, '/servizi/asset-management/consulenza-e-integrazione-dei-sistemi': 2 } },
  { id: 'apps', label: 'sviluppare applicazioni personalizzate', services: { '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': 5, '/servizi/gis/sviluppo-di-soluzioni-gis-personalizzate': 3, '/servizi/bim/automation-engineering-per-il-bim': 3 } },
  { id: 'twin', label: 'costruire Digital Twin', services: { '/servizi/system-integration-sviluppo/digital-twin': 6, '/servizi/system-integration-sviluppo': 2 } },
  { id: 'ai', label: 'integrare Intelligenza Artificiale e dati aziendali', services: { '/servizi/system-integration-sviluppo/ai-e-mcp-server': 6, '/servizi/system-integration-sviluppo': 2 } },
  { id: 'protect', label: 'proteggere infrastrutture e informazioni', services: { '/servizi/soluzioni-it/cybersecurity': 5, '/servizi/soluzioni-it/protezione-del-dato': 4, '/servizi/soluzioni-it/sicurezza-perimetrale': 3, '/servizi/soluzioni-it/assistenza-it': 1 } },
  { id: 'skills', label: 'sviluppare le competenze dei team', services: { '/servizi/formazione': 5, '/servizi/certificazioni': 3 } },
] as const;

// Passo 2 — tecnologie in uso (elenco della pagina Servizi: "BIM, GIS, ERP, EAM, CMMS, PDM, PLM, documentali, IoT e piattaforme enterprise")
export const TECHS = [
  { id: 'bim', label: 'BIM', services: { '/servizi/bim': 2, '/servizi/bim/integrazione-bim-gis': 1 } },
  { id: 'gis', label: 'GIS', services: { '/servizi/gis': 2, '/servizi/bim/integrazione-bim-gis': 1 } },
  { id: 'erp', label: 'ERP', services: { '/servizi/system-integration-sviluppo': 2, '/prodotti/one-team/bomer': 2 } },
  { id: 'eam', label: 'EAM', services: { '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': 2 } },
  { id: 'cmms', label: 'CMMS', services: { '/servizi/asset-management/gestione-della-manutenzione-degli-asset-cmms-eam': 2 } },
  { id: 'pdm', label: 'PDM', services: { '/servizi/manufacturing/implementazione-pdm': 2, '/prodotti/one-team/vault-catalog': 1 } },
  { id: 'plm', label: 'PLM', services: { '/servizi/manufacturing/implementazione-plm': 3 } },
  { id: 'doc', label: 'Sistemi documentali', services: { '/servizi/asset-management/gestione-della-documentazione-tecnica': 2, '/prodotti/one-team/transmittal': 1 } },
  { id: 'iot', label: 'IoT', services: { '/servizi/system-integration-sviluppo/digital-twin': 2 } },
  { id: 'enterprise', label: 'Piattaforme enterprise', services: { '/servizi/system-integration-sviluppo': 2, '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': 1 } },
] as const;

// Passo 3 — settore (industrie del PDF)
export const SECTORS = [
  { id: 'aec', label: 'Architettura e Costruzioni', route: '/industrie/architettura-e-costruzioni', boost: ['/servizi/bim'] },
  { id: 'infra', label: 'Infrastrutture', route: '/industrie/infrastrutture', boost: ['/servizi/bim', '/servizi/gis'] },
  { id: 'territory', label: 'Territorio e Ambiente', route: '/industrie/territorio-e-ambiente', boost: ['/servizi/gis'] },
  { id: 'mfg', label: 'Industria Manifatturiera', route: '/industrie/industria-manifatturiera', boost: ['/servizi/manufacturing'] },
  { id: 'chem', label: 'Industria Chimica e Farmaceutica', route: '/industrie/industria-chimica-e-farmaceutica', boost: ['/servizi/manufacturing', '/servizi/asset-management'] },
  { id: 'rnd', label: 'Ricerca e Sviluppo', route: '/industrie/ricerca-e-sviluppo', boost: ['/servizi/system-integration-sviluppo'] },
] as const;

// Passo 4 — obiettivo / tipo di supporto (dalla Home: "Dalla consulenza all'implementazione, dalla formazione allo sviluppo software")
export const GOALS = [
  { id: 'consulting', label: 'Consulenza', match: (r: string) => /consulenza|analisi|implementation|management/.test(r), weight: 1.5 },
  { id: 'implementation', label: 'Implementazione', match: (r: string) => /implementazione|implementation|integrazione|gestione/.test(r), weight: 1.5 },
  { id: 'training', label: 'Formazione', match: (r: string) => r.startsWith('/servizi/formazione') || /coaching|formazione/.test(r), weight: 3 },
  { id: 'software', label: 'Sviluppo software', match: (r: string) => /applicazioni|sviluppo|automation|digital-twin|ai-e-mcp|\/prodotti\//.test(r), weight: 2.5 },
  { id: 'certification', label: 'Certificazione', match: (r: string) => r.startsWith('/servizi/certificazioni'), weight: 3 },
] as const;

export type Answers = { needs: string[]; techs: string[]; sector: string | null; goal: string | null };
export type Rec = { route: string; score: number; reasons: string[] };

export function recommend(a: Answers, titleOf: (r: string) => string | undefined, max = 4): { items: Rec[]; sector?: { label: string; route: string } } {
  const score = new Map<string, Rec>();
  const add = (route: string, pts: number, reason: string) => {
    if (!titleOf(route)) return; // solo servizi realmente presenti nel sito
    const r = score.get(route) ?? { route, score: 0, reasons: [] };
    r.score += pts; if (!r.reasons.includes(reason)) r.reasons.push(reason);
    score.set(route, r);
  };
  a.needs.forEach((id) => { const n = NEEDS.find((x) => x.id === id); if (n) Object.entries(n.services).forEach(([r, w]) => add(r, w, n.label)); });
  a.techs.forEach((id) => { const t = TECHS.find((x) => x.id === id); if (t) Object.entries(t.services).forEach(([r, w]) => add(r, w, `usi ${t.label}`)); });
  const sector = SECTORS.find((s) => s.id === a.sector);
  if (sector) score.forEach((r) => { if (sector.boost.some((b) => r.route.startsWith(b))) { r.score += 1.5; r.reasons.push(sector.label); } });
  const goal = GOALS.find((g) => g.id === a.goal);
  if (goal) score.forEach((r) => { if (goal.match(r.route)) { r.score *= goal.weight; r.reasons.push(goal.label); } });
  if (goal?.id === 'training' && ![...score.keys()].some((k) => k.startsWith('/servizi/formazione'))) add('/servizi/formazione', 4, 'Formazione');
  if (goal?.id === 'certification' && ![...score.keys()].some((k) => k.startsWith('/servizi/certificazioni'))) add('/servizi/certificazioni', 4, 'Certificazione');
  const items = [...score.values()].sort((x, y) => y.score - x.score).slice(0, max);
  return { items, sector: sector ? { label: sector.label, route: sector.route } : undefined };
}
