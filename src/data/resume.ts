import type { Lang, Localized } from '../i18n/langs.ts';

/**
 * Conteúdo exclusivo do currículo em PDF (/curriculo e /en/resume → npm run resume).
 * Experiência, formação, competências e contatos vêm dos mesmos dados do site.
 * Versão pública: sem CPF, endereço residencial, documentos ou dados pessoais desnecessários.
 * Voltado a vagas de Desenvolvedor Full Stack (inclusive júnior): só competências comprováveis.
 */
const text: Localized<{ title: string; summary: string }> = {
  'pt-BR': {
    title: 'Desenvolvedor Full Stack & Analista de Sistemas',
    summary:
      'Desenvolvedor Full Stack e Analista de Sistemas, graduado em Análise e Desenvolvimento de Sistemas e cursando Engenharia de Software. Na MyFamily Brasil, integro ERP, e-commerce, CRM e Microsoft 365, automatizo processos e cuido da qualidade dos dados. Pela LeadForge Digital, desenvolvo produtos SaaS completos com TypeScript, React, Next.js, NestJS, Prisma e PostgreSQL, com testes automatizados, Docker e CI/CD. Busco oportunidades como Desenvolvedor Full Stack.',
  },
  en: {
    title: 'Full Stack Developer & Systems Analyst',
    summary:
      'Full Stack Developer and Systems Analyst with a degree in Systems Analysis and Development, currently studying Software Engineering. At MyFamily Brasil, I integrate ERP, e-commerce, CRM and Microsoft 365, automate processes and look after data quality. Through LeadForge Digital, I build complete SaaS products with TypeScript, React, Next.js, NestJS, Prisma and PostgreSQL, with automated testing, Docker and CI/CD. Seeking Full Stack Developer roles.',
  },
};

export const resume = {
  /** Slugs dos projetos que entram no PDF, nesta ordem. */
  projects: ['legispro', 'leadforge-os', 'qualidade-dados-crm-myfamily', 'integracoes-myfamily', 'karine-paulino-advocacia'],
  /** Grupos de competências do PDF (ids de src/data/skills.ts). */
  skillGroups: ['frontend', 'backend', 'dados', 'ia', 'corporativo', 'infra', 'qualidade'],
};

export function getResumeText(lang: Lang): { title: string; summary: string } {
  return text[lang];
}
