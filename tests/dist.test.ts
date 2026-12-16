// Requer `npm run build` antes. Verifica a saída do adapter da Vercel em .vercel/output/
// (páginas estáticas em static/, rotas e cabeçalhos em config.json).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { siteUrl, isIndexable } from '../src/config/site.ts';
import { securityHeaders } from '../src/config/security-headers.ts';
import { getNavigation, navigation, projectPath, sectionPath } from '../src/data/navigation.ts';
import { langs } from '../src/i18n/langs.ts';

const OUT = '.vercel/output';
const STATIC = `${OUT}/static`;

// projects.ts importa imagens (só o Astro resolve); os slugs são lidos do fonte.
const projects = [...readFileSync('src/data/projects.ts', 'utf8').matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => ({ slug: m[1] }));

/** Caminho do HTML de uma rota (as páginas saem como pasta/index.html). */
const pageFile = (path: string) => (path === '/' ? `${STATIC}/index.html` : `${STATIC}${path}/index.html`);
const read = (path: string) => readFileSync(pageFile(path), 'utf8');

const html = read('/');
const config = JSON.parse(readFileSync(`${OUT}/config.json`, 'utf8')) as {
  routes: { src?: string; headers?: Record<string, string>; status?: number; dest?: string; continue?: boolean; handle?: string }[];
};
const count = (src: string, re: RegExp) => (src.match(re) ?? []).length;
const allPages = langs.flatMap((lang) => [
  ...getNavigation(lang).map((n) => n.path),
  ...projects.map((p) => projectPath(p.slug, lang)),
  lang === 'en' ? '/en/resume' : '/curriculo',
]);
const enHtml = read('/en');
// Textos da interface em português que não podem sobrar nas páginas em inglês.
const PT_LEFTOVERS =
  /Ver estudo de caso|Navegação estrutural|Próximo projeto|Projeto anterior|Resumo do projeto|Código no GitHub|Tecnologias de |Entrar em contato|Baixar currículo|Capturas reais|Como as partes|Decisões de engenharia|abre em nova aba|Em produção|Em desenvolvimento/;

