// Usage: node scripts/qa/crawl.mjs   (server running: npm start, or BASE_URL)
// Crawls every prerendered route and every internal href found in the HTML.
// Checks: HTTP 200 for every internal link, redirects land on 200, exactly one
// <h1>, unique <title> (< 60 chars) and description (< 160), canonical on the
// production origin, Open Graph tags, JSON-LD (BreadcrumbList, FAQPage,
// LegalService), and rendered word count of <main>.
import { allRoutes, redirects } from '../../src/data/pages.js';

const BASE = process.env.BASE_URL || 'http://localhost:3011';
const ORIGIN = 'https://www.foleydefenselawyers.com';
const problems = [];
const seen = new Map();
const titles = new Map();
const descs = new Map();
const wordCounts = [];
const queue = allRoutes.map((r) => r.path);
const linked = new Set();

const get = (re, html) => (html.match(re) || [])[1];
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(BASE + path, { redirect: 'manual' });
  seen.set(path, res.status);
  if (res.status !== 200) { problems.push(`${path} -> HTTP ${res.status}`); continue; }
  const html = await res.text();
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${path}: ${h1} <h1> elements`);
  const title = get(/<title[^>]*>([^<]*)<\/title>/, html);
  const desc = get(/<meta data-prerender name="description" content="([^"]*)"/, html);
  const canon = get(/<link data-prerender rel="canonical" href="([^"]*)"/, html);
  if (!title) problems.push(`${path}: no title`);
  else {
    const t = title.replace(/&amp;/g, '&');
    if (path !== '/' && t.length >= 60) problems.push(`${path}: title ${t.length} chars`);
    if (titles.has(t)) problems.push(`${path}: title duplicates ${titles.get(t)}`);
    titles.set(t, path);
  }
  if (!desc) problems.push(`${path}: no description`);
  else {
    const d = desc.replace(/&amp;/g, '&');
    if (path !== '/' && path !== '/about' && d.length >= 160) problems.push(`${path}: description ${d.length} chars`);
    if (descs.has(d)) problems.push(`${path}: description duplicates ${descs.get(d)}`);
    descs.set(d, path);
  }
  if (canon !== ORIGIN + path) problems.push(`${path}: canonical ${canon}`);
  if (!/property="og:title"/.test(html) || !/property="og:url" content="https:\/\/www\.foleydefenselawyers\.com/.test(html)) problems.push(`${path}: Open Graph tags missing`);
  if (path !== '/' ) {
    if (!/"@type":"BreadcrumbList"/.test(html)) problems.push(`${path}: no BreadcrumbList JSON-LD`);
  }
  if (path.startsWith('/practice-areas/') || path.startsWith('/areas-we-serve/')) {
    if (!/"@type":"FAQPage"/.test(html)) problems.push(`${path}: no FAQPage JSON-LD`);
    if (!/"@type":"LegalService"/.test(html)) problems.push(`${path}: no LegalService JSON-LD`);
    if (/"telephone"|"address"/.test(html)) problems.push(`${path}: JSON-LD contains phone/address`);
  }
  if (!/Attorney advertising\./.test(html)) problems.push(`${path}: footer disclaimer missing`);
  const main = get(/<main[^>]*>([\s\S]*)<\/main>/, html) || '';
  const words = strip(main).split(/\s+/).filter(Boolean).length;
  wordCounts.push([path, words]);
  if (path !== '/' && path !== '/about' && words < 450) problems.push(`${path}: only ${words} words in <main>`);
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const clean = href.split('#')[0].split('?')[0] || '/';
    linked.add(clean);
    if (!seen.has(clean)) queue.push(clean);
  }
}

// Old URLs must redirect to a page that exists.
for (const { from, to } of redirects) {
  const res = await fetch(BASE + from, { redirect: 'manual' });
  const loc = res.headers.get('location');
  // Express answers 301; Vercel answers 308 for permanent redirects.
  if (![301, 308].includes(res.status) || new URL(loc, BASE).pathname !== to) problems.push(`redirect ${from} -> ${res.status} ${loc}`);
  if (seen.get(to) !== 200) problems.push(`redirect target ${to} not 200`);
}
const nf = await fetch(BASE + '/this-page-does-not-exist');
if (nf.status !== 404) problems.push(`unknown URL returned ${nf.status}`);

// Sitemap lists every route.
const sm = await (await fetch(BASE + '/sitemap.xml')).text();
for (const r of allRoutes) if (!sm.includes(`<loc>${ORIGIN}${r.path === '/' ? '/' : r.path}</loc>`)) problems.push(`sitemap missing ${r.path}`);
const robots = await (await fetch(BASE + '/robots.txt')).text();
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) problems.push('robots.txt missing Sitemap line');

wordCounts.sort((a, b) => a[1] - b[1]);
console.log(`crawled ${seen.size} URLs, ${linked.size} distinct internal hrefs, ${redirects.length} redirects`);
console.log('fewest words:', wordCounts.slice(0, 5).map(([p, w]) => `${p} ${w}`).join(', '));
if (problems.length) { console.log(`\n${problems.length} problem(s):\n` + problems.join('\n')); process.exitCode = 1; }
else console.log('crawl passed: no 404s, one H1 per page, unique titles and descriptions');
