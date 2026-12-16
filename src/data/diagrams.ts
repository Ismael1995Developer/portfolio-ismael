import type { Diagram, DiagramId } from './types.ts';
import type { Lang } from '../i18n/langs.ts';

/**
 * Diagramas de arquitetura simplificados (renderizados em SVG por ArchitectureDiagram.astro).
 * LegisPro, LeadForge e infraestrutura refletem os repositórios; os corporativos (MyFamily) são
 * genéricos e marcados como ilustrativos: sem nomes internos, IDs, prompts ou fluxos sensíveis.
 */
export const diagrams: Record<DiagramId, Diagram> = {
  legispro: {
    title: 'Arquitetura do LegisPro',
    columns: [
      { title: 'Interface', nodes: [{ id: 'painel', label: 'Painel do escritório', detail: 'React · Server Components' }, { id: 'site', label: 'Site do produto', detail: 'Planos e cadastro' }] },
      { title: 'Aplicação', nodes: [{ id: 'next', label: 'Next.js App Router', detail: 'Route Handlers (API)' }, { id: 'auth', label: 'Autenticação', detail: 'Sessão e permissões (RBAC)' }] },
      { title: 'Domínio', nodes: [{ id: 'tenant', label: 'Contexto do tenant', detail: 'Isolamento por organização' }, { id: 'regras', label: 'Regras de negócio', detail: 'Validação com Zod' }] },
      { title: 'Dados e integrações', nodes: [{ id: 'db', label: 'PostgreSQL', detail: 'Prisma ORM' }, { id: 'ext', label: 'Integrações', detail: 'Publicações, agenda, e-mail' }] },
    ],
    edges: [
      { from: 'painel', to: 'next', label: 'Páginas e chamadas à API' },
      { from: 'site', to: 'next', label: 'Oferta de planos lida no servidor' },
      { from: 'next', to: 'auth', label: 'Cada rota exige sessão e permissão' },
      { from: 'auth', to: 'tenant', label: 'Resolve a organização do usuário' },
      { from: 'tenant', to: 'regras', label: 'Toda consulta é limitada à organização' },
      { from: 'regras', to: 'db', label: 'Persistência com Prisma' },
      { from: 'regras', to: 'ext', label: 'Diário de Justiça, Google Agenda, SMTP' },
    ],
  },
  leadforge: {
    title: 'Arquitetura do LeadForge OS',
    columns: [
      { title: 'Canais', nodes: [{ id: 'painel', label: 'Painel de operações', detail: 'Next.js · React' }, { id: 'site', label: 'Site institucional', detail: 'Astro' }, { id: 'wa', label: 'WhatsApp', detail: 'Conversas com clientes' }] },
      { title: 'Serviços', nodes: [{ id: 'api', label: 'API', detail: 'NestJS · rotas Next.js' }, { id: 'gw', label: 'Gateway de mensagens', detail: 'Node · Fastify · Baileys' }, { id: 'worker', label: 'Worker de prospecção', detail: 'Python' }] },
      { title: 'Domínio', nodes: [{ id: 'crm', label: 'CRM e pipelines', detail: 'Clientes e oportunidades' }, { id: 'com', label: 'Comercial', detail: 'Propostas e cobranças' }, { id: 'auto', label: 'Automações e IA', detail: 'Tarefas e fluxos' }] },
      { title: 'Dados e externos', nodes: [{ id: 'db', label: 'PostgreSQL', detail: 'Prisma ORM' }, { id: 'hooks', label: 'Webhooks e APIs', detail: 'Pagamentos, n8n' }] },
    ],
    edges: [
      { from: 'painel', to: 'api', label: 'HTTP autenticado' },
      { from: 'site', to: 'api', label: 'Formulários e checkout' },
      { from: 'wa', to: 'gw', label: 'Sessão do WhatsApp' },
      { from: 'gw', to: 'api', label: 'Eventos de mensagem' },
      { from: 'worker', to: 'api', label: 'Leads prospectados' },
      { from: 'api', to: 'crm', label: 'Regras de negócio por domínio' },
      { from: 'api', to: 'com', label: 'Fluxo comercial' },
      { from: 'api', to: 'auto', label: 'Disparo de automações' },
      { from: 'crm', to: 'db', label: 'Persistência' },
      { from: 'auto', to: 'hooks', label: 'Integrações por webhook' },
    ],
  },
  'myfamily-integracao': {
    title: 'Integração de estoque (ilustrativo)',
    illustrative: true,
    columns: [
      { title: 'ERP', nodes: [{ id: 'bc', label: 'Business Central', detail: 'Dynamics 365 · estoque' }] },
      { title: 'Orquestração', nodes: [{ id: 'pa', label: 'Power Automate', detail: 'Fluxos agendados' }, { id: 'sp', label: 'SharePoint', detail: 'Mapeamento e logs' }] },
      { title: 'E-commerce', nodes: [{ id: 'ps', label: 'PrestaShop', detail: 'Canais B2B e B2C' }] },
    ],
    edges: [
      { from: 'bc', to: 'pa', label: 'Leitura de estoque via API REST e OData (JSON)' },
      { from: 'pa', to: 'sp', label: 'Mapeamento por SKU e EAN, validações e logs de execução' },
      { from: 'pa', to: 'ps', label: 'Atualização do estoque na loja' },
    ],
  },
  'myfamily-crm': {
    title: 'Migração e qualidade de dados do CRM (ilustrativo)',
    illustrative: true,
    columns: [
      { title: 'Origem', nodes: [{ id: 'xls', label: 'CRM em planilhas', detail: 'Excel compartilhado' }] },
      { title: 'Tratamento', nodes: [{ id: 'pa', label: 'Power Automate', detail: 'Limpeza e normalização' }, { id: 'rules', label: 'Regras de qualidade', detail: 'Duplicidades e classificação' }] },
      { title: 'Destino', nodes: [{ id: 'sp', label: 'SharePoint Lists', detail: 'CRM estruturado' }, { id: 'logs', label: 'Logs e indicadores', detail: 'Rastreabilidade' }] },
    ],
    edges: [
      { from: 'xls', to: 'pa', label: 'Migração dos registros' },
      { from: 'pa', to: 'rules', label: 'Validação, normalização e identificação de duplicidades' },
      { from: 'rules', to: 'sp', label: 'Leads classificados' },
      { from: 'pa', to: 'logs', label: 'Histórico de movimentações' },
    ],
  },
  'ia-atendimento': {
    title: 'Atendimento com IA (ilustrativo)',
    illustrative: true,
    columns: [
      { title: 'Entrada', nodes: [{ id: 'canal', label: 'Canais de atendimento', detail: 'Mensagens recebidas' }] },
      { title: 'Triagem', nodes: [{ id: 'triagem', label: 'Agente de triagem', detail: 'Classificação B2B / B2C' }] },
      { title: 'Especialistas', nodes: [{ id: 'agentes', label: 'Agentes especializados', detail: 'Pré-vendas e atendimento' }, { id: 'regras', label: 'Regras de negócio', detail: 'Políticas e limites' }] },
      { title: 'Saída', nodes: [{ id: 'crm', label: 'CRM', detail: 'Registro e distribuição' }, { id: 'humano', label: 'Atendimento humano', detail: 'Transferência' }] },
    ],
    edges: [
      { from: 'canal', to: 'triagem', label: 'Nova conversa' },
      { from: 'triagem', to: 'agentes', label: 'Encaminha conforme o perfil' },
      { from: 'agentes', to: 'regras', label: 'Consulta as regras antes de responder' },
      { from: 'agentes', to: 'crm', label: 'Registra o lead e distribui o atendimento' },
      { from: 'agentes', to: 'humano', label: 'Transfere quando a conversa exige uma pessoa' },
    ],
  },
  agentes: {
    title: 'Agentes de IA e automações',
    columns: [
      { title: 'Entrada', nodes: [{ id: 'msg', label: 'Mensagens e eventos', detail: 'WhatsApp, webhooks' }] },
      { title: 'Orquestração', nodes: [{ id: 'flow', label: 'Automações', detail: 'Regras e filas de trabalho' }] },
      { title: 'Agentes', nodes: [{ id: 'ag', label: 'Agentes especializados', detail: 'Uma responsabilidade cada' }] },
      { title: 'Ferramentas', nodes: [{ id: 'crm', label: 'CRM', detail: 'Contexto do cliente' }, { id: 'mcp', label: 'Ferramentas MCP', detail: 'APIs e serviços' }] },
    ],
    edges: [
      { from: 'msg', to: 'flow', label: 'Evento recebido' },
      { from: 'flow', to: 'ag', label: 'Aciona o agente responsável' },
      { from: 'ag', to: 'crm', label: 'Consulta e atualiza o histórico' },
      { from: 'ag', to: 'mcp', label: 'Usa ferramentas com permissões definidas' },
    ],
  },
  mcp: {
    title: 'Infraestrutura MCP',
    columns: [
      { title: 'Clientes', nodes: [{ id: 'agents', label: 'Agentes de IA', detail: 'Assistentes e automações' }] },
      { title: 'Camada MCP', nodes: [{ id: 'servers', label: 'Servidores MCP', detail: 'Containers Docker' }, { id: 'secrets', label: 'Credenciais', detail: 'Gestão centralizada' }] },
      { title: 'Serviços', nodes: [{ id: 'apis', label: 'APIs e serviços externos' }] },
    ],
    edges: [
      { from: 'agents', to: 'servers', label: 'Chamadas de ferramentas pelo protocolo MCP' },
      { from: 'servers', to: 'secrets', label: 'Segredos fora dos agentes' },
      { from: 'servers', to: 'apis', label: 'Integrações padronizadas' },
    ],
  },
  website: {
    title: 'Arquitetura de um website',
    columns: [
      { title: 'Visitante', nodes: [{ id: 'user', label: 'Navegador', detail: 'Desktop e mobile' }] },
      { title: 'Entrega', nodes: [{ id: 'edge', label: 'DNS e CDN', detail: 'HTTPS e cache' }] },
      { title: 'Site', nodes: [{ id: 'app', label: 'Páginas otimizadas', detail: 'SEO e dados estruturados' }] },
      { title: 'Atendimento', nodes: [{ id: 'wa', label: 'WhatsApp', detail: 'Mensagem pronta' }, { id: 'form', label: 'Formulários', detail: 'Contato e agendamento' }] },
    ],
    edges: [
      { from: 'user', to: 'edge', label: 'Acesso pelo domínio' },
      { from: 'edge', to: 'app', label: 'Páginas servidas com cache' },
      { from: 'app', to: 'wa', label: 'Botões de atendimento' },
      { from: 'app', to: 'form', label: 'Pedidos de contato' },
    ],
  },
  infra: {
    title: 'Infraestrutura e deploy',
    columns: [
      { title: 'Código', nodes: [{ id: 'gh', label: 'GitHub', detail: 'Repositórios' }, { id: 'ci', label: 'GitHub Actions', detail: 'Testes e build' }] },
      { title: 'Borda', nodes: [{ id: 'cf', label: 'Cloudflare', detail: 'DNS e proteção' }] },
      { title: 'Servidor', nodes: [{ id: 'nginx', label: 'Nginx', detail: 'Proxy reverso e TLS' }] },
      { title: 'Aplicações', nodes: [{ id: 'apps', label: 'Containers', detail: 'Docker Compose' }, { id: 'db', label: 'PostgreSQL', detail: 'Volumes persistentes' }] },
    ],
    edges: [
      { from: 'gh', to: 'ci', label: 'Push dispara testes e build' },
      { from: 'ci', to: 'apps', label: 'Deploy da nova versão' },
      { from: 'cf', to: 'nginx', label: 'Tráfego filtrado' },
      { from: 'nginx', to: 'apps', label: 'Encaminha para o container certo' },
      { from: 'apps', to: 'db', label: 'Dados persistentes' },
    ],
  },
};

