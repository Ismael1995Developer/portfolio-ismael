import type { APIRoute } from 'astro';
import { siteUrl, isIndexable } from '../config/site.ts';

// Fora da produção (ou sem URL pública conhecida) bloqueia a indexação em vez de publicar sitemap.
export const GET: APIRoute = () => {
  const body = isIndexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap-index.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
