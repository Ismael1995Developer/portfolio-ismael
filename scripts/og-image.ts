/**
 * Gera public/og-image.png (1200×630), a imagem que aparece ao compartilhar o link,
 * com o retrato de src/assets/images/profile/hero.webp.
 * Uso: npm run og   (rode de novo ao trocar a foto do topo)
 */
import sharp from 'sharp';

const W = 1200;
const H = 630;
const PHOTO_W = 420;
const PHOTO_H = 520;
const PX = W - PHOTO_W - 70;
const PY = (H - PHOTO_H) / 2;
const FONT = "'Geist','Inter','DejaVu Sans',sans-serif";
const MONO = "'JetBrains Mono','DejaVu Sans Mono',monospace";

let grid = '';
for (let x = 50; x < W; x += 50) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
for (let y = 50; y < H; y += 50) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;

const background = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#162032"/><stop offset="1" stop-color="#0B1120"/></linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B82F6"/><stop offset="1" stop-color="#22D3EE"/></linearGradient>
    <radialGradient id="glow" cx="0.75" cy="0.4" r="0.6"><stop offset="0" stop-color="#3B82F6" stop-opacity="0.3"/><stop offset="1" stop-color="#3B82F6" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g stroke="#94A3B8" stroke-opacity="0.07">${grid}</g>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="${PX - 3}" y="${PY - 3}" width="${PHOTO_W + 6}" height="${PHOTO_H + 6}" rx="26" fill="url(#brand)"/>
  <rect x="64" y="70" width="84" height="84" rx="18" fill="#162032" stroke="url(#brand)" stroke-width="3"/>
  <text x="106" y="124" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="30" fill="#F1F5F9">JIC</text>
  <text x="64" y="300" font-family="${FONT}" font-weight="700" font-size="58" fill="#F1F5F9">José Ismael</text>
  <text x="64" y="368" font-family="${FONT}" font-weight="700" font-size="58" fill="#F1F5F9">Correia</text>
  <text x="64" y="428" font-family="${FONT}" font-size="30" fill="#94A3B8">Desenvolvedor Full Stack</text>
  <text x="64" y="468" font-family="${FONT}" font-size="30" fill="#94A3B8">&amp; Analista de Sistemas</text>
  <text x="64" y="556" font-family="${MONO}" font-size="22" fill="#22D3EE">software · automação · IA · integrações</text>
</svg>`;

const mask = Buffer.from(`<svg width="${PHOTO_W}" height="${PHOTO_H}"><rect width="${PHOTO_W}" height="${PHOTO_H}" rx="24"/></svg>`);
const photo = await sharp('src/assets/images/profile/hero.webp')
  .resize(PHOTO_W, PHOTO_H, { fit: 'cover', position: 'top' })
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(Buffer.from(background))
  .composite([{ input: photo, left: PX, top: PY }])
  .png({ compressionLevel: 9 })
  .toFile('public/og-image.png');
console.log('gerado public/og-image.png');
