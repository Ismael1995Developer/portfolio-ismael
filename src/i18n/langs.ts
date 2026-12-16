/**
 * Idiomas do site. Português é o padrão (sem prefixo: /, /projetos/legispro);
 * inglês fica sob /en (/en, /en/projects/legispro).
 */
export const langs = ['pt-BR', 'en'] as const;
export type Lang = (typeof langs)[number];

export const defaultLang: Lang = 'pt-BR';

/** Prefixo do caminho de cada idioma. */
export const langPrefix: Record<Lang, string> = { 'pt-BR': '', en: '/en' };

/** Valor do atributo hreflang / lang. */
export const hreflang: Record<Lang, string> = { 'pt-BR': 'pt-BR', en: 'en' };

/** Locale do Open Graph. */
export const ogLocale: Record<Lang, string> = { 'pt-BR': 'pt_BR', en: 'en_US' };

/** Nome do idioma no próprio idioma (seletor). */
export const langName: Record<Lang, string> = { 'pt-BR': 'Português', en: 'English' };

/** Sigla curta do seletor. */
export const langShort: Record<Lang, string> = { 'pt-BR': 'PT', en: 'EN' };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (langs as readonly string[]).includes(value);
}

/** Idioma de um caminho: /en e /en/... são inglês; o resto, português. */
export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'pt-BR';
}

/** Idioma da página no navegador (lido do <html lang>), para os scripts do cliente. */
export function documentLang(): Lang {
  const value = typeof document !== 'undefined' ? document.documentElement.lang : '';
  return isLang(value) ? value : defaultLang;
}

/** Valores que mudam por idioma. */
export type Localized<T> = Record<Lang, T>;
