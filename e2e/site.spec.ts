import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SHOTS = process.env.SHOTS_DIR;
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const PROJECTS = 12;
const FEATURED = 6;

/** Coleta erros de console e de página (inclui violações de CSP, que o Chrome registra como erro). */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

/** Rola até o fim para revelar todas as seções. */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    // O IntersectionObserver das entradas dispara depois do último passo: dá tempo para ele iniciar as animações.
    await new Promise((r) => setTimeout(r, 300));
  });
  // Espera as animações de entrada (finitas) terminarem: o axe mede contraste com a opacidade do momento.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
        .map((a) => a.finished.catch(() => undefined)),
    ),
  );
}

const isDesktopNav = (width: number) => width >= 1100;

for (const scheme of ['dark', 'light'] as const) {
  test(`home (${scheme}): sem erros de console/CSP, sem rolagem horizontal e sem violações de acessibilidade`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: scheme });
    const errors = watchErrors(page);
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('José Ismael Correia');
    // Sem escolha salva vale a preferência do sistema (sem atributo data-theme); o botão reflete o tema atual.
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /./);
    await expect(page.locator('[data-theme-toggle]').first()).toHaveAttribute('aria-pressed', String(scheme === 'dark'));
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const lum = bg.match(/\d+/g)!.slice(0, 3).map(Number).reduce((a, b) => a + b, 0);
    expect(scheme === 'dark' ? lum < 150 : lum > 600).toBe(true);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    await scrollThrough(page);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/home-${scheme}-${info.project.name}.png`, fullPage: true });

    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

for (const slug of ['legispro', 'integracoes-myfamily', 'karine-paulino-advocacia']) {
  test(`estudo de caso ${slug}: estrutura e acessibilidade`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(`/projetos/${slug}`);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const heading of ['Contexto', 'Problema', 'Solução', 'Funcionalidades']) {
      await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
    }
    await expect(page.getByRole('link', { name: /Próximo projeto/ })).toBeVisible();
    await scrollThrough(page);
    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('estudo de caso da MyFamily mostra resultados autorizados e diagrama ilustrativo', async ({ page }) => {
  await page.goto('/projetos/integracoes-myfamily');
  await expect(page.locator('h1')).toContainText('MyFamily');
  await expect(page.getByText(/1\.800 produtos/).first()).toBeVisible();
  await expect(page.locator('.diagram__note')).toContainText(/ilustrativ/i);
  await expect(page.locator('.diagram__note')).toBeVisible();
});

test('tema: alterna, persiste após recarregar e é aplicado antes da pintura', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const toggle = page.locator('[data-theme-toggle]').first();
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');

  // Na recarga, o atributo já precisa estar no <html> no primeiro HTML processado (script inline no <head>).
  const themeAtFirstParse = page.waitForEvent('domcontentloaded').then(() => page.evaluate(() => document.documentElement.dataset.theme));
  await page.reload();
  expect(await themeAtFirstParse).toBe('light');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const [r, g, b] = bg.match(/\d+/g)!.map(Number);
  expect(r + g + b).toBeGreaterThan(600); // fundo claro
});

test('projetos: destaques, “ver todos” e filtros', async ({ page }) => {
  await page.goto('/projetos');
  const cards = page.locator('[data-project-grid] > li');
  await expect(cards).toHaveCount(PROJECTS);
  await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(FEATURED);

  const more = page.locator('[data-more]');
  await expect(more).toHaveText(`Ver todos os projetos (${PROJECTS})`);
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await more.click();
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(PROJECTS);

  const websites = page.getByRole('button', { name: 'Websites' });
  await websites.click();
  await expect(websites).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(3);
  await expect(page.locator('[data-filter-status]')).toHaveText('3 projetos exibidos');

  await page.getByRole('button', { name: 'Todos' }).click();
  await expect(page.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'true');
});

test('menu: mobile abre/fecha com teclado; desktop marca a seção ativa', async ({ page }) => {
  await page.goto('/');
  const width = page.viewportSize()!.width;
  if (isDesktopNav(width)) {
    await page.evaluate(() => document.getElementById('experiencia')!.scrollIntoView());
    await expect(page.locator('[data-nav-link="experiencia"]')).toHaveAttribute('aria-current', 'location');
    return;
  }
  const toggle = page.locator('[data-menu-toggle]');
  await expect(page.locator('#site-nav')).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#site-nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.locator('#site-nav').getByRole('link', { name: 'Projetos', exact: true }).click();
  await expect(page.locator('#site-nav')).toBeHidden();
  await expect(page).toHaveURL(/\/projetos$/);
});

test('alvos de toque dos controles principais têm pelo menos 44 px', async ({ page }) => {
  await page.goto('/');
  const width = page.viewportSize()!.width;
  const selectors = ['[data-theme-toggle]', '[data-wa-float]', '.hero .btn'];
  if (!isDesktopNav(width)) selectors.push('[data-menu-toggle]');
  for (const sel of selectors) {
    const els = page.locator(sel);
    const n = await els.count();
    for (let i = 0; i < n; i++) {
      const box = await els.nth(i).boundingBox();
      if (!box) continue;
      expect(box.height, `${sel} #${i}`).toBeGreaterThanOrEqual(44);
      expect(box.width, `${sel} #${i}`).toBeGreaterThanOrEqual(44);
    }
  }
});

