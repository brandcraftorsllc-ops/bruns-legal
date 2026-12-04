// Usage: node scripts/qa/interactions.mjs <outDir> [baseUrl]  — screenshots of menu, carousel, hover and form-error states.
import { chromium } from 'playwright';
const OUT = process.argv[2], BASE = process.argv[3] || 'https://burns-legal-co.base44.app';
const b = await chromium.launch();
const log = [];
// mobile menu
let p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto(BASE + '/', { waitUntil: 'networkidle' });
await p.screenshot({ path: `${OUT}/mobile-hero.png` });
await p.click('button[aria-label="Open menu"]');
await p.waitForTimeout(400);
await p.screenshot({ path: `${OUT}/mobile-menu-open.png` });
log.push('menu btn label after open: ' + await p.getAttribute('button[aria-expanded]', 'aria-label'));
await p.click('nav[aria-label="Mobile"] >> text=Contact');
await p.waitForTimeout(1200);
log.push('after mobile Contact click: url=' + p.url() + ' scrollY=' + await p.evaluate(() => scrollY) + ' menuOpen=' + await p.isVisible('nav[aria-label="Mobile"]'));
log.push('header position: ' + await p.evaluate(() => getComputedStyle(document.querySelector('header')).position));
await p.close();
// desktop
p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(BASE + '/', { waitUntil: 'networkidle' });
await p.screenshot({ path: `${OUT}/desktop-hero.png` });
await p.locator('#areas-we-serve').scrollIntoViewIfNeeded(); await p.waitForTimeout(1500);
const car = p.locator('[aria-roledescription=carousel]').first();
await car.hover(); await p.waitForTimeout(800);
await car.screenshot({ path: `${OUT}/carousel-hover.png` });
await p.click('button[aria-label="Next photo of Fairhope"]'); await p.waitForTimeout(700);
await car.screenshot({ path: `${OUT}/carousel-next.png` });
log.push('carousel track transform after next: ' + await car.evaluate(e => e.firstElementChild.style.transform));
await p.locator('#practice-areas a').first().hover(); await p.waitForTimeout(500);
await p.locator('#practice-areas').screenshot({ path: `${OUT}/practice-hover.png` });
await p.locator('#contact').scrollIntoViewIfNeeded(); await p.waitForTimeout(1500);
await p.click('#contact button[type=submit]'); await p.waitForTimeout(300);
log.push('empty submit alert: ' + await p.textContent('#contact [role=alert]').catch(() => 'none'));
await p.locator('#contact').screenshot({ path: `${OUT}/contact-error.png` });
await p.locator('footer').screenshot({ path: `${OUT}/footer.png` });
// header computed
log.push('nav link style: ' + JSON.stringify(await p.evaluate(() => { const a = document.querySelector('nav[aria-label=Primary] a'); const s = getComputedStyle(a); return { fs: s.fontSize, ff: s.fontFamily, ls: s.letterSpacing, color: s.color }; })));
await b.close();
console.log(log.join('\n'));