/**
 * Textos dos diagramas em inglês. A estrutura (colunas, ids e ligações) é a mesma do português:
 * `columns` segue a ordem das colunas, `nodes` usa o id do nó e `edges` segue a ordem das ligações.
 */
const diagramsEn: Record<DiagramId, { title: string; columns: string[]; nodes: Record<string, [string, string?]>; edges: string[] }> = {
  legispro: {
    title: 'LegisPro architecture',
    columns: ['Interface', 'Application', 'Domain', 'Data and integrations'],
    nodes: {
      painel: ['Firm dashboard', 'React · Server Components'],
      site: ['Product website', 'Plans and sign-up'],
      next: ['Next.js App Router', 'Route Handlers (API)'],
      auth: ['Authentication', 'Session and permissions (RBAC)'],
      tenant: ['Tenant context', 'Isolation per organization'],
      regras: ['Business rules', 'Validation with Zod'],
      db: ['PostgreSQL', 'Prisma ORM'],
      ext: ['Integrations', 'Publications, calendar, e-mail'],
    },
    edges: [
      'Pages and API calls',
      'Plan offering read on the server',
      'Every route requires a session and permission',
      'Resolves the user’s organization',
      'Every query is scoped to the organization',
      'Persistence with Prisma',
      'Court gazette, Google Calendar, SMTP',
    ],
  },
  leadforge: {
    title: 'LeadForge OS architecture',
    columns: ['Channels', 'Services', 'Domain', 'Data and external'],
    nodes: {
      painel: ['Operations dashboard', 'Next.js · React'],
      site: ['Company website', 'Astro'],
      wa: ['WhatsApp', 'Customer conversations'],
      api: ['API', 'NestJS · Next.js routes'],
      gw: ['Messaging gateway', 'Node · Fastify · Baileys'],
      worker: ['Prospecting worker', 'Python'],
      crm: ['CRM and pipelines', 'Customers and opportunities'],
      com: ['Sales', 'Proposals and billing'],
      auto: ['Automation and AI', 'Tasks and workflows'],
      db: ['PostgreSQL', 'Prisma ORM'],
      hooks: ['Webhooks and APIs', 'Payments, n8n'],
    },
    edges: [
      'Authenticated HTTP',
      'Forms and checkout',
      'WhatsApp session',
      'Message events',
      'Prospected leads',
      'Business rules per domain',
      'Sales flow',
      'Triggers automation',
      'Persistence',
      'Webhook integrations',
    ],
  },
  'myfamily-integracao': {
    title: 'Inventory integration (illustrative)',
    columns: ['ERP', 'Orchestration', 'E-commerce'],
    nodes: {
      bc: ['Business Central', 'Dynamics 365 · inventory'],
      pa: ['Power Automate', 'Scheduled flows'],
      sp: ['SharePoint', 'Mapping and logs'],
      ps: ['PrestaShop', 'B2B and B2C channels'],
    },
    edges: ['Reads inventory via REST API and OData (JSON)', 'SKU and EAN mapping, validation and execution logs', 'Updates inventory in the store'],
  },
  'myfamily-crm': {
    title: 'CRM migration and data quality (illustrative)',
    columns: ['Source', 'Processing', 'Target'],
    nodes: {
      xls: ['CRM in spreadsheets', 'Shared Excel'],
      pa: ['Power Automate', 'Cleanup and normalization'],
      rules: ['Quality rules', 'Duplicates and classification'],
      sp: ['SharePoint Lists', 'Structured CRM'],
      logs: ['Logs and indicators', 'Traceability'],
    },
    edges: ['Record migration', 'Validation, normalization and duplicate detection', 'Classified leads', 'Change history'],
  },
  'ia-atendimento': {
    title: 'AI customer service (illustrative)',
    columns: ['Input', 'Triage', 'Specialists', 'Output'],
    nodes: {
      canal: ['Service channels', 'Incoming messages'],
      triagem: ['Triage agent', 'B2B / B2C classification'],
      agentes: ['Specialized agents', 'Pre-sales and support'],
      regras: ['Business rules', 'Policies and limits'],
      crm: ['CRM', 'Logging and assignment'],
      humano: ['Human agent', 'Handoff'],
    },
    edges: [
      'New conversation',
      'Routes by customer profile',
      'Checks the rules before replying',
      'Logs the lead and assigns the conversation',
      'Hands off when a person is needed',
    ],
  },
  agentes: {
    title: 'AI agents and automation',
    columns: ['Input', 'Orchestration', 'Agents', 'Tools'],
    nodes: {
      msg: ['Messages and events', 'WhatsApp, webhooks'],
      flow: ['Automation', 'Rules and work queues'],
      ag: ['Specialized agents', 'One responsibility each'],
      crm: ['CRM', 'Customer context'],
      mcp: ['MCP tools', 'APIs and services'],
    },
    edges: ['Event received', 'Triggers the responsible agent', 'Reads and updates history', 'Uses tools with defined permissions'],
  },
  mcp: {
    title: 'MCP infrastructure',
    columns: ['Clients', 'MCP layer', 'Services'],
    nodes: {
      agents: ['AI agents', 'Assistants and automation'],
      servers: ['MCP servers', 'Docker containers'],
      secrets: ['Credentials', 'Centralized management'],
      apis: ['External APIs and services'],
    },
    edges: ['Tool calls over the MCP protocol', 'Secrets kept outside the agents', 'Standardized integrations'],
  },
  website: {
    title: 'Website architecture',
    columns: ['Visitor', 'Delivery', 'Site', 'Contact'],
    nodes: {
      user: ['Browser', 'Desktop and mobile'],
      edge: ['DNS and CDN', 'HTTPS and caching'],
      app: ['Optimized pages', 'SEO and structured data'],
      wa: ['WhatsApp', 'Ready-made message'],
      form: ['Forms', 'Contact and scheduling'],
    },
    edges: ['Access through the domain', 'Pages served from cache', 'Contact buttons', 'Contact requests'],
  },
  infra: {
    title: 'Infrastructure and deployment',
    columns: ['Code', 'Edge', 'Server', 'Applications'],
    nodes: {
      gh: ['GitHub', 'Repositories'],
      ci: ['GitHub Actions', 'Tests and build'],
      cf: ['Cloudflare', 'DNS and protection'],
      nginx: ['Nginx', 'Reverse proxy and TLS'],
      apps: ['Containers', 'Docker Compose'],
      db: ['PostgreSQL', 'Persistent volumes'],
    },
    edges: ['Push triggers tests and build', 'Deploys the new version', 'Filtered traffic', 'Routes to the right container', 'Persistent data'],
  },
};

export function getDiagram(id: DiagramId, lang: Lang): Diagram {
  const base = diagrams[id];
  if (lang === 'pt-BR') return base;
  const text = diagramsEn[id];
  return {
    ...base,
    title: text.title,
    columns: base.columns.map((column, c) => ({
      title: text.columns[c] ?? column.title,
      nodes: column.nodes.map((node) => {
        const [label, detail] = text.nodes[node.id] ?? [node.label, node.detail];
        return { ...node, label, detail };
      }),
    })),
    edges: base.edges.map((edge, i) => ({ ...edge, label: text.edges[i] ?? edge.label })),
  };
}
