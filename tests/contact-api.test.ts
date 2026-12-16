// Validação do formulário e endpoint /api/contact com Resend e Upstash simulados (nenhuma chamada real de rede).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildEmailText, buildWhatsappText, cleanLine, validateContact, MAX_BODY_BYTES, MIN_FILL_MS } from '../src/lib/contact-validation.ts';
import {
  contactConfig,
  handleContactGet,
  handleContactMethodNotAllowed,
  handleContactPost,
  GLOBAL_DAILY_LIMIT,
  RATE_LIMIT,
  type ContactEnv,
} from '../src/lib/contact-handler.ts';

const ORIGIN = 'https://portfolio.example';

const env: ContactEnv = {
  CONTACT_ENABLED: 'true',
  RESEND_API_KEY: 're_test_key',
  CONTACT_FROM_EMAIL: 'Portfólio <contato@example.com>',
  CONTACT_TO_EMAIL: 'destino@example.com',
  UPSTASH_REDIS_REST_URL: 'https://redis.example',
  UPSTASH_REDIS_REST_TOKEN: 'token-de-teste',
};

const valid = {
  name: 'Maria Souza',
  email: 'maria@empresa.com',
  company: 'Empresa',
  subject: 'oportunidade',
  message: 'Olá! Gostaria de conversar sobre uma vaga.',
  website: '',
  idempotencyKey: '3f1c2b9e-1111-4a2b-9c3d-abcdefabcdef',
};

// ---------- validação ----------

test('validação aceita dados corretos e normaliza o e-mail', () => {
  const r = validateContact({ ...valid, email: 'Maria@Empresa.com' });
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.data.email, 'maria@empresa.com');
    assert.equal(r.honeypot, false);
    assert.equal(r.idempotencyKey, valid.idempotencyKey);
  }
});

test('validação aponta cada campo inválido', () => {
  const r = validateContact({ name: 'A', email: 'nao-e-email', company: 'x'.repeat(121), subject: 'spam', message: 'curta' });
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ['company', 'email', 'message', 'name', 'subject']);
});

test('validação aplica os limites de tamanho', () => {
  assert.equal(validateContact({ ...valid, name: 'x'.repeat(101) }).ok, false);
  assert.equal(validateContact({ ...valid, message: 'x'.repeat(4001) }).ok, false);
  assert.equal(validateContact({ ...valid, message: 'x'.repeat(4000) }).ok, true);
  assert.equal(validateContact({ ...valid, email: `${'a'.repeat(250)}@b.com` }).ok, false);
});

test('campos de uma linha não carregam quebras nem caracteres de controle (injeção de cabeçalho)', () => {
  assert.equal(cleanLine('Maria\r\nBcc: alvo@x.com'), 'Maria Bcc: alvo@x.com');
  assert.equal(cleanLine('a\u0000b c'), 'abc');
  const r = validateContact({ ...valid, name: 'Maria\nSouza' });
  assert.ok(r.ok && !r.data.name.includes('\n'));
});

test('honeypot preenchido é detectado; chave de idempotência inválida é ignorada', () => {
  const r = validateContact({ ...valid, website: 'http://spam', idempotencyKey: 'curta' });
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.honeypot, true);
    assert.equal(r.idempotencyKey, null);
  }
});

test('textos de e-mail e WhatsApp são texto simples com os dados informados', () => {
  const r = validateContact(valid);
  assert.ok(r.ok);
  if (!r.ok) return;
  const mail = buildEmailText(r.data);
  assert.match(mail, /Nome: Maria Souza/);
  assert.match(mail, /Assunto: Oportunidade profissional/);
  assert.doesNotMatch(mail, /<[a-z]/i);
  const wa = buildWhatsappText(r.data);
  assert.match(wa, /^Olá, Ismael!/);
  assert.match(wa, /Sou Maria Souza, da Empresa\./);
});

