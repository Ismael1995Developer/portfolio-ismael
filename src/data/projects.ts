import type { Project, ProjectCategory, ProjectStatus } from './types.ts';
import legisproSite from '../assets/images/projects/sites/legispro.webp';
import leadforgeSite from '../assets/images/projects/sites/leadforge.webp';
import ultratechSite from '../assets/images/projects/sites/ultratech.webp';
import karineSite from '../assets/images/projects/sites/karine.webp';
import zairianySite from '../assets/images/projects/sites/zairiany.webp';
import myfamilyCover from '../assets/images/projects/integracoes-myfamily.webp';
import financeiroCover from '../assets/images/projects/sistema-financeiro.webp';
import mcpCover from '../assets/images/projects/mcp-dashboard.webp';
import agentesCover from '../assets/images/projects/agentes-ia.webp';
import infraCover from '../assets/images/projects/infraestrutura-devops.webp';

export const categoryLabels: Record<ProjectCategory, string> = {
  produto: 'Produtos SaaS',
  ia: 'IA e automação',
  integracao: 'Integrações',
  web: 'Web',
  infra: 'Infraestrutura',
};

export const statusLabels: Record<ProjectStatus, string> = {
  producao: 'Em produção',
  desenvolvimento: 'Em desenvolvimento',
  continuo: 'Em evolução contínua',
  interno: 'Uso interno',
};

/**
 * Projetos em destaque. A ordem aqui é a ordem no site.
 * Capturas de tela: só imagens sem dados de clientes (ver README).
 */
