/**
 * Configuração do site: idioma, domínio e metadados globais.
 * Dados profissionais ficam em `src/data/`.
 */

import type { Lang } from '../i18n/langs.ts';

/** Idiomas e rotas: `src/i18n/langs.ts` e `src/data/navigation.ts`. */
export { defaultLang } from '../i18n/langs.ts';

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

/**
 * Indexável só em produção: prévias da Vercel (VERCEL_ENV=preview) e builds locais sem URL saem como noindex,
 * mesmo quando a Vercel informa o domínio de produção.
 */
export const isIndexable: boolean = !!siteUrl && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');

/** Endereço do portfólio impresso no currículo em PDF (domínio definitivo quando houver; senão, o da Vercel). */
export const portfolioUrl: string = siteUrl ?? 'https://portfolio-ismael-blush.vercel.app';

/** Título e descrição padrão de cada idioma (página inicial). A imagem de compartilhamento é a mesma. */
export const seo: Record<Lang, { title: string; description: string; ogImageAlt: string }> & { ogImage: string } = {
  ogImage: '/og-image.png',
  'pt-BR': {
    title: 'José Ismael Correia | Desenvolvedor Full Stack & Analista de Sistemas',
    description:
      'José Ismael Correia, desenvolvedor Full Stack e analista de sistemas em Caxias do Sul (RS): TypeScript, React, Next.js, NestJS e PostgreSQL, integração de sistemas, automação e IA.',
    ogImageAlt: 'José Ismael Correia — Desenvolvedor Full Stack & Analista de Sistemas',
  },
  en: {
    title: 'José Ismael Correia | Full Stack Developer & Systems Analyst',
    description:
      'José Ismael Correia, Full Stack developer and systems analyst based in Brazil: TypeScript, React, Next.js, NestJS and PostgreSQL, systems integration, automation and AI.',
    ogImageAlt: 'José Ismael Correia — Full Stack Developer & Systems Analyst',
  },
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
