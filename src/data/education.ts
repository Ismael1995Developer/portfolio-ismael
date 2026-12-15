import type { EducationItem } from './types.ts';

/**
 * `concluida`: formação concluída.
 * `andamento`: curso formal em andamento.
 * `estudo`: estudo independente (não é curso formal).
 * `interesse`: área de interesse para aprofundamento (sem matrícula).
 */
export const education: EducationItem[] = [
  { title: 'Graduação em Análise e Desenvolvimento de Sistemas', kind: 'concluida' },
  { title: 'Técnico em Eletrotécnica', kind: 'concluida' },
  { title: 'Engenharia de Software', kind: 'andamento' },
  { title: 'Boas práticas de engenharia de software', kind: 'estudo' },
  { title: 'Arquitetura de sistemas', kind: 'estudo' },
  { title: 'Inteligência artificial', kind: 'estudo' },
  { title: 'Infraestrutura e DevOps', kind: 'estudo' },
  { title: 'Segurança da informação', kind: 'estudo' },
  { title: 'Desenvolvimento de software', kind: 'estudo' },
  { title: 'Engenharia Elétrica', kind: 'interesse', description: 'Interesse em aprofundamento acadêmico, unindo a base em eletrotécnica à tecnologia.' },
];
