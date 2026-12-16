/**
 * Lógica do endpoint /api/contact, separada da rota do Astro para poder ser testada com `node --test`
 * (Resend e Upstash simulados por um `fetch` falso). A rota src/pages/api/contact.ts só repassa a requisição.
 *
 * Proteções: envio desligado sem configuração completa, verificação de origem, Content-Type e tamanho,
 * validação no servidor, honeypot, tempo mínimo de preenchimento, envio duplicado (chave de idempotência),
 * limite por IP e limite global diário compartilhados entre instâncias (Upstash, operações atômicas),
 * timeout no Redis e no Resend e logs sem dados pessoais.
 */
import { MAX_BODY_BYTES, buildEmailText, subjectLabel, validateContact, type FieldErrors } from './contact-validation.ts';
import {
  RedisUnavailableError,
  claimIdempotencyKey,
  consumeGlobalLimit,
  consumeRateLimit,
  hashClient,
  releaseIdempotencyKey,
  type RedisConfig,
} from './rate-limit.ts';

export interface ContactEnv {
  CONTACT_ENABLED?: string;
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
  SITE_URL?: string;
  VERCEL_URL?: string;
  VERCEL_BRANCH_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
}

interface ContactConfig {
  resendKey: string;
  from: string;
  to: string;
  redis: RedisConfig;
}

export const RATE_LIMIT = { limit: 5, windowSeconds: 3600 };
/** Máximo de e-mails por dia somando todos os visitantes (o plano gratuito do Resend permite 100/dia). */
export const GLOBAL_DAILY_LIMIT = 40;
const IDEMPOTENCY_TTL = 600;
const RESEND_TIMEOUT_MS = 8000;

type Fetch = typeof fetch;
type Code =
  | 'sent'
  | 'ignored'
  | 'disabled'
  | 'unavailable'
  | 'forbidden'
  | 'unsupported'
  | 'too-large'
  | 'invalid-json'
  | 'invalid'
  | 'duplicate'
  | 'rate-limited'
  | 'global-limit'
  | 'send-failed'
  | 'method';

/** Configuração completa ou null (envio desligado). Nunca lê nada vindo do visitante. */
export function contactConfig(env: ContactEnv): ContactConfig | null {
  const { CONTACT_ENABLED, RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = env;
  if (CONTACT_ENABLED !== 'true') return null;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) return null;
  if (!UPSTASH_REDIS_REST_URL.startsWith('https://')) return null;
  return {
    resendKey: RESEND_API_KEY,
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    redis: { url: UPSTASH_REDIS_REST_URL, token: UPSTASH_REDIS_REST_TOKEN },
  };
}

function json(status: number, body: Record<string, unknown>, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });
}

function fail(status: number, code: Code, extra: { errors?: FieldErrors } = {}, headers: Record<string, string> = {}): Response {
  return json(status, { ok: false, code, ...extra }, headers);
}

/** Registro mínimo: só resultado e um pedaço do hash do cliente (nada de nome, e-mail ou mensagem). */
function log(code: Code, status: number, client = '') {
  console.info(JSON.stringify({ event: 'contact', code, status, client: client.slice(0, 10) || undefined }));
}

function allowedOrigins(request: Request, env: ContactEnv): Set<string> {
  const origins = new Set<string>([new URL(request.url).origin]);
  const add = (value?: string, prefix = '') => {
    if (!value) return;
    try {
      origins.add(new URL(prefix + value).origin);
    } catch {
      /* ignora valor inválido */
    }
  };
  add(env.SITE_URL);
  add(env.VERCEL_URL, 'https://');
  add(env.VERCEL_BRANCH_URL, 'https://');
  add(env.VERCEL_PROJECT_PRODUCTION_URL, 'https://');
  return origins;
}

/** Proteção complementar contra envios de outros sites: Origin (ou Referer) precisa ser o próprio site. */
function originAllowed(request: Request, env: ContactEnv): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  let source: string | null = null;
  try {
    source = origin && origin !== 'null' ? new URL(origin).origin : referer ? new URL(referer).origin : null;
  } catch {
    return false;
  }
  return !!source && allowedOrigins(request, env).has(source);
}

