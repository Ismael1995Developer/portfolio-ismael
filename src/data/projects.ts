import type { Project, ProjectCategory, ProjectStatus } from './types.ts';
import type { Lang, Localized } from '../i18n/langs.ts';
import { term } from '../i18n/terms.ts';
import { projectsEn } from './projects.en.ts';
import legisproSite from '../assets/images/projects/sites/legispro.webp';
import legisproMobile from '../assets/images/projects/sites/legispro-mobile.webp';
import leadforgeSite from '../assets/images/projects/sites/leadforge.webp';
import leadforgeMobile from '../assets/images/projects/sites/leadforge-mobile.webp';
import ultratechSite from '../assets/images/projects/sites/ultratech.webp';
import ultratechMobile from '../assets/images/projects/sites/ultratech-mobile.webp';
import karineSite from '../assets/images/projects/sites/karine.webp';
import karineMobile from '../assets/images/projects/sites/karine-mobile.webp';
import zairianySite from '../assets/images/projects/sites/zairiany.webp';
import zairianyMobile from '../assets/images/projects/sites/zairiany-mobile.webp';
import myfamilyCover from '../assets/images/projects/integracoes-myfamily.webp';
import crmCover from '../assets/images/projects/qualidade-dados-crm.webp';
import iaAtendimentoCover from '../assets/images/projects/ia-atendimento.webp';
import financeiroCover from '../assets/images/projects/sistema-financeiro.webp';
import mcpCover from '../assets/images/projects/mcp-dashboard.webp';
import agentesCover from '../assets/images/projects/agentes-ia.webp';
import infraCover from '../assets/images/projects/infraestrutura-devops.webp';

/** Filtros da seção de projetos, nesta ordem. */
const categoryText: Localized<Record<ProjectCategory, string>> = {
  'pt-BR': { saas: 'SaaS', fullstack: 'Full Stack', ia: 'IA e automação', integracao: 'Integrações', web: 'Websites', devops: 'DevOps' },
  en: { saas: 'SaaS', fullstack: 'Full Stack', ia: 'AI and automation', integracao: 'Integrations', web: 'Websites', devops: 'DevOps' },
};

const statusText: Localized<Record<ProjectStatus, string>> = {
  'pt-BR': { producao: 'Em produção', desenvolvimento: 'Em desenvolvimento', continuo: 'Em evolução contínua', interno: 'Uso interno' },
  en: { producao: 'In production', desenvolvimento: 'In development', continuo: 'Continuously evolving', interno: 'Internal use' },
};

export function categoryLabelsFor(lang: Lang): Record<ProjectCategory, string> {
  return categoryText[lang];
}

export function statusLabelsFor(lang: Lang): Record<ProjectStatus, string> {
  return statusText[lang];
}

export const categoryLabels = categoryText['pt-BR'];
export const statusLabels = statusText['pt-BR'];

/**
 * Projetos, na ordem de prioridade do site. `featured` = aparece entre os destaques iniciais.
 * Regras de conteúdo:
 * - funcionalidades só entram se confirmadas no código (repositórios) ou pelo dono; o resto vai para `planned`;
 * - resultados só com números comprovados e autorizados;
 * - projetos corporativos (`confidential`) sem nomes internos, IDs, prompts, dados de clientes ou fluxos sensíveis.
 */
