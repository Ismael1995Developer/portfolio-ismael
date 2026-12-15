/**
 * Captura a primeira dobra dos sites publicados dos projetos e salva em
 * src/assets/images/projects/sites/<nome>.webp (1440×900).
 *
 * Uso: npm run screenshots          (todos)
 *      npm run screenshots -- legispro karine   (só alguns)
 *
 * Requer o Google Chrome instalado (ou PW_CHANNEL=chromium com `npx playwright install chromium`).
 * Avisos de cookies e botões flutuantes são escondidos antes da captura.
 */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

export const sites: Record<string, string> = {
  legispro: 'https://legispro.leadforgedigital.com.br/',
  leadforge: 'https://leadforgedigital.com.br/',
  ultratech: 'https://www.ultratechsistemas.com.br/',
  karine: 'https://karinepaulinoadvocacia.com.br/',
  zairiany: 'https://www.zairianytavares.adv.br/',
};

const HIDE = `
  [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i],
  [aria-label*="cookie" i], [class*="whatsapp-float" i], [class*="WhatsAppFloat" i],
  a[href*="wa.me"][style*="fixed"], [data-cookie-banner] { display: none !important; }
  *, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }
`;

/**
 * Esconde janelas modais, avisos e elementos flutuantes (fixos ou sticky), mantendo só o
 * cabeçalho do topo. Também mostra blocos com animação de entrada e tira desfoque/escurecimento.
 */
function clearOverlays(): void {
  const hide = (el: HTMLElement) => el.style.setProperty('display', 'none', 'important');
  document.querySelectorAll<HTMLElement>('dialog, [role="dialog"], [role="alertdialog"], [aria-modal="true"]').forEach(hide);
  for (const el of document.querySelectorAll<HTMLElement>('body *')) {
    const pos = getComputedStyle(el).position;
    if (pos !== 'fixed' && pos !== 'sticky') continue;
    const r = el.getBoundingClientRect();
    const isTopHeader = r.top <= 2 && r.height > 0 && r.height < 160 && r.width > window.innerWidth * 0.6;
    if (!isTopHeader) hide(el);
  }
  for (const el of [document.documentElement, document.body, ...document.querySelectorAll<HTMLElement>('main, #root, #__next')]) {
    el.style.setProperty('filter', 'none', 'important');
    el.style.setProperty('overflow', 'visible', 'important');
  }
  document.querySelectorAll<HTMLElement>('[data-reveal], .reveal, [data-aos]').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}

const outDir = 'src/assets/images/projects/sites';
mkdirSync(outDir, { recursive: true });

const only = process.argv.slice(2);
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome' });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  locale: 'pt-BR',
  reducedMotion: 'reduce',
});

for (const [name, url] of Object.entries(sites)) {
  if (only.length && !only.includes(name)) continue;
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 45_000 });
    // Alguns sites mantêm conexões abertas: espera a rede acalmar, mas sem travar.
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
    // Pop-ups costumam abrir com atraso: espera, limpa, espera de novo e limpa outra vez.
    await page.waitForTimeout(3000);
    await page.addStyleTag({ content: HIDE });
    for (let pass = 0; pass < 2; pass++) {
      await page.evaluate(clearOverlays);
      await page.waitForTimeout(800);
    }
    const png = await page.screenshot({ type: 'png' });
    await sharp(png).webp({ quality: 82 }).toFile(`${outDir}/${name}.webp`);
    console.log(`ok    ${name}  ${url}`);
  } catch (err) {
    console.error(`falha ${name}  ${url}: ${(err as Error).message}`);
    process.exitCode = 1;
  } finally {
    await page.close();
  }
}

await browser.close();
