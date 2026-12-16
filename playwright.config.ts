import { defineConfig, devices } from '@playwright/test';

// Usa o Google Chrome instalado na máquina (channel: 'chrome'); no CI, troque por `npx playwright install chromium`.
// O adapter da Vercel não oferece `astro preview`: scripts/serve.ts serve .vercel/output com as mesmas rotas,
// cabeçalhos e a função /api/contact (desligada, sem variáveis). Requer `npm run build` antes.
const channel = process.env.PW_CHANNEL ?? 'chrome';
const port = Number(process.env.PW_PORT ?? 4329);

const viewport = (width: number, height: number) => ({ viewport: { width, height }, channel });
// Telas de celular: toque e user agent móvel do Pixel 7 (Chrome), só a largura muda.
const phone = (width: number, height: number) => ({ ...devices['Pixel 7'], ...viewport(width, height) });

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: `http://localhost:${port}`, channel },
  webServer: {
    command: `node scripts/serve.ts`,
    env: { PORT: String(port) },
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'mobile-320', use: phone(320, 640) },
    { name: 'mobile-375', use: phone(375, 812) },
    { name: 'mobile-390', use: phone(390, 844) },
    { name: 'tablet-768', use: viewport(768, 1024) },
    { name: 'laptop-1024', use: viewport(1024, 768) },
    { name: 'desktop-1440', use: viewport(1440, 900) },
    { name: 'desktop-1920', use: viewport(1920, 1080) },
  ],
});
