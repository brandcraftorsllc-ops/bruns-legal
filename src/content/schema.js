// Content data schema for every inner page. Each content file exports an array
// of plain objects in one of the shapes below; src/content/registry.js adds the
// route (path), breadcrumbs and lookups, and src/pages/PageTemplate.jsx renders
// them. Text only: no JSX, so the same data feeds the prerender step and QA.
//
// Shared fields (every page)
//   slug          URL segment, unique across the site
//   kind          'service' | 'hub' | 'location' | 'practice-overview' | 'areas-overview' | 'contact'
//   title         <title>, under 60 characters, names the service, place and James Burns
//   description   meta description, under 160 characters
//   crumb         short name used in breadcrumbs, cards and related links
//   label         small gold label in the hero
//   h1            the page's only H1
//   sub           one-line hero subheadline
//   card          one or two sentences used on hub / overview cards
//   image         { use?, alt, icon }   (see PageImage below)
//
// image
//   The image slot for the page is always src/assets/page-images/<slug>.(jpg|jpeg|png|webp|avif).
//   If that file exists it is used. Otherwise `use` picks an existing project image:
//     'gen:<name>'  -> public/images/generated/<name>.jpg
//     'img:<name>'  -> responsive WebP set from src/data/image-manifest.json
//   With neither, a navy-and-gold panel with the `icon` (see components/Icon.jsx) is shown.
//
// kind: 'service' (criminal defense, family law, personal injury, wills & probate)
//   parent    'criminal-defense' | 'family-law' | null
//   flip      true puts the intro image on the left
//   intro     [paragraph, paragraph]
//   handles   [[title, text], ...]   4 to 8  ("What We Handle")
//   helps     [[title, text], ...]   3 or 4  ("How James Can Help")
//   steps     [[title, text], ...]   4 or 5  ("What To Expect")
//   local     { title, text: [paragraph, ...] }   Baldwin County angle
//   faq       [[question, answer], ...]  4 to 6
//   related   [slug, ...]  3 or 4 pages
//
// kind: 'hub'
//   intro, groups: [{ title, intro, slugs }], why: { title, text: [..], points: [[t, d], ...] }, faq
//
// kind: 'location'
//   name, photos: [[imageName, alt], ...], intro, focus: { title, text, slugs },
//   landmarks: [{ name, image?, alt?, text }], local, faq, related
//
// kind: 'practice-overview' | 'areas-overview' | 'contact'
//   intro and the fields their sections use (see src/content/top-level.js).

export const BANNED_WORDS = /\b(guarantee[sd]?|best|number one|no\. 1|#1|expert|experts|specialist|specialists|specializ\w*|military)\b/i;