async function readLimited(request: Request, max: number): Promise<string | null> {
  const declared = Number(request.headers.get('content-length') ?? '0');
  if (declared > max) return null;
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const buffer = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    buffer.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder().decode(buffer);
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for') ?? '';
  return forwarded.split(',')[0].trim() || 'desconhecido';
}

/** GET: o formulário pergunta se o envio está ativo (para oferecer WhatsApp/e-mail se não estiver). */
export function handleContactGet(env: ContactEnv): Response {
  return json(200, { enabled: contactConfig(env) !== null });
}

export function handleContactMethodNotAllowed(): Response {
  return fail(405, 'method', {}, { Allow: 'GET, POST' });
}

export async function handleContactPost(request: Request, env: ContactEnv, fetchImpl: Fetch = fetch): Promise<Response> {
  const config = contactConfig(env);
  if (!config) {
    log('disabled', 503);
    return fail(503, 'disabled');
  }

  if (!originAllowed(request, env)) {
    log('forbidden', 403);
    return fail(403, 'forbidden');
  }

  const type = request.headers.get('content-type') ?? '';
  if (!type.toLowerCase().startsWith('application/json')) {
    log('unsupported', 415);
    return fail(415, 'unsupported');
  }

  const raw = await readLimited(request, MAX_BODY_BYTES);
  if (raw === null) {
    log('too-large', 413);
    return fail(413, 'too-large');
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    log('invalid-json', 400);
    return fail(400, 'invalid-json');
  }

  const result = validateContact(body);
  if (!result.ok) {
    log('invalid', 400);
    return fail(400, 'invalid', { errors: result.errors });
  }

  // Robô preencheu o campo invisível ou enviou rápido demais: responde como sucesso, sem enviar nada.
  if (result.honeypot || result.tooFast) {
    log('ignored', 200);
    return json(200, { ok: true, code: 'ignored' });
  }

  const client = await hashClient(clientIp(request), config.redis.token);
  const key = result.idempotencyKey;

  try {
    if (key && !(await claimIdempotencyKey(config.redis, key, IDEMPOTENCY_TTL, fetchImpl))) {
      log('duplicate', 409, client);
      return fail(409, 'duplicate');
    }
    const rate = await consumeRateLimit(config.redis, client, RATE_LIMIT, fetchImpl);
    if (!rate.allowed) {
      if (key) await releaseIdempotencyKey(config.redis, key, fetchImpl);
      log('rate-limited', 429, client);
      return fail(429, 'rate-limited', {}, { 'Retry-After': String(RATE_LIMIT.windowSeconds) });
    }
    const daily = await consumeGlobalLimit(config.redis, GLOBAL_DAILY_LIMIT, fetchImpl);
    if (!daily.allowed) {
      if (key) await releaseIdempotencyKey(config.redis, key, fetchImpl);
      log('global-limit', 429, client);
      return fail(429, 'global-limit');
    }
  } catch (error) {
    if (error instanceof RedisUnavailableError) {
      // Sem o limite compartilhado não há proteção garantida: não envia.
      log('unavailable', 503, client);
      return fail(503, 'unavailable');
    }
    throw error;
  }

  const { data } = result;
  let sent = false;
  try {
    const res = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendKey}`,
        'Content-Type': 'application/json',
        ...(key ? { 'Idempotency-Key': `portfolio-${key}` } : {}),
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: data.email,
        subject: `[Portfólio] ${subjectLabel(data.subject)} — ${data.name}`,
        text: buildEmailText(data, result.lang),
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
    sent = res.ok;
  } catch {
    sent = false;
  }

  if (!sent) {
    if (key) await releaseIdempotencyKey(config.redis, key, fetchImpl);
    log('send-failed', 502, client);
    return fail(502, 'send-failed');
  }

  log('sent', 200, client);
  return json(200, { ok: true, code: 'sent' });
}
