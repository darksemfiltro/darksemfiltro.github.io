// Gera public/social-card.png (1200x630) a partir de um SVG com a identidade do site.
// Rode novamente sempre que a marca ou o tagline mudar: node scripts/generate-social-card.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '..', 'public', 'social-card.png');

const width = 1200;
const height = 630;

const svg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="80%" cy="15%" r="70%">
      <stop offset="0%" stop-color="#2A0D0D" />
      <stop offset="100%" stop-color="#0D0D0D" />
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#glow)" />
  <rect x="0" y="0" width="${width}" height="${height}" fill="none" stroke="#2A2A2A" stroke-width="2" />

  <line x1="80" y1="120" x2="1120" y2="120" stroke="#CC1E1E" stroke-width="4" />

  <text x="80" y="330" font-family="Arial, sans-serif" font-size="88" font-weight="800" fill="#F0F0F0">
    DARK <tspan fill="#CC1E1E">SEM FILTRO</tspan>
  </text>

  <text x="80" y="400" font-family="Arial, sans-serif" font-size="34" font-weight="400" fill="#A0A0A0">
    Conhecimento prático para criar conteúdo
  </text>
  <text x="80" y="446" font-family="Arial, sans-serif" font-size="34" font-weight="400" fill="#A0A0A0">
    sem cair nas promessas do mercado.
  </text>

  <text x="80" y="550" font-family="Arial, sans-serif" font-size="24" font-weight="600" fill="#666666" letter-spacing="2">
    ARTIGOS · CURSOS · GUIAS · FERRAMENTAS
  </text>
</svg>
`;

await sharp(Buffer.from(svg)).png().toFile(outPath);

console.log(`Social card gerado em ${outPath}`);
