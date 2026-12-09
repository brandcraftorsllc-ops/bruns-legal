// Usage: node scripts/qa/inner-pages.mjs  (server running on BASE_URL, default :3011)
// Browser checks for the inner pages: desktop dropdown + flyouts, mobile menu
// accordions, non-sticky header, no horizontal overflow at mobile / tablet /
// desktop widths, FAQ accordion, carousel, no broken images, no console errors.
import { chromium } from 'playwright';
import { allRoutes } from '../../src/data/pages.js';

const BASE = process.env.BASE_URL || 'http://localhost:3011';
const problems = [];
const ok = (cond, msg) => { if (!cond) problems.push(msg); };
const b = await chromium.launch();

// 1. Layout at three widths for every route.
for (const width of [390, 768, 1440]) {
  const p = await b.newPage({ viewport: { width, height: 900 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  for (const { path } of allRoutes) {
    await p.goto(BASE + path, { waitUntil: 'load' });
    const r = await p.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      headerPos: getComputedStyle(document.querySelector('.site-header')).position,
    }));
    ok(r.overflow <= 1, `${path} @${width}: horizontal overflow ${r.overflow}px`);
    ok(r.broken.length === 0, `${path} @${width}: broken images ${r.broken.join(', ')}`);
    ok(!['fixed', 'sticky'].includes(r.headerPos), `${path} @${width}: header is ${r.headerPos}`);
  }
  ok(errs.length === 0, `console errors @${width}: ${[...new Set(errs)].slice(0, 5).join(' | ')}`);
  await p.close();
}

// 2. Desktop dropdown and flyouts reach real pages.
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + '/practice-areas/criminal-defense/arson', { waitUntil: 'networkidle' });
  await p.hover('.nav-dropdown');
  await p.waitForTimeout(250);
  ok(await p.isVisible('#practice-menu'), 'desktop dropdown did not open on hover');
  await p.hover('button.nav-dropdown__link--parent >> text=Family Law');
  await p.waitForTimeout(250);
  ok(await p.isVisible('#practice-flyout-1'), 'Family Law flyout did not open');
  await p.click('#practice-flyout-1 >> text=Paternity Law');
  await p.waitForURL('**/practice-areas/family-law/paternity-law');
  await p.waitForSelector('h1:has-text("Paternity")', { timeout: 5000 }).catch(() => {});
  ok((await p.textContent('h1')).includes('Paternity'), 'flyout link did not load Paternity page');
  // header scrolls away (not sticky)
  await p.evaluate(() => scrollTo(0, 1500));
  await p.waitForTimeout(100);
  const top = await p.evaluate(() => document.querySelector('.site-header').getBoundingClientRect().bottom);
  ok(top <= 0, `header still visible after scrolling (bottom=${top})`);
  // keyboard: open menu with ArrowDown, flyout with ArrowRight
  await p.evaluate(() => scrollTo(0, 0));
  await p.mouse.move(5, 600);
  await p.waitForTimeout(400);
  await p.focus('.nav-dropdown__toggle');
  await p.keyboard.press('ArrowDown');
  await p.waitForTimeout(150);
  await p.keyboard.press('ArrowRight');
  await p.waitForTimeout(250);
  ok(await p.evaluate(() => document.activeElement?.closest('#practice-flyout-0') !== null), 'keyboard did not reach the Criminal Defense flyout');
  // Practice Areas label is a real link
  await p.keyboard.press('Escape');
  await p.click('.nav-dropdown__trigger >> text=Practice Areas');
  await p.waitForURL('**/practice-areas');
  // FAQ accordion
  await p.goto(BASE + '/practice-areas/criminal-defense/dui-defense', { waitUntil: 'networkidle' });
  const first = p.locator('.faq__item').first();
  await first.locator('summary').click();
  ok(await first.evaluate((d) => d.open), 'FAQ item did not open');
  await p.close();
}

// 3. Mobile menu: accordions and sub-links.
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await p.click('.menu-toggle');
  await p.click('.m-acc--l1 .m-acc__toggle');
  await p.click('#m-practice .m-acc--l2 >> nth=0 >> .m-acc__toggle');
  ok(await p.isVisible('#m-practice-0 >> text=Theft Crimes'), 'mobile Criminal Defense list not visible');
  await p.click('#m-practice-0 >> text=Theft Crimes');
  await p.waitForURL('**/criminal-defense/theft-crimes');
  ok(!(await p.isVisible('#mobile-menu')), 'mobile menu stayed open after navigation');
  // Location carousel swipe/arrows
  await p.goto(BASE + '/areas-we-serve/orange-beach', { waitUntil: 'networkidle' });
  ok((await p.locator('.carousel__slide').count()) === 3, 'Orange Beach should have 3 photos');
  await p.click('.carousel__arrow--next');
  await p.waitForTimeout(600);
  ok(await p.evaluate(() => document.querySelectorAll('.carousel__dot')[1].classList.contains('is-active')), 'carousel next arrow failed');
  await p.goto(BASE + '/areas-we-serve/alberta', { waitUntil: 'networkidle' });
  ok((await p.locator('.page-image--fallback').count()) >= 1, 'Alberta fallback panel missing');
  await p.close();
}

await b.close();
if (problems.length) { console.log(`${problems.length} problem(s):\n` + problems.join('\n')); process.exitCode = 1; }
else console.log(`browser QA passed for ${allRoutes.length} routes at 390 / 768 / 1440 px`);