test('inglês: mensagens de erro, assunto e WhatsApp no idioma da página; e-mail indica o idioma', () => {
  const bad = validateContact({ ...valid, email: 'x', lang: 'en' });
  assert.ok(!bad.ok && /valid e-mail/.test(bad.errors.email ?? ''));
  const explicit = validateContact({ ...valid, name: '' }, 'en');
  assert.ok(!explicit.ok && explicit.errors.name === 'Please enter your name.');
  const r = validateContact({ ...valid, lang: 'en' });
  assert.ok(r.ok && r.lang === 'en');
  if (!r.ok) return;
  const wa = buildWhatsappText(r.data, 'en');
  assert.match(wa, /^Hi Ismael!/);
  assert.match(wa, /I'm Maria Souza, from Empresa\./);
  assert.match(wa, /Subject: Job opportunity\./);
  assert.match(buildEmailText(r.data, 'en'), /Idioma da página: inglês/);
  // Idioma desconhecido cai no português.
  const fallback = validateContact({ ...valid, lang: 'xx' });
  assert.ok(fallback.ok && fallback.lang === 'pt-BR');
});

test('tempo mínimo de preenchimento: envio instantâneo é marcado; sem o campo, não bloqueia', () => {
  const now = 1_000_000;
  const fast = validateContact({ ...valid, startedAt: now - 500 }, undefined, now);
  assert.ok(fast.ok && fast.tooFast);
  const human = validateContact({ ...valid, startedAt: now - MIN_FILL_MS - 1 }, undefined, now);
  assert.ok(human.ok && !human.tooFast);
  const missing = validateContact(valid, undefined, now);
  assert.ok(missing.ok && !missing.tooFast);
});

// ---------- configuração ----------

test('envio desligado sem CONTACT_ENABLED=true ou sem qualquer variável', () => {
  assert.equal(contactConfig({}), null);
  assert.equal(contactConfig({ ...env, CONTACT_ENABLED: 'false' }), null);
  for (const key of ['RESEND_API_KEY', 'CONTACT_FROM_EMAIL', 'CONTACT_TO_EMAIL', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'] as const) {
    assert.equal(contactConfig({ ...env, [key]: '' }), null, key);
  }
  assert.equal(contactConfig({ ...env, UPSTASH_REDIS_REST_URL: 'http://redis.example' }), null, 'Redis sem https');
  assert.ok(contactConfig(env));
});

test('GET informa se o envio está ativo, sem expor configuração', async () => {
  assert.deepEqual(await handleContactGet({}).json(), { enabled: false });
  const body = await handleContactGet(env).text();
  assert.equal(body, '{"enabled":true}');
  assert.doesNotMatch(body, /re_test_key|destino@/);
});

test('outros métodos recebem 405 com Allow', async () => {
  const res = handleContactMethodNotAllowed();
  assert.equal(res.status, 405);
  assert.equal(res.headers.get('allow'), 'GET, POST');
});

// ---------- POST com serviços simulados ----------

interface FakeOptions {
  idemTaken?: boolean;
  count?: number;
  globalCount?: number;
  redisDown?: boolean;
  resend?: 'ok' | 'error' | 'timeout';
}

function fakeServices(opts: FakeOptions = {}) {
  const calls: { url: string; body: unknown; headers: Record<string, string> }[] = [];
  const fetchImpl = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    const body = init?.body ? JSON.parse(String(init.body)) : null;
    calls.push({ url, body, headers: Object.fromEntries(new Headers(init?.headers).entries()) });
    if (url.startsWith('https://redis.example')) {
      if (opts.redisDown) throw new TypeError('fetch failed');
      const commands = body as (string | number)[][];
      return Response.json(
        commands.map(([cmd, key]) => {
          if (cmd === 'SET' && commands.length === 1) return { result: opts.idemTaken ? null : 'OK' };
          if (cmd === 'SET') return { result: 'OK' };
          if (cmd === 'INCR') return { result: String(key).startsWith('contact:global:') ? (opts.globalCount ?? 1) : (opts.count ?? 1) };
          return { result: 1 };
        }),
      );
    }
    if (url === 'https://api.resend.com/emails') {
      if (opts.resend === 'timeout') throw new DOMException('The operation timed out.', 'TimeoutError');
      if (opts.resend === 'error') return Response.json({ message: 'erro' }, { status: 500 });
      return Response.json({ id: 'email_1' });
    }
    throw new Error(`URL inesperada: ${url}`);
  }) as typeof fetch;
  return { fetchImpl, calls };
}