test('WhatsApp flutuante: mensagem codificada e some na seção de contato', async ({ page }) => {
  await page.goto('/');
  const float = page.locator('[data-wa-float]');
  await expect(float).toBeVisible();
  const href = (await float.getAttribute('href'))!;
  expect(href).toMatch(/^https:\/\/wa\.me\/5554991492210\?text=/);
  expect(decodeURIComponent(href.split('text=')[1])).toMatch(/^Olá, Ismael! Conheci seu portfólio/);
  await expect(float).toHaveAttribute('target', '_blank');

  await page.evaluate(() => document.getElementById('contato')!.scrollIntoView());
  await expect(float).toHaveAttribute('data-hidden', 'true');
  await expect(float).toHaveAttribute('tabindex', '-1');
});

test('currículo em PDF disponível para download', async ({ page, request }) => {
  await page.goto('/contato');
  const link = page.locator('#contato a[download]').first();
  const href = (await link.getAttribute('href'))!;
  expect(href).toBe('/documents/curriculo-jose-ismael-correia.pdf');
  const res = await request.get(href);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
  expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('formulário: com o envio desligado no servidor, oferece WhatsApp e e-mail sem simular sucesso', async ({ page }) => {
  await page.goto('/contato');
  const form = page.locator('[data-contact-form]');
  await expect(form.locator('[data-disabled-notice]')).toBeVisible();
  await expect(form.locator('[data-submit]')).toBeHidden();
  await expect(form.locator('[data-send-mail]')).toBeVisible();
  await expect(form.locator('[data-send-whatsapp]')).toBeVisible();

  // WhatsApp sem nome/mensagem: mostra erros em vez de abrir conversa vazia.
  await form.locator('[data-send-whatsapp]').click();
  await expect(form.locator('[data-error-summary]')).toBeVisible();
  await expect(page.locator('#cf-name')).toHaveAttribute('aria-invalid', 'true');

  await page.fill('#cf-name', 'Maria Souza');
  await page.selectOption('#cf-subject', 'oportunidade');
  await page.fill('#cf-message', 'Olá! Gostaria de conversar sobre uma vaga.');
  const popup = page.waitForEvent('popup');
  await form.locator('[data-send-whatsapp]').click();
  const wa = await popup;
  expect(wa.url()).toMatch(/wa\.me\/5554991492210|api\.whatsapp\.com|whatsapp\.com/);
  await wa.close();
});

test.describe('formulário com o envio ativo (API simulada)', () => {
  async function setup(page: Page, post: { status: number; body: unknown } | 'abort') {
    const posts: unknown[] = [];
    await page.route('**/api/contact', async (route) => {
      if (route.request().method() === 'GET') return route.fulfill({ json: { enabled: true } });
      posts.push(route.request().postDataJSON());
      if (post === 'abort') return route.abort('failed');
      return route.fulfill({ status: post.status, json: post.body });
    });
    await page.goto('/contato');
    await expect(page.locator('[data-submit]')).toBeVisible();
    return posts;
  }

  async function fill(page: Page) {
    await page.fill('#cf-name', 'Maria Souza');
    await page.fill('#cf-email', 'maria@empresa.com');
    await page.selectOption('#cf-subject', 'desenvolvimento');
    await page.fill('#cf-message', 'Preciso de um sistema para o meu escritório.');
  }

  test('campos inválidos: resumo de erros com foco e mensagens ligadas aos campos', async ({ page }) => {
    const posts = await setup(page, { status: 200, body: { ok: true, code: 'sent' } });
    await page.locator('[data-submit]').click();
    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(page.locator('#cf-email')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#cf-email-error')).not.toBeEmpty();
    await summary.getByRole('button', { name: /E-mail/ }).click();
    await expect(page.locator('#cf-email')).toBeFocused();
    expect(posts).toHaveLength(0);
  });

  test('falha no envio: mensagem de erro, texto preservado e botão de nova tentativa', async ({ page }) => {
    await setup(page, { status: 502, body: { ok: false, code: 'send-failed' } });
    await fill(page);
    await page.locator('[data-submit]').click();
    await expect(page.locator('[data-status]')).toContainText('Não foi possível enviar');
    await expect(page.locator('[data-retry]')).toBeVisible();
    await expect(page.locator('#cf-message')).toHaveValue('Preciso de um sistema para o meu escritório.');
    await expect(page.locator('[data-status]')).not.toContainText('enviada');
  });

  test('erro de rede também não mostra sucesso', async ({ page }) => {
    await setup(page, 'abort');
    await fill(page);
    await page.locator('[data-submit]').click();
    await expect(page.locator('[data-retry]')).toBeVisible();
    await expect(page.locator('#cf-name')).toHaveValue('Maria Souza');
  });

  test('sucesso: confirma, limpa o formulário e envia chave de idempotência', async ({ page }) => {
    const posts = await setup(page, { status: 200, body: { ok: true, code: 'sent' } });
    await fill(page);
    await page.locator('[data-submit]').click();
    await expect(page.locator('[data-status]')).toContainText('Mensagem enviada');
    await expect(page.locator('#cf-name')).toHaveValue('');
    expect(posts).toHaveLength(1);
    const sent = posts[0] as Record<string, string>;
    expect(sent.email).toBe('maria@empresa.com');
    expect(sent.idempotencyKey).toMatch(/^[0-9a-f-]{36}$/);
    expect(sent.website).toBe('');
  });

  test('limite atingido (429): avisa sem simular sucesso', async ({ page }) => {
    await setup(page, { status: 429, body: { ok: false, code: 'rate-limited' } });
    await fill(page);
    await page.locator('[data-submit]').click();
    await expect(page.locator('[data-status]')).toContainText('Muitas mensagens');
  });
});

test('sem JavaScript: conteúdo, todos os projetos e canais de contato visíveis', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(PROJECTS);
  await page.locator('#contato').scrollIntoViewIfNeeded();
  await expect(page.locator('#contato a[href^="mailto:"]').first()).toBeVisible();
  await expect(page.locator('#contato a[href^="https://wa.me/"]').first()).toBeVisible();
  await expect(page.locator('[data-contact-form]')).toBeHidden();
  const opacity = await page.locator('#experiencia [data-reveal]').first().evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe('1');
  await context.close();
});

test('com movimento reduzido o conteúdo aparece sem animação e o botão de pausa some', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/contato');
  const opacity = await page.locator('#contato [data-reveal]').first().evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe('1');
  const behavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  expect(behavior).toBe('auto');
  await expect(page.locator('[data-motion-toggle]')).toBeHidden();
  await context.close();
});

test('pausar animações: alterna e persiste', async ({ page }) => {
  await page.goto('/');
  const toggle = page.locator('[data-motion-toggle]');
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'paused');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'paused');
});