test('página inicial: idioma, uma única H1 e título/descrição de SEO', () => {
  assert.match(html, /<html lang="pt-BR"/);
  assert.equal(count(html, /<h1[\s>]/g), 1);
  assert.match(html, /<title>José Ismael Correia \| Desenvolvedor Full Stack &amp; Analista de Sistemas<\/title>/);
  assert.match(html, /<meta name="description" content="José Ismael Correia, desenvolvedor Full Stack/);
});

test('menu com endereços limpos: cada seção existe e tem página própria (sem “#”)', () => {
  for (const { id } of navigation) {
    assert.match(html, new RegExp(`<section id="${id}"`), `seção #${id}`);
    const path = sectionPath(id);
    assert.match(html, new RegExp(`href="${path}"`), `link ${path}`);
    if (path !== '/') {
      const page = read(path);
      assert.match(page, new RegExp(`<section id="${id}"`));
      if (siteUrl) {
        assert.equal(page.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${siteUrl}/`, `${path}: canonical da home`);
        assert.doesNotMatch(readFileSync(`${STATIC}/sitemap-0.xml`, 'utf8'), new RegExp(`${siteUrl}${path}<`), `${path} fora do sitemap`);
      }
    }
  }
});

test('inglês: idioma, título, uma H1, seções com endereços /en e nada da interface em português', () => {
  assert.match(enHtml, /<html lang="en"/);
  assert.equal(count(enHtml, /<h1[\s>]/g), 1);
  assert.match(enHtml, /<title>José Ismael Correia \| Full Stack Developer &amp; Systems Analyst<\/title>/);
  assert.match(enHtml, /I build software, integrate systems and improve processes with technology\./);
  for (const item of getNavigation('en')) {
    assert.match(enHtml, new RegExp(`<section id="${item.id}"`), `seção #${item.id}`);
    assert.match(enHtml, new RegExp(`href="${item.path}"`), `link ${item.path}`);
    if (item.path !== '/en') {
      const page = read(item.path);
      assert.match(page, /<html lang="en"/);
      if (siteUrl) assert.equal(page.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${siteUrl}/en`, `${item.path}: canonical da home em inglês`);
    }
  }
  for (const path of allPages.filter((p) => p.startsWith('/en'))) assert.doesNotMatch(read(path), PT_LEFTOVERS, path);
});

test('seletor de idioma leva à mesma página no outro idioma', () => {
  const pairs: [string, string][] = [
    ['/', '/en'],
    ['/projetos', '/en/projects'],
    ['/contato', '/en/contact'],
    ['/projetos/legispro', '/en/projects/legispro'],
    ['/curriculo', '/en/resume'],
  ];
  for (const [pt, en] of pairs) {
    if (pt !== '/curriculo') {
      assert.match(read(pt).match(/<a[^>]*data-lang-switch[^>]*>/)?.[0] ?? '', new RegExp(`href="${en}"[^>]*hreflang="en"`), pt);
      assert.match(read(en).match(/<a[^>]*data-lang-switch[^>]*>/)?.[0] ?? '', new RegExp(`href="${pt}"[^>]*hreflang="pt-BR"`), en);
    }
  }
});

test('hreflang: cada página indexável aponta para as duas versões e para x-default', () => {
  if (!siteUrl) return;
  for (const [path, alt] of [
    ['/', '/en'],
    ['/projetos/legispro', '/en/projects/legispro'],
  ]) {
    for (const page of [read(path), read(alt)]) {
      assert.match(page, new RegExp(`<link rel="alternate" hreflang="pt-BR" href="${siteUrl}${path === '/' ? '/' : path}"`));
      assert.match(page, new RegExp(`<link rel="alternate" hreflang="en" href="${siteUrl}${alt}"`));
      assert.match(page, /<link rel="alternate" hreflang="x-default"/);
    }
  }
  const sitemap = readFileSync(`${STATIC}/sitemap-0.xml`, 'utf8');
  assert.match(sitemap, new RegExp(`${siteUrl}/en/projects/legispro<`));
  assert.match(sitemap, /hreflang="en"/);
  assert.doesNotMatch(sitemap, /\/en\/resume<|\/en\/about</);
});

test('indicadores logo após o topo, com os valores finais no HTML (sem JS e leitores de tela)', () => {
  const metrics = (page: string) => page.slice(page.indexOf('aria-labelledby="metrics-title"'), page.indexOf('id="sobre"'));
  const pt = metrics(html);
  for (const value of ['7.000+', '~1.800', '12', '2016']) assert.ok(pt.includes(value), `pt: ${value}`);
  assert.match(pt, /registros de CRM/);
  const en = metrics(enHtml);
  for (const value of ['7,000+', '~1,800', '12', '2016']) assert.ok(en.includes(value), `en: ${value}`);
  assert.ok(html.indexOf('metrics-title') < html.indexOf('id="sobre"') && html.indexOf('metrics-title') > html.indexOf('id="inicio"'));
});

test('decisões de engenharia nos principais estudos de caso, com trechos de código revisados e link para o GitHub', () => {
  for (const slug of ['legispro', 'leadforge-os', 'integracoes-myfamily']) {
    for (const lang of langs) {
      const page = read(projectPath(slug, lang));
      assert.match(page, /id="engenharia"/, `${lang} ${slug}`);
      assert.match(page, lang === 'en' ? /Engineering decisions/ : /Decisões de engenharia/);
    }
  }
  for (const slug of ['legispro', 'leadforge-os']) {
    const page = read(projectPath(slug, 'pt-BR'));
    assert.match(page, /href="https:\/\/github\.com\/Ismael1995Developer\/[^"]+\/blob\/main\//, `${slug}: link do arquivo`);
    const code = [...page.matchAll(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)].map((m) => m[1]).join('\n');
    assert.ok(code.length > 200, `${slug}: trecho de código`);
    assert.doesNotMatch(code, /secret|password|senha|token|api[_-]?key\s*[:=]|DATABASE_URL|https?:\/\/(?!github)/i, `${slug}: sem segredos nem endereços`);
  }
  // Corporativos: decisões sem código.
  assert.doesNotMatch(read('/projetos/integracoes-myfamily'), /<pre/);
});

test('galeria: capturas reais com ampliação (dialog) no LegisPro e no LeadForge OS', () => {
  for (const slug of ['legispro', 'leadforge-os', 'karine-paulino-advocacia']) {
    for (const lang of langs) {
      const page = read(projectPath(slug, lang));
      assert.match(page, /<dialog[^>]*data-lightbox/, `${lang} ${slug}: dialog`);
      assert.equal(count(page, /data-gallery-open/g), 2, `${lang} ${slug}: desktop e celular`);
      for (const [tag] of page.matchAll(/<a[^>]*data-gallery-open[^>]*>/g)) assert.match(tag, /href="\/_astro\/[^"]+\.webp"/);
    }
  }
});

test('nenhum link aponta para “#” (exceto o pular para o conteúdo)', () => {
  const hrefs = [...html.matchAll(/href="([^"]*#[^"]*)"/g)].map((m) => m[1]).filter((h) => h !== '#conteudo');
  assert.deepEqual(hrefs, []);
});

test('um estudo de caso por projeto (12) em cada idioma, todos linkados na home, com seções e navegação', () => {
  assert.equal(projects.length, 12);
  for (const lang of langs) {
    const home = lang === 'en' ? enHtml : html;
    for (const p of projects) {
      const path = projectPath(p.slug, lang);
      assert.ok(existsSync(pageFile(path)), path);
      assert.match(home, new RegExp(`href="${path}"`));
      const page = read(path);
      assert.equal(count(page, /<h1[\s>]/g), 1, `${path}: uma H1`);
      for (const id of ['contexto', 'problema', 'solucao', 'funcionalidades']) assert.match(page, new RegExp(`id="${id}"`), `${path}: #${id}`);
      assert.match(page, lang === 'en' ? /Next project/ : /Próximo projeto/, `${path}: navegação`);
    }
  }
});

test('cada estudo de caso tem título e descrição próprios', () => {
  const caseTitles = projects.map((p) => read(`/projetos/${p.slug}`).match(/<title>([^<]+)<\/title>/)?.[1]);
  const caseDescriptions = projects.map((p) => read(`/projetos/${p.slug}`).match(/<meta name="description" content="([^"]+)"/)?.[1]);
  assert.ok(caseTitles.every(Boolean) && caseDescriptions.every(Boolean));
  assert.equal(new Set(caseTitles).size, caseTitles.length);
  assert.equal(new Set(caseDescriptions).size, caseDescriptions.length);
});

test('home: 6 projetos em destaque e o restante atrás de “Ver todos”', () => {
  assert.equal(count(html, /class="[^"]*card--extra/g), projects.length - 6);
  assert.match(html, new RegExp(`Ver todos os projetos \\(${projects.length}\\)`));
});

test('estudos de caso da MyFamily marcam diagramas como ilustrativos e não publicam IDs internos', () => {
  for (const slug of ['integracoes-myfamily', 'qualidade-dados-crm-myfamily', 'ia-atendimento-myfamily']) {
    const page = read(`/projetos/${slug}`);
    assert.match(page, /ilustrativ/i, `${slug}: diagrama ilustrativo`);
    assert.doesNotMatch(page, /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i, `${slug}: sem GUIDs`);
  }
});

test('toda imagem tem atributo alt e nenhum atributo style inline (bloqueado pela CSP)', () => {
  for (const path of allPages) {
    const page = read(path);
    for (const [tag] of page.matchAll(/<img\b[^>]*>/g)) assert.match(tag, /\salt(="|[\s>])/, `${path}: ${tag.slice(0, 80)}`);
    assert.doesNotMatch(page, /<[a-z][^>]*\sstyle="/i, `${path}: style inline`);
  }
});

test('links externos abrem com rel="noopener noreferrer"', () => {
  for (const path of ['/', '/projetos/legispro', '/en', '/en/projects/legispro']) {
    for (const [tag] of read(path).matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="noopener noreferrer"/, `${path}: ${tag}`);
  }
});

test('contato: e-mail e WhatsApp publicados, mensagem do WhatsApp codificada, sem telefone em tel:', () => {
  assert.match(html, /href="mailto:[^"@]+@[^"]+"/);
  const wa = html.match(/href="(https:\/\/wa\.me\/(\d+)\?text=([^"]+))"/);
  assert.ok(wa, 'link do WhatsApp');
  assert.equal(wa[2], '5554991492210');
  assert.match(decodeURIComponent(wa[3]), /^Olá, Ismael! Conheci seu portfólio/);
  assert.doesNotMatch(wa[3], /\s/);
  assert.doesNotMatch(html, /href="tel:/);
  const waEn = enHtml.match(/href="https:\/\/wa\.me\/\d+\?text=([^"]+)"/);
  assert.match(decodeURIComponent(waEn?.[1] ?? ''), /^Hi Ismael! I found your portfolio/);
});

test('CSS: tokens de design e fonte substituta chegam ao build (um @import fora do topo seria descartado)', () => {
  for (const path of ['/', '/en']) {
    const page = read(path);
    assert.match(page, /--font-sans:/, `${path}: tokens.css ausente`);
    assert.match(page, /color-scheme:\s*light dark/, `${path}: tema ausente`);
    assert.match(page, /Geist Fallback/, `${path}: fonte substituta ausente`);
  }
});

test('nenhuma credencial do formulário vai para o HTML ou para os scripts do navegador', () => {
  const assets = readdirSync(`${STATIC}/_astro`).filter((f) => f.endsWith('.js'));
  const sources = [html, ...assets.map((f) => readFileSync(`${STATIC}/_astro/${f}`, 'utf8'))];
  for (const src of sources) {
    assert.doesNotMatch(src, /RESEND_API_KEY|UPSTASH_REDIS_REST_TOKEN|CONTACT_TO_EMAIL|api\.resend\.com/);
  }
});

test('currículos em PDF (português e inglês) publicados e páginas do currículo sem documentos pessoais', () => {
  for (const [page, file, path] of [
    [html, 'curriculo-jose-ismael-correia.pdf', '/curriculo'],
    [enHtml, 'resume-jose-ismael-correia-en.pdf', '/en/resume'],
  ]) {
    const pdf = readFileSync(`${STATIC}/documents/${file}`);
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    assert.match(page, new RegExp(`href="/documents/${file.replace(/\./g, '\\.')}"[^>]*download`));
    const cv = read(path);
    assert.doesNotMatch(cv, /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/, 'CPF');
    assert.doesNotMatch(cv, /\bCPF\b|\bRG\b|CEP/i);
    assert.match(cv, /name="robots" content="noindex/);
  }
});

test('canonical, JSON-LD e sitemap só existem com URL pública; prévias ficam fora do Google', () => {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (siteUrl) {
    assert.equal(canonical, `${siteUrl}/`);
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(ld, 'JSON-LD ausente');
    const types = JSON.parse(ld)['@graph'].map((n: { '@type': string }) => n['@type']);
    assert.deepEqual(types, ['Person', 'WebSite']);
    const caseLd = read('/projetos/legispro').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(caseLd, 'JSON-LD do estudo de caso');
    const caseTypes = JSON.parse(caseLd)['@graph'].map((n: { '@type': string }) => n['@type']);
    assert.ok(caseTypes.includes('BreadcrumbList'));
    assert.ok(existsSync(`${STATIC}/sitemap-index.xml`));
    assert.doesNotMatch(readFileSync(`${STATIC}/sitemap-0.xml`, 'utf8'), /\/curriculo</);
    assert.equal(enHtml.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${siteUrl}/en`);
  } else {
    assert.equal(canonical, undefined);
    assert.ok(!existsSync(`${STATIC}/sitemap-index.xml`));
  }
  const robots = readFileSync(`${STATIC}/robots.txt`, 'utf8');
  if (isIndexable) {
    assert.doesNotMatch(html, /name="robots" content="noindex/);
    assert.match(robots, /Allow: \//);
  } else {
    assert.match(html, /name="robots" content="noindex/);
    assert.match(robots, /Disallow: \//);
  }
});

test('CSP com hashes, sem unsafe-inline', () => {
  for (const path of ['/', '/projetos/legispro', '/en', '/en/projects/legispro']) {
    const csp = read(path).match(/http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
    assert.ok(csp, `${path}: meta CSP ausente`);
    assert.match(csp, /script-src[^;]*'sha/);
    assert.doesNotMatch(csp, /unsafe-inline/);
  }
});

test('Vercel: cabeçalhos de segurança em todas as rotas, antes do sistema de arquivos', () => {
  const idx = config.routes.findIndex((r) => r.src === '^/(.*)$' && r.continue);
  const fs = config.routes.findIndex((r) => r.handle === 'filesystem');
  assert.ok(idx >= 0 && idx < fs);
  assert.deepEqual(config.routes[idx].headers, securityHeaders);
  assert.match(securityHeaders['Strict-Transport-Security'], /max-age=\d+/);
  assert.equal(securityHeaders['X-Content-Type-Options'], 'nosniff');
});

test('Vercel: endereço antigo /projetos/websites redireciona com 301; só /api/contact é dinâmico', () => {
  const redirect = config.routes.find((r) => r.src === '^/projetos/websites$');
  assert.equal(redirect?.status, 301);
  assert.equal(redirect?.headers?.Location, '/projetos');
  const dynamic = config.routes.filter((r) => r.dest === '_render').map((r) => r.src);
  assert.ok(dynamic.includes('^/api/contact$'));
  assert.ok(dynamic.every((src) => /api\/contact|_image|_server-islands/.test(src ?? '')), dynamic.join(', '));
});

test('404 e robots.txt gerados; 404 não indexável', () => {
  assert.match(readFileSync(`${STATIC}/404.html`, 'utf8'), /noindex/);
  assert.ok(existsSync(`${STATIC}/robots.txt`));
});
