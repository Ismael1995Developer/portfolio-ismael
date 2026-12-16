import type { ProjectText } from './types.ts';

/**
 * Textos dos projetos em inglês, por slug. Mesmas regras de `projects.ts`: só funcionalidades confirmadas,
 * resultados autorizados e nada de dados internos nos projetos corporativos.
 * Imagens, tecnologias, links e categorias vêm do projeto em português.
 */
export const projectsEn: Record<string, ProjectText> = {
  legispro: {
    name: 'LegisPro',
    tagline: 'Legal practice management SaaS for lawyers and law firms',
    summary:
      'Multi-tenant SaaS platform for law firms: cases, deadlines, calendar, clients, finance and documents, with permissions per organization.',
    context:
      'A LeadForge Digital product built for legal professionals who need to run the whole firm in one place, with each organization seeing only its own data.',
    problem:
      'Law firms track cases, deadlines and client meetings across spreadsheets and disconnected tools. That raises the risk of missed deadlines and makes the team’s work hard to see.',
    solution:
      'A single multi-tenant dashboard for cases, court publications, deadlines, calendar, clients, documents and finance. Every API route resolves the user’s organization and checks permissions before any query runs.',
    role: 'Product concept, architecture, data modeling and full stack development.',
    features: {
      implemented: [
        'Multi-tenant architecture: the organization context is resolved on the server and applied to business routes.',
        'Authentication and role-based access control (RBAC), with departments and units.',
        'Case management with monitoring of court publications and updates.',
        'Deadlines, hearings, calendar, reminders and tasks.',
        'Client management, client meetings and a firm CRM.',
        'Finance, settlements, legal fees, contracts and document generation.',
        'External integrations: official court gazette publications, Google Calendar and e-mail (SMTP).',
        'Plan offering on the product website and per-organization module access.',
        'Automated tests with Vitest and frontend quality checks.',
      ],
      planned: ['Recurring subscription billing with a payment gateway.', 'E-signature and advanced automation.'],
    },
    challenges: [
      'Guaranteeing data isolation between organizations without rewriting the system: tenant resolution became a single layer, rolled out route by route in waves.',
      'Modeling legal-domain rules (deadlines, publications, fees) so the firm’s team can use them without long training.',
      'Keeping the codebase testable as the product grows: hundreds of test files covering rules and routes.',
    ],
    results: [],
    coverAlt: 'LegisPro website home page',
    screenshotAlts: ['LegisPro website home page on desktop', 'LegisPro website home page on mobile'],
    links: { demo: 'Product website', repo: 'Repository' },
  },
  'leadforge-os': {
    name: 'LeadForge OS',
    tagline: 'CRM, WhatsApp customer service and sales automation',
    summary:
      'Sales management platform with CRM, pipelines, WhatsApp customer service, proposals, tasks and automation, backed by its own API and a messaging gateway.',
    context:
      'LeadForge Digital has two fronts: the company website (leadforgedigital.com.br, built with Astro) and LeadForge OS, the SaaS application where sales operations happen. This case study covers the application.',
    problem:
      'Small sales teams split their work between WhatsApp, spreadsheets and disconnected tools, losing conversation history and opportunities along the way.',
    solution:
      'An operations dashboard with CRM, WhatsApp conversation history, pipelines, proposals, contracts, billing, tasks and automation. Behind it run a NestJS API, a custom messaging gateway and dedicated workers.',
    role: 'Product concept, architecture and full stack development.',
    features: {
      implemented: [
        'CRM with customer records, prospecting and opportunity pipelines.',
        'Customer service inbox with WhatsApp conversation history inside the dashboard.',
        'Custom messaging gateway (Node.js, Fastify and Baileys) for the WhatsApp session.',
        'Proposals, contracts and billing, with payment webhooks.',
        'Task, planning and ticket management.',
        'Automation and AI features tied to business rules.',
        'NestJS API with a deny-by-default policy, API keys for integrations and rate limiting.',
        'Prospecting worker in Python and company website in Astro.',
        'End-to-end tests with Playwright and unit tests with Vitest.',
      ],
      experimental: ['AI agents in WhatsApp customer service.'],
    },
    challenges: [
      'Separating WhatsApp transport (gateway) from business rules (API), so a dropped session does not take the dashboard down.',
      'Migrating routes from Next.js to NestJS one domain at a time, keeping the same session and error format.',
      'Validating integrations against disposable test databases, never touching real data.',
    ],
    results: [],
    coverAlt: 'LeadForge Digital website home page',
    screenshotAlts: ['LeadForge Digital website home page on desktop', 'LeadForge Digital website home page on mobile'],
    links: { demo: 'LeadForge Digital', repo: 'Repository' },
  },
  'integracoes-myfamily': {
    name: 'Systems and inventory integration — MyFamily Brasil',
    tagline: 'Business Central, SharePoint and PrestaShop',
    summary:
      'Integration architecture between ERP, SharePoint and e-commerce to automate data for B2B and B2C channels, starting with inventory sync.',
    context:
      'Enterprise project at MyFamily Brasil, as Systems Analyst. SharePoint acts as an intermediate processing layer between the ERP and the online store.',
    problem:
      'Inventory, products and prices lived in different systems. Updating the store relied on manual work, with the risk of selling out-of-stock items.',
    solution:
      'Power Automate flows read inventory from Dynamics 365 Business Central through REST and OData APIs, map products by SKU and EAN in SharePoint and update PrestaShop, with validation and execution logs.',
    role: 'Systems Analyst: analysis, integration design, flow development and rollout.',
    features: {
      implemented: [
        'Automatic inventory sync between Business Central and PrestaShop.',
        'Product mapping by SKU and EAN.',
        'Validation, error handling and execution logs.',
      ],
      experimental: ['Customer, product and price integrations (in development).'],
    },
    challenges: [
      'Reconciling different identifiers between the ERP and the store: SKU and EAN mapping became the key of the integration.',
      'Making every run traceable, so a failure can be found and fixed without re-running the whole sync.',
    ],
    results: ['Inventory sync in place for a catalog of roughly 1,800 products.'],
    note: 'Enterprise project: the diagram is illustrative and no internal data, IDs or settings are published.',
  },
  'qualidade-dados-crm-myfamily': {
    name: 'Data quality and CRM — MyFamily Brasil',
    tagline: 'Migration, normalization and traceability',
    summary:
      'Modernization of a CRM with more than 7,000 records, moving the operation from Excel spreadsheets to SharePoint with lead cleanup, validation and classification.',
    context: 'Enterprise project at MyFamily Brasil. The sales database lived in a shared spreadsheet with no standards.',
    problem:
      'Duplicate records, fields in different formats and no change history: it was hard to trust the data or know who changed what.',
    solution:
      'CRM migration to SharePoint Lists with Power Automate flows that clean, normalize, validate and classify leads, plus logs and data quality indicators.',
    role: 'Systems Analyst: migration structure, quality rules and automation.',
    features: {
      implemented: [
        'Migration of the shared operation from Excel to SharePoint.',
        'Record cleanup, normalization and validation flows.',
        'Duplicate detection and lead classification.',
        'Logs, data quality indicators and change history.',
      ],
    },
    challenges: [
      'Defining normalization rules that work for data typed in very different ways over the years.',
      'Migrating without interrupting the sales team that used the spreadsheet every day.',
    ],
    results: ['Migration and cleanup of a CRM database with more than 7,000 records.'],
    note: 'Enterprise project: the diagram is illustrative and no customer data is published.',
  },
  'ia-atendimento-myfamily': {
    name: 'AI in customer service — MyFamily Brasil',
    tagline: 'Triage, specialized agents and CRM',
    summary:
      'AI-assisted customer service flows: triage, B2B and B2C classification, specialized agents, CRM integration and handoff to a human agent.',
    context: 'Enterprise project at MyFamily Brasil. Customer service handles both consumers and businesses, with different needs and sales rules.',
    problem: 'Conversations had to be triaged, classified and routed to the right person without delay, keeping the history in the CRM.',
    solution:
      'A triage agent classifies the contact (B2B or B2C) and routes it to specialized agents, which follow business rules, log and assign conversations in the CRM and hand off to a person when needed.',
    role: 'Design of the flows, business rules and CRM integrations.',
    features: {
      implemented: [
        'Triage and classification of B2B and B2C contacts.',
        'Specialized agents, including pre-sales.',
        'Business rules applied to responses.',
        'CRM integration and conversation assignment.',
        'Handoff to human agents.',
        'Lead recovery.',
      ],
    },
    challenges: [
      'Giving each agent a clear responsibility, so responses follow business rules instead of improvising.',
      'Knowing when to hand the conversation to a person without leaving the customer waiting.',
    ],
    results: [],
    note: 'Enterprise project: prompts, internal flows and customer data are not published; the diagram is illustrative.',
  },
  'agentes-ia': {
    name: 'AI agents',
    tagline: 'Customer service and sales workflow automation',
    summary:
      'Architecture of specialized agents for customer service, classification, CRM integration and sales workflows across LeadForge products.',
    context: 'A cross-cutting line of work: the same agent and automation principles are applied to my own products and to client projects.',
    problem: 'Requests arrive through several channels and must be triaged, answered and routed with context, without a person handling every step.',
    solution:
      'Agents with one responsibility each, triggered by automation and with controlled access to tools (CRM, APIs and MCP servers), always with explicit business rules.',
    role: 'Workflow design, agent architecture and integration.',
    features: {
      implemented: [
        'Specialized agent architecture.',
        'Contact classification and conversation assignment.',
        'CRM integration and business rules.',
        'Webhook-triggered automation.',
      ],
      experimental: ['Agents in LeadForge OS WhatsApp customer service.'],
    },
    challenges: ['Limiting what each agent can do: tools with defined permissions and credentials kept outside the agent.'],
    results: [],
  },
  'mcp-dashboard': {
    name: 'MCP Dashboard',
    tagline: 'MCP server infrastructure',
    summary: 'Centralized MCP server infrastructure for secure integration between AI agents, APIs and external services.',
    context: 'Internal tool to standardize how AI agents access APIs and services.',
    problem: 'Each agent needed its own access to APIs and services, scattering credentials and settings that were hard to control.',
    solution:
      'A central place for MCP (Model Context Protocol) servers, running in containers, with credentials managed in one place and a standard integration between agents, APIs and services.',
    role: 'Architecture and development.',
    features: {
      implemented: ['MCP servers as the integration layer between agents and services.', 'Centralized credential management.', 'Runs in Docker containers.'],
    },
    challenges: ['Keeping secrets out of the agents without losing the convenience of adding new integrations.'],
    results: [],
    note: 'Private repository.',
  },
  'karine-paulino-advocacia': {
    name: 'Karine Paulino Advocacia',
    tagline: 'Law firm website',
    summary:
      'Website for attorney Karine Paulino in Caxias do Sul: practice areas, blog, contact channels, an employment-law calculator and local SEO.',
    context:
      'Website built for attorney Karine Paulino. The first version was published on WordPress; the current one was rebuilt in Next.js with its own content admin panel.',
    problem: 'The firm needed to be found in local searches and to make first contact easy for people looking for legal help.',
    solution:
      'A fast, responsive site with service pages per practice area, a blog, technical and local SEO, contact channels and an interactive employment-law calculator.',
    role: 'Website development: page structure, interface, SEO, deployment and maintenance.',
    features: {
      implemented: [
        'Service pages per practice area.',
        'Interactive employment-law calculator.',
        'Blog with an admin panel for content.',
        'Technical and local SEO with structured data.',
        'Contact and scheduling channels.',
        'Deployment in a Docker container with CI/CD.',
      ],
    },
    challenges: ['Migrating from WordPress to Next.js without losing search visibility.', 'Loading the calculator on demand so it does not weigh down the home page.'],
    results: [],
    coverAlt: 'Home page of attorney Karine Paulino’s website',
    screenshotAlts: ['Home page of attorney Karine Paulino’s website on desktop', 'Home page of attorney Karine Paulino’s website on mobile'],
    links: { demo: 'Visit the website' },
  },
  'zairiany-tavares-advocacia': {
    name: 'Zairiany Tavares Advocacia',
    tagline: 'Law firm landing page',
    summary:
      'Landing page for attorney Zairiany Tavares, focused on family law in Caxias do Sul: custom visual identity, technical SEO and WhatsApp scheduling.',
    context: 'Static landing page built for attorney Zairiany Tavares, who offers online and in-person consultations by appointment.',
    problem: 'The attorney needed a professional, lightweight and easy-to-maintain web presence that takes visitors straight to scheduling.',
    solution:
      'A static, optimized Astro landing page with its own visual identity, centralized professional data, technical SEO and WhatsApp buttons with a ready-made message.',
    role: 'Website development: interface, SEO, accessibility and deployment.',
    features: {
      implemented: [
        'Static landing page with optimized images (AVIF and WebP).',
        'Visual identity built on design tokens.',
        'Responsive layout.',
        'Technical SEO: canonical, sitemap, Open Graph and structured data.',
        'WhatsApp scheduling with a ready-made message.',
        'Deployment with Docker and Nginx behind a reverse proxy.',
      ],
    },
    challenges: ['Never publishing a temporary address or placeholder data: without a defined domain, the build ships as noindex.'],
    results: [],
    coverAlt: 'Home page of attorney Zairiany Tavares’s website',
    screenshotAlts: ['Home page of attorney Zairiany Tavares’s website on desktop', 'Home page of attorney Zairiany Tavares’s website on mobile'],
    links: { demo: 'Visit the website' },
  },
  'sistema-financeiro': {
    name: 'Personal finance system',
    tagline: 'Full stack financial organization',
    summary: 'Personal finance application: transaction records, indicators and dashboards.',
    context: 'Personal project for study and own use, with a Python backend and a Next.js interface.',
    problem: 'Tracking income, expenses and indicators in spreadsheets makes it hard to see the financial picture clearly.',
    solution: 'A full stack application with a Django backend and a Next.js interface to record transactions and view indicators.',
    role: 'Full stack development.',
    features: {
      implemented: ['Python backend with Django.', 'Next.js and TypeScript interface.', 'Transaction records and indicators.', 'Dashboard views.'],
    },
    challenges: ['Clearly separating API and interface across different technologies (Django and Next.js).'],
    results: [],
    note: 'Private repository.',
  },
  'ultratech-sistemas': {
    name: 'Ultratech Sistemas',
    tagline: 'Electrical engineering and solar energy website',
    summary:
      'Corporate and sales website for Ultratech Sistemas, an electrical engineering and solar energy design company: services, plans, quotes and contact.',
    context: 'Website built for Ultratech Sistemas, aimed at solar integrators and energy companies.',
    problem: 'The company needed to present its technical services and turn visitors into quote requests and plan subscriptions.',
    solution:
      'A Next.js site with service pages, project plans, quote forms and WhatsApp, technical SEO, and privacy and cookie pages (LGPD, Brazil’s data protection law).',
    role: 'Website development: interface, forms, SEO and deployment.',
    features: {
      implemented: [
        'Electrical engineering and solar energy service pages.',
        'Plans page and sign-up flow.',
        'Quote and project request forms.',
        'Technical SEO and privacy and cookie pages (LGPD).',
        'Responsive layout.',
      ],
    },
    challenges: ['Balancing technical content for engineers with a short path to the quote request.'],
    results: [],
    coverAlt: 'Ultratech Sistemas website home page',
    screenshotAlts: ['Ultratech Sistemas website home page on desktop', 'Ultratech Sistemas website home page on mobile'],
    links: { demo: 'Visit the website' },
  },
  'infraestrutura-devops': {
    name: 'Infrastructure and DevOps',
    tagline: 'Servers, containers and deployment',
    summary: 'Containers, Linux servers, reverse proxy, DNS, certificates and deployment pipelines that run the projects.',
    context: 'The infrastructure foundation that publishes the products and websites above.',
    problem: 'Applications need reproducible environments and a safe, repeatable path from code to production.',
    solution: 'Containerized environments, Linux servers with a reverse proxy and certificates, managed DNS and continuous integration pipelines.',
    role: 'Environment setup, maintenance and automation.',
    features: {
      implemented: [
        'Docker and Docker Compose for reproducible environments.',
        'Linux (Ubuntu) servers on a VPS.',
        'Nginx as a reverse proxy with TLS certificates.',
        'DNS and protection with Cloudflare.',
        'CI/CD with GitHub Actions.',
      ],
    },
    challenges: ['Running several projects on the same server without one affecting another.'],
    results: [],
    note: 'Addresses, credentials and private settings are not disclosed.',
  },
};
