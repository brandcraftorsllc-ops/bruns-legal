// After `vite build`: writes one HTML file per route with its own <head> SEO tags
// (so crawlers and link previews see correct metadata without running JS),
// a 404.html, sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';
import { pathToFileURL } from 'node:url';
import { allRoutes } from '../src/data/pages.js';

// SSR bundle produced by: vite build --ssr src/entry-server.jsx --outDir dist-ssr
const { render: renderApp } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

const DIST = 'dist';
const envSite = process.env.SITE_URL || process.env.VITE_SITE_URL || '';
const SITE = (envSite && !/example\.com/.test(envSite) ? envSite : 'https://www.foleydefenselawyers.com').replace(/\/$/, '');
if (!SITE) console.warn('[postbuild] SITE_URL is not set: canonical/og:url tags and sitemap URLs will be relative.');

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = (p) => `${SITE}${p}`;

function head({ path: p, title, description, ogTitle, ogDescription }, { noindex = false } = {}) {
  const image = `${SITE}/images/hero-fairhope-pier-1024.webp`;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}">`,
    !noindex && `<link rel="canonical" href="${url(p)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="James Burns, Attorney at Law">`,
    `<meta property="og:title" content="${esc(ogTitle || title)}">`,
    `<meta property="og:description" content="${esc(ogDescription || description)}">`,
    `<meta property="og:url" content="${url(p)}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(ogTitle || title)}">`,
    `<meta name="twitter:description" content="${esc(ogDescription || description)}">`,
    `<meta name="twitter:image" content="${image}">`,
  ].filter(Boolean);
  // data-prerender: removed by the app on boot, then React renders its own tags.
  return tags.map((t) => t.replace(/^<(\w+)/, '<$1 data-prerender')).join('\n    ');
}

// Preload the two primary fonts (headings + body) so text paints sooner.
const fontPreloads = fs
  .readdirSync(path.join(DIST, 'assets'))
  .filter((f) => /^(cormorant-garamond-latin-400-normal|inter-latin-400-normal)-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin>`)
  .join('\n    ');

function render(page, opts = {}) {
  let html = template
    .replace('<!--seo-->', `${fontPreloads}\n    ${head(page, opts)}`)
    .replace('<div id="root"></div>', `<div id="root">${renderApp(opts.renderPath || page.path)}</div>`);
  // The hero image preload only helps the homepage.
  if (page.path !== '/') html = html.replace(/\s*<link rel="preload" as="image"[^>]*>/, '');
  return html;
}

for (const page of allRoutes) {
  const file = page.path === '/' ? path.join(DIST, 'index.html') : path.join(DIST, page.path.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(page, { noindex: !!page.noindex }));
}
fs.writeFileSync(
  path.join(DIST, '404.html'),
  render({ path: '/404', title: 'Page not found | James Burns', description: 'The page you are looking for does not exist.' }, { noindex: true }),
);

const today = new Date().toISOString().slice(0, 10);
// Placeholder pages marked noindex stay out of the sitemap until they have content.
const paths = allRoutes.filter((r) => r.sitemap).map((r) => r.path);
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${url(p)}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : '0.7'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
// The Sitemap directive must be an absolute URL, so it is only written when SITE_URL is set.
const sitemapLine = SITE ? `\nSitemap: ${url('/sitemap.xml')}\n` : '';
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n${sitemapLine}`);
console.log(`[postbuild] wrote ${allRoutes.length} pages (${paths.length} in sitemap), 404.html, sitemap.xml, robots.txt`);
