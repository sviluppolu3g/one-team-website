// Associazione centralizzata pagina → asset visivi (chiavi di content/assets.json).
// Per sostituire un'immagine basta cambiare la chiave qui o il file indicato in assets.json.
export const HERO_IMAGE: Record<string, string> = {
  // foto delle industrie fornite da LU3G il 03/12 (Home, pagina Industrie, pagine delle singole industrie, Servizi)
  '/industrie/architettura-e-costruzioni': 'industry.architettura.photo',
  '/industrie/infrastrutture': 'industry.infrastrutture.photo',
  '/industrie/territorio-e-ambiente': 'industry.territorio.photo',
  '/industrie/industria-manifatturiera': 'industry.manifattura.photo',
  '/industrie/industria-chimica-e-farmaceutica': 'industry.chimica.photo',
  '/industrie/ricerca-e-sviluppo': 'industry.ricerca.photo',
};
export const HERO_LOGO: Record<string, string> = {
  '/prodotti/one-team/bip': 'product.bip.logo', '/prodotti/one-team/geomaster': 'product.geomaster.logo',
  '/prodotti/one-team/autodoks': 'product.autodoks.logo',
  '/prodotti/autodesk': 'partner.autodesk', '/prodotti/esri': 'partner.esri', '/prodotti/accruent': 'partner.accruent',
  '/progetti-innovazione/progetti-europei/crete-valley': 'project.creteValley.logo',
};
// immagine editoriale affiancata a una sezione (la prima sezione di testo della pagina)
export const SECTION_IMAGE: Record<string, string> = {
  '/servizi/bim': 'service.bim.hero', '/servizi/bim/scan-to-bim': 'service.bim.scanPointCloud', '/servizi/bim/model-checking-bim-e-data-validation': 'service.bim.modelChecking',
  '/servizi/bim/bim-management-e-cde': 'service.bim.cde', '/servizi/bim/project-coaching-e-training-on-the-job-bim': 'service.bim.fieldTablet',
  '/servizi/bim/automation-engineering-per-il-bim': 'service.bim.generative', '/servizi/bim/realta-virtuale-e-xr-per-il-bim': 'service.bim.vr',
  '/servizi/bim/integrazione-bim-gis': 'service.bim.bimGis', '/servizi/bim/consulenza-per-bandi-di-gara-bim': 'service.bim.bandi',
  '/servizi/gis': 'service.gis.hero', '/servizi/gis/progettazione-di-banche-dati-gis': 'service.gis.layers', '/servizi/gis/gis-per-utilities-sinfi-e-utility-network': 'service.gis.utilities',
  '/servizi/gis/consulenza-per-le-field-operations': 'service.gis.fieldOps', '/servizi/gis/webgis-e-geoportali': 'service.gis.webgis', '/servizi/gis/analisi-dei-processi-e-dei-sistemi-gis': 'service.gis.planning',
  '/servizi/manufacturing': 'service.manufacturing.factory', '/servizi/manufacturing/formazione-e-assistenza-cad': 'service.manufacturing.cad', '/servizi/manufacturing/implementazione-pdm': 'service.manufacturing.engine',
  '/servizi/manufacturing/analisi-fem': 'service.manufacturing.fem', '/servizi/manufacturing/formazione-cam': 'service.manufacturing.cam', '/servizi/manufacturing/sviluppo-di-post-processor': 'service.manufacturing.postProcessor',
  '/servizi/manufacturing/stampa-3d': 'service.manufacturing.print3d', '/servizi/manufacturing/bim-for-manufacturing': 'service.manufacturing.bim4m',
  '/servizi/manufacturing/implementazione-fusion-operations-e-flexsim': 'service.manufacturing.manage', '/servizi/manufacturing/implementazione-plm': 'service.manufacturing.tablet',
  '/servizi/soluzioni-it': 'service.it.datacenter', '/servizi/formazione': 'service.formazione.aula', '/servizi/formazione/formazione-per-il-bim-management': 'service.formazione.coaching',
  '/servizi/certificazioni': 'service.certificazioni.percorsi', '/servizi/certificazioni/certificazioni-bim': 'service.certificazioni.bim',
  '/servizi/system-integration-sviluppo/applicazioni-web-enterprise': 'service.systemIntegration.dev',
  '/industrie/infrastrutture': 'industry.infrastrutture.road', '/industrie/territorio-e-ambiente': 'industry.utilities.hero',
  '/prodotti/one-team/bip': 'product.bip.infographic', '/prodotti/one-team/geomaster': 'product.geomaster.visual', '/prodotti/one-team/autodoks': 'product.autodoks.diagram',
  '/prodotti/one-team/planmaster': 'product.planmaster.screenshot1', '/prodotti/one-team/forma-reflect': 'product.formaReflect.banner',
  '/prodotti/accruent': 'partner.accruent.mcScreenshot', '/progetti-innovazione/progetti-europei/crete-valley': 'project.creteValley.map',
  '/one-team/certificazioni-riconoscimenti': 'company.icmq',
};