export const projects: Project[] = [
  {
    slug: 'legispro',
    name: 'LegisPro',
    tagline: 'Software jurídico SaaS para advogados e escritórios',
    summary:
      'Plataforma SaaS multi-tenant para escritórios de advocacia: processos, prazos, agenda, clientes, financeiro e documentos, com permissões por organização.',
    categories: ['saas', 'fullstack'],
    status: 'desenvolvimento',
    featured: true,
    context:
      'Produto próprio da LeadForge Digital, pensado para profissionais do Direito que precisam organizar o escritório inteiro em um só lugar, com cada organização enxergando apenas os próprios dados.',
    problem:
      'Escritórios controlam processos, prazos e atendimentos em planilhas e ferramentas soltas. Isso aumenta o risco de perder prazos e dificulta enxergar o trabalho da equipe.',
    solution:
      'Um painel único, multi-tenant, que reúne processos, publicações, prazos, agenda, clientes, documentos e financeiro. Cada rota da API resolve a organização do usuário e verifica a permissão antes de qualquer consulta.',
    role: 'Idealização do produto, arquitetura, modelagem de dados e desenvolvimento full stack.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Zod', 'Vitest', 'Docker'],
    features: {
      implemented: [
        'Arquitetura multi-tenant: o contexto da organização é resolvido no servidor e aplicado às rotas de negócio.',
        'Autenticação e controle de permissões por cargo (RBAC), com departamentos e unidades.',
        'Gestão de processos com monitoramento de publicações e atualizações.',
        'Controle de prazos, audiências, agenda, lembretes e tarefas.',
        'Gestão de clientes, atendimentos e CRM do escritório.',
        'Financeiro, acordos, honorários, contratos e geração de documentos.',
        'Integrações externas: publicações do Diário de Justiça, Google Agenda e e-mail (SMTP).',
        'Oferta de planos no site do produto e liberação de módulos por organização.',
        'Testes automatizados com Vitest e verificações de qualidade do frontend.',
      ],
      planned: ['Cobrança recorrente das assinaturas com gateway de pagamento.', 'Assinatura eletrônica e automações avançadas.'],
    },
    challenges: [
      'Garantir isolamento de dados entre organizações sem reescrever o sistema: a resolução do tenant entrou como uma camada única, aplicada rota a rota em ondas.',
      'Modelar regras do domínio jurídico (prazos, publicações, honorários) de forma que a equipe do escritório consiga usar sem treinamento longo.',
      'Manter a base testável enquanto o produto cresce: centenas de arquivos de teste cobrindo regras e rotas.',
    ],
    results: [],
    architecture: 'legispro',
    screenshots: [
      { src: legisproSite, alt: 'Página inicial do site do LegisPro no computador', device: 'desktop', url: 'https://legispro.leadforgedigital.com.br/' },
      { src: legisproMobile, alt: 'Página inicial do site do LegisPro no celular', device: 'mobile' },
    ],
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
    tagline: 'CRM, atendimento via WhatsApp e automação comercial',
    summary:
      'Plataforma de gestão comercial com CRM, pipelines, atendimento via WhatsApp, propostas, tarefas e automações, apoiada por uma API própria e um gateway de mensagens.',
    categories: ['saas', 'fullstack', 'ia'],
    status: 'desenvolvimento',
    featured: true,
    context:
      'A LeadForge Digital tem duas frentes: o site institucional (leadforgedigital.com.br, em Astro) e o LeadForge OS, a aplicação SaaS onde a operação comercial acontece. Este estudo de caso trata da aplicação.',
    problem:
      'Times comerciais pequenos dividem o trabalho entre WhatsApp, planilhas e ferramentas desconectadas, e perdem histórico de conversas e oportunidades no caminho.',
    solution:
      'Um painel de operações com CRM, histórico de conversas do WhatsApp, pipelines, propostas, contratos, cobranças, tarefas e automações. Por trás dele ficam uma API em NestJS, um gateway de mensagens próprio e workers dedicados.',
    role: 'Idealização do produto, arquitetura e desenvolvimento full stack.',
    tech: ['Next.js', 'React', 'NestJS', 'Node.js', 'Fastify', 'TypeScript', 'Prisma', 'PostgreSQL', 'Python', 'Astro', 'Playwright', 'Vitest'],
    features: {
      implemented: [
        'CRM com cadastro de clientes, prospecção e pipelines de oportunidades.',
        'Inbox de atendimento com histórico de conversas do WhatsApp no painel.',
        'Gateway de mensagens próprio (Node.js, Fastify e Baileys) para a sessão do WhatsApp.',
        'Propostas, contratos e cobranças, com webhooks de pagamento.',
        'Gestão de tarefas, planejamentos e chamados.',
        'Automações e recursos de IA ligados às regras de negócio.',
        'API em NestJS com política de negar por padrão, chaves de API para integrações e limite de requisições.',
        'Worker de prospecção em Python e site institucional em Astro.',
        'Testes de ponta a ponta com Playwright e unitários com Vitest.',
      ],
      experimental: ['Agentes de IA no atendimento via WhatsApp.'],
    },
    challenges: [
      'Separar o transporte do WhatsApp (gateway) das regras de negócio (API), para que uma queda de sessão não derrube o painel.',
      'Migrar rotas do Next.js para o NestJS um domínio por vez, mantendo a mesma sessão e o mesmo formato de erro.',
      'Validar integrações com bancos de teste descartáveis, sem tocar em dados reais.',
    ],
    results: [],
    architecture: 'leadforge',
    screenshots: [
      { src: leadforgeSite, alt: 'Página inicial do site da LeadForge Digital no computador', device: 'desktop', url: 'https://leadforgedigital.com.br/' },
      { src: leadforgeMobile, alt: 'Página inicial do site da LeadForge Digital no celular', device: 'mobile' },
    ],
    cover: leadforgeSite,
    coverAlt: 'Página inicial do site da LeadForge Digital',
    links: {
      demo: { label: 'LeadForge Digital', url: 'https://leadforgedigital.com.br/' },
      repo: { label: 'Repositório', url: 'https://github.com/Ismael1995Developer/leadforge_digital' },
    },
  },
  {
    slug: 'integracoes-myfamily',
    name: 'Integração de sistemas e estoque — MyFamily Brasil',
    tagline: 'Business Central, SharePoint e PrestaShop',
    summary:
      'Arquitetura de integração entre ERP, SharePoint e e-commerce para automatizar informações dos canais B2B e B2C, começando pela sincronização de estoque.',
    categories: ['integracao'],
    status: 'continuo',
    featured: true,
    confidential: true,
    context:
      'Projeto corporativo na MyFamily Brasil, como Analista de Sistemas. O SharePoint funciona como camada intermediária de processamento entre o ERP e a loja virtual.',
    problem:
      'Estoque, produtos e preços eram mantidos em sistemas diferentes. Atualizar a loja dependia de trabalho manual, com risco de vender produto sem estoque.',
    solution:
      'Fluxos no Power Automate leem o estoque do Dynamics 365 Business Central por APIs REST e OData, mapeiam os produtos por SKU e EAN no SharePoint e atualizam o PrestaShop, com validações e logs de execução.',
    role: 'Analista de Sistemas: análise, desenho da integração, desenvolvimento dos fluxos e implantação.',
    tech: ['Dynamics 365 Business Central', 'Power Automate', 'SharePoint', 'PrestaShop', 'APIs REST', 'OData', 'JSON'],
    features: {
      implemented: [
        'Sincronização automática de estoque entre Business Central e PrestaShop.',
        'Mapeamento de produtos por SKU e EAN.',
        'Validações, tratamento de erros e logs de execução.',
      ],
      experimental: ['Integrações de clientes, produtos e preços (em desenvolvimento).'],
    },
    challenges: [
      'Conciliar identificadores diferentes entre ERP e loja: o mapeamento por SKU e EAN virou a chave da integração.',
      'Tornar cada execução rastreável, para que uma falha seja encontrada e corrigida sem refazer a sincronização inteira.',
    ],
    results: ['Sincronização de estoque implantada para uma base de aproximadamente 1.800 produtos.'],
    architecture: 'myfamily-integracao',
    screenshots: [],
    cover: myfamilyCover,
    links: {},
    note: 'Projeto corporativo: o diagrama é ilustrativo e não há dados internos, IDs ou configurações publicados.',
  },
  {
    slug: 'qualidade-dados-crm-myfamily',
    name: 'Qualidade de dados e CRM — MyFamily Brasil',
    tagline: 'Migração, normalização e rastreabilidade',
    summary:
      'Modernização de um CRM com mais de 7 mil registros, migrando a operação de planilhas Excel para o SharePoint com limpeza, validação e classificação de leads.',
    categories: ['integracao'],
    status: 'interno',
    featured: true,
    confidential: true,
    context:
      'Projeto corporativo na MyFamily Brasil. A base comercial era mantida em uma planilha compartilhada, sem padronização.',
    problem:
      'Registros duplicados, campos em formatos diferentes e nenhum histórico de alterações: era difícil confiar nos dados e saber quem mexeu em quê.',
    solution:
      'Migração do CRM para SharePoint Lists com fluxos do Power Automate que limpam, normalizam, validam e classificam os leads, além de logs e indicadores de qualidade.',
    role: 'Analista de Sistemas: estruturação da migração, regras de qualidade e automações.',
    tech: ['Power Automate', 'SharePoint Lists', 'Excel', 'Microsoft 365'],
    features: {
      implemented: [
        'Migração da operação compartilhada do Excel para o SharePoint.',
        'Fluxos de limpeza, normalização e validação dos registros.',
        'Identificação de duplicidades e classificação de leads.',
        'Logs, indicadores de qualidade e histórico de movimentações.',
      ],
    },
    challenges: [
      'Definir regras de normalização que funcionassem para dados digitados de formas muito diferentes ao longo do tempo.',
      'Migrar sem interromper a operação comercial que usava a planilha todos os dias.',
    ],
    results: ['Migração e saneamento de uma base com mais de 7 mil registros de CRM.'],
    architecture: 'myfamily-crm',
    screenshots: [],
    cover: crmCover,
    links: {},
    note: 'Projeto corporativo: o diagrama é ilustrativo e nenhum dado de cliente é publicado.',
  },
  {
    slug: 'ia-atendimento-myfamily',
    name: 'IA aplicada ao atendimento — MyFamily Brasil',
    tagline: 'Triagem, agentes especializados e CRM',
    summary:
      'Fluxos de atendimento com inteligência artificial: triagem, classificação B2B e B2C, agentes especializados, integração com CRM e transferência para atendimento humano.',
    categories: ['ia', 'integracao'],
    status: 'continuo',
    featured: true,
    confidential: true,
    context:
      'Projeto corporativo na MyFamily Brasil. O atendimento recebe clientes finais e empresas, com necessidades e regras comerciais diferentes.',
    problem:
      'As conversas precisavam ser triadas, classificadas e encaminhadas à pessoa certa sem atraso, mantendo o histórico no CRM.',
    solution:
      'Um agente de triagem classifica o contato (B2B ou B2C) e encaminha para agentes especializados, que seguem as regras de negócio, registram e distribuem os atendimentos no CRM e transferem para uma pessoa quando necessário.',
    role: 'Desenho dos fluxos, das regras de negócio e das integrações com o CRM.',
    tech: ['Agentes de IA', 'Integrações com modelos de IA', 'CRM', 'APIs REST', 'Webhooks'],
    features: {
      implemented: [
        'Triagem e classificação de contatos B2B e B2C.',
        'Agentes especializados, incluindo pré-vendas.',
        'Regras de negócio aplicadas às respostas.',
        'Integração com CRM e distribuição de atendimentos.',
        'Transferência para atendimento humano.',
        'Recuperação de leads.',
      ],
    },
    challenges: [
      'Dar a cada agente uma responsabilidade clara, para que as respostas sigam regras de negócio e não improvisem.',
      'Saber a hora de passar a conversa para uma pessoa, sem deixar o cliente sem resposta.',
    ],
    results: [],
    architecture: 'ia-atendimento',
    screenshots: [],
    cover: iaAtendimentoCover,
    links: {},
    note: 'Projeto corporativo: prompts, fluxos internos e dados de clientes não são publicados; o diagrama é ilustrativo.',
  },
  {
    slug: 'agentes-ia',
    name: 'Agentes de Inteligência Artificial',
    tagline: 'Automação de atendimento e fluxos comerciais',
    summary:
      'Arquitetura de agentes especializados para atendimento, classificação, integração com CRM e organização de fluxos comerciais nos produtos da LeadForge.',
    categories: ['ia'],
    status: 'continuo',
    featured: true,
    context: 'Frente de trabalho transversal: os mesmos princípios de agentes e automações são aplicados nos produtos próprios e em projetos de clientes.',
    problem: 'Atendimentos chegam por vários canais e precisam ser triados, respondidos e encaminhados com contexto, sem depender de uma pessoa para cada etapa.',
    solution:
      'Agentes com uma responsabilidade cada, acionados por automações e com acesso controlado a ferramentas (CRM, APIs e servidores MCP), sempre com regras de negócio explícitas.',
    role: 'Desenho dos fluxos, arquitetura dos agentes e integração.',
    tech: ['Agentes de IA', 'Model Context Protocol', 'Webhooks', 'n8n', 'Node.js', 'TypeScript'],
    features: {
      implemented: [
        'Arquitetura de agentes especializados.',
        'Classificação de contatos e distribuição de atendimentos.',
        'Integração com CRM e regras de negócio.',
        'Automações acionadas por webhooks.',
      ],
      experimental: ['Agentes no atendimento via WhatsApp do LeadForge OS.'],
    },
    challenges: ['Limitar o que cada agente pode fazer: ferramentas com permissões definidas e credenciais fora do agente.'],
    results: [],
    architecture: 'agentes',
    screenshots: [],
    cover: agentesCover,
    links: {},
  },
  {
    slug: 'mcp-dashboard',
    name: 'MCP Dashboard',
    tagline: 'Infraestrutura de servidores MCP',
    summary: 'Infraestrutura centralizada de servidores MCP para integração segura entre agentes de IA, APIs e serviços externos.',
    categories: ['ia', 'devops'],
    status: 'desenvolvimento',
    context: 'Ferramenta interna para padronizar como agentes de IA acessam APIs e serviços.',
    problem: 'Cada agente precisava de acessos próprios a APIs e serviços, espalhando credenciais e configurações difíceis de controlar.',
    solution:
      'Um ponto central para os servidores MCP (Model Context Protocol), em containers, com credenciais gerenciadas em um só lugar e integração padronizada entre agentes, APIs e serviços.',
    role: 'Arquitetura e desenvolvimento.',
    tech: ['TypeScript', 'Node.js', 'Model Context Protocol', 'Docker', 'Python'],
    features: {
      implemented: [
        'Servidores MCP como camada de integração entre agentes e serviços.',
        'Gerenciamento centralizado de credenciais.',
        'Execução em containers Docker.',
      ],
    },
    challenges: ['Manter segredos fora dos agentes sem perder a praticidade de adicionar novas integrações.'],
    results: [],
    architecture: 'mcp',
    screenshots: [],
    cover: mcpCover,
    links: {},
    note: 'Repositório privado.',
  },
  {
    slug: 'karine-paulino-advocacia',
    name: 'Karine Paulino Advocacia',
    tagline: 'Website institucional jurídico',
    summary:
      'Site institucional da advogada Karine Paulino, em Caxias do Sul: áreas de atuação, blog, canais de atendimento, calculadora trabalhista e SEO regional.',
    categories: ['web', 'fullstack'],
    status: 'producao',
    context:
      'Website desenvolvido para a advogada Karine Paulino. A primeira versão foi publicada em WordPress; a versão atual foi reconstruída em Next.js, com painel administrativo próprio para o conteúdo.',
    problem: 'O escritório precisava ser encontrado nas buscas da região e facilitar o primeiro contato de quem procura ajuda jurídica.',
    solution:
      'Um site rápido e responsivo, com páginas de serviços por área do Direito, blog, SEO técnico e regional, canais de atendimento e uma calculadora trabalhista interativa.',
    role: 'Desenvolvimento do website: estrutura de páginas, interface, SEO, publicação e manutenção.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Cloudflare'],
    features: {
      implemented: [
        'Páginas de serviços por área de atuação.',
        'Calculadora trabalhista interativa.',
        'Blog com painel administrativo para o conteúdo.',
        'SEO técnico e regional, com dados estruturados.',
        'Canais de atendimento e agendamento.',
        'Publicação em container Docker com CI/CD.',
      ],
    },
    challenges: [
      'Migrar de WordPress para Next.js sem perder a presença nas buscas.',
      'Carregar a calculadora sob demanda para não pesar a página inicial.',
    ],
    results: [],
    architecture: 'website',
    screenshots: [
      { src: karineSite, alt: 'Página inicial do site da advogada Karine Paulino no computador', device: 'desktop', url: 'https://www.karinepaulinoadvocacia.com.br/' },
      { src: karineMobile, alt: 'Página inicial do site da advogada Karine Paulino no celular', device: 'mobile' },
    ],
    cover: karineSite,
    coverAlt: 'Página inicial do site da advogada Karine Paulino',
    links: { demo: { label: 'Visitar o site', url: 'https://www.karinepaulinoadvocacia.com.br/' } },
  },
  {
    slug: 'zairiany-tavares-advocacia',
    name: 'Zairiany Tavares Advocacia',
    tagline: 'Landing page jurídica',
    summary:
      'Landing page da advogada Zairiany Tavares, com foco em Direito de Família em Caxias do Sul: identidade visual própria, SEO técnico e agendamento pelo WhatsApp.',
    categories: ['web'],
    status: 'producao',
    context: 'Landing page estática desenvolvida para a advogada Zairiany Tavares, com atendimento online e presencial mediante agendamento.',
    problem: 'A advogada precisava de uma presença digital profissional, leve e fácil de manter, que levasse o visitante direto ao agendamento.',
    solution:
      'Uma landing page em Astro, estática e otimizada, com identidade visual própria, dados profissionais centralizados, SEO técnico e botões de WhatsApp com mensagem pronta.',
    role: 'Desenvolvimento do website: interface, SEO, acessibilidade e publicação.',
    tech: ['Astro', 'TypeScript', 'CSS', 'Docker', 'Nginx'],
    features: {
      implemented: [
        'Landing page estática com imagens otimizadas (AVIF e WebP).',
        'Identidade visual com variáveis de design.',
        'Layout responsivo.',
        'SEO técnico: canonical, sitemap, Open Graph e dados estruturados.',
        'Agendamento pelo WhatsApp com mensagem pronta.',
        'Publicação com Docker e Nginx atrás de proxy reverso.',
      ],
    },
    challenges: ['Nunca publicar endereço ou dado provisório: sem domínio definido, o build sai sem indexação.'],
    results: [],
    architecture: 'website',
    screenshots: [
      { src: zairianySite, alt: 'Página inicial do site da advogada Zairiany Tavares no computador', device: 'desktop', url: 'https://www.zairianytavares.adv.br/' },
      { src: zairianyMobile, alt: 'Página inicial do site da advogada Zairiany Tavares no celular', device: 'mobile' },
    ],
    cover: zairianySite,
    coverAlt: 'Página inicial do site da advogada Zairiany Tavares',
    links: { demo: { label: 'Visitar o site', url: 'https://www.zairianytavares.adv.br/' } },
  },
  {
    slug: 'sistema-financeiro',
    name: 'Sistema Financeiro',
    tagline: 'Organização financeira full stack',
    summary: 'Sistema para organização financeira: registro de movimentações, indicadores e visualização das informações em painéis.',
    categories: ['fullstack'],
    status: 'desenvolvimento',
    context: 'Projeto pessoal de estudo e uso próprio, com backend em Python e interface em Next.js.',
    problem: 'Controlar receitas, despesas e indicadores em planilhas torna difícil enxergar a situação financeira com clareza.',
    solution: 'Uma aplicação full stack com backend em Django e interface em Next.js para registrar movimentações e visualizar indicadores.',
    role: 'Desenvolvimento full stack.',
    tech: ['Python', 'Django', 'Next.js', 'TypeScript'],
    features: {
      implemented: ['Backend em Python com Django.', 'Interface em Next.js e TypeScript.', 'Registro de movimentações e indicadores.', 'Visualização em painéis.'],
    },
    challenges: ['Separar claramente API e interface em tecnologias diferentes (Django e Next.js).'],
    results: [],
    screenshots: [],
    cover: financeiroCover,
    links: {},
    note: 'Repositório privado.',
  },
  {
    slug: 'ultratech-sistemas',
    name: 'Ultratech Sistemas',
    tagline: 'Website de engenharia elétrica e energia solar',
    summary:
      'Site institucional e comercial da Ultratech Sistemas, empresa de projetos de engenharia elétrica e energia solar: serviços, planos, orçamento e contato.',
    categories: ['web'],
    status: 'producao',
    context: 'Website desenvolvido para a Ultratech Sistemas, voltado a integradores e empresas do setor de energia.',
    problem: 'A empresa precisava apresentar os serviços técnicos e converter visitantes em pedidos de orçamento e assinaturas de planos.',
    solution:
      'Um site em Next.js com páginas de serviços, planos de projetos, formulários de orçamento e WhatsApp, SEO técnico e páginas de privacidade e cookies (LGPD).',
    role: 'Desenvolvimento do website: interface, formulários, SEO e publicação.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    features: {
      implemented: [
        'Páginas de serviços de engenharia elétrica e energia solar.',
        'Página de planos e fluxo de contratação.',
        'Formulários de orçamento e solicitação de projeto.',
        'SEO técnico e páginas de privacidade e cookies (LGPD).',
        'Layout responsivo.',
      ],
    },
    challenges: ['Equilibrar conteúdo técnico para engenheiros com um caminho curto até o pedido de orçamento.'],
    results: [],
    architecture: 'website',
    screenshots: [
      { src: ultratechSite, alt: 'Página inicial do site da Ultratech Sistemas no computador', device: 'desktop', url: 'https://www.ultratechsistemas.com.br/' },
      { src: ultratechMobile, alt: 'Página inicial do site da Ultratech Sistemas no celular', device: 'mobile' },
    ],
    cover: ultratechSite,
    coverAlt: 'Página inicial do site da Ultratech Sistemas',
    links: { demo: { label: 'Visitar o site', url: 'https://www.ultratechsistemas.com.br/' } },
  },
  {
    slug: 'infraestrutura-devops',
    name: 'Infraestrutura e DevOps',
    tagline: 'Servidores, containers e deploy',
    summary: 'Containers, servidores Linux, proxy reverso, DNS, certificados e pipelines de deploy para publicar os projetos.',
    categories: ['devops'],
    status: 'continuo',
    context: 'Base de infraestrutura que publica os produtos e sites dos projetos acima.',
    problem: 'Aplicações precisam de ambientes reproduzíveis e de um caminho seguro e repetível do código até a produção.',
    solution: 'Ambientes em containers, servidores Linux com proxy reverso e certificados, DNS gerenciado e pipelines de integração contínua.',
    role: 'Configuração, manutenção e automação de ambientes.',
    tech: ['Linux', 'Ubuntu', 'Docker', 'Docker Compose', 'Nginx', 'Cloudflare', 'GitHub Actions', 'Vercel'],
    features: {
      implemented: [
        'Docker e Docker Compose para ambientes reproduzíveis.',
        'Servidores Linux (Ubuntu) em VPS.',
        'Nginx como proxy reverso, com certificados TLS.',
        'DNS e proteção com Cloudflare.',
        'CI/CD com GitHub Actions.',
      ],
    },
    challenges: ['Publicar vários projetos no mesmo servidor sem que um afete o outro.'],
    results: [],
    architecture: 'infra',
    screenshots: [],
    cover: infraCover,
    links: {},
    note: 'Endereços, credenciais e configurações privadas não são divulgados.',
  },
];

