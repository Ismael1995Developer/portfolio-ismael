import type { Profile } from './types.ts';
import heroPhoto from '../assets/images/profile/hero.webp';
import aboutPhoto from '../assets/images/profile/about.webp';
import professionalPhoto from '../assets/images/profile/professional.webp';

/**
 * Dados do perfil. Fotos em src/assets/images/profile/ (retrato 4:5, mínimo 960×1200).
 * As fotos foram produzidas com auxílio de IA a partir de fotografias reais: os textos alternativos
 * descrevem a pessoa e não apresentam o cenário como um local de trabalho real.
 */
export const profile: Profile = {
  name: 'José Ismael Correia',
  shortName: 'Ismael',
  initials: 'JIC',
  brand: 'IsmaelCode',
  role: 'Desenvolvedor Full Stack & Analista de Sistemas',
  location: { city: 'Caxias do Sul', state: 'Rio Grande do Sul', stateCode: 'RS', country: 'Brasil' },
  availability: { enabled: true, label: 'Aberto a oportunidades em desenvolvimento Full Stack' },
  hero: {
    subtitle: 'Desenvolvedor Full Stack & Analista de Sistemas',
    headline: 'Transformando desafios complexos em soluções digitais.',
    description:
      'Desenvolvo sistemas, integro tecnologias e automatizo processos, conectando desenvolvimento de software, inteligência artificial e infraestrutura a necessidades reais de negócios.',
  },
  about: {
    lead: 'Minha base é técnica: comecei na eletrotécnica e na eletrônica, diagnosticando falhas em sistemas eletromecânicos e eletrônicos. Hoje aplico a mesma lógica de análise ao desenvolvimento de software.',
    paragraphs: [
      'Sou formado em Análise e Desenvolvimento de Sistemas e técnico em Eletrotécnica, e curso Engenharia de Software. Foram anos em campo encontrando a causa de problemas complexos, documentando intervenções e trabalhando com equipes multidisciplinares.',
      'Como Analista de Sistemas na MyFamily Brasil, integro ERP, e-commerce, CRM e Microsoft 365, automatizo processos e cuido da qualidade dos dados. Em paralelo, pela LeadForge Digital, desenvolvo produtos SaaS completos, do banco de dados à interface, com automação, inteligência artificial e a infraestrutura que os publica.',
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
