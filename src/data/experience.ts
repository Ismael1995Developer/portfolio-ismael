import type { Experience } from './types.ts';
import type { Lang } from '../i18n/langs.ts';

/** Linha do tempo profissional, da mais recente para a mais antiga. Datas em ISO (AAAA-MM). Fonte: currículo. */
export const experience: Experience[] = [
  {
    company: 'MyFamily Brasil',
    role: 'Analista de Sistemas',
    period: { start: '2025-10', end: null, label: 'out. 2025 — atual' },
    current: true,
    summary: 'Integração de sistemas corporativos, automação de processos, qualidade de dados e atendimento com inteligência artificial.',
    activities: [
      'Desenvolvo automações e soluções internas com Power Automate, Power Apps e SharePoint Lists para processos comerciais, manutenção, logística e controle de dados.',
      'Estruturei a migração e o saneamento de um CRM em Excel com mais de 7 mil registros: normalização, validações, classificação de leads, rastreabilidade e logs.',
      'Implementei a sincronização de estoque entre Dynamics 365 Business Central, SharePoint e PrestaShop, com APIs REST, OData, JSON e mapeamento por SKU e EAN para cerca de 1.800 produtos.',
      'Administro e otimizo PrestaShop e Bling ERP: padronização de catálogo, estoque, preços, pedidos e consistência de dados entre os canais.',
      'Implemento fluxos de atendimento com inteligência artificial integrados ao CRM.',
      'Monitoro websites B2B e B2C e sistemas corporativos: desempenho, disponibilidade, incidentes e oportunidades de melhoria.',
    ],
  },
  {
    company: 'Gocil Segurança Eletrônica',
    role: 'Técnico em Eletrônica',
    period: { start: '2020-12', end: '2025-04', label: 'dez. 2020 — abr. 2025' },
    summary: 'Sistemas eletrônicos integrados, redes e diagnóstico técnico em campo.',
    activities: [
      'Instalação, configuração e manutenção de sistemas eletrônicos integrados.',
      'Diagnóstico de problemas de rede, conectividade e comunicação TCP/IP.',
      'Atendimento técnico, análise de incidentes e documentação das intervenções.',
    ],
  },
  {
    company: 'Elevadores Atlas Schindler',
    role: 'Técnico em Atendimento Avançado Júnior',
    period: { start: '2016', end: '2020', label: '2016 — 2020' },
    summary: 'Diagnóstico de falhas em sistemas eletromecânicos de alta complexidade.',
    activities: [
      'Diagnóstico e resolução de falhas em sistemas eletromecânicos de alta complexidade.',
      'Reconfiguração de equipamentos e análise técnica em ambientes críticos.',
      'Elaboração de relatórios e atuação com equipes multidisciplinares para garantir a continuidade operacional.',
    ],
  },
];

/** Atuação independente (paralela à atuação corporativa). */
export const entrepreneurship = {
  company: 'LeadForge Digital',
  role: 'Atuação independente · produtos SaaS, sistemas e automações',
  url: 'https://leadforgedigital.com.br/',
  description:
    'Em paralelo à atuação corporativa, desenvolvo produtos próprios e soluções digitais: plataformas SaaS, automações com inteligência artificial, websites e a infraestrutura que os publica.',
  products: ['LegisPro', 'LeadForge OS', 'Agentes de IA', 'Websites'],
};

const experienceEn: Experience[] = [
  {
    ...experience[0],
    role: 'Systems Analyst',
    period: { ...experience[0].period, label: 'Oct 2025 — present' },
    summary: 'Enterprise systems integration, process automation, data quality and AI-assisted customer service.',
    activities: [
      'Build automations and internal solutions with Power Automate, Power Apps and SharePoint Lists for sales, maintenance, logistics and data control processes.',
      'Led the migration and cleanup of an Excel-based CRM with more than 7,000 records: normalization, validation, lead classification, traceability and logs.',
      'Implemented inventory sync between Dynamics 365 Business Central, SharePoint and PrestaShop using REST APIs, OData, JSON and SKU/EAN mapping for about 1,800 products.',
      'Administer and optimize PrestaShop and Bling ERP: catalog standardization, inventory, pricing, orders and data consistency across channels.',
      'Implement AI-assisted customer service flows integrated with the CRM.',
      'Monitor B2B and B2C websites and enterprise systems: performance, availability, incidents and improvement opportunities.',
    ],
  },
  {
    ...experience[1],
    role: 'Electronics Technician',
    period: { ...experience[1].period, label: 'Dec 2020 — Apr 2025' },
    summary: 'Integrated electronic systems, networking and on-site troubleshooting.',
    activities: [
      'Installation, configuration and maintenance of integrated electronic systems.',
      'Troubleshooting of network, connectivity and TCP/IP communication issues.',
      'Technical support, incident analysis and documentation of interventions.',
    ],
  },
  {
    ...experience[2],
    role: 'Junior Advanced Service Technician',
    summary: 'Troubleshooting of highly complex electromechanical systems.',
    activities: [
      'Diagnosed and resolved failures in highly complex electromechanical systems.',
      'Reconfigured equipment and performed technical analysis in critical environments.',
      'Wrote technical reports and worked with multidisciplinary teams to ensure operational continuity.',
    ],
  },
];

const entrepreneurshipEn: typeof entrepreneurship = {
  ...entrepreneurship,
  role: 'Independent work · SaaS products, systems and automation',
  description:
    'Alongside my corporate role, I build my own products and digital solutions: SaaS platforms, AI-powered automation, websites and the infrastructure that runs them.',
  products: ['LegisPro', 'LeadForge OS', 'AI agents', 'Websites'],
};

export function getExperience(lang: Lang): Experience[] {
  return lang === 'en' ? experienceEn : experience;
}

export function getEntrepreneurship(lang: Lang): typeof entrepreneurship {
  return lang === 'en' ? entrepreneurshipEn : entrepreneurship;
}
