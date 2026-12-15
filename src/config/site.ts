/**
 * Configuração do site: idioma, domínio e metadados globais.
 * Dados profissionais ficam em `src/data/`.
 */

/** Idioma padrão. Para uma futura versão em inglês, ver `src/i18n/ui.ts`. */
export const defaultLang = 'pt-BR' as const;

/** Domínio definitivo. Fica `null` até o domínio estar ativo; então basta definir SITE_URL na Vercel. */
const configuredDomain: string | null = null;

/**
 * URL pública efetiva, nesta ordem:
 * 1. SITE_URL (variável de ambiente, ex.: https://ismaelcode.dev.br);
 * 2. domínio de produção que a Vercel informa no build (VERCEL_PROJECT_PRODUCTION_URL);
 * 3. `configuredDomain`.
 * Sem nenhuma delas o site sai como noindex e sem canonical/sitemap, para nunca publicar endereço fictício.
 */
export const siteUrl: string | null = normalizeUrl(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null) ||
    configuredDomain,
);

export const seo = {
  title: 'José Ismael Correia | Desenvolvedor Full Stack e Analista de Sistemas',
  description:
    'Conheça José Ismael Correia, desenvolvedor Full Stack e analista de sistemas em Caxias do Sul, com experiência em desenvolvimento de software, automação, inteligência artificial e integração de sistemas.',
  ogImage: '/og-image.png',
  ogImageAlt: 'José Ismael Correia — Desenvolvedor Full Stack e Analista de Sistemas',
};

function normalizeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' && url.hostname !== 'localhost') return null;
    return url.origin;
  } catch {
    return null;
  }
}
