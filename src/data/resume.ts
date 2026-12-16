/**
 * Conteúdo exclusivo do currículo em PDF (/curriculo → npm run resume).
 * Experiência, formação, competências e contatos vêm dos mesmos dados do site.
 * Versão pública: sem CPF, endereço residencial, documentos ou dados pessoais desnecessários.
 */
export const resume = {
  title: 'Desenvolvedor Full Stack & Analista de Sistemas',
  summary:
    'Desenvolvedor Full Stack e Analista de Sistemas, graduado em Análise e Desenvolvimento de Sistemas e cursando Engenharia de Software. Na MyFamily Brasil, integro ERP, e-commerce, CRM e Microsoft 365, automatizo processos e cuido da qualidade dos dados. Pela LeadForge Digital, desenvolvo produtos SaaS completos com TypeScript, Next.js, NestJS, Prisma e PostgreSQL, com testes automatizados, Docker e CI/CD. Busco oportunidades como Desenvolvedor Full Stack.',
  /** Slugs dos projetos que entram no PDF, nesta ordem. */
  projects: ['legispro', 'leadforge-os', 'qualidade-dados-crm-myfamily', 'integracoes-myfamily', 'karine-paulino-advocacia'],
  /** Grupos de competências do PDF (ids de src/data/skills.ts). */
  skillGroups: ['frontend', 'backend', 'dados', 'ia', 'corporativo', 'infra', 'qualidade'],
};
