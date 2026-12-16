/**
 * Validação do formulário de contato: compartilhada entre o navegador (mensagens imediatas)
 * e o servidor (/api/contact), que é quem decide. Sem dependências além dos idiomas: roda nos dois lados e no `node --test`.
 * Mensagens de erro no idioma da página (português ou inglês).
 */
import { isLang, type Lang } from '../i18n/langs.ts';

export const contactSubjects = [
  { value: 'oportunidade', label: 'Oportunidade profissional', labelEn: 'Job opportunity' },
  { value: 'desenvolvimento', label: 'Desenvolvimento de software', labelEn: 'Software development' },
  { value: 'parceria', label: 'Parcerias', labelEn: 'Partnerships' },
  { value: 'outros', label: 'Outros assuntos', labelEn: 'Other' },
] as const;

export type ContactSubject = (typeof contactSubjects)[number]['value'];

/** Tempo mínimo entre abrir a página e enviar (ms). Abaixo disso, quase certamente é robô. */
export const MIN_FILL_MS = 3000;

export const limits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  company: { max: 120 },
  message: { min: 10, max: 4000 },
} as const;

/** Tamanho máximo do corpo da requisição (bytes). */
export const MAX_BODY_BYTES = 10_000;

export interface ContactInput {
  name: string;
  email: string;
  company: string;
  subject: ContactSubject;
  message: string;
}

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export type ValidationResult =
  | { ok: true; data: ContactInput; honeypot: boolean; tooFast: boolean; idempotencyKey: string | null; lang: Lang }
  | { ok: false; errors: FieldErrors };

// E-mail: verificação simples e previsível (o envio real confirma o endereço).
const EMAIL_RE = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[^\s@<>()[\],;:"]{2,}$/;
// Caracteres de controle (exceto quebra de linha e tab, tratados à parte).
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028\u2029\uFEFF]/g;
const IDEMPOTENCY_RE = /^[A-Za-z0-9-]{16,64}$/;

