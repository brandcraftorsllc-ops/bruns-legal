// Usage: node scripts/qa/compare-sections.mjs <viewportWidth>  — compares section heights: reference vs BASE_URL (default localhost:3001). Prints only differences.
import { chromium } from 'playwright';
const w = +process.argv[2];
const b = await chromium.launch();
const get = async (url) => {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.goto(url, { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => [...document.querySelectorAll('header, main > section, footer')].map(e => {
    const out = [e.tagName + (e.id ? '#' + e.id : ''), Math.round(e.getBoundingClientRect().height)];
    const kids = [...e.querySelectorAll('h1,h2,h3,p,a,li,figure,img')].slice(0, 400).map(k => Math.round(k.getBoundingClientRect().height));
    return [...out, kids];
  }));
  await p.close(); return r;
};
const A = await get('https://burns-legal-co.base44.app/'), B = await get((process.env.BASE_URL || 'http://localhost:3001') + '/');
A.forEach((a, i) => {
  const bb = B[i];
  let diff = '';
  if (bb && a[1] !== bb[1]) { const idx = a[2].findIndex((v, j) => v !== bb[2][j]); diff = ` first child diff @${idx}: ${a[2].slice(idx, idx + 6)} vs ${bb[2].slice(idx, idx + 6)}`; }
  console.log(a[0], a[1], bb?.[0], bb?.[1], diff);
});
await b.close();
