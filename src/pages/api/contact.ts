/**
 * POST /api/contact — formulário de contato (Vercel Function). O resto do site continua estático.
 * Variáveis (só no servidor, painel da Vercel): CONTACT_ENABLED, RESEND_API_KEY, CONTACT_FROM_EMAIL,
 * CONTACT_TO_EMAIL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN. Sem elas o envio fica desligado (503).
 * Lógica e proteções: src/lib/contact-handler.ts.
 */
import type { APIRoute } from 'astro';
import { handleContactGet, handleContactMethodNotAllowed, handleContactPost, type ContactEnv } from '../../lib/contact-handler.ts';

export const prerender = false;

// Lido em tempo de execução (nunca embutido no build nem enviado ao navegador).
const env = (): ContactEnv => process.env as ContactEnv;

export const GET: APIRoute = () => handleContactGet(env());

export const POST: APIRoute = ({ request }) => handleContactPost(request, env());

export const ALL: APIRoute = () => handleContactMethodNotAllowed();