/** Projetos no idioma pedido: textos de `projects.en.ts` sobre os dados em português (imagens, links e tecnologias são os mesmos). */
export function getProjects(lang: Lang): Project[] {
  if (lang === 'pt-BR') return projects;
  return projects.map((p) => {
    const text = projectsEn[p.slug];
    if (!text) throw new Error(`Projeto sem tradução para o inglês: ${p.slug}`);
    const { screenshotAlts, links, ...rest } = text;
    return {
      ...p,
      ...rest,
      tech: p.tech.map((name) => term(name, lang)),
      screenshots: p.screenshots.map((shot, i) => ({ ...shot, alt: screenshotAlts?.[i] ?? shot.alt })),
      links: {
        ...(p.links.demo ? { demo: { ...p.links.demo, label: links?.demo ?? p.links.demo.label } } : {}),
        ...(p.links.repo ? { repo: { ...p.links.repo, label: links?.repo ?? p.links.repo.label } } : {}),
      },
    };
  });
}

export function getProject(slug: string, lang: Lang = 'pt-BR'): Project | undefined {
  return getProjects(lang).find((p) => p.slug === slug);
}

/** Categorias que realmente aparecem em algum projeto, na ordem dos filtros. */
export const usedCategories = (Object.keys(categoryLabels) as ProjectCategory[]).filter((c) =>
  projects.some((p) => p.categories.includes(c)),
);
