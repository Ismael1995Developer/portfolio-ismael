/**
 * Nomes de tecnologias e competências que mudam no inglês. Nomes próprios (React, Docker...) não entram:
 * o que não está aqui aparece igual nos dois idiomas.
 */
import type { Lang } from './langs.ts';

const en: Record<string, string> = {
  'APIs REST': 'REST APIs',
  'Agentes de IA': 'AI agents',
  'Integrações com modelos de IA': 'AI model integrations',
  'Engenharia de prompts': 'Prompt engineering',
  'Modelagem relacional': 'Relational data modeling',
  'Qualidade e normalização de dados': 'Data quality and normalization',
  'Proxy reverso': 'Reverse proxy',
  'Testes automatizados': 'Automated testing',
  'Acessibilidade': 'Accessibility',
  'Segurança de aplicações': 'Application security',
  'Engenharia de software': 'Software engineering',
  'Arquitetura de sistemas': 'Systems architecture',
  'Segurança da informação': 'Information security',
  'Segurança ofensiva e defensiva (ambientes autorizados)': 'Offensive and defensive security (authorized labs)',
  'Forense digital': 'Digital forensics',
  'Fundamentos de redes': 'Networking fundamentals',
  'LeadForge OS': 'LeadForge OS',
  'Websites': 'Websites',
};

export function term(name: string, lang: Lang): string {
  return lang === 'en' ? (en[name] ?? name) : name;
}
