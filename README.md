# James Burns, Attorney at Law — React rebuild

A React + Vite replication of the original site at **https://burns-legal-co.base44.app/**. It has all 9 pages, the same
content, layout and interactions, and a working contact form backend.

- **Stack:** React 19, React Router 7, Vite, plain CSS (custom properties), Express 5 + Nodemailer for the form.
  No UI or animation libraries. Fonts are self-hosted with `@fontsource`.
- **Rendering:** every route is prerendered to static HTML at build time with its own `<head>` SEO tags, then
  hydrated in the browser.
- **Reference:** everything was taken from [`/reference`](reference/README.md): the original production bundles,
  screenshots at 4 viewports, extracted text, SEO metadata, images and interaction notes.

## Pages

| Route | Content |
|---|---|
| `/` | Homepage: hero, practice photo cards, What You Can Expect, Why Choose (portrait), family law, criminal defense, Highway 59, areas pill, personal injury / wills & probate panels, Baldwin County slideshow, contact form |
| `/about` | About James M. Burns: hero, bio with portrait, career timeline, approach, education & admissions, community, practice links, CTA |
| `/practice-areas`, `/areas-we-serve`, `/contact` | Overviews and the contact page (form reused from the homepage) |
| `/practice-areas/criminal-defense` + 27 pages | Criminal Defense hub and city / charge pages |
| `/practice-areas/family-law` + 10 pages | Family Law hub and topic pages |
| `/practice-areas/personal-injury`, `/practice-areas/wills-probate` | Service pages |
| `/areas-we-serve/<city>` | 9 location pages with the uploaded city photos |
| old flat `/practice-areas/<slug>` URLs and the original site's URLs | 301 redirects to the pages above (`redirects` in `src/data/navigation.js`; `npm run redirects` writes `vercel.json`) |
| anything else | 404 page (HTTP 404, `noindex`) |

Menus, button grids, locations and the placeholder page list all come from one file: [`src/data/navigation.js`](src/data/navigation.js).

## Content still to be supplied

- **Images:** 17 placeholders in `public/images/generated/`. Prompts, sizes and where each is used: [`docs/image-prompts.md`](docs/image-prompts.md). Replace a file with the same name; no code change. `npm run placeholders` recreates only missing files.
- **Portrait:** `public/images/james-burns.jpg` is the client's photo. Do not replace or regenerate it.
- **Phone, email, address:** `siteConfig` in `src/data/site.js` (marked `TODO`).
- **Inner pages:** content in `src/content/*.js` (schema in `src/content/schema.js`), rendered by `src/pages/PageTemplate.jsx`. Images for inner pages: see `IMAGE-PROMPTS.txt`. Legal statements to verify: `ATTORNEY-REVIEW.txt`.
- **QA:** `npm run qa:content` (word counts, banned words, duplicate sentences, title/description length), `npm run qa:crawl` and `node scripts/qa/inner-pages.mjs` (need `npm start` running on port 3011 or `BASE_URL`).

## Getting started

```bash
npm install
cp .env.example .env      # then fill in the values (see below)
npm run dev               # Vite on http://localhost:5173 + API on :3001 (Vite proxies /api)
```

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server plus the Express API with auto-restart |
| `npm run build` | Client build → SSR build → `scripts/postbuild.mjs` (per-route HTML, `404.html`, `sitemap.xml`, `robots.txt`) |
| `npm start` | Express serves `dist/` with clean URLs, gzip, caching and `/api/contact`. Needs `npm run build` first. |
| `npm run preview` | Vite preview of `dist/` (run `npm run dev:api` alongside for the form) |
| `npm run placeholders` | Creates any missing generated-image placeholder in `public/images/generated/` |
| `npm run images` | Regenerates responsive WebP files in `public/images` from `reference/assets/images/originals` |

## Environment variables

| Variable | Used by | Purpose |
|---|---|---|
| `VITE_SITE_URL` | client build | Absolute origin for canonical, Open Graph and JSON-LD URLs, e.g. `https://www.example.com` |
| `SITE_URL` | postbuild | The same origin, for prerendered head tags, `sitemap.xml` and `robots.txt` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | server | SMTP account that sends consultation requests |
| `CONTACT_FROM` | server | Sender address your SMTP provider allows |
| `CONTACT_TO` | server | Inbox that receives requests |
| `PORT` | server | Express port (default 3001) |

SMTP credentials are only read on the server. Nothing is prefixed `VITE_`, so none of it reaches the browser bundle.

**If SMTP is not configured, the form does not pretend to work.** The API returns 503, the form shows the original
site's error message ("Your request could not be sent. Please call the office instead."), and the server logs the
reason.

## Contact form

- The fields, labels, placeholders, messages and success state are copied from the original.
- **Validation:** the same rules run in the browser and on the server (`src/utils/validateInquiry.js`): required
  fields (with the original message), email/phone format, length limits, and city/matter values limited to the
  allowed lists.
