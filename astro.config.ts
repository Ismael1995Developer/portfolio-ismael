import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { siteUrl } from './src/config/site.ts';
import { securityHeaders } from './src/config/security-headers.ts';
import { alternatePath, nonCanonicalPaths } from './src/data/navigation.ts';
import { hreflang, langs } from './src/i18n/langs.ts';

// Endereços de seção (/sobre, /en/about...) são a própria home; /curriculo e /en/resume são a versão para impressão dos PDFs.
const excludedPaths = new Set(nonCanonicalPaths);

/**
 * Grava os cabeçalhos de segurança no .vercel/output/config.json gerado pelo adapter
 * (a saída Build Output API não aplica os "headers" do vercel.json). Roda depois do adapter.
 */
function vercelSecurityHeaders(): AstroIntegration {
  return {
    name: 'portfolio:security-headers',
    hooks: {
      'astro:build:done': () => {
        const file = new URL('./.vercel/output/config.json', import.meta.url);
        if (!existsSync(file)) throw new Error('config.json da Vercel não encontrado: cabeçalhos de segurança não aplicados.');
        const config = JSON.parse(readFileSync(file, 'utf8'));
        config.routes.unshift({ src: '^/(.*)$', headers: securityHeaders, continue: true });
        writeFileSync(file, JSON.stringify(config, null, 2));
      },
    },
  };
}

export default defineConfig({
  site: siteUrl ?? undefined,
  // Páginas estáticas; só /api/contact roda sob demanda (prerender = false) como Vercel Function.
  output: 'static',
  adapter: vercel(),
  // URLs limpas e sem barra final: /projetos/legispro.
  trailingSlash: 'never',
  build: { inlineStylesheets: 'always' },
  prefetch: false,
  // Sem Markdown no site: desliga o Shiki (estilos inline incompatíveis com o CSP).
  markdown: { syntaxHighlight: false },
  // Antigo estudo de caso agrupado: os sites viraram projetos individuais.
  redirects: { '/projetos/websites': '/projetos' },
  // Sem assets embutidos como data: (o CSP só permite fontes e scripts do próprio site).
  vite: { build: { assetsInlineLimit: 0 } },
  image: { responsiveStyles: true },
  // CSP em <meta> com hashes dos scripts/estilos gerados (sem 'unsafe-inline').
  // frame-ancestors e demais cabeçalhos: src/config/security-headers.ts.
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
  integrations: [
    ...(siteUrl
      ? [
          sitemap({
            filter: (page) => !page.includes('/404') && !excludedPaths.has(new URL(page).pathname.replace(/\/$/, '')),
            // Cada URL lista as versões nos dois idiomas (hreflang), inclusive quando o caminho muda
            // (/projetos/legispro ↔ /en/projects/legispro).
            serialize(item) {
              const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
              item.links = langs.map((lang) => ({ lang: hreflang[lang], url: new URL(alternatePath(path, lang), siteUrl!).toString() }));
              return item;
            },
          }),
        ]
      : []),
    vercelSecurityHeaders(),
  ],
});
