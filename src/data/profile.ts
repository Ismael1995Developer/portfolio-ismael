import type { Profile } from './types.ts';
import type { Lang, Localized } from '../i18n/langs.ts';
import heroPhoto from '../assets/images/profile/hero.webp';
import aboutPhoto from '../assets/images/profile/about.webp';
import professionalPhoto from '../assets/images/profile/professional.webp';

/**
 * Dados do perfil, em português e inglês. Fotos em src/assets/images/profile/ (retrato 4:5, mínimo 960×1200).
 * As fotos foram produzidas com auxílio de IA a partir de fotografias reais: os textos alternativos
 * descrevem a pessoa e não apresentam o cenário como um local de trabalho real.
 */
const stack = ['TypeScript', 'React', 'Next.js', 'NestJS', 'PostgreSQL', 'Astro', 'Docker'];

const pt: Profile = {
  name: 'José Ismael Correia',
  shortName: 'Ismael',
  initials: 'JIC',
  brand: 'IsmaelCode',
  role: 'Desenvolvedor Full Stack & Analista de Sistemas',
  location: { city: 'Caxias do Sul', state: 'Rio Grande do Sul', stateCode: 'RS', country: 'Brasil' },
  availability: { enabled: true, label: 'Aberto a oportunidades em desenvolvimento Full Stack' },
  hero: {
    subtitle: 'Desenvolvedor Full Stack & Analista de Sistemas',
    headline: 'Desenvolvo software, integro sistemas e transformo processos com tecnologia.',
    description:
      'Do banco de dados à interface: crio produtos SaaS próprios e, como Analista de Sistemas, integro ERP, e-commerce e CRM em uma operação real.',
    stack,
    extras: ['IA aplicada', 'Automação', 'Infraestrutura'],
    code: { stack: 'stack', integrates: 'integra', ai: 'ia', deploy: 'deploy', ship: 'docker → prod' },
  },
  about: {
    lead: 'Minha base é técnica: comecei na eletrotécnica e na eletrônica, diagnosticando falhas em sistemas eletromecânicos e eletrônicos. Hoje aplico a mesma lógica de análise ao desenvolvimento de software.',
    paragraphs: [
      'Sou formado em Análise e Desenvolvimento de Sistemas, técnico em Eletrotécnica e curso Engenharia de Software.',
      'Como Analista de Sistemas na MyFamily Brasil, integro ERP, e-commerce, CRM e Microsoft 365, automatizo processos e cuido da qualidade dos dados. Em paralelo, pela LeadForge Digital, desenvolvo produtos SaaS completos, do banco de dados à interface, incluindo testes, automação e deploy.',
    ],
    closing:
      'Meu objetivo é crescer como desenvolvedor Full Stack e evoluir em engenharia de software, construindo sistemas confiáveis, seguros e fáceis de manter.',
    journey: [
      { title: 'Eletrotécnica', detail: 'Formação técnica e base em sistemas elétricos' },
      { title: 'Eletrônica', detail: 'Sistemas eletrônicos integrados e redes TCP/IP' },
      { title: 'Diagnóstico técnico', detail: 'Análise de falhas em ambientes críticos' },
      { title: 'Sistemas', detail: 'Análise, integração e suporte corporativo' },
      { title: 'Software', detail: 'Produtos SaaS e desenvolvimento Full Stack' },
      { title: 'Automação e IA', detail: 'Agentes, integrações e processos automatizados' },
    ],
    strengths: [
      { title: 'Capacidade analítica', text: 'Diagnóstico de problemas a partir da causa, não do sintoma.' },
      { title: 'Desenvolvimento Full Stack', text: 'Banco de dados, APIs e interfaces com TypeScript.' },
      { title: 'Integração de sistemas', text: 'ERP, e-commerce, CRM e Microsoft 365 conversando entre si.' },
      { title: 'IA e automação', text: 'Agentes e fluxos ligados a regras de negócio reais.' },
      { title: 'Produtos SaaS', text: 'Multi-tenant, permissões, testes e deploy.' },
      { title: 'Infraestrutura', text: 'Linux, Docker, Nginx, Cloudflare e CI/CD.' },
    ],
  },
  current: { company: 'MyFamily Brasil', role: 'Analista de Sistemas', since: 'out. 2025' },
  parallel: {
    company: 'LeadForge Digital',
    description: 'Produtos SaaS, sistemas, automações e soluções digitais.',
    url: 'https://leadforgedigital.com.br/',
  },
  photos: {
    hero: {
      src: heroPhoto,
      alt: 'Retrato de José Ismael Correia, de óculos e camisa social cinza, sobre fundo azul-escuro',
      isPlaceholder: false,
    },
    about: {
      src: aboutPhoto,
      alt: 'Ilustração fotográfica de José Ismael Correia sentado diante de um notebook, com um monitor exibindo código ao fundo',
      isPlaceholder: false,
    },
    professional: {
      src: professionalPhoto,
      alt: 'Retrato de José Ismael Correia em pé, de camisa social cinza e calça preta',
      isPlaceholder: false,
    },
  },
};