- **Spam protection:** a hidden honeypot field, a minimum time to fill the form (2.5 s), and a per-IP rate limit
  (5 per 10 min, Express only). Bots get a fake success response and nothing is sent.
- **Safety:** control characters are stripped (blocks email header injection), the HTML email body is escaped, the
  JSON body is capped at 20 KB, and a double-submit guard means one click sends one email.
- **Implementations:** `server/lib/contact.js` holds the logic. It's shared by Express (`server/routes/contact.js`)
  and the Vercel function (`api/contact.js`).
- **Tested** against a local SMTP server: one email per submission, honeypot and too-fast submissions dropped,
  CRLF injection neutralised, HTML escaped, 6th rapid request gets 429.

## Deploying to Vercel

1. Import the repo in Vercel. `vercel.json` already sets the build command, the `dist` output, clean URLs and cache
   headers.
2. In *Project → Settings → Environment Variables*, add `VITE_SITE_URL`, `SITE_URL` and the SMTP/contact variables.
3. Deploy. Static pages are served from `dist/`. `api/contact.js` becomes the serverless `POST /api/contact`.
   Unknown paths get `404.html` with a real 404 status.

For any other Node host: `npm run build && npm start`.

## Project structure

```text
api/contact.js            Vercel serverless function
server/                   Express server, contact route, rate limiter, shared email handler
scripts/                  optimize-images, postbuild (prerender + sitemap), qa/ (Playwright comparison and tests)
public/images/            Responsive WebP images (generated)
src/
  data/                   site.js (all copy and lists), pages.js (routes and SEO), image-manifest.json
  components/             Header, Footer, MobileCallBar, Icon, Img, Reveal, PhotoCarousel, Seo, ...
  sections/home/          The 9 homepage sections
  pages/                  Home, ComingSoonPage, NotFound
  layouts/SiteLayout.jsx  Header + page + footer + call bar
  styles/                 tokens, base, components, layout, home, pages
  entry-server.jsx        SSR entry used at build time
reference/                Source of truth captured from the original site
```

To change copy, edit `src/data/site.js` or `src/data/pages.js`. To change colours or fonts, edit
`src/styles/tokens.css`.

## Re-running the QA

With the production server running (`npm run build && npm start`):

```bash
node scripts/qa/phase-check.mjs ./qa-shots   # current site: nav dropdown + keyboard, links, redirects, slideshow, mobile menu, screenshots
node scripts/qa/functional.mjs              # original-replica checks (pre-redesign; text/heading parity no longer applies)
node scripts/qa/compare-sections.mjs 1440   # section heights vs the live reference (also 1024 / 768 / 390)
node scripts/qa/capture.mjs ./qa-shots http://localhost:3001   # full-page screenshots at all viewports
```

## Deliberate differences from the original

All of these are minor, and each one was chosen on purpose:

1. **"Areas We Serve" / "Contact" links on inner pages.** On the original these are bare `#hash` links, so on an
   inner page they do nothing. Here they go to `/#areas-we-serve` and `/#contact` on the homepage.
2. **Hero thumbnails** use `object-fit: cover`. The original stretches them slightly to fit the frame. Their size
   and position are unchanged.
3. **Platform artifacts not reproduced:** the "Edit with Base44" badge, Base44 analytics/visitor tracking, and its
   auth helper script.
4. **SEO additions:** canonical, Open Graph and Twitter tags on every page, JSON-LD (`LegalService` on the home page,
   `BreadcrumbList` on inner pages), `robots` meta, `sitemap.xml`, `robots.txt`. Titles and descriptions are the
   original ones, unchanged. JSON-LD only uses facts the site states (name, practice areas, cities served).
5. **404 page title** is "Page not found | James Burns". The original keeps the homepage title.
6. **Form adds** an email-format and phone-format check, with its own messages, on top of the original
   required-fields check.

## Known limitations

- **Placeholder contact details.** The original site uses `(251) 000-0000`, `email@example.com` and "Office address".
  They are reproduced as-is in `src/data/site.js` and need the real values before launch. They are not used in
  JSON-LD.
- **Original form backend.** The original saves inquiries to a Base44 database entity, which can't be reached from
  outside. This rebuild emails them instead, which needs SMTP credentials.
- **Accessibility carried over from the original.** Lighthouse flags low colour contrast on some small text (for
  example 45%-opacity captions) and a logo link whose `aria-label` differs from its visible text. Both come from the
  original design and were kept to stay faithful. Accessibility scores 95–96.
- **Performance.** Local Lighthouse runs (mobile, simulated slow 4G):
  - SEO 100, Best Practices 100.
  - Inner pages: performance 85–97, LCP about 1.9 s.
  - Homepage: FCP 1.8 s, LCP 2.5–2.9 s, CLS 0. Its Total Blocking Time varied a lot between runs on this machine
    (0.7 s to over 15 s), which pulled its performance score to 63–76, so check it again on real hosting.
- **Remaining pixel difference.** One section (criminal defense) is 1px taller at 768 and 390 px because of sub-pixel
  font metrics.
