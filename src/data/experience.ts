import type { Experience } from './types.ts';

/** Linha do tempo profissional, da mais recente para a mais antiga. Datas em ISO (AAAA-MM). */
export const experience: Experience[] = [
  {
    company: 'MyFamily Brasil',
    role: 'Analista de Sistemas',
    period: { start: '2025-10', end: null, label: 'out. 2025 — atual' },
    current: true,
    summary: 'Soluções corporativas, integrações, suporte tecnológico e melhoria de processos.',
    activities: [
      'Análise e suporte de sistemas corporativos.',
      'Integração de sistemas.',
      'Automação de processos.',
      'Desenvolvimento de soluções tecnológicas.',
      'Implementação de fluxos de atendimento com IA.',
      'Gestão e melhoria de processos digitais.',
    ],
  },
  {
    company: 'Gocil',
    role: 'Técnico em Eletrônica',
    period: { start: '2020-12', end: '2025-04', label: 'dez. 2020 — abr. 2025' },
    summary:
      'Experiência técnica em ambiente operacional que fortaleceu a capacidade analítica e a resolução de problemas, base da atuação atual em sistemas.',
    activities: [],
  },
  {
    company: 'Atlas Schindler',
    role: 'Técnico em Atendimento Avançado Júnior',
    period: { start: '2016', end: '2020', label: '2016 — 2020' },
    summary:
      'Base técnica e profissional em atendimento técnico avançado, que contribuiu para a transição e a atuação atual em tecnologia.',
    activities: [],
  },
];

/** Empreendedorismo e projetos independentes (seção complementar). */
export const entrepreneurship = {
  company: 'LeadForge Digital',
  role: 'Desenvolvimento de software, automação e soluções digitais',
  url: 'https://leadforgedigital.com.br/',
  description:
    'Em paralelo à atuação corporativa, desenvolvo produtos próprios e soluções digitais pela LeadForge Digital: plataformas SaaS, automações com inteligência artificial, websites e infraestrutura para publicá-los.',
  products: ['LegisPro', 'LeadForge OS', 'Agentes de IA', 'Websites e soluções digitais'],
};
