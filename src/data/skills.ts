import type { SkillGroup } from './types.ts';
import type { Lang } from '../i18n/langs.ts';
import { term } from '../i18n/terms.ts';

/**
 * Competências por especialidade. `level`:
 * - 'pratica': usada em projetos reais ou no trabalho;
 * - 'estudo': em estudo ou experimentação (não é apresentada como experiência profissional).
 * Não há percentuais de conhecimento de propósito.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces rápidas, acessíveis e responsivas.',
    icon: 'layout',
    span: 3,
    skills: [
      { name: 'HTML5', level: 'pratica' },
      { name: 'CSS3', level: 'pratica' },
      { name: 'JavaScript', level: 'pratica' },
      { name: 'TypeScript', level: 'pratica' },
      { name: 'React', level: 'pratica' },
      { name: 'Next.js', level: 'pratica' },
      { name: 'Astro', level: 'pratica' },
      { name: 'Tailwind CSS', level: 'pratica' },
      { name: 'WordPress', level: 'pratica' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'APIs, regras de negócio e integrações.',
    icon: 'server',
    span: 3,
    skills: [
      { name: 'Node.js', level: 'pratica' },
      { name: 'NestJS', level: 'pratica' },
      { name: 'Python', level: 'pratica' },
      { name: 'Django', level: 'pratica' },
      { name: 'APIs REST', level: 'pratica' },
      { name: 'Webhooks', level: 'pratica' },
      { name: 'Prisma ORM', level: 'pratica' },
    ],
  },
  {
    id: 'ia',
    title: 'Automação e inteligência artificial',
    description: 'Agentes, integrações com modelos de IA e processos automatizados ligados a regras de negócio.',
    icon: 'bot',
    span: 4,
    featured: true,
    skills: [
      { name: 'Agentes de IA', level: 'pratica' },
      { name: 'Model Context Protocol (MCP)', level: 'pratica' },
      { name: 'Integrações com modelos de IA', level: 'pratica' },
      { name: 'Engenharia de prompts', level: 'pratica' },
      { name: 'Power Automate', level: 'pratica' },
      { name: 'Power Apps', level: 'pratica' },
      { name: 'n8n', level: 'pratica' },
    ],
  },
  {
    id: 'dados',
    title: 'Dados',
    description: 'Modelagem, persistência e qualidade.',
    icon: 'database',
    span: 2,
    skills: [
      { name: 'SQL', level: 'pratica' },
      { name: 'PostgreSQL', level: 'pratica' },
      { name: 'Modelagem relacional', level: 'pratica' },
      { name: 'Qualidade e normalização de dados', level: 'pratica' },
      { name: 'SQLite', level: 'estudo' },
      { name: 'ETL', level: 'estudo' },
    ],
  },
  {
    id: 'corporativo',
    title: 'Sistemas corporativos',
    description: 'Integração entre as ferramentas do dia a dia das empresas.',
    icon: 'building',
    span: 3,
    skills: [
      { name: 'Dynamics 365 Business Central', level: 'pratica' },
      { name: 'Microsoft 365', level: 'pratica' },
      { name: 'SharePoint Lists', level: 'pratica' },
      { name: 'PrestaShop', level: 'pratica' },
      { name: 'Bling ERP', level: 'pratica' },
      { name: 'CRM', level: 'pratica' },
      { name: 'OData', level: 'pratica' },
      { name: 'JSON', level: 'pratica' },
    ],
  },
  {
    id: 'infra',
    title: 'Infraestrutura e DevOps',
    description: 'Do servidor ao deploy.',
    icon: 'cloud',
    span: 3,
    skills: [
      { name: 'Linux', level: 'pratica' },
      { name: 'Ubuntu', level: 'pratica' },
      { name: 'Docker', level: 'pratica' },
      { name: 'Docker Compose', level: 'pratica' },
      { name: 'Nginx', level: 'pratica' },
      { name: 'Proxy reverso', level: 'pratica' },
      { name: 'Cloudflare', level: 'pratica' },
      { name: 'VPS', level: 'pratica' },
      { name: 'Vercel', level: 'pratica' },
      { name: 'Git', level: 'pratica' },
      { name: 'GitHub', level: 'pratica' },
      { name: 'GitHub Actions', level: 'pratica' },
      { name: 'CI/CD', level: 'pratica' },
    ],
  },
  {
    id: 'qualidade',
    title: 'Qualidade',
    description: 'Testes e práticas que mantêm o sistema confiável.',
    icon: 'shield',
    span: 3,
    skills: [
      { name: 'Playwright', level: 'pratica' },
      { name: 'Vitest', level: 'pratica' },
      { name: 'Testes automatizados', level: 'pratica' },
      { name: 'Acessibilidade', level: 'pratica' },
      { name: 'Segurança de aplicações', level: 'pratica' },
    ],
  },
  {
    id: 'estudos',
    title: 'Estudos em andamento',
    description: 'Temas que estudo para evoluir; não são apresentados como experiência profissional.',
    icon: 'book',
    span: 3,
    study: true,
    skills: [
      { name: 'Engenharia de software', level: 'estudo' },
      { name: 'Arquitetura de sistemas', level: 'estudo' },
      { name: 'Segurança da informação', level: 'estudo' },
      { name: 'Segurança ofensiva e defensiva (ambientes autorizados)', level: 'estudo' },
      { name: 'Forense digital', level: 'estudo' },
      { name: 'Fundamentos de redes', level: 'estudo' },
    ],
  },
];

/** Título e descrição de cada grupo em inglês (os nomes das tecnologias passam por `term`). */
const groupsEn: Record<string, { title: string; description: string }> = {
  frontend: { title: 'Frontend', description: 'Fast, accessible and responsive interfaces.' },
  backend: { title: 'Backend', description: 'APIs, business rules and integrations.' },
  ia: { title: 'Automation and AI', description: 'Agents, AI model integrations and automated processes tied to business rules.' },
  dados: { title: 'Data', description: 'Modeling, persistence and quality.' },
  corporativo: { title: 'Enterprise systems', description: 'Connecting the tools companies use every day.' },
  infra: { title: 'Infrastructure and DevOps', description: 'From server to deployment.' },
  qualidade: { title: 'Quality', description: 'Tests and practices that keep systems reliable.' },
  estudos: { title: 'Currently studying', description: 'Topics I am studying to grow; not presented as professional experience.' },
};

export function getSkillGroups(lang: Lang): SkillGroup[] {
  if (lang === 'pt-BR') return skillGroups;
  return skillGroups.map((g) => ({
    ...g,
    ...(groupsEn[g.id] ?? {}),
    skills: g.skills.map((s) => ({ ...s, name: term(s.name, lang) })),
  }));
}
