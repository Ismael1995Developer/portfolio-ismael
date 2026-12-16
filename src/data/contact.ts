import type { Contact } from './types.ts';
import type { Lang } from '../i18n/langs.ts';
import { useTranslations } from '../i18n/ui.ts';

/**
 * Canais de contato: única fonte para todo o site (cabeçalho, hero, contato, botão flutuante, rodapé, JSON-LD e currículo).
 * Para tirar um canal do ar, troque `enabled` para false; nenhum componente precisa mudar.
 */
export const contact: Contact = {
  email: { enabled: true, address: 'ismael1995internacional@gmail.com' },
  // A mensagem inicial de cada idioma fica em src/i18n/ui.ts ('whatsapp.message').
  whatsapp: { enabled: true, number: '5554991492210' },
  linkedin: { enabled: true, url: 'https://www.linkedin.com/in/ismaelanalistasistemas' },
  github: { enabled: true, url: 'https://github.com/Ismael1995Developer' },
  // Pessoal e opcional: fora da navegação principal.
  instagram: { enabled: false, url: 'https://www.instagram.com/correia_isma/' },
  resume: { enabled: true, path: '/documents/curriculo-jose-ismael-correia.pdf' },
};

/** Currículo em PDF de cada idioma (gerados por `npm run resume`). */
const resumeFiles: Record<Lang, string> = {
  'pt-BR': '/documents/curriculo-jose-ismael-correia.pdf',
  en: '/documents/resume-jose-ismael-correia-en.pdf',
};

export function resumePath(lang: Lang): string {
  return resumeFiles[lang];
}

/** Mensagem inicial do WhatsApp no idioma da página. */
export function whatsappMessage(lang: Lang): string {
  return useTranslations(lang)('whatsapp.message');
}

/** Link do WhatsApp com mensagem inicial codificada. Só abre a conversa: o envio é confirmado pelo visitante. */
export function whatsappUrl(text: string = whatsappMessage('pt-BR')): string {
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

/** Assuntos do formulário: lista fechada, validada também no servidor (src/lib/contact-validation.ts). */
export { contactSubjects } from '../lib/contact-validation.ts';
