import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteUrl } from './src/config/site.ts';

export default defineConfig({
  site: siteUrl ?? undefined,
  output: 'static',
  // URLs limpas e sem barra final: /projetos/legispro (arquivo .html servido com cleanUrls na Vercel).
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  prefetch: false,
  // Sem assets embutidos como data: (o CSP só permite fontes e scripts do próprio site).
  vite: { build: { assetsInlineLimit: 0 } },
  image: { responsiveStyles: true },
  // CSP em <meta> com hashes dos scripts/estilos gerados (sem 'unsafe-inline').
  // frame-ancestors e demais cabeçalhos ficam no vercel.json.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
    },
  },
  integrations: siteUrl
    ? [sitemap({ filter: (page) => !page.includes('/404') })]
    : [],
});
