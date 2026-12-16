import type { NavItem } from './types.ts';

/** Itens do menu, na ordem das seções da página inicial. O `id` é o id da seção. */
export const navigation: NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'competencias', label: 'Competências' },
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
