import type { Profile } from './types.ts';
import heroPhoto from '../assets/images/profile/hero.webp';
import aboutPhoto from '../assets/images/profile/about.webp';
import professionalPhoto from '../assets/images/profile/professional.webp';

/**
 * Dados do perfil. As três fotos ainda são arte provisória (`isPlaceholder: true`).
 * Ao colocar a foto real no mesmo caminho, troque `isPlaceholder` para false e ajuste o `alt`.
 */
export const profile: Profile = {
  name: 'José Ismael Correia',
  shortName: 'Ismael',
  initials: 'JIC',
  role: 'Desenvolvedor Full Stack & Analista de Sistemas',
  location: { city: 'Caxias do Sul', state: 'Rio Grande do Sul', stateCode: 'RS', country: 'Brasil' },
  hero: {
    greeting: 'Olá, eu sou José Ismael Correia.',
    subtitle: 'Desenvolvedor Full Stack & Analista de Sistemas',
    description:
      'Desenvolvo soluções digitais que conectam tecnologia, automação e inteligência artificial para resolver desafios reais. Minha atuação envolve desenvolvimento de software, integração de sistemas e infraestrutura, sempre com foco em eficiência, escalabilidade e experiência do usuário.',
  },
  about: {
    lead: 'Sou José Ismael Correia, profissional de tecnologia formado em Análise e Desenvolvimento de Sistemas, com formação técnica em Eletrotécnica e experiência em ambientes corporativos.',
    paragraphs: [
      'Minha trajetória profissional combina conhecimentos em tecnologia, eletrônica, infraestrutura, desenvolvimento de software e automação de processos.',
      'Atualmente, atuo como Analista de Sistemas na MyFamily Brasil, trabalhando com soluções corporativas, integrações, suporte tecnológico e melhoria de processos.',
      'Também desenvolvo projetos próprios de software e soluções SaaS, explorando tecnologias modernas, inteligência artificial, arquitetura de sistemas e automação.',
    ],
    closing:
      'Acredito que a tecnologia deve solucionar problemas reais, simplificar processos e gerar valor. Meu objetivo profissional é evoluir continuamente na engenharia de software, contribuindo para sistemas seguros, eficientes e sustentáveis.',
  },
  current: { company: 'MyFamily Brasil', role: 'Analista de Sistemas', since: 'out. 2025' },
  parallel: {
    company: 'LeadForge Digital',
    description: 'Desenvolvimento de software, automação e soluções digitais.',
    url: 'https://leadforgedigital.com.br/',
  },
  photos: {
    hero: { src: heroPhoto, alt: 'Monograma JIC de José Ismael Correia', isPlaceholder: true },
    about: { src: aboutPhoto, alt: 'Monograma JIC de José Ismael Correia', isPlaceholder: true },
    professional: { src: professionalPhoto, alt: 'Monograma JIC de José Ismael Correia', isPlaceholder: true },
  },
};
