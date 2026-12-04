// Usage: node scripts/qa/capture.mjs <outDir> [baseUrl]  — full-page screenshots, HTML, SEO and text for all 9 routes at 1440/1024/768/390.
import { chromium } from 'playwright';
import fs from 'fs';
const OUT = process.argv[2];
const BASE = process.argv[3] || 'https://burns-legal-co.base44.app';
const pages = ['/', '/about', '/family-law', '/divorce', '/criminal-defense', '/dui-defense', '/drug-charges', '/battery-domestic-violence', '/preliminary-hearings'];
const vps = { desktop: 1440, laptop: 1024, tablet: 768, mobile: 390 };
const slug = p => p === '/' ? 'homepage' : p.slice(1);
const b = await chromium.launch();
const seo = {}, content = {};
for (const [vname, w] of Object.entries(vps)) {
  fs.mkdirSync(`${OUT}/screenshots/${vname}`, { recursive: true });
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errors = [];
  p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  for (const path of pages) {
    await p.goto(BASE + path, { waitUntil: 'networkidle', timeout: 60000 });
    const H = await p.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += 300) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.waitForTimeout(1500);
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${OUT}/screenshots/${vname}/${slug(path)}.png`, fullPage: true });
    if (vname === 'desktop') {
      fs.mkdirSync(`${OUT}/html`, { recursive: true });
      fs.writeFileSync(`${OUT}/html/${slug(path)}.html`, await p.content());
      seo[path] = await p.evaluate(() => ({
        title: document.title,
        lang: document.documentElement.lang,
        meta: [...document.head.querySelectorAll('meta')].map(m => Object.fromEntries([...m.attributes].map(a => [a.name, a.value]))),
        links: [...document.head.querySelectorAll('link')].map(l => ({ rel: l.rel, href: l.getAttribute('href') })),
        canonical: document.querySelector('link[rel=canonical]')?.href || null,
        jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
        headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => h.tagName + ': ' + h.innerText.trim()),
        images: [...document.querySelectorAll('main img, header img, footer img')].filter(i => !i.getAttribute('aria-hidden')).map(i => ({ alt: i.alt, src: i.currentSrc || i.src })),
      }));
      content[path] = await p.evaluate(() => document.body.innerText);
    }
    console.log(vname, path, 'height', H, errors.length ? 'ERR:' + errors.join('|') : '');
    errors.length = 0;
  }
  await ctx.close();
}
fs.mkdirSync(`${OUT}/metadata`, { recursive: true });
fs.mkdirSync(`${OUT}/content`, { recursive: true });
fs.writeFileSync(`${OUT}/metadata/seo.json`, JSON.stringify(seo, null, 2));
fs.writeFileSync(`${OUT}/content/rendered-text.json`, JSON.stringify(content, null, 2));
await b.close();
