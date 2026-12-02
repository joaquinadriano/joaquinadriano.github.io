// Regenerates public/favicon.svg + PNG icons from the accent color in site.config.ts.
// Run after rebranding: node scripts/generate-favicons.mjs
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { site } from '../src/site.config.ts';

const accent = site.accent.dark;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#1a1d23"/>
  <path d="M16 20l12 12-12 12" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M33 45h15" fill="none" stroke="#e4e6ea" stroke-width="6" stroke-linecap="round"/>
</svg>
`;

await writeFile('public/favicon.svg', svg);
const png = (size, file) =>
  sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toFile(`public/${file}`);
await Promise.all([
  png(32, 'favicon-32.png'),
  png(180, 'apple-touch-icon.png'),
  png(192, 'favicon-192.png'),
  png(512, 'favicon-512.png'),
]);
console.log('Favicons written to public/');
