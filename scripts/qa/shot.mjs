// Usage: node scripts/qa/shot.mjs <outDir> <width> <path> [path...]
// Full-page screenshots (after scrolling so Reveal animations run) for visual QA.
import { chromium } from 'playwright';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:3011';
const [outDir, width, ...paths] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: Number(width), height: 900 } });
for (const route of paths) {
  await p.goto(BASE + route, { waitUntil: 'networkidle' });
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 500) {
    await p.evaluate((v) => scrollTo(0, v), y);
    await p.waitForTimeout(40);
  }
  await p.waitForTimeout(1200);
  const name = (route === '/' ? 'home' : route.slice(1).replace(/\//g, '_')) + `-${width}.png`;
  await p.screenshot({ path: path.join(outDir, name), fullPage: true });
  console.log('saved', name);
}
await b.close();
