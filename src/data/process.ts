import type { ProcessStep } from './types.ts';

/** Como eu trabalho: do problema à melhoria contínua. */
export const processSteps: ProcessStep[] = [
  {
    title: 'Entender o problema',
    description: 'Contexto do negócio, quem usa o sistema e qual dor precisa ser resolvida, antes de pensar em tecnologia.',
    practices: ['Conversa com quem usa e com quem decide', 'Mapeamento do processo atual', 'Definição do que é sucesso'],
  },
  {
    title: 'Analisar requisitos',
    description: 'Necessidades viram requisitos claros, regras de negócio e critérios de aceite verificáveis.',
    practices: ['Regras de negócio explícitas', 'Critérios de aceite testáveis', 'Priorização do que entrega valor primeiro'],
  },
  {
    title: 'Planejar a arquitetura',
    description: 'A solução mais simples que resolve, considerando dados, integrações, segurança e manutenção.',
    practices: ['Modelagem de dados', 'Contratos de API e integrações', 'Riscos e segurança desde o início'],
  },
  {
    title: 'Desenvolver',
    description: 'Entregas pequenas e revisáveis, com código tipado e fácil de manter.',
    practices: ['TypeScript de ponta a ponta', 'Commits pequenos e revisão', 'Acessibilidade e performance como requisito'],
  },
  {
    title: 'Testar e validar',
    description: 'Testes automatizados e validação com quem vai usar, antes de publicar.',
    practices: ['Testes unitários e de integração', 'Testes de ponta a ponta com Playwright', 'Validação com o usuário'],
  },
  {
    title: 'Implantar',
    description: 'Publicação com processo de deploy repetível e reversível.',
    practices: ['CI/CD com GitHub Actions', 'Containers e ambientes reproduzíveis', 'Plano de reversão'],
  },
  {
    title: 'Monitorar e melhorar',
    description: 'Acompanhar o uso real, corrigir rápido e evoluir a partir de dados.',
    practices: ['Logs e alertas', 'Métricas de uso e desempenho', 'Melhorias contínuas'],
  },
];
