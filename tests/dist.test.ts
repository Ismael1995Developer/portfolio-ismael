// Requer `npm run build` antes. Verifica o HTML gerado em dist/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { siteUrl } from '../src/config/site.ts';
import { navigation, sectionPath } from '../src/data/navigation.ts';

// projects.ts importa imagens (só o Astro resolve); os slugs são lidos do fonte.
const projects = [...readFileSync('src/data/projects.ts', 'utf8').matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => ({ slug: m[1] }));

const html = readFileSync('dist/index.html', 'utf8');
const count = (src: string, re: RegExp) => (src.match(re) ?? []).length;

test('página inicial: idioma, uma única H1 e título/descrição de SEO', () => {
  assert.match(html, /<html lang="pt-BR"/);
  assert.equal(count(html, /<h1[\s>]/g), 1);
  assert.match(html, /<title>José Ismael Correia \| Desenvolvedor Full Stack e Analista de Sistemas<\/title>/);
  assert.match(html, /<meta name="description" content="Conheça José Ismael Correia/);
});

test('menu com endereços limpos: cada seção existe e tem página própria (sem “#”)', () => {
  for (const { id } of navigation) {
    assert.match(html, new RegExp(`<section id="${id}"`), `seção #${id}`);
    const path = sectionPath(id);
    assert.match(html, new RegExp(`href="${path}"`), `link ${path}`);
    if (path !== '/') {
      const page = readFileSync(`dist${path}.html`, 'utf8');
      assert.match(page, new RegExp(`<section id="${id}"`));
      if (siteUrl) {
        assert.equal(page.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${siteUrl}/`, `${path}: canonical da home`);
        assert.doesNotMatch(readFileSync('dist/sitemap-0.xml', 'utf8'), new RegExp(`${siteUrl}${path}<`), `${path} fora do sitemap`);
      }
    }
  }
});

test('nenhum link aponta para “#” (exceto o pular para o conteúdo)', () => {
  const hrefs = [...html.matchAll(/href="([^"]*#[^"]*)"/g)].map((m) => m[1]).filter((h) => h !== '#conteudo');
  assert.deepEqual(hrefs, []);
});

test('um estudo de caso gerado por projeto, todos linkados na home', () => {
  assert.equal(projects.length, 8);
  for (const p of projects) {
    assert.ok(existsSync(`dist/projetos/${p.slug}.html`), p.slug);
    assert.match(html, new RegExp(`href="/projetos/${p.slug}"`));
    const page = readFileSync(`dist/projetos/${p.slug}.html`, 'utf8');
    assert.equal(count(page, /<h1[\s>]/g), 1);
  }
});

test('toda imagem tem atributo alt', () => {
  const pages = ['dist/index.html', ...readdirSync('dist/projetos').map((f) => `dist/projetos/${f}`)];
  for (const file of pages) {
    for (const [tag] of readFileSync(file, 'utf8').matchAll(/<img\b[^>]*>/g)) assert.match(tag, /\salt(="|[\s>])/, `${file}: ${tag.slice(0, 80)}`);
  }
});

test('links externos abrem com rel="noopener noreferrer"', () => {
  for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="noopener noreferrer"/);
});

test('nenhum e-mail ou telefone publicado sem confirmação', () => {
  assert.doesNotMatch(html, /mailto:/);
  assert.doesNotMatch(html, /wa\.me\//);
  assert.doesNotMatch(html, /tel:/);
});

test('canonical, JSON-LD e sitemap só existem com URL pública', () => {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (siteUrl) {
    assert.equal(canonical, `${siteUrl}/`);
    assert.ok(existsSync('dist/sitemap-index.xml'));
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(ld, 'JSON-LD ausente');
    const types = JSON.parse(ld)['@graph'].map((n: { '@type': string }) => n['@type']);
    assert.deepEqual(types, ['Person', 'WebSite']);
  } else {
    assert.equal(canonical, undefined);
    assert.match(html, /name="robots" content="noindex/);
    assert.ok(!existsSync('dist/sitemap-index.xml'));
  }
});

test('CSP com hashes, sem unsafe-inline', () => {
  const csp = html.match(/http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
  assert.ok(csp, 'meta CSP ausente');
  assert.match(csp, /script-src[^;]*'sha/);
  assert.doesNotMatch(csp, /unsafe-inline/);
});

test('404 e robots.txt gerados; 404 não indexável', () => {
  assert.match(readFileSync('dist/404.html', 'utf8'), /noindex/);
  assert.ok(existsSync('dist/robots.txt'));
});
