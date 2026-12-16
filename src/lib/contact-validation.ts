/**
 * Validação do formulário de contato: compartilhada entre o navegador (mensagens imediatas)
 * e o servidor (/api/contact), que é quem decide. Sem dependências: roda nos dois lados e no `node --test`.
 */

export const contactSubjects = [
  { value: 'oportunidade', label: 'Oportunidade profissional' },
  { value: 'desenvolvimento', label: 'Desenvolvimento de software' },
  { value: 'parceria', label: 'Parcerias' },
  { value: 'outros', label: 'Outros assuntos' },
] as const;

export type ContactSubject = (typeof contactSubjects)[number]['value'];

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
  | { ok: true; data: ContactInput; honeypot: boolean; idempotencyKey: string | null }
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

const messages = {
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
};

export function validateContact(raw: unknown): ValidationResult {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const name = cleanLine(input.name);
  const email = cleanLine(input.email).toLowerCase();
  const company = cleanLine(input.company);
  const subject = cleanLine(input.subject);
  const message = cleanText(input.message);
  const errors: FieldErrors = {};

  if (!name) errors.name = messages.nameRequired;
  else if (name.length < limits.name.min) errors.name = messages.nameShort;
  else if (name.length > limits.name.max) errors.name = messages.nameLong;

  if (!email) errors.email = messages.emailRequired;
  else if (email.length > limits.email.max || !EMAIL_RE.test(email)) errors.email = messages.emailInvalid;

  if (company.length > limits.company.max) errors.company = messages.companyLong;

  if (!contactSubjects.some((s) => s.value === subject)) errors.subject = messages.subjectInvalid;

  if (!message) errors.message = messages.messageRequired;
  else if (message.length < limits.message.min) errors.message = messages.messageShort;
  else if (message.length > limits.message.max) errors.message = messages.messageLong;

  if (Object.keys(errors).length) return { ok: false, errors };

  const key = typeof input.idempotencyKey === 'string' && IDEMPOTENCY_RE.test(input.idempotencyKey) ? input.idempotencyKey : null;
  // Honeypot: campo invisível para pessoas; se vier preenchido, é robô.
  const honeypot = typeof input.website === 'string' && input.website.trim() !== '';

  return { ok: true, data: { name, email, company, subject: subject as ContactSubject, message }, honeypot, idempotencyKey: key };
}

export function subjectLabel(value: ContactSubject): string {
  return contactSubjects.find((s) => s.value === value)?.label ?? 'Contato';
}

/** Corpo do e-mail em texto simples (nada de HTML: sem risco de injeção de marcação). */
export function buildEmailText(data: ContactInput): string {
  return [
    `Nova mensagem pelo portfólio`,
    ``,
    `Nome: ${data.name}`,
    `E-mail: ${data.email}`,
    `Empresa: ${data.company || '—'}`,
    `Assunto: ${subjectLabel(data.subject)}`,
    ``,
    `Mensagem:`,
    data.message,
    ``,
    `—`,
    `Responda a este e-mail para falar diretamente com quem enviou.`,
  ].join('\n');
}

/** Texto para o WhatsApp a partir do formulário (o visitante revisa e confirma o envio no app). */
export function buildWhatsappText(data: Partial<ContactInput>): string {
  const lines = ['Olá, Ismael! Conheci seu portfólio.'];
  if (data.name) lines.push(`Sou ${data.name}${data.company ? `, da ${data.company}` : ''}.`);
  if (data.subject) lines.push(`Assunto: ${subjectLabel(data.subject)}.`);
  if (data.message) lines.push('', data.message);
  if (data.email) lines.push('', `Meu e-mail: ${data.email}`);
  return lines.join('\n');
}
