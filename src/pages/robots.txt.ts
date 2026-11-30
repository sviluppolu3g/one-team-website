// Ambiente di revisione: tutto bloccato finché PUBLIC_STAGING non è impostato a "false" per la pubblicazione.
export function GET({ site }: { site: URL }) {
  const staging = import.meta.env.PUBLIC_STAGING !== 'false';
  const body = staging ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /design-system\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
