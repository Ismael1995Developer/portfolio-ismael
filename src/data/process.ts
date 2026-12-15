import type { ProcessStep } from './types.ts';

export const processSteps: ProcessStep[] = [
  {
    title: 'Compreensão do problema',
    description: 'Entender o contexto do negócio, quem usa o sistema e qual dor precisa ser resolvida antes de pensar em tecnologia.',
  },
  {
    title: 'Análise dos requisitos',
    description: 'Transformar necessidades em requisitos claros, regras de negócio e critérios de aceite verificáveis.',
  },
  {
    title: 'Planejamento da arquitetura',
    description: 'Escolher a solução mais simples que atende ao problema, pensando em dados, integrações, segurança e manutenção.',
  },
  {
    title: 'Desenvolvimento e validação',
    description: 'Construir em entregas pequenas, com testes automatizados, revisão e validação junto a quem vai usar.',
  },
  {
    title: 'Implantação e melhoria contínua',
    description: 'Publicar com processo de deploy confiável, acompanhar o uso e evoluir a solução a partir de dados reais.',
  },
];
