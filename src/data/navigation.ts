import type { NavItem } from './types.ts';
import { langPrefix, langFromPath, langs, type Lang, type Localized } from '../i18n/langs.ts';

/**
 * Itens do menu, na ordem das seções da página inicial. O `id` é o id da seção no HTML (igual nos dois idiomas);
 * `slug` é o endereço limpo da seção em cada idioma (/projetos, /en/projects).
 */
const items: { id: string; slug: Localized<string>; label: Localized<string> }[] = [
  { id: 'inicio', slug: { 'pt-BR': '', en: '' }, label: { 'pt-BR': 'Início', en: 'Home' } },
  { id: 'sobre', slug: { 'pt-BR': 'sobre', en: 'about' }, label: { 'pt-BR': 'Sobre mim', en: 'About' } },
  { id: 'projetos', slug: { 'pt-BR': 'projetos', en: 'projects' }, label: { 'pt-BR': 'Projetos', en: 'Projects' } },
  { id: 'competencias', slug: { 'pt-BR': 'competencias', en: 'skills' }, label: { 'pt-BR': 'Competências', en: 'Skills' } },
  { id: 'experiencia', slug: { 'pt-BR': 'experiencia', en: 'experience' }, label: { 'pt-BR': 'Experiência', en: 'Experience' } },
  { id: 'formacao', slug: { 'pt-BR': 'formacao', en: 'education' }, label: { 'pt-BR': 'Formação', en: 'Education' } },
  { id: 'contato', slug: { 'pt-BR': 'contato', en: 'contact' }, label: { 'pt-BR': 'Contato', en: 'Contact' } },
];

export function getNavigation(lang: Lang): NavItem[] {
  return items.map((i) => ({ id: i.id, label: i.label[lang], path: sectionPath(i.id, lang) }));
}

/** Navegação em português (compatibilidade com testes e configuração). */
export const navigation: NavItem[] = getNavigation('pt-BR');

/** Página inicial de cada idioma: / e /en. */
export function homePath(lang: Lang): string {
  return langPrefix[lang] || '/';
}

/** Endereço limpo de uma seção da página inicial: /, /sobre, /en, /en/about (sem “#”). */
export function sectionPath(id: string, lang: Lang = 'pt-BR'): string {
  const slug = items.find((i) => i.id === id)?.slug[lang];
  if (slug === undefined) throw new Error(`Seção desconhecida: ${id}`);
  return slug ? `${langPrefix[lang]}/${slug}` : homePath(lang);
}

/** Slugs de seção com endereço próprio (todas as do menu, exceto o início) em um idioma. */
export function sectionSlugsFor(lang: Lang): string[] {
  return items.filter((i) => i.slug[lang]).map((i) => i.slug[lang]);
}

/** Slugs de seção em português (compatibilidade). */
export const sectionSlugs = sectionSlugsFor('pt-BR');

/** Estudo de caso: /projetos/legispro e /en/projects/legispro. */
export function projectPath(slug: string, lang: Lang): string {
  return lang === 'en' ? `/en/projects/${slug}` : `/projetos/${slug}`;
}

/** Versão para impressão do currículo (fonte do PDF). */
export function resumePagePath(lang: Lang): string {
  return lang === 'en' ? '/en/resume' : '/curriculo';
}

/** Endereços de seção e do currículo, que ficam fora do sitemap (o canonical deles é a página inicial). */
export const nonCanonicalPaths: string[] = langs.flatMap((lang) => [...sectionSlugsFor(lang).map((s) => `${langPrefix[lang]}/${s}`), resumePagePath(lang)]);

/**
 * O mesmo endereço no outro idioma (seletor de idioma e hreflang).
 * Seções, estudos de caso e currículo têm equivalente; qualquer outro caminho cai na página inicial.
 */
export function alternatePath(pathname: string, target: Lang): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const from = langFromPath(clean);
  if (from === target) return clean;
  const section = items.find((i) => sectionPath(i.id, from) === clean);
  if (section) return sectionPath(section.id, target);
  const caseMatch = /^(?:\/projetos|\/en\/projects)\/([a-z0-9-]+)$/.exec(clean);
  if (caseMatch) return projectPath(caseMatch[1], target);
  if (clean === resumePagePath(from)) return resumePagePath(target);
  return homePath(target);
}