export const projects: Project[] = [
  {
    slug: 'legispro',
    name: 'LegisPro',
    tagline: 'Software jurídico SaaS',
    summary:
      'Plataforma SaaS para advogados e escritórios: gestão de processos, monitoramento processual, prazos, tarefas e agenda, com dados separados por organização.',
    categories: ['produto'],
    status: 'desenvolvimento',
    problem:
      'Escritórios de advocacia costumam controlar processos, prazos e atendimentos em planilhas e ferramentas soltas, o que aumenta o risco de perder prazos e dificulta a visão do trabalho da equipe.',
    solution:
      'Um painel único, multi-tenant, que reúne processos, acompanhamento de atualizações, agenda, lembretes, clientes, documentos e financeiro, com usuários e permissões por organização.',
    highlights: [
      'Arquitetura multi-tenant com isolamento de dados por organização.',
      'Gestão e monitoramento de processos com acompanhamento de atualizações.',
      'Agenda, lembretes e organização de prazos e atendimentos.',
      'Gestão de usuários, unidades e permissões.',
      'Regras de negócio do domínio jurídico modeladas no backend.',
    ],
    role: 'Idealização do produto, arquitetura e desenvolvimento full stack.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Docker', 'Playwright', 'Vitest'],
    results: [],
    screenshots: [],
    cover: legisproSite,
    coverAlt: 'Página inicial do site do LegisPro',
    links: {
      demo: { label: 'Site do produto', url: 'https://legispro.leadforgedigital.com.br/' },
      repo: { label: 'Repositório', url: 'https://github.com/Ismael1995Developer/legispro' },
    },
  },
  {
    slug: 'leadforge-os',
    name: 'LeadForge OS',
    tagline: 'CRM, atendimento e automação comercial',
    summary:
      'Plataforma de gestão comercial que reúne CRM, atendimento via WhatsApp, pipelines, propostas, tarefas e automações com agentes de inteligência artificial.',
    categories: ['produto', 'ia'],
    status: 'desenvolvimento',
    problem:
      'Times comerciais pequenos dividem o trabalho entre WhatsApp, planilhas e ferramentas desconectadas, perdendo histórico de conversas e oportunidades no caminho.',
    solution:
      'Um painel de operações com CRM, histórico de conversas do WhatsApp, pipelines comerciais, propostas, contratos, tarefas e automações, apoiado por uma API própria e um gateway de mensagens.',
    highlights: [
      'Integração com WhatsApp por meio de um gateway de mensagens próprio.',
      'Pipelines comerciais e acompanhamento de oportunidades no CRM.',
      'Agentes de inteligência artificial e automações conectados às regras de negócio.',
      'Gestão de tarefas, planejamentos e chamados.',
      'Site institucional em Astro e testes de ponta a ponta com Playwright.',
    ],
    role: 'Idealização do produto, arquitetura e desenvolvimento full stack.',
    tech: ['Next.js', 'React', 'NestJS', 'Node.js', 'Fastify', 'TypeScript', 'Prisma', 'PostgreSQL', 'Astro', 'Playwright'],
    results: [],
    screenshots: [],
    cover: leadforgeSite,
    coverAlt: 'Página inicial do site da LeadForge Digital',
    links: {
      demo: { label: 'LeadForge Digital', url: 'https://leadforgedigital.com.br/' },
      repo: { label: 'Repositório', url: 'https://github.com/Ismael1995Developer/leadforge_digital' },
    },
  },
  {
    slug: 'integracoes-myfamily',
    name: 'Integrações Corporativas — MyFamily Brasil',
    tagline: 'ERP, e-commerce, CRM e Microsoft 365',
    summary:
      'Integração entre sistemas corporativos, ERP, e-commerce, CRM e ferramentas Microsoft 365, com foco em automação, qualidade de dados e redução de atividades manuais.',
    categories: ['integracao', 'ia'],
    status: 'continuo',
    problem:
      'Informações de clientes, estoque e atendimento espalhadas entre sistemas diferentes geravam retrabalho manual, dados duplicados e inconsistências.',
    solution:
      'Integrações e automações entre ERP, loja virtual, CRM e Microsoft 365, além de saneamento da base de dados e fluxos de atendimento com IA.',
    highlights: [
      'Automação de processos entre sistemas corporativos.',
      'Qualidade e saneamento de dados no CRM.',
      'Integração de estoque entre ERP e e-commerce.',
      'Fluxos de atendimento com inteligência artificial.',
    ],
    role: 'Analista de Sistemas: análise, desenvolvimento e implantação das integrações e automações.',
    tech: ['ERP', 'CRM', 'PrestaShop', 'Microsoft 365', 'SharePoint', 'Power Automate', 'APIs REST'],
    results: [
      'Saneamento de mais de 7 mil registros de CRM.',
      'Integração de estoque envolvendo aproximadamente 1.800 produtos.',
    ],
    screenshots: [],
    cover: myfamilyCover,
    links: {},
    note: 'Projeto corporativo: detalhes técnicos e dados internos não são divulgados.',
  },
  {
    slug: 'sistema-financeiro',
    name: 'Sistema Financeiro',
    tagline: 'Organização financeira full stack',
    summary: 'Sistema para organização financeira, gestão de registros, indicadores e visualização de informações.',
    categories: ['produto', 'web'],
    status: 'desenvolvimento',
    problem: 'Controlar receitas, despesas e indicadores em planilhas torna difícil enxergar a situação financeira com clareza.',
    solution: 'Uma aplicação full stack com backend em Django e interface em Next.js para registrar movimentações e visualizar indicadores.',
    highlights: [
      'Backend em Python com Django.',
      'Interface em Next.js e TypeScript.',
      'Gestão de registros financeiros e indicadores.',
      'Visualização das informações em painéis.',
    ],
    role: 'Desenvolvimento full stack.',
    tech: ['Python', 'Django', 'Next.js', 'TypeScript'],
    results: [],
    screenshots: [],
    cover: financeiroCover,
    links: {},
    note: 'Repositório privado.',
  },
  {
    slug: 'mcp-dashboard',
    name: 'MCP Dashboard',
    tagline: 'Infraestrutura de servidores MCP',
    summary:
      'Infraestrutura centralizada de servidores MCP para integração segura entre agentes de IA, APIs e serviços externos.',
    categories: ['ia', 'infra'],
    status: 'desenvolvimento',
    problem:
      'Cada agente de IA precisava de acessos próprios a APIs e serviços, espalhando credenciais e configurações difíceis de controlar.',
    solution:
      'Um ponto central para os servidores MCP (Model Context Protocol), com gerenciamento de credenciais e integração padronizada entre agentes, APIs e serviços.',
    highlights: [
      'Model Context Protocol (MCP) como camada de integração.',
      'Gerenciamento centralizado de credenciais.',
      'Arquitetura de integração com APIs e serviços externos.',
      'Execução em containers Docker.',
    ],
    role: 'Arquitetura e desenvolvimento.',
    tech: ['TypeScript', 'Node.js', 'MCP', 'Docker', 'Python'],
    results: [],
    screenshots: [],
    cover: mcpCover,
    links: {},
    note: 'Repositório privado.',
  },
  {
    slug: 'agentes-ia',
    name: 'Agentes de Inteligência Artificial',
    tagline: 'Atendimento e fluxos comerciais',
    summary:
      'Automação de atendimento, classificação de usuários, integração com CRM, distribuição de atendimentos e organização de fluxos comerciais com agentes especializados.',
    categories: ['ia'],
    status: 'continuo',
    problem: 'Atendimentos chegam por vários canais e precisam ser triados, classificados e encaminhados à pessoa certa sem atrasos.',
    solution:
      'Agentes especializados, cada um com uma responsabilidade, integrados ao CRM e às regras de negócio para classificar, responder e distribuir atendimentos.',
    highlights: [
      'Arquitetura de agentes especializados.',
      'Classificação de usuários e distribuição de atendimentos.',
      'Integração com CRM e regras de negócio.',
      'Organização de fluxos comerciais.',
    ],
    role: 'Desenho dos fluxos, arquitetura dos agentes e integração.',
    tech: ['Agentes de IA', 'APIs de IA', 'Webhooks', 'CRM', 'WhatsApp', 'Node.js'],
    results: [],
    screenshots: [],
    cover: agentesCover,
    links: {},
  },
  {
    slug: 'websites',
    name: 'Websites e soluções digitais',
    tagline: 'Sites profissionais e landing pages',
    summary:
      'Websites profissionais e landing pages com SEO técnico, desenvolvimento responsivo, boa performance e integrações de atendimento.',
    categories: ['web'],
    status: 'continuo',
    problem: 'Profissionais e empresas precisam ser encontrados e contatados facilmente, com um site rápido e confiável.',
    solution:
      'Sites estáticos ou híbridos, com SEO técnico, dados estruturados, acessibilidade e integração com canais de atendimento.',
    highlights: [
      'SEO técnico e dados estruturados.',
      'Desenvolvimento responsivo e foco em performance.',
      'Integrações de atendimento.',
      'Publicação com Docker, Nginx ou plataformas de hospedagem.',
    ],
    role: 'Planejamento, design de interface, desenvolvimento e publicação.',
    tech: ['Astro', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Docker', 'Nginx'],
    results: [],
    screenshots: [
      {
        src: ultratechSite,
        alt: 'Página inicial do site da Ultratech Sistemas',
        caption: 'Ultratech Sistemas: engenharia de energia solar e elétrica (Next.js).',
        url: 'https://www.ultratechsistemas.com.br/',
      },
      {
        src: karineSite,
        alt: 'Página inicial do site da advogada Karine Paulino',
        caption: 'Karine Paulino Advocacia: site jurídico com foco em SEO (Next.js).',
        url: 'https://karinepaulinoadvocacia.com.br/',
      },
      {
        src: zairianySite,
        alt: 'Página inicial do site da advogada Zairiany Tavares',
        caption: 'Zairiany Tavares: landing page de Direito de Família (Astro).',
        url: 'https://www.zairianytavares.adv.br/',
      },
    ],
    cover: ultratechSite,
    coverAlt: 'Página inicial do site da Ultratech Sistemas',
    links: {},
  },
  {
    slug: 'infraestrutura-devops',
    name: 'Infraestrutura e DevOps',
    tagline: 'Servidores, containers e deploy',
    summary:
      'Experiência com containers, servidores Linux, proxy reverso, DNS, certificados, ambientes de desenvolvimento e processos de deploy.',
    categories: ['infra'],
    status: 'continuo',
    problem: 'Aplicações precisam de ambientes reproduzíveis e de um caminho seguro e repetível do código até a produção.',
    solution:
      'Ambientes em containers, servidores Linux com proxy reverso e certificados, DNS gerenciado e pipelines de integração contínua.',
    highlights: [
      'Docker e Docker Compose para ambientes reproduzíveis.',
      'Servidores Linux (Ubuntu) em VPS.',
      'Nginx como proxy reverso e certificados TLS.',
      'DNS e proteção com Cloudflare.',
      'CI/CD com GitHub Actions.',
    ],
    role: 'Configuração, manutenção e automação de ambientes.',
    tech: ['Linux', 'Ubuntu', 'Docker', 'Docker Compose', 'Nginx', 'Cloudflare', 'GitHub Actions'],
    results: [],
    screenshots: [],
    cover: infraCover,
    links: {},
    note: 'Endereços, credenciais e configurações privadas não são divulgados.',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Categorias que realmente aparecem em algum projeto, na ordem de `categoryLabels`. */
export const usedCategories = (Object.keys(categoryLabels) as ProjectCategory[]).filter((c) =>
  projects.some((p) => p.categories.includes(c)),
);
