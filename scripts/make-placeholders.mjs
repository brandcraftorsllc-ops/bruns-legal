// Writes neutral navy/sand gradient placeholders for every generated image.
// Existing files are NEVER overwritten, so real images dropped in stay put.
// Run: npm run placeholders
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { generatedImages } from './generated-images.mjs';

const OUT = 'public/images/generated';
fs.mkdirSync(OUT, { recursive: true });

const svg = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2a3f52"/>
      <stop offset="0.55" stop-color="#1b2b3a"/>
      <stop offset="1" stop-color="#15212d"/>
    </linearGradient>
    <radialGradient id="r" cx="0.78" cy="0.22" r="0.75">
      <stop offset="0" stop-color="#b19767" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#b19767" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#r)"/>
</svg>`;

let made = 0;
for (const { file, w, h } of generatedImages) {
  const target = path.join(OUT, file);
  if (fs.existsSync(target)) continue;
  await sharp(Buffer.from(svg(w, h))).jpeg({ quality: 80, mozjpeg: true }).toFile(target);
  made++;
}
console.log(`[placeholders] ${made} created, ${generatedImages.length - made} already present`);