function post(body: unknown, headers: Record<string, string> = {}): Request {
  return new Request(`${ORIGIN}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: ORIGIN, 'x-vercel-forwarded-for': '203.0.113.7', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

test('desligado: 503 sem chamar nenhum serviço', async () => {
  const { fetchImpl, calls } = fakeServices();
  const res = await handleContactPost(post(valid), {}, fetchImpl);
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'disabled');
  assert.equal(calls.length, 0);
});

test('origem de outro site: 403', async () => {
  const { fetchImpl, calls } = fakeServices();
  const res = await handleContactPost(post(valid, { Origin: 'https://malicioso.example' }), env, fetchImpl);
  assert.equal(res.status, 403);
  assert.equal(calls.length, 0);
});

test('sem Origin, aceita Referer do próprio site; sem nenhum dos dois, 403', async () => {
  const { fetchImpl } = fakeServices();
  const ok = await handleContactPost(post(valid, { Origin: '', Referer: `${ORIGIN}/contato` }), env, fetchImpl);
  assert.equal(ok.status, 200);
  const none = await handleContactPost(post(valid, { Origin: '' }), env, fetchImpl);
  assert.equal(none.status, 403);
});

test('origem configurada em SITE_URL é aceita', async () => {
  const { fetchImpl } = fakeServices();
  const res = await handleContactPost(post(valid, { Origin: 'https://ismaelcode.dev.br' }), { ...env, SITE_URL: 'https://ismaelcode.dev.br' }, fetchImpl);
  assert.equal(res.status, 200);
});

test('Content-Type diferente de JSON: 415', async () => {
  const { fetchImpl } = fakeServices();
  const res = await handleContactPost(post('name=x', { 'Content-Type': 'application/x-www-form-urlencoded' }), env, fetchImpl);
  assert.equal(res.status, 415);
});

test('corpo acima do limite: 413', async () => {
  const { fetchImpl, calls } = fakeServices();
  const res = await handleContactPost(post({ ...valid, message: 'x'.repeat(MAX_BODY_BYTES + 10) }), env, fetchImpl);
  assert.equal(res.status, 413);
  assert.equal(calls.length, 0);
});

test('JSON inválido: 400; dados inválidos: 400 com erros por campo', async () => {
  const { fetchImpl } = fakeServices();
  assert.equal((await handleContactPost(post('{nao json'), env, fetchImpl)).status, 400);
  const res = await handleContactPost(post({ ...valid, email: 'x' }), env, fetchImpl);
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.code, 'invalid');
  assert.ok(body.errors.email);
});

test('honeypot: responde 200 sem enviar e-mail', async () => {
  const { fetchImpl, calls } = fakeServices();
  const res = await handleContactPost(post({ ...valid, website: 'spam' }), env, fetchImpl);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).code, 'ignored');
  assert.equal(calls.length, 0);
});

test('envio válido: 200 e e-mail montado só com dados do servidor', async () => {
  const { fetchImpl, calls } = fakeServices();
  const res = await handleContactPost(post({ ...valid, to: 'atacante@x.com', from: 'falso@x.com' }), env, fetchImpl);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).code, 'sent');
  const mail = calls.find((c) => c.url === 'https://api.resend.com/emails')!;
  const payload = mail.body as Record<string, unknown>;
  assert.deepEqual(payload.to, ['destino@example.com']);
  assert.equal(payload.from, env.CONTACT_FROM_EMAIL);
  assert.equal(payload.reply_to, 'maria@empresa.com');
  assert.equal(mail.headers.authorization, 'Bearer re_test_key');
  assert.equal(mail.headers['idempotency-key'], `portfolio-${valid.idempotencyKey}`);
  assert.match(String(payload.subject), /^\[Portfólio\] Oportunidade profissional/);
});

test('o IP não é enviado em texto ao Redis (só o hash)', async () => {
  const { fetchImpl, calls } = fakeServices();
  await handleContactPost(post(valid), env, fetchImpl);
  const redisBodies = calls.filter((c) => c.url.startsWith('https://redis.example')).map((c) => JSON.stringify(c.body));
  assert.ok(redisBodies.length >= 2);
  for (const b of redisBodies) assert.doesNotMatch(b, /203\.0\.113\.7/);
});

test('mensagem duplicada (mesma chave): 409 sem novo envio', async () => {
  const { fetchImpl, calls } = fakeServices({ idemTaken: true });
  const res = await handleContactPost(post(valid), env, fetchImpl);
  assert.equal(res.status, 409);
  assert.ok(!calls.some((c) => c.url.includes('resend')));
});

test('acima do limite por IP: 429 com Retry-After', async () => {
  const { fetchImpl, calls } = fakeServices({ count: RATE_LIMIT.limit + 1 });
  const res = await handleContactPost(post(valid), env, fetchImpl);
  assert.equal(res.status, 429);
  assert.equal(res.headers.get('retry-after'), String(RATE_LIMIT.windowSeconds));
  assert.ok(!calls.some((c) => c.url.includes('resend')));
});

test('contadores usam transação (multi-exec): SET NX EX e INCR juntos, sem chave sem prazo', async () => {
  const { fetchImpl, calls } = fakeServices();
  await handleContactPost(post(valid), env, fetchImpl);
  const counters = calls.filter((c) => JSON.stringify(c.body).includes('"INCR"'));
  assert.equal(counters.length, 2, 'limite por IP e limite global');
  for (const c of counters) {
    assert.equal(c.url, 'https://redis.example/multi-exec');
    const [set, incr] = c.body as (string | number)[][];
    assert.deepEqual([set[0], set[3], set[5], incr[0]], ['SET', 'EX', 'NX', 'INCR']);
    assert.equal(set[1], incr[1]);
  }
  assert.match(String((counters[1].body as string[][])[1][1]), /^contact:global:\d{4}-\d{2}-\d{2}$/);
});

test('limite global diário: 429 sem enviar e chave liberada', async () => {
  const { fetchImpl, calls } = fakeServices({ globalCount: GLOBAL_DAILY_LIMIT + 1 });
  const res = await handleContactPost(post(valid), env, fetchImpl);
  assert.equal(res.status, 429);
  assert.equal((await res.json()).code, 'global-limit');
  assert.ok(!calls.some((c) => c.url.includes('resend')));
  assert.ok(calls.some((c) => JSON.stringify(c.body).includes('"DEL"')));
});

test('visitante acima do próprio limite não consome a cota global', async () => {
  const { fetchImpl, calls } = fakeServices({ count: RATE_LIMIT.limit + 1 });
  await handleContactPost(post(valid), env, fetchImpl);
  assert.ok(!calls.some((c) => JSON.stringify(c.body).includes('contact:global:')));
});

test('envio rápido demais (robô): 200 sem chamar Redis nem Resend', async () => {
  const { fetchImpl, calls } = fakeServices();
  const res = await handleContactPost(post({ ...valid, startedAt: Date.now() }), env, fetchImpl);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).code, 'ignored');
  assert.equal(calls.length, 0);
});

test('Redis fora do ar: 503 e nada é enviado (falha fechada)', async () => {
  const { fetchImpl, calls } = fakeServices({ redisDown: true });
  const res = await handleContactPost(post(valid), env, fetchImpl);
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'unavailable');
  assert.ok(!calls.some((c) => c.url.includes('resend')));
});

test('falha ou timeout do Resend: 502, nunca sucesso, e a chave é liberada para nova tentativa', async () => {
  for (const mode of ['error', 'timeout'] as const) {
    const { fetchImpl, calls } = fakeServices({ resend: mode });
    const res = await handleContactPost(post(valid), env, fetchImpl);
    assert.equal(res.status, 502, mode);
    assert.equal((await res.json()).ok, false);
    const del = calls.find((c) => JSON.stringify(c.body).includes('"DEL"'));
    assert.ok(del, `${mode}: chave liberada`);
  }
});

test('respostas não são guardadas em cache', async () => {
  const { fetchImpl } = fakeServices();
  const res = await handleContactPost(post(valid), env, fetchImpl);
  assert.equal(res.headers.get('cache-control'), 'no-store');
});
