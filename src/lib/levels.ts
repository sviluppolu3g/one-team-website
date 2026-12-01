// Livelli di navigazione: il colore di accento di un bottone dice dove porta (Industrie, Servizi, Prodotti).
export type Level = 'industrie' | 'servizi' | 'prodotti';
export function levelOf(url?: string | null): Level | undefined {
  if (!url || /^https?:/.test(url)) return undefined;
  const m = url.match(/^\/(industrie|servizi|prodotti)(?=[\/#?]|$)/);
  return m ? (m[1] as Level) : undefined;
}
