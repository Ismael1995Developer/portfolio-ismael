import type { NavItem } from './types.ts';

/** Itens do menu. O `id` é o id da seção na página inicial. */
export const navigation: NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'competencias', label: 'Competências' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
];

/** Endereço limpo de uma seção da página inicial: /, /sobre, /projetos... (sem “#”). */
export function sectionPath(id: string): string {
  return id === 'inicio' ? '/' : `/${id}`;
}

/** Seções com endereço próprio (todas as do menu, exceto o início). */
export const sectionSlugs = navigation.map((n) => n.id).filter((id) => id !== 'inicio');
