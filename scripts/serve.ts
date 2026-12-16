/**
 * Serve localmente a saída da Vercel (.vercel/output) como em produção: cabeçalhos e redirects do
 * config.json, arquivos estáticos e a função de /api/contact. O adapter da Vercel não oferece `astro preview`.
 *
 * Uso: npm run build && npm run serve        (porta 4329; PORT=xxxx para trocar)
 * Variáveis CONTACT_* / RESEND_* / UPSTASH_* do ambiente são repassadas à função.
 */
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { existsSync, readFileSync, statSync, createReadStream } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Readable } from 'node:stream';

type Route = { src?: string; handle?: string; headers?: Record<string, string>; status?: number; dest?: string; continue?: boolean };

const out = resolve('.vercel/output');
if (!existsSync(join(out, 'config.json'))) {
  console.error('Rode `npm run build` antes: .vercel/output/config.json não existe.');
  process.exit(1);
}
const routes: Route[] = JSON.parse(readFileSync(join(out, 'config.json'), 'utf8')).routes;
const staticDir = join(out, 'static');
const funcDir = join(out, 'functions/_render.func');
const vc = JSON.parse(readFileSync(join(funcDir, '.vc-config.json'), 'utf8'));
const fn: { fetch(req: Request): Promise<Response> } = (await import(pathToFileURL(join(funcDir, vc.handler)).href)).default;

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
};

function findFile(pathname: string): string | null {
  for (const candidate of [pathname, `${pathname}/index.html`, `${pathname}.html`]) {
    const file = resolve(staticDir, `.${candidate}`);
    if (!file.startsWith(staticDir + sep) && file !== staticDir) return null;
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

function sendFile(res: ServerResponse, file: string, status: number, headers: Record<string, string>) {
  res.writeHead(status, { ...headers, 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}

async function callFunction(req: IncomingMessage, res: ServerResponse, headers: Record<string, string>) {
  const url = `http://${req.headers.host}${req.url}`;
  const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
  const reqHeaders = new Headers();
  for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') reqHeaders.set(k, v);
  reqHeaders.set('x-vercel-forwarded-for', req.socket.remoteAddress ?? '127.0.0.1');
  const response = await fn.fetch(
    new Request(url, { method: req.method, headers: reqHeaders, ...(hasBody ? { body: Readable.toWeb(req) as ReadableStream, duplex: 'half' } : {}) }),
  );
  const outHeaders: Record<string, string> = { ...headers };
  response.headers.forEach((v, k) => (outHeaders[k] = v));
  res.writeHead(response.status, outHeaders);
  res.end(Buffer.from(await response.arrayBuffer()));
}

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    const headers: Record<string, string> = {};
    for (const route of routes) {
      if (route.handle === 'filesystem') {
        const file = findFile(pathname);
        if (file) return sendFile(res, file, 200, headers);
        continue;
      }
      if (!route.src) continue;
      const match = new RegExp(route.src).exec(pathname);
      if (!match) continue;
      for (const [k, v] of Object.entries(route.headers ?? {})) headers[k] = v.replace(/\$(\d)/g, (_, i) => match[Number(i)] ?? '');
      if (route.dest === '_render') return await callFunction(req, res, headers);
      if (route.dest) return sendFile(res, join(staticDir, route.dest), route.status ?? 200, headers);
      if (route.status) {
        res.writeHead(route.status, headers);
        return res.end();
      }
      if (!route.continue) break;
    }
    res.writeHead(404, headers);
    res.end('Not Found');
  } catch (error) {
    console.error(error);
    res.writeHead(500);
    res.end('Erro interno');
  }
});

const port = Number(process.env.PORT ?? 4329);
server.listen(port, () => console.log(`Servindo .vercel/output em http://localhost:${port}`));
