# Reference — https://burns-legal-co.base44.app/

Captured 2026-12-05 with Playwright (see `/scripts` in the scratch tooling described below). This folder is the
source of truth for the React rebuild.

| Folder | Contents |
|---|---|
| `bundle/` | The original production build: `index.html` (SSR), main bundle, route chunks, CSS. `*.pretty.js/css` are formatted copies. **The page components, content, class names and route SEO were read directly from these files.** |
| `screenshots/{desktop,laptop,tablet,mobile}/` | Full-page screenshots of all 9 pages at 1440 / 1024 / 768 / 390 px (after scrolling to trigger reveals). `desktop/404-not-found.png` shows the router 404. |
| `html/` | Rendered DOM of each page (desktop). |
| `pages/` | Per-page section inventory. |
| `content/` | `rendered-text.json` (visible text per page) and `extracted-content.json` (structured content). |
| `metadata/seo.json` | Title, meta tags, links, headings, image alts per page. |
| `styles/reference-compiled.css` | Original compiled stylesheet (design tokens at `:root`). |
| `assets/images/originals/` | All 40 original photos at full resolution. `image-urls.txt` lists their source URLs. |
| `assets/logos/` | Original favicon/logo (lighthouse). `assets/fonts/` Cormorant Garamond 400, Inter 400/500/600 (woff2). |
| `interactions/` | `interaction-notes.md` plus screenshots of menu, carousel, hover, form error states. |

## Page inventory (complete)

The reference router (`bundle/index-ChQQ8FLQ.js`) defines exactly these routes, which match every link found in the
header, mobile menu, footer, cards and CTAs:

| Route | Template | Title |
|---|---|---|
| `/` | Homepage (9 sections) | Baldwin County Family Law and Criminal Defense Attorney \| James Burns |
| `/about` | Coming-soon | About James Burns \| Baldwin County Attorney |
| `/family-law` | Coming-soon | Baldwin County Family Law Attorney \| James Burns |
| `/divorce` | Coming-soon | Fairhope Divorce Attorney \| James Burns |
| `/criminal-defense` | Coming-soon | Baldwin County Criminal Defense Attorney \| James Burns |
| `/dui-defense` | Coming-soon | Baldwin County DUI Lawyer \| James Burns |
| `/drug-charges` | Coming-soon | Foley Drug Charges Lawyer \| James Burns |
| `/battery-domestic-violence` | Coming-soon | Battery & Domestic Violence Defense \| Baldwin County |
| `/preliminary-hearings` | Coming-soon | Preliminary Hearing Attorney in Alabama \| James Burns |
| any other path | 404 (no header/footer, HTTP 404) | (keeps homepage title on the reference) |

In-page anchors: `#practice-areas`, `#about`, `#family-law`, `#criminal-defense`, `#areas-we-serve`, `#contact`.
External: `tel:+12510000000`, `mailto:email@example.com`.

## Limitations / notes

- Contact details on the reference are placeholders (`(251) 000-0000`, `email@example.com`, "Office address").
  They are reproduced as-is.
- The reference has no canonical, Twitter or JSON-LD tags; only the homepage has Open Graph tags.
- The "Edit with Base44" floating badge, Base44 analytics/visitor-tracking scripts and auth helper are platform
  artifacts, not site content, and were intentionally not reproduced.
- The reference form saves to a Base44 database entity (`Inquiry`); that backend is not accessible.
