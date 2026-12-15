import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SHOTS = process.env.SHOTS_DIR;

test('home sem erros de console, sem rolagem horizontal e sem violações de acessibilidade', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('José Ismael Correia');

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);

  // Rola até o fim para revelar todas as seções antes da análise.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  await page.waitForTimeout(700);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/home-${info.project.name}.png`, fullPage: true });

  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  expect(errors).toEqual([]);
});

test('estudo de caso sem violações de acessibilidade', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/projetos/integracoes-myfamily');
  await expect(page.locator('h1')).toHaveText(/Integrações Corporativas/);
  await expect(page.getByText('Saneamento de mais de 7 mil registros de CRM.')).toBeVisible();
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  expect(errors).toEqual([]);
});

test('filtro de projetos', async ({ page }) => {
  await page.goto('/projetos');
  const cards = page.locator('[data-project-grid] > li');
  await expect(cards).toHaveCount(8);
  await page.getByRole('button', { name: 'Infraestrutura' }).click();
  await expect(page.getByRole('button', { name: 'Infraestrutura' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(2);
  await expect(page.getByRole('status')).toHaveText('2 projetos exibidos');
  await page.getByRole('button', { name: 'Todos' }).click();
  await expect(page.locator('[data-project-grid] > li:visible')).toHaveCount(8);
});

test('menu: mobile abre/fecha com teclado; desktop marca a seção ativa', async ({ page }, info) => {
  await page.goto('/');
  if (info.project.name === 'desktop') {
    await page.locator('#experiencia').scrollIntoViewIfNeeded();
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
  await page.getByRole('link', { name: 'Projetos', exact: true }).click();
  await expect(page.locator('#site-nav')).toBeHidden();
  await expect(page).toHaveURL(/\/projetos$/);
});

test('skip link leva ao conteúdo e o foco é visível', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(skip).toBeFocused();
  const outline = await skip.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe('none');
});

test('com movimento reduzido o conteúdo aparece sem animação', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/contato');
  const opacity = await page.locator('#contato [data-reveal]').first().evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe('1');
  const behavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  expect(behavior).toBe('auto');
  await context.close();
});

test('endereços limpos: menu sem “#”, entrada direta e link antigo com “#”', async ({ page }, info) => {
  await page.goto('/projetos');
  await expect(page.locator('#projetos')).toBeInViewport();
  await page.goto('/#contato');
  await expect(page).toHaveURL(/\/contato$/);
  await page.goto('/');
  if (info.project.name !== 'desktop') await page.locator('[data-menu-toggle]').click();
  await page.locator('[data-nav-link="experiencia"]').click();
  await expect(page).toHaveURL(/\/experiencia$/);
  await expect(page.locator('#experiencia')).toBeInViewport();
  await page.goto('/projetos/legispro');
  await page.getByRole('link', { name: 'Voltar aos projetos' }).click();
  await expect(page).toHaveURL(/\/projetos$/);
  await expect(page.locator('#projetos')).toBeInViewport();
});

test('página 404', async ({ page }) => {
  const res = await page.goto('/nao-existe');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Página não encontrada');
});
