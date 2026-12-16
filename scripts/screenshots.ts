/**
 * Captura a primeira dobra dos sites publicados dos projetos e salva em
 * src/assets/images/projects/sites/<nome>.webp (desktop 1440×900) e, para os sites em `mobileSites`,
 * também <nome>-mobile.webp (390×844, 2x).
 *
 * Uso: npm run screenshots          (todos)
 *      npm run screenshots -- legispro karine   (só alguns)
 *
 * Falha de um site não apaga a captura anterior: o arquivo só é gravado quando a captura dá certo.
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
  karine: 'https://www.karinepaulinoadvocacia.com.br/',
  zairiany: 'https://www.zairianytavares.adv.br/',
};

/** Sites com captura mobile (a versão responsiva também faz parte do trabalho). */
export const mobileSites = new Set(['legispro', 'leadforge', 'ultratech', 'karine', 'zairiany']);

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
const desktop = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  locale: 'pt-BR',
  reducedMotion: 'reduce',
});
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'pt-BR',
  reducedMotion: 'reduce',
});

async function capture(context: typeof desktop, url: string, file: string, width: number): Promise<void> {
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
    await sharp(png).resize({ width }).webp({ quality: 82 }).toFile(file);
  } finally {
    await page.close();
  }
}

for (const [name, url] of Object.entries(sites)) {
  if (only.length && !only.includes(name)) continue;
  const jobs: [typeof desktop, string, number][] = [[desktop, `${outDir}/${name}.webp`, 1440]];
  if (mobileSites.has(name)) jobs.push([mobile, `${outDir}/${name}-mobile.webp`, 780]);
  for (const [context, file, width] of jobs) {
    try {
      await capture(context, url, file, width);
      console.log(`ok    ${file}  ${url}`);
    } catch (err) {
      console.error(`falha ${file}  ${url}: ${(err as Error).message} (captura anterior mantida)`);
      process.exitCode = 1;
    }
  }
}

await browser.close();
