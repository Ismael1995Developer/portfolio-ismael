/**
 * Gera as imagens provisórias do portfólio (arte neutra, sem pessoas).
 * Nunca sobrescreve um arquivo existente: para trocar por uma foto real, basta
 * substituir o arquivo em src/assets/images/... com o mesmo nome.
 *
 * Uso: npm run placeholders  (ou: node scripts/placeholders.ts --force-public)
 */
import { existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';

const BG = '#0B1120';
const SURFACE = '#162032';
const PRIMARY = '#3B82F6';
const ACCENT = '#22D3EE';
const TEXT = '#F1F5F9';
const MUTED = '#94A3B8';
const FONT = "'Geist','Inter','DejaVu Sans',sans-serif";
const MONO = "'JetBrains Mono','DejaVu Sans Mono',monospace";

const forcePublic = process.argv.includes('--force-public');

function grid(w: number, h: number, step: number, opacity = 0.08): string {
  let lines = '';
  for (let x = step; x < w; x += step) lines += `<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`;
  for (let y = step; y < h; y += step) lines += `<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
  return `<g stroke="${MUTED}" stroke-opacity="${opacity}" stroke-width="1">${lines}</g>`;
}

function defs(): string {
  return `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${SURFACE}"/><stop offset="1" stop-color="${BG}"/></linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${PRIMARY}"/><stop offset="1" stop-color="${ACCENT}"/></linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="${PRIMARY}" stop-opacity="0.28"/><stop offset="1" stop-color="${PRIMARY}" stop-opacity="0"/></radialGradient>
  </defs>`;
}

function profileSvg(w: number, h: number): string {
  const cx = w / 2;
  const cy = h * 0.44;
  const r = Math.min(w, h) * 0.26;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${defs()}
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    ${grid(w, h, 48)}
    <rect width="${w}" height="${h}" fill="url(#glow)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#brand)" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="none" stroke="${MUTED}" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="4 8"/>
    <text x="${cx}" y="${cy + r * 0.2}" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="${r * 0.62}" fill="${TEXT}" letter-spacing="4">JIC</text>
  </svg>`;
}

function coverSvg(seed: number): string {
  const w = 1200;
  const h = 750;
  // Composição abstrata de “arquitetura”: blocos ligados por linhas, variando por projeto.
  const hues = [PRIMARY, ACCENT, '#818CF8', '#34D399'];
  const glow = hues[seed % hues.length];
  const gx = 0.25 + ((seed * 37) % 50) / 100;
  const nodes = Array.from({ length: 6 }, (_, i) => ({
    x: 160 + ((seed * 97 + i * 181) % 880),
    y: 110 + ((seed * 53 + i * 127) % 530),
  })).sort((a, b) => a.x - b.x);
  const links = nodes
    .slice(1)
    .map((n, i) => `<path d="M${nodes[i].x} ${nodes[i].y} C ${(nodes[i].x + n.x) / 2} ${nodes[i].y}, ${(nodes[i].x + n.x) / 2} ${n.y}, ${n.x} ${n.y}" fill="none" stroke="url(#brand)" stroke-opacity="0.6" stroke-width="2"/>`)
    .join('');
  const boxes = nodes
    .map((n, i) => {
      const hl = i === seed % nodes.length;
      return `<rect x="${n.x - 58}" y="${n.y - 30}" width="116" height="60" rx="12" fill="${SURFACE}" stroke="${hl ? ACCENT : PRIMARY}" stroke-opacity="${hl ? 0.95 : 0.5}" stroke-width="2"/>
        <rect x="${n.x - 40}" y="${n.y - 10}" width="${44 + ((i * 13) % 30)}" height="6" rx="3" fill="${MUTED}" fill-opacity="0.35"/>
        <rect x="${n.x - 40}" y="${n.y + 4}" width="${26 + ((i * 17) % 40)}" height="6" rx="3" fill="${MUTED}" fill-opacity="0.2"/>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${defs()}
    <radialGradient id="g2" cx="${gx}" cy="0.45" r="0.55"><stop offset="0" stop-color="${glow}" stop-opacity="0.3"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    ${grid(w, h, 50, 0.07)}
    <rect width="${w}" height="${h}" fill="url(#g2)"/>
    ${links}${boxes}
  </svg>`;
}

function ogSvg(): string {
  const w = 1200;
  const h = 630;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${defs()}
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    ${grid(w, h, 50, 0.07)}
    <rect width="${w}" height="${h}" fill="url(#glow)"/>
    <rect x="72" y="72" width="96" height="96" rx="20" fill="${SURFACE}" stroke="url(#brand)" stroke-width="3"/>
    <text x="120" y="134" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="34" fill="${TEXT}">JIC</text>
    <text x="72" y="330" font-family="${FONT}" font-weight="700" font-size="72" fill="${TEXT}">José Ismael Correia</text>
    <text x="72" y="400" font-family="${FONT}" font-size="38" fill="${MUTED}">Desenvolvedor Full Stack &amp; Analista de Sistemas</text>
    <text x="72" y="540" font-family="${MONO}" font-size="26" fill="${ACCENT}">software · automação · IA · integração de sistemas</text>
  </svg>`;
}

function iconSvg(size: number): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
    ${defs()}
    <rect width="64" height="64" fill="${BG}"/>
    <rect x="6" y="6" width="52" height="52" rx="12" fill="${SURFACE}" stroke="url(#brand)" stroke-width="2.5"/>
    <text x="32" y="40" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="20" fill="${TEXT}">JIC</text>
  </svg>`;
}

async function write(path: string, svg: string, format: 'webp' | 'png', force = false): Promise<void> {
  if (existsSync(path) && !force) {
    console.log(`mantido  ${path}`);
    return;
  }
  mkdirSync(dirname(path), { recursive: true });
  const img = sharp(Buffer.from(svg));
  await (format === 'webp' ? img.webp({ quality: 88 }) : img.png({ compressionLevel: 9 })).toFile(path);
  console.log(`gerado   ${path}`);
}

const profileDir = 'src/assets/images/profile';
await write(`${profileDir}/hero.webp`, profileSvg(960, 1200), 'webp');
await write(`${profileDir}/about.webp`, profileSvg(960, 1200), 'webp');
await write(`${profileDir}/professional.webp`, profileSvg(960, 1200), 'webp');

// Capas abstratas (sem texto: o título já aparece no card) para projetos sem site público.
// Projetos com site usam capturas reais: ver scripts/screenshots.ts.
const covers = [
  'integracoes-myfamily',
  'qualidade-dados-crm',
  'ia-atendimento',
  'sistema-financeiro',
  'mcp-dashboard',
  'agentes-ia',
  'infraestrutura-devops',
];
// Semente derivada do slug: cada capa nova sai diferente das já existentes.
const seedOf = (slug: string): number => [...slug].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 997, 7);
for (const slug of covers) {
  await write(`src/assets/images/projects/${slug}.webp`, coverSvg(seedOf(slug)), 'webp');
}

await write('public/og-image.png', ogSvg(), 'png', forcePublic);
await write('public/apple-touch-icon.png', iconSvg(180), 'png', forcePublic);
