# Inner pages plan

## What was found
- Vite 8 + React 19 + React Router 7, plain CSS with design tokens (`src/styles/tokens.css`), no UI libraries.
- Every route is prerendered at build time (`scripts/postbuild.mjs`), which also writes `sitemap.xml`, `robots.txt` and `404.html`.
- Navigation, button grids and locations live in `src/data/navigation.js`; the header (`Header.jsx`, `PracticeDropdown.jsx`) and footer read from it.
- Images: responsive WebP sets in `public/images` (`Img`, manifest in `src/data/image-manifest.json`), including the uploaded city photos as `<city>-1..4`; AI images in `public/images/generated` (`GenImage`).
- Before this work, all inner routes were "coming soon" placeholders at flat `/practice-areas/<slug>` URLs.

## Route map
| Route | Page |
|---|---|
| `/practice-areas` | Practice Areas overview |
| `/practice-areas/criminal-defense` + `/<slug>` (27) | Criminal Defense hub and pages |
| `/practice-areas/family-law` + `/<slug>` (10) | Family Law hub and pages |
| `/practice-areas/personal-injury`, `/practice-areas/wills-probate` | Service pages |
| `/areas-we-serve` + `/<city>` (9) | Areas overview and location pages |
| `/contact` | Contact page |

Old flat URLs (`/practice-areas/dui-defense`, ...) and the original site's URLs 301 to the new ones
(`redirects` in `navigation.js` -> `vercel.json` via `npm run redirects`, Express, and `<Navigate>`).

## Architecture
- Content: `src/content/*.js` (schema in `src/content/schema.js`), assembled by `src/content/registry.js`.
- Rendering: one `src/pages/PageTemplate.jsx`; styles in `src/styles/inner.css`.
- Images: `src/components/PageImage.jsx` (slot file in `src/assets/page-images/<slug>.*` -> existing image -> navy/gold fallback panel).
