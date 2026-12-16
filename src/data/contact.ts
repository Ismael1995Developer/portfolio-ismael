import type { Contact } from './types.ts';

/**
 * Canais de contato: única fonte para todo o site (cabeçalho, hero, contato, botão flutuante, rodapé, JSON-LD e currículo).
 * Para tirar um canal do ar, troque `enabled` para false; nenhum componente precisa mudar.
 */
export const contact: Contact = {
  email: { enabled: true, address: 'ismael1995internacional@gmail.com' },
  whatsapp: {
    enabled: true,
    number: '5554991492210',
    message: 'Olá, Ismael! Conheci seu portfólio e gostaria de conversar sobre uma oportunidade ou projeto.',
  },
  linkedin: { enabled: true, url: 'https://www.linkedin.com/in/ismaelanalistasistemas' },
  github: { enabled: true, url: 'https://github.com/Ismael1995Developer' },
  // Pessoal e opcional: fora da navegação principal.
  instagram: { enabled: false, url: 'https://www.instagram.com/correia_isma/' },
  resume: { enabled: true, path: '/documents/curriculo-jose-ismael-correia.pdf' },
};

/** Link do WhatsApp com mensagem inicial codificada. Só abre a conversa: o envio é confirmado pelo visitante. */
export function whatsappUrl(text: string = contact.whatsapp.message): string {
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${contact.email.address}${query ? `?${query}` : ''}`;
}

/** Telefone legível: +55 (54) 99149-2210. */
export function formatPhone(number: string = contact.whatsapp.number): string {
  const m = /^(\d{2})(\d{2})(\d{4,5})(\d{4})$/.exec(number);
  return m ? `+${m[1]} (${m[2]}) ${m[3]}-${m[4]}` : `+${number}`;
}

/** Perfis públicos para o Schema.org (sameAs). */
export const sameAs = [contact.linkedin, contact.github, contact.instagram].filter((c) => c.enabled).map((c) => c.url);

export const contactSection = {
  title: 'Vamos conversar?',
  description:
    'Estou aberto a oportunidades em desenvolvimento de software Full Stack e a projetos que precisem de sistemas, integrações ou automação. Respondo por e-mail, WhatsApp ou LinkedIn.',
};

/** Assuntos do formulário: lista fechada, validada também no servidor (src/lib/contact-validation.ts). */
export { contactSubjects } from '../lib/contact-validation.ts';