test('skip link leva ao conteúdo e o foco é visível', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(skip).toBeFocused();
  const outline = await skip.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe('none');
});

test('endereços limpos, link antigo com “#” e redirecionamento de /projetos/websites', async ({ page }) => {
  await page.goto('/projetos');
  await expect(page.locator('#projetos')).toBeInViewport();
  await page.goto('/#contato');
  await expect(page).toHaveURL(/\/contato$/);
  await page.goto('/');
  if (!isDesktopNav(page.viewportSize()!.width)) await page.locator('[data-menu-toggle]').click();
  await page.locator('[data-nav-link="experiencia"]').click();
  await expect(page).toHaveURL(/\/experiencia$/);
  await expect(page.locator('#experiencia')).toBeInViewport();
  await page.goto('/projetos/legispro');
  await page.getByRole('link', { name: 'Voltar aos projetos' }).click();
  await expect(page).toHaveURL(/\/projetos$/);
  await expect(page.locator('#projetos')).toBeInViewport();
  await page.goto('/projetos/websites');
  await expect(page).toHaveURL(/\/projetos$/);
});

test('cabeçalhos de segurança e API de contato desligada no servidor local', async ({ request }) => {
  const home = await request.get('/');
  expect(home.headers()['x-frame-options']).toBe('DENY');
  expect(home.headers()['x-content-type-options']).toBe('nosniff');
  const api = await request.get('/api/contact');
  expect(api.status()).toBe(200);
  expect(await api.json()).toEqual({ enabled: false });
  const post = await request.post('/api/contact', { data: {} });
  expect(post.status()).toBe(503);
});

