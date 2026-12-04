// Usage: node scripts/qa/functional.mjs  — end-to-end checks against BASE_URL (default localhost:3001): SEO, headings, text parity, links, nav, carousel, form, mobile menu, 404.
import { chromium } from 'playwright';
const BASE = process.env.BASE_URL || 'http://localhost:3001';
const b = await chromium.launch();
const issues = [], ok = [];
const check = (cond, msg) => (cond ? ok : issues).push(msg);
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const consoleErrs = [], badResp = [];
p.on('console', m => (m.type() === 'error' || m.type() === 'warning') && consoleErrs.push(m.text()));
p.on('pageerror', e => consoleErrs.push('pageerror ' + e.message));
p.on('response', r => r.status() >= 400 && !r.url().includes('/nope') && badResp.push(r.status() + ' ' + r.url()));
const paths = ['/', '/about', '/family-law', '/divorce', '/criminal-defense', '/dui-defense', '/drug-charges', '/battery-domestic-violence', '/preliminary-hearings'];
const seo = (await import('../../reference/metadata/seo.json', { with: { type: 'json' } })).default;
const hrefs = new Set();
for (const path of paths) {
  await p.goto(BASE + path, { waitUntil: 'networkidle' });
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(60); }
  await p.waitForTimeout(800);
  const t = await p.title();
  check(t === seo[path].title, `title ${path}: ${t}`);
  const d = await p.getAttribute('meta[name=description]', 'content');
  const ref = seo[path].meta.find(m => m.name === 'description')?.content;
  check(d === ref, `description ${path}`);
  check(await p.locator('title').count() === 1 && await p.locator('meta[name=description]').count() === 1, `single title/description tag ${path}`);
  check(!!(await p.getAttribute('link[rel=canonical]', 'href')), `canonical ${path}`);
  const heads = await p.$$eval('h1,h2,h3', hs => hs.map(h => h.tagName + ': ' + h.innerText.trim()));
  check(JSON.stringify(heads) === JSON.stringify(seo[path].headings.filter(h => /^H[123]/.test(h))), `headings identical to reference ${path}`);
  const broken = await p.$$eval('img', is => is.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src));
  check(broken.length === 0, `images loaded ${path} ${broken.join(',')}`);
  (await p.$$eval('a[href]', as => as.map(a => a.getAttribute('href')))).forEach(h => hrefs.add(h));
}
// text content identical to reference on every page
const refText = (await import('../../reference/content/rendered-text.json', { with: { type: 'json' } })).default;
for (const path of paths) {
  await p.goto(BASE + path, { waitUntil: 'networkidle' });
  const mine = (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').trim();
  // The reference ends with the Base44 platform badge ("Edit with" + logo image), which is not site content.
  const ref = refText[path].replace(/\s*Edit with\s*$/, '').replace(/\s+/g, ' ').trim();
  check(mine === ref, `visible text identical ${path}` + (mine === ref ? '' : `\n  mine: ${mine.slice(0, 200)}\n  ref : ${ref.slice(0, 200)}`));
}
console.log('unique hrefs:', [...hrefs].join(' '));
for (const h of hrefs) if (h.startsWith('/')) { const r = await p.request.get(BASE + h.split('#')[0]); check(r.status() === 200, `link ${h} -> ${r.status()}`); }
// hash link from inner page
await p.goto(BASE + '/about', { waitUntil: 'networkidle' });
await p.click('nav[aria-label=Primary] >> text=Contact'); await p.waitForTimeout(1200);
const top = await p.evaluate(() => document.getElementById('contact')?.getBoundingClientRect().top);
check(p.url().endsWith('/#contact') && Math.abs(top) < 5, `inner-page "Contact" nav -> ${p.url()} top=${top}`);
// back/forward
await p.goBack(); await p.waitForTimeout(500); const h1b = await p.textContent('h1').catch(e => 'ERR ' + e.message); check(p.url().endsWith('/about') && h1b === 'About James Burns', 'back to /about url=' + p.url() + ' h1=' + h1b);
await p.goForward(); await p.waitForTimeout(500); check(p.url().endsWith('/#contact'), 'forward to /#contact');
// SPA nav from practice card + title update
await p.goto(BASE + '/', { waitUntil: 'networkidle' });
await p.click('#practice-areas a[href="/divorce"]'); await p.waitForTimeout(500);
check(p.url().endsWith('/divorce') && (await p.title()) === 'Fairhope Divorce Attorney | James Burns' && (await p.evaluate(() => scrollY)) === 0, 'practice card -> /divorce, title updated, scrolled top');
await p.click('text=Back to Home'); await p.waitForTimeout(400); check(p.url() === BASE + '/', 'Back to Home');
// carousel
await p.locator('#areas-we-serve').scrollIntoViewIfNeeded(); await p.waitForTimeout(1200);
const car = p.locator('[aria-roledescription=carousel]').first();
await car.hover(); await p.click('button[aria-label="Next photo of Fairhope"]'); await p.waitForTimeout(600);
check((await car.evaluate(e => e.firstElementChild.style.transform)) === 'translateX(-100%)', 'carousel next');
await p.click('button[aria-label="Previous photo of Fairhope"]'); await p.click('button[aria-label="Previous photo of Fairhope"]'); await p.waitForTimeout(600);
check((await car.evaluate(e => e.firstElementChild.style.transform)) === 'translateX(-300%)', 'carousel wraps backwards to last');
await p.click('button[aria-label="Go to photo 2 of 4 for Fairhope"]'); await p.waitForTimeout(300);
check((await p.getAttribute('button[aria-label="Go to photo 2 of 4 for Fairhope"]', 'aria-current')) === 'true', 'carousel dot');
// form validation
await p.locator('#contact').scrollIntoViewIfNeeded();
await p.click('#contact button[type=submit]');
check((await p.textContent('#contact [role=alert]')) === 'Please add your name, phone, email and a short message.', 'empty submit error message matches reference');
await p.fill('#name', 'Test Person'); await p.fill('#phone', '(251) 555-0100'); await p.fill('#email', 'bad'); await p.fill('#message', 'Hello');
await p.click('#contact button[type=submit]');
check((await p.textContent('#contact [role=alert]')) === 'Please enter a valid email address.', 'invalid email error');
await p.fill('#email', 'test@example.com'); await p.selectOption('#city', 'Foley'); await p.selectOption('#matter_type', 'DUI');
await p.waitForTimeout(2600);
const [resp] = await Promise.all([p.waitForResponse('**/api/contact'), p.click('#contact button[type=submit]')]);
await p.waitForTimeout(400);
const status = resp.status();
const statusText = (await p.locator('#contact [role=alert], #contact [role=status]').first().textContent());
console.log('submit ->', status, statusText);
// mobile
const m = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
await m.goto(BASE + '/drug-charges', { waitUntil: 'networkidle' });
check(await m.isVisible('.mobile-call-bar'), 'mobile call bar visible');
await m.click('button[aria-label="Open menu"]');
check(await m.isVisible('nav[aria-label=Mobile]') && (await m.getAttribute('button[aria-controls=mobile-menu]', 'aria-expanded')) === 'true', 'mobile menu opens');
await m.click('nav[aria-label=Mobile] >> text=Areas We Serve'); await m.waitForTimeout(1200);
check(m.url().endsWith('/#areas-we-serve') && !(await m.isVisible('nav[aria-label=Mobile]')), 'mobile menu link navigates + closes');
await m.click('button[aria-label="Open menu"]'); await m.keyboard.press('Escape');
check(!(await m.isVisible('nav[aria-label=Mobile]')), 'Escape closes menu');
// swipe
const c2 = m.locator('[aria-roledescription=carousel]').nth(1); await c2.scrollIntoViewIfNeeded();
const bb = await c2.boundingBox();
await c2.dispatchEvent('touchstart', { touches: [{ identifier: 1, clientX: bb.x + 300, clientY: bb.y + 50 }] });
await c2.dispatchEvent('touchend', { changedTouches: [{ identifier: 1, clientX: bb.x + 100, clientY: bb.y + 50 }] });
await m.waitForTimeout(500);
check((await c2.evaluate(e => e.firstElementChild.style.transform)) === 'translateX(-100%)', 'touch swipe advances carousel');
// 404
const r404 = await p.goto(BASE + '/nope', { waitUntil: 'networkidle' });
check(r404.status() === 404 && (await p.textContent('.not-found__code')) === '404' && (await p.locator('header').count()) === 0, '404 status + page');
check((await p.getAttribute('meta[name=robots]', 'content')) === 'noindex, follow', '404 noindex');
check(consoleErrs.length === 0, 'console errors/warnings: ' + consoleErrs.join(' | '));
check(badResp.filter(r => !r.includes('/api/contact')).length === 0, 'failed requests: ' + badResp.join(' | '));
console.log('PASS', ok.length); ok.forEach(o => console.log('  ✓', o.split('\n')[0]));
console.log('FAIL', issues.length); issues.forEach(i => console.log('  ✗', i));
await b.close();
