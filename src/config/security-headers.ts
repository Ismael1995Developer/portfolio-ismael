/**
 * Cabeçalhos de segurança aplicados a todas as respostas na Vercel.
 * Com o adapter @astrojs/vercel o site sai no formato Build Output API (.vercel/output);
 * a integração `securityHeaders` do astro.config.ts grava estes cabeçalhos no config.json gerado.
 * O CSP das páginas vem em <meta> com hashes (astro.config.ts → security.csp); aqui fica só o frame-ancestors.
 */
export const securityHeaders: Record<string, string> = {
  'Content-Security-Policy': "frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'Cross-Origin-Opener-Policy': 'same-origin',
};