test('página 404', async ({ page }) => {
  const res = await page.goto('/nao-existe');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Página não encontrada');
});

// ---------- V3: inglês, galeria, decisões de engenharia e indicadores ----------

for (const scheme of ['dark', 'light'] as const) {
  test(`home em inglês (${scheme}): sem erros, sem rolagem horizontal e sem violações de acessibilidade`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    const errors = watchErrors(page);
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toContainText('José Ismael Correia');
    await expect(page.getByText('I build software, integrate systems and improve processes with technology.')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await scrollThrough(page);
    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('estudo de caso em inglês (LegisPro): decisões de engenharia com código, galeria e acessibilidade', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/en/projects/legispro');
  for (const heading of ['Context', 'Problem', 'Solution', 'Engineering decisions', 'Gallery']) {
    await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
  }
  await expect(page.locator('.code pre').first()).toContainText('requireTenantPermission');
  await scrollThrough(page);
  const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  // Código sem rolagem horizontal da página no celular.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test('galeria: amplia a captura num diálogo, fecha com Esc e devolve o foco', async ({ page }) => {
  await page.goto('/projetos/legispro');
  const thumb = page.locator('[data-gallery-open]').first();
  await thumb.scrollIntoViewIfNeeded();
  await thumb.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('[data-lightbox]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toHaveAttribute('alt', /LegisPro/);
  await expect.poll(() => dialog.locator('img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await expect(page.locator('#lightbox-caption')).toHaveText('Computador');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(thumb).toBeFocused();
  // Botão de fechar.
  await thumb.click();
  await expect(dialog).toBeVisible();
  await page.getByRole('button', { name: 'Fechar' }).click();
  await expect(dialog).toBeHidden();
});

test('seletor de idioma: leva à mesma seção e ao mesmo estudo de caso no outro idioma', async ({ page }) => {
  await page.goto('/contato');
  await page.locator('[data-lang-switch]').click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 2, name: 'Let’s talk' })).toBeVisible();

  await page.goto('/en/projects/leadforge-os');
  await page.locator('[data-lang-switch]').click();
  await expect(page).toHaveURL(/\/projetos\/leadforge-os$/);
  await expect(page.getByRole('heading', { level: 2, name: 'Decisões de engenharia' })).toBeVisible();
});

test('seletor de idioma acompanha a seção visível depois de rolar', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.getElementById('formacao')!.scrollIntoView());
  await expect(page).toHaveURL(/\/formacao$/);
  await page.locator('[data-lang-switch]').click();
  await expect(page).toHaveURL(/\/en\/education$/);
});

test('indicadores: contam até o valor final e os textos completos ficam para leitores de tela', async ({ page }) => {
  await page.goto('/');
  const metrics = page.locator('[data-metrics]');
  await metrics.scrollIntoViewIfNeeded();
  await expect(metrics.locator('.metric__value').first()).toHaveText('7.000+');
  await expect(metrics.locator('.metric__value').nth(1)).toHaveText('~1.800');
  await expect(metrics.locator('.metric__value').nth(2)).toHaveText('12');
  await expect(metrics.locator('.metric__value').nth(3)).toHaveText('2016');
  await expect(metrics.locator('.visually-hidden').first()).toHaveText(/7\.000\+ registros de CRM/);

  await page.goto('/en');
  await page.locator('[data-metrics]').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-metrics] .metric__value').first()).toHaveText('7,000+');
});

test('formulário em inglês: erros de validação no idioma da página', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.request().method() === 'GET' ? route.fulfill({ json: { enabled: true } }) : route.fulfill({ status: 500, json: {} }),
  );
  await page.goto('/en/contact');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('[data-error-summary]')).toBeVisible();
  await expect(page.locator('#cf-name-error')).toHaveText('Please enter your name.');
  await expect(page.locator('#cf-subject option').nth(1)).toHaveText('Job opportunity');
});
