import type { ProcessStep } from './types.ts';
import type { Lang } from '../i18n/langs.ts';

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

const processStepsEn: ProcessStep[] = [
  {
    title: 'Understand the problem',
    description: 'Business context, who uses the system and which pain needs solving, before thinking about technology.',
    practices: ['Talk to users and decision makers', 'Map the current process', 'Define what success looks like'],
  },
  {
    title: 'Analyze requirements',
    description: 'Needs become clear requirements, business rules and verifiable acceptance criteria.',
    practices: ['Explicit business rules', 'Testable acceptance criteria', 'Prioritize what delivers value first'],
  },
  {
    title: 'Plan the architecture',
    description: 'The simplest solution that works, considering data, integrations, security and maintenance.',
    practices: ['Data modeling', 'API and integration contracts', 'Risks and security from the start'],
  },
  {
    title: 'Build',
    description: 'Small, reviewable increments with typed, maintainable code.',
    practices: ['End-to-end TypeScript', 'Small commits and code review', 'Accessibility and performance as requirements'],
  },
  {
    title: 'Test and validate',
    description: 'Automated tests and validation with real users before release.',
    practices: ['Unit and integration tests', 'End-to-end tests with Playwright', 'Validation with users'],
  },
  {
    title: 'Deploy',
    description: 'Releases through a repeatable, reversible deployment process.',
    practices: ['CI/CD with GitHub Actions', 'Containers and reproducible environments', 'Rollback plan'],
  },
  {
    title: 'Monitor and improve',
    description: 'Follow real usage, fix fast and evolve based on data.',
    practices: ['Logs and alerts', 'Usage and performance metrics', 'Continuous improvement'],
  },
];

export function getProcessSteps(lang: Lang): ProcessStep[] {
  return lang === 'en' ? processStepsEn : processSteps;
}