const en: Profile = {
  ...pt,
  role: 'Full Stack Developer & Systems Analyst',
  location: { ...pt.location, country: 'Brazil' },
  availability: { enabled: pt.availability.enabled, label: 'Open to Full Stack development roles' },
  hero: {
    subtitle: 'Full Stack Developer & Systems Analyst',
    headline: 'I build software, integrate systems and improve processes with technology.',
    description:
      'From database to interface: I build my own SaaS products and, as a Systems Analyst, integrate ERP, e-commerce and CRM in a real business operation.',
    stack,
    extras: ['Applied AI', 'Automation', 'Infrastructure'],
    code: { stack: 'stack', integrates: 'integrates', ai: 'ai', deploy: 'deploy', ship: 'docker → prod' },
  },
  about: {
    lead: 'My background is technical: I started in electrical and electronics work, troubleshooting electromechanical and electronic systems. Today I apply the same analytical approach to software development.',
    paragraphs: [
      'I hold a degree in Systems Analysis and Development, a technical diploma in Electrical Engineering Technology, and I am studying Software Engineering.',
      'As a Systems Analyst at MyFamily Brasil, I integrate ERP, e-commerce, CRM and Microsoft 365, automate processes and look after data quality. In parallel, through LeadForge Digital, I build complete SaaS products, from database to interface, including testing, automation and deployment.',
    ],
    closing:
      'My goal is to grow as a Full Stack developer and in software engineering, building systems that are reliable, secure and easy to maintain.',
    journey: [
      { title: 'Electrical', detail: 'Technical training and electrical systems' },
      { title: 'Electronics', detail: 'Integrated electronic systems and TCP/IP networks' },
      { title: 'Troubleshooting', detail: 'Failure analysis in critical environments' },
      { title: 'Systems', detail: 'Analysis, integration and enterprise support' },
      { title: 'Software', detail: 'SaaS products and Full Stack development' },
      { title: 'Automation and AI', detail: 'Agents, integrations and automated processes' },
    ],
    strengths: [
      { title: 'Analytical thinking', text: 'Solving problems at the root cause, not the symptom.' },
      { title: 'Full Stack development', text: 'Databases, APIs and interfaces with TypeScript.' },
      { title: 'Systems integration', text: 'ERP, e-commerce, CRM and Microsoft 365 working together.' },
      { title: 'AI and automation', text: 'Agents and workflows tied to real business rules.' },
      { title: 'SaaS products', text: 'Multi-tenancy, permissions, testing and deployment.' },
      { title: 'Infrastructure', text: 'Linux, Docker, Nginx, Cloudflare and CI/CD.' },
    ],
  },
  current: { company: 'MyFamily Brasil', role: 'Systems Analyst', since: 'Oct 2025' },
  parallel: { ...pt.parallel, description: 'SaaS products, systems, automation and digital solutions.' },
  photos: {
    hero: { ...pt.photos.hero, alt: 'Portrait of José Ismael Correia wearing glasses and a grey dress shirt, on a dark blue background' },
    about: {
      ...pt.photos.about,
      alt: 'Photographic illustration of José Ismael Correia sitting at a laptop, with a monitor showing code in the background',
    },
    professional: { ...pt.photos.professional, alt: 'Portrait of José Ismael Correia standing, wearing a grey dress shirt and black trousers' },
  },
};

const profiles: Localized<Profile> = { 'pt-BR': pt, en };

export function getProfile(lang: Lang): Profile {
  return profiles[lang];
}

/** Perfil em português (dados estruturados e compatibilidade). */
export const profile: Profile = pt;
