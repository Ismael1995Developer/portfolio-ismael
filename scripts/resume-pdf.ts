/**
 * Gera os currículos públicos em PDF a partir de /curriculo (português) e /en/resume (inglês), com os mesmos dados do site.
 *
 * Uso: npm run build && npm run resume && npm run build
 * (o segundo build publica o PDF novo; o arquivo fica versionado em public/documents/).
 *
 * Requer o Google Chrome instalado (ou PW_CHANNEL=chromium com `npx playwright install chromium`).
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const PORT = 4398;
const jobs = [
  { path: '/curriculo', out: 'public/documents/curriculo-jose-ismael-correia.pdf' },
  { path: '/en/resume', out: 'public/documents/resume-jose-ismael-correia-en.pdf' },
];

const server = spawn(process.execPath, ['scripts/serve.ts'], { env: { ...process.env, PORT: String(PORT) }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise<void>((resolve, reject) => {
  server.stdout!.on('data', (chunk: Buffer) => chunk.toString().includes('Servindo') && resolve());
  server.on('exit', (code) => reject(new Error(`servidor encerrou (código ${code}); rode npm run build antes`)));
});

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome' });
try {
  mkdirSync('public/documents', { recursive: true });
  for (const { path, out } of jobs) {
    const page = await browser.newPage();
    const res = await page.goto(`http://localhost:${PORT}${path}`, { waitUntil: 'networkidle' });
    if (!res?.ok()) throw new Error(`${path} respondeu ${res?.status()}`);
    await page.emulateMedia({ media: 'print', colorScheme: 'light' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
    console.log(`gerado ${out}`);
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}
