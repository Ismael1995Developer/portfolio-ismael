/**
 * Limite de envios e proteção contra duplicidade, compartilhados entre todas as instâncias da função,
 * usando o Upstash Redis pela API REST (sem SDK). Nada fica em memória da função.
 *
 * Chaves:
 * - contact:rl:<hmac do IP>          contador por visitante, janela fixa (SET NX EX + INCR numa transação)
 * - contact:global:<AAAA-MM-DD>      contador global do dia (UTC), protege a cota do Resend
 * - contact:idem:<chave>             marca de mensagem já recebida (SET NX EX)
 *
 * Os contadores usam /multi-exec (MULTI/EXEC): SET NX EX e INCR rodam juntos, sem intervalo. No /pipeline
 * a chave podia expirar entre os dois comandos e o INCR recriá-la sem prazo, bloqueando o visitante para sempre.
 */

export interface RedisConfig {
  url: string;
  token: string;
}

type Fetch = typeof fetch;

export class RedisUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RedisUnavailableError';
  }
}

async function pipeline(
  config: RedisConfig,
  commands: (string | number)[][],
  fetchImpl: Fetch,
  endpoint: 'pipeline' | 'multi-exec' = 'pipeline',
): Promise<unknown[]> {
  let res: Response;
  try {
    res = await fetchImpl(`${config.url.replace(/\/$/, '')}/${endpoint}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(4000),
    });
  } catch (error) {
    throw new RedisUnavailableError(`falha de rede: ${(error as Error).name}`);
  }
  if (!res.ok) throw new RedisUnavailableError(`HTTP ${res.status}`);
  const data = (await res.json()) as { result?: unknown; error?: string }[];
  if (!Array.isArray(data) || data.some((d) => d && typeof d === 'object' && 'error' in d && d.error)) {
    throw new RedisUnavailableError('resposta inválida');
  }
  return data.map((d) => d.result);
}

/** HMAC-SHA256 do IP com o token do Redis como chave: o IP nunca é guardado nem registrado em texto. */
export async function hashClient(ip: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(ip));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Soma um ao contador da chave (criando-o com prazo, atomicamente) e diz se ainda está dentro do limite. */
async function consume(config: RedisConfig, key: string, limit: number, windowSeconds: number, fetchImpl: Fetch): Promise<{ allowed: boolean; count: number }> {
  const [, count] = await pipeline(config, [['SET', key, 0, 'EX', windowSeconds, 'NX'], ['INCR', key]], fetchImpl, 'multi-exec');
  const n = Number(count);
  if (!Number.isFinite(n)) throw new RedisUnavailableError('contador inválido');
  return { allowed: n <= limit, count: n };
}

/** Soma um envio para o cliente e diz se ele ainda está dentro do limite da janela. */
export async function consumeRateLimit(
  config: RedisConfig,
  clientHash: string,
  { limit, windowSeconds }: { limit: number; windowSeconds: number },
  fetchImpl: Fetch = fetch,
): Promise<{ allowed: boolean; count: number }> {
  return consume(config, `contact:rl:${clientHash}`, limit, windowSeconds, fetchImpl);
}

/**
 * Limite global de mensagens por dia (UTC), somado só depois que o visitante passou no limite individual:
 * assim um único IP bloqueado não consegue esgotar a cota de todos.
 */
export async function consumeGlobalLimit(config: RedisConfig, limit: number, fetchImpl: Fetch = fetch, now: Date = new Date()): Promise<{ allowed: boolean; count: number }> {
  const day = now.toISOString().slice(0, 10);
  return consume(config, `contact:global:${day}`, limit, 2 * 24 * 3600, fetchImpl);
}

/** Marca a mensagem como recebida. Retorna false se a mesma chave já foi usada (envio duplicado). */
export async function claimIdempotencyKey(config: RedisConfig, key: string, ttlSeconds: number, fetchImpl: Fetch = fetch): Promise<boolean> {
  const [result] = await pipeline(config, [['SET', `contact:idem:${key}`, 1, 'EX', ttlSeconds, 'NX']], fetchImpl);
  return result === 'OK';
}

/** Libera a chave quando o envio falha, para que o visitante possa tentar de novo. */
export async function releaseIdempotencyKey(config: RedisConfig, key: string, fetchImpl: Fetch = fetch): Promise<void> {
  await pipeline(config, [['DEL', `contact:idem:${key}`]], fetchImpl).catch(() => {});
}