/** Campo de uma linha: sem controle nem quebras (impede injeção de cabeçalhos), espaços normalizados. */
export function cleanLine(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_RE, '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

/** Texto longo: mantém quebras de linha, remove controle e limita linhas vazias seguidas. */
export function cleanText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .replace(CONTROL_RE, '')
    .replace(/\t/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const messages: Record<Lang, Record<string, string>> = {
  'pt-BR': {
    nameRequired: 'Informe seu nome.',
    nameShort: `O nome precisa ter pelo menos ${limits.name.min} caracteres.`,
    nameLong: `O nome pode ter até ${limits.name.max} caracteres.`,
    emailRequired: 'Informe seu e-mail.',
    emailInvalid: 'Informe um e-mail válido, como nome@empresa.com.',
    companyLong: `O nome da empresa pode ter até ${limits.company.max} caracteres.`,
    subjectInvalid: 'Escolha um assunto.',
    messageRequired: 'Escreva sua mensagem.',
    messageShort: `A mensagem precisa ter pelo menos ${limits.message.min} caracteres.`,
    messageLong: `A mensagem pode ter até ${limits.message.max} caracteres.`,
  },
  en: {
    nameRequired: 'Please enter your name.',
    nameShort: `Your name must be at least ${limits.name.min} characters long.`,
    nameLong: `Your name can be up to ${limits.name.max} characters long.`,
    emailRequired: 'Please enter your e-mail.',
    emailInvalid: 'Please enter a valid e-mail, such as name@company.com.',
    companyLong: `The company name can be up to ${limits.company.max} characters long.`,
    subjectInvalid: 'Please choose a subject.',
    messageRequired: 'Please write your message.',
    messageShort: `Your message must be at least ${limits.message.min} characters long.`,
    messageLong: `Your message can be up to ${limits.message.max} characters long.`,
  },
};

/**
 * `lang`: idioma das mensagens. Sem ele, vale o `lang` enviado pelo formulário (servidor) ou o português.
 * `now`: relógio (injetável nos testes) para a verificação de tempo mínimo de preenchimento.
 */
export function validateContact(raw: unknown, lang?: Lang, now: number = Date.now()): ValidationResult {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const language: Lang = lang ?? (isLang(input.lang) ? input.lang : 'pt-BR');
  const m = messages[language];
  const name = cleanLine(input.name);
  const email = cleanLine(input.email).toLowerCase();
  const company = cleanLine(input.company);
  const subject = cleanLine(input.subject);
  const message = cleanText(input.message);
  const errors: FieldErrors = {};

  if (!name) errors.name = m.nameRequired;
  else if (name.length < limits.name.min) errors.name = m.nameShort;
  else if (name.length > limits.name.max) errors.name = m.nameLong;

  if (!email) errors.email = m.emailRequired;
  else if (email.length > limits.email.max || !EMAIL_RE.test(email)) errors.email = m.emailInvalid;

  if (company.length > limits.company.max) errors.company = m.companyLong;

  if (!contactSubjects.some((s) => s.value === subject)) errors.subject = m.subjectInvalid;

  if (!message) errors.message = m.messageRequired;
  else if (message.length < limits.message.min) errors.message = m.messageShort;
  else if (message.length > limits.message.max) errors.message = m.messageLong;

  if (Object.keys(errors).length) return { ok: false, errors };

  const key = typeof input.idempotencyKey === 'string' && IDEMPOTENCY_RE.test(input.idempotencyKey) ? input.idempotencyKey : null;
  // Honeypot: campo invisível para pessoas; se vier preenchido, é robô.
  const honeypot = typeof input.website === 'string' && input.website.trim() !== '';
  // Armadilha de tempo: o formulário envia quando a página abriu. Envio quase instantâneo = robô.
  // Sem o campo (cliente antigo ou chamada direta), não bloqueia: o limite por IP continua valendo.
  const startedAt = typeof input.startedAt === 'number' && Number.isFinite(input.startedAt) ? input.startedAt : null;
  const tooFast = startedAt !== null && now - startedAt < MIN_FILL_MS;

  return {
    ok: true,
    data: { name, email, company, subject: subject as ContactSubject, message },
    honeypot,
    tooFast,
    idempotencyKey: key,
    lang: language,
  };
}

export function subjectLabel(value: ContactSubject, lang: Lang = 'pt-BR'): string {
  const subject = contactSubjects.find((s) => s.value === value);
  if (!subject) return lang === 'en' ? 'Contact' : 'Contato';
  return lang === 'en' ? subject.labelEn : subject.label;
}

/**
 * Corpo do e-mail em texto simples (nada de HTML: sem risco de injeção de marcação).
 * Os rótulos ficam em português (a caixa de entrada é do Ismael); `lang` indica o idioma de quem escreveu.
 */
export function buildEmailText(data: ContactInput, lang: Lang = 'pt-BR'): string {
  return [
    `Nova mensagem pelo portfólio`,
    ``,
    `Nome: ${data.name}`,
    `E-mail: ${data.email}`,
    `Empresa: ${data.company || '—'}`,
    `Assunto: ${subjectLabel(data.subject)}`,
    `Idioma da página: ${lang === 'en' ? 'inglês' : 'português'}`,
    ``,
    `Mensagem:`,
    data.message,
    ``,
    `—`,
    `Responda a este e-mail para falar diretamente com quem enviou.`,
  ].join('\n');
}

/** Corpo do e-mail que o próprio visitante envia pelo programa de e-mail (mailto), no idioma da página. */
export function buildMailtoText(data: ContactInput, lang: Lang = 'pt-BR'): string {
  const en = lang === 'en';
  const lines = [`${en ? 'Name' : 'Nome'}: ${data.name}`];
  if (data.company) lines.push(`${en ? 'Company' : 'Empresa'}: ${data.company}`);
  lines.push(`${en ? 'Subject' : 'Assunto'}: ${subjectLabel(data.subject, lang)}`, '', data.message);
  return lines.join('\n');
}

/** Texto para o WhatsApp a partir do formulário (o visitante revisa e confirma o envio no app). */
export function buildWhatsappText(data: Partial<ContactInput>, lang: Lang = 'pt-BR'): string {
  const en = lang === 'en';
  const lines = [en ? 'Hi Ismael! I found your portfolio.' : 'Olá, Ismael! Conheci seu portfólio.'];
  if (data.name) {
    const company = data.company ? (en ? `, from ${data.company}` : `, da ${data.company}`) : '';
    lines.push(en ? `I'm ${data.name}${company}.` : `Sou ${data.name}${company}.`);
  }
  if (data.subject) lines.push(`${en ? 'Subject' : 'Assunto'}: ${subjectLabel(data.subject, lang)}.`);
  if (data.message) lines.push('', data.message);
  if (data.email) lines.push('', `${en ? 'My e-mail' : 'Meu e-mail'}: ${data.email}`);
  return lines.join('\n');
}
