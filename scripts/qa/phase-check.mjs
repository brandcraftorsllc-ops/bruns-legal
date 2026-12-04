// Usage: node scripts/qa/phase-check.mjs [outDir] — screenshots, console errors, link status, nav keyboard checks.
import { chromium } from 'playwright';
const BASE = process.env.BASE_URL || 'http://localhost:3001';
const OUT = process.argv[2] || './qa-shots';
const b = await chromium.launch();
const issues = [], ok = [];
const check = (c, m) => (c ? ok : issues).push(m);
const errs = [];
const watch = (p) => {
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
};
const scrollAll = async (p) => {
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 500) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(40); }
  await p.waitForTimeout(1200);
  await p.evaluate(() => scrollTo(0, 0));
};
for (const w of [390, 768, 1024, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, hasTouch: w < 1024 });
  watch(p);
  for (const path of ['/', '/about']) {
    await p.goto(BASE + path, { waitUntil: 'networkidle' });
    await scrollAll(p);
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(overflow <= 0, `no horizontal overflow ${path} @${w} (${overflow})`);
    await p.screenshot({ path: `${OUT}/${path === '/' ? 'home' : 'about'}-${w}.png`, fullPage: true });
  }
  await p.close();
}
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
watch(p);
await p.goto(BASE + '/', { waitUntil: 'networkidle' });
// order of sections
const ids = await p.$$eval('main > section', (s) => s.map((x) => x.id || x.querySelector('h2')?.textContent?.slice(0, 30) || x.className));
console.log('sections:', ids.join(' | '));
const navText = await p.$$eval('nav[aria-label=Primary] .primary-nav__link', (a) => a.map((x) => x.textContent.trim()));
check(JSON.stringify(navText) === JSON.stringify(['Home', 'About', 'Practice Areas', 'Areas We Serve', 'Contact']), 'nav items: ' + navText.join(','));
check((await p.getAttribute('nav[aria-label=Primary] a:text-is("About")', 'href')) === '/about', 'About -> /about');
check((await p.getAttribute('a:text-is("More About James Burns")', 'href')) === '/about', 'More About -> /about');
// hover dropdown
await p.hover('.nav-dropdown__trigger');
await p.waitForTimeout(300);
check(await p.isVisible('#practice-menu'), 'dropdown opens on hover');
await p.hover('button.nav-dropdown__link:has-text("Criminal Defense")');
await p.waitForTimeout(300);
check(await p.isVisible('#practice-flyout-0'), 'criminal flyout opens on hover');
check((await p.$$('#practice-flyout-0 a')).length === 27, 'criminal flyout has 27 items');
const fb = await p.locator('#practice-flyout-0').boundingBox();
check(fb.x + fb.width <= 1440, 'flyout within viewport @1440');
await p.hover('button.nav-dropdown__link:has-text("Family Law")'); await p.waitForTimeout(300);
check((await p.$$('#practice-flyout-1 a')).length === 10 && await p.isVisible('#practice-flyout-1'), 'family flyout 10 items');
await p.mouse.move(700, 700); await p.waitForTimeout(500);
check(!(await p.isVisible('#practice-menu')), 'dropdown closes on mouse leave');
// keyboard
await p.focus('.nav-dropdown__toggle');
await p.keyboard.press('Enter'); await p.waitForTimeout(250);
check((await p.getAttribute('.nav-dropdown__toggle', 'aria-expanded')) === 'true', 'Enter on toggle opens (aria-expanded)');
await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100);
check((await p.evaluate(() => document.activeElement.textContent.trim())) === 'Criminal Defense', 'ArrowDown focuses first item');
await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250);
check((await p.evaluate(() => document.activeElement.textContent.trim())) === 'Fairhope, AL Criminal Defense Lawyer', 'ArrowRight opens flyout + focuses first child');
await p.keyboard.press('End');
check((await p.evaluate(() => document.activeElement.textContent.trim())) === 'Theft Crimes', 'End -> last child');
await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(150);
check((await p.evaluate(() => document.activeElement.textContent.trim())) === 'Criminal Defense', 'ArrowLeft back to parent');
await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown');
check((await p.evaluate(() => document.activeElement.textContent.trim())) === 'Wills & Probate', 'ArrowDown through top level');
await p.keyboard.press('Escape'); await p.waitForTimeout(250);
check((await p.evaluate(() => document.activeElement.className)).includes('nav-dropdown__toggle') && !(await p.isVisible('#practice-menu')), 'Escape closes + returns focus');
// Practice Areas link scrolls
await p.click('nav[aria-label=Primary] a:text-is("Practice Areas")'); await p.waitForTimeout(1200);
const t = await p.evaluate(() => document.getElementById('practice-areas').getBoundingClientRect().top);
check(Math.abs(t) < 5, 'Practice Areas link scrolls to section ' + t);
// slideshow
await p.locator('#baldwin-county').scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
const active = () => p.$eval('.slideshow__slide[data-active]', (e) => e.getAttribute('aria-label'));
const a0 = await active();
await p.click('button[aria-label="Next slide"]'); await p.waitForTimeout(200);
const a1 = await active();
check(a0 !== a1, `slideshow next ${a0} -> ${a1}`);
check((await p.$$('button[aria-label="Pause slideshow"]')).length === 0, 'no pause button');
await p.locator('.slideshow__viewport').hover();
const h0 = await active();
await p.waitForTimeout(5600);
check((await active()) !== h0, 'slideshow keeps auto-playing while hovered');
// links resolve
const hrefs = new Set();
for (const path of ['/', '/about']) {
  await p.goto(BASE + path, { waitUntil: 'networkidle' });
  (await p.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href').split('#')[0]))).forEach((h) => hrefs.add(h));
}
let bad = [];
for (const h of hrefs) { const r = await p.request.get(BASE + h, { maxRedirects: 0 }); if (r.status() !== 200) bad.push(h + ' ' + r.status()); }
check(bad.length === 0, `all ${hrefs.size} internal links 200 ${bad.join(', ')}`);
const red = await p.request.get(BASE + '/drug-charges', { maxRedirects: 0 });
check(red.status() === 301 && red.headers().location === '/practice-areas/drug-crimes', 'legacy redirect 301');
await p.goto(BASE + '/about', { waitUntil: 'networkidle' });
check((await p.title()) === 'About James M. Burns | Baldwin County Attorney at Law', 'about title');
check(await p.locator('text=Attorney advertising. Prior results do not guarantee').count() === 1, 'footer disclaimer on about');
const pageText = await p.evaluate(() => document.body.innerText);
check(!/escambia|santa rosa|military/i.test(pageText), 'no Escambia/Santa Rosa/military on about');
await p.goto(BASE + '/practice-areas/arson', { waitUntil: 'networkidle' });
check((await p.getAttribute('meta[name=robots]', 'content')) === 'noindex, follow', 'stub noindex');
// mobile menu accordion
const m = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
watch(m);
await m.goto(BASE + '/about', { waitUntil: 'networkidle' });
await m.click('button[aria-label="Open menu"]');
await m.click('button[aria-label="Expand Practice Areas"]');
await m.click('button[aria-label="Expand Criminal Defense"]');
check((await m.$$('#m-practice-0 a')).length === 27 && await m.isVisible('#m-practice-0'), 'mobile accordion criminal 27');
await m.click('#m-practice-0 a:text-is("Arson")'); await m.waitForTimeout(500);
check(m.url().endsWith('/practice-areas/arson') && !(await m.isVisible('#mobile-menu')), 'mobile sublink navigates + closes');
check(errs.length === 0, 'console/network errors: ' + errs.join(' | '));
console.log('PASS', ok.length); ok.forEach((o) => console.log('  ✓', o));
console.log('FAIL', issues.length); issues.forEach((i) => console.log('  ✗', i));
await b.close();
