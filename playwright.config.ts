import { defineConfig, devices } from '@playwright/test';

// Usa o Google Chrome instalado na máquina (channel: 'chrome'); no CI, troque por `npx playwright install chromium`.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4329', channel: process.env.PW_CHANNEL ?? 'chrome' },
  webServer: {
    // --ignore-lock mantém o servidor em primeiro plano (o Astro 7 vai para segundo plano quando detecta um agente).
    command: 'npx astro preview --port 4329 --ignore-lock',
    url: 'http://localhost:4329',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: process.env.PW_CHANNEL ?? 'chrome' } },
    { name: 'tablet', use: { viewport: { width: 768, height: 1024 } } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
});
