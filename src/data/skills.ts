import type { SkillGroup } from './types.ts';

/**
 * Competências por área. `level`:
 * - 'pratica': usada em projetos reais ou no trabalho;
 * - 'estudo': em estudo ou experimentação.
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
    description: 'Agentes, integrações com modelos de IA e processos automatizados conectados a regras de negócio.',
    icon: 'bot',
    span: 4,
    featured: true,
    skills: [
      { name: 'Agentes de IA', level: 'pratica' },
      { name: 'MCP — Model Context Protocol', level: 'pratica' },
      { name: 'Integração com APIs de IA', level: 'pratica' },
      { name: 'Automação de processos', level: 'pratica' },
      { name: 'Engenharia de prompts', level: 'pratica' },
      { name: 'Power Automate', level: 'pratica' },
      { name: 'n8n', level: 'estudo' },
    ],
  },
  {
    id: 'dados',
    title: 'Banco de dados',
    description: 'Modelagem e persistência.',
    icon: 'database',
    span: 2,
    skills: [
      { name: 'PostgreSQL', level: 'pratica' },
      { name: 'Modelagem de dados', level: 'pratica' },
      { name: 'SQLite', level: 'estudo' },
    ],
  },
  {
    id: 'infra',
    title: 'Infraestrutura e DevOps',
    description: 'Do servidor ao deploy.',
    icon: 'cloud',
    span: 2,
    skills: [
      { name: 'Linux', level: 'pratica' },
      { name: 'Ubuntu', level: 'pratica' },
      { name: 'Docker', level: 'pratica' },
      { name: 'Docker Compose', level: 'pratica' },
      { name: 'Nginx', level: 'pratica' },
      { name: 'Cloudflare', level: 'pratica' },
      { name: 'VPS', level: 'pratica' },
      { name: 'Vercel', level: 'pratica' },
      { name: 'Git e GitHub', level: 'pratica' },
      { name: 'CI/CD', level: 'pratica' },
    ],
  },
  {
    id: 'corporativo',
    title: 'Sistemas corporativos',
    description: 'Integração entre ferramentas do dia a dia das empresas.',
    icon: 'building',
    span: 2,
    skills: [
      { name: 'Microsoft 365', level: 'pratica' },
      { name: 'SharePoint', level: 'pratica' },
      { name: 'Power Platform', level: 'pratica' },
      { name: 'CRM', level: 'pratica' },
      { name: 'ERP', level: 'pratica' },
      { name: 'PrestaShop', level: 'pratica' },
      { name: 'Integrações de e-commerce', level: 'pratica' },
    ],
  },
  {
    id: 'qualidade',
    title: 'Qualidade de software',
    description: 'Testes e práticas que mantêm o sistema confiável.',
    icon: 'shield',
    span: 2,
    skills: [
      { name: 'Playwright', level: 'pratica' },
      { name: 'Vitest', level: 'pratica' },
      { name: 'Testes automatizados', level: 'pratica' },
      { name: 'Controle de versão', level: 'pratica' },
      { name: 'Boas práticas de desenvolvimento', level: 'pratica' },
      { name: 'Segurança de aplicações', level: 'pratica' },
    ],
  },
];
