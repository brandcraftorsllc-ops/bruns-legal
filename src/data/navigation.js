// Single source of truth for navigation, practice areas, buttons and locations.
// Used by the header, footer, homepage sections, About page, the content
// registry (src/content/registry.js), the prerender step and the servers.

export const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\|/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/* ------------------------------------------------------------------ */
/* Route helpers                                                       */
/* ------------------------------------------------------------------ */

export const PRACTICE_ROOT = '/practice-areas';
export const AREAS_ROOT = '/areas-we-serve';

export const cdPath = (slug) => `${PRACTICE_ROOT}/criminal-defense/${slug}`;
export const flPath = (slug) => `${PRACTICE_ROOT}/family-law/${slug}`;
export const practicePath = (slug) => `${PRACTICE_ROOT}/${slug}`;
export const locationPath = (slug) => `${AREAS_ROOT}/${slug}`;

/* ------------------------------------------------------------------ */
/* Practice Areas dropdown                                             */
/* ------------------------------------------------------------------ */

const criminalDefenseLabels = [
  'Fairhope, AL Criminal Defense Lawyer',
  'Daphne, AL Criminal Defense Lawyer',
  'Gulf Shores, AL DUI Defense Attorney',
  'Orange Beach, AL DUI Defense Attorney',
  'Foley, AL Drug Crimes Lawyer',
  'Foley, AL DUI Defense Lawyer',
  'Summerdale, AL DUI Defense Attorney',
  'Robertsdale, AL Drug Crimes Lawyer',
  'Loxley, AL DUI Defense Attorney',
  'Baldwin County Misdemeanor Defense Lawyer',
  'Baldwin County Felony Defense Lawyer',
  'Baldwin County Drug Trafficking Lawyer',
  'Alabama Expungement Lawyer | Record Clearing',
  'Criminal Defense Lawyer in South Baldwin County, Alabama',
  'Arson',
  'Assault',
  'Domestic Violence',
  'Drug Crimes',
  'Drug Trafficking',
  'DUI Defense',
  'Expungement',
  'Gun Crimes',
  'Minor in Possession',
  'Preliminary Hearings',
  'Probation Violations',
  'Sex Crimes',
  'Theft Crimes',
];

const familyLawLabels = [
  'Fairhope, AL High Asset Divorce Lawyer',
  'Daphne, AL Child Custody Lawyer',
  'Alimony',
  'Child Custody',
  'Child Relocation',
  'Child Support',
  'Divorce',
  'Divorce Modifications',
  'Paternity Law',
  'Property Division',
  // 'Military Divorce',  // Removed at the client's request. Do not add it back.
];

export const criminalDefenseItems = criminalDefenseLabels.map((label) => ({
  label,
  slug: slugify(label),
  to: cdPath(slugify(label)),
  group: 'criminal-defense',
}));
export const familyLawItems = familyLawLabels.map((label) => ({
  label,
  slug: slugify(label),
  to: flPath(slugify(label)),
  group: 'family-law',
}));

// First level of the Practice Areas dropdown.
export const practiceMenu = [
  { label: 'Criminal Defense', to: practicePath('criminal-defense'), children: criminalDefenseItems },
  { label: 'Family Law', to: practicePath('family-law'), children: familyLawItems },
  { label: 'Personal Injury', to: practicePath('personal-injury') },
  { label: 'Wills & Probate', to: practicePath('wills-probate') },
];

/* ------------------------------------------------------------------ */
/* Main navigation (exactly five items)                                */
/* ------------------------------------------------------------------ */

export const mainNav = [
  { label: 'Home', to: '/', scrollTop: true },
  { label: 'About', to: '/about' },
  { label: 'Practice Areas', to: PRACTICE_ROOT, menu: practiceMenu },
  { label: 'Areas We Serve', to: AREAS_ROOT },
  { label: 'Contact', to: '/contact' },
];

/* ------------------------------------------------------------------ */
/* Homepage button grids (overlapping buttons share one page)          */
/* ------------------------------------------------------------------ */

const cd = (label, slug) => ({ label, to: cdPath(slug) });
const fl = (label, slug) => ({ label, to: flPath(slug) });

export const familyLawButtons = [
  fl('Alimony', 'alimony'),
  fl('Child Custody', 'child-custody'),
  fl('Child Relocation', 'child-relocation'),
  fl('Child Support', 'child-support'),
  fl('Divorce', 'divorce'),
  fl('Divorce Modifications', 'divorce-modifications'),
  fl('High Asset Divorce', 'fairhope-al-high-asset-divorce-lawyer'),
  fl('Paternity', 'paternity-law'),
  fl('Property Division', 'property-division'),
];

export const criminalDefenseButtons = [
  cd('DUI Defense', 'dui-defense'),
  cd('Drug Crimes', 'drug-crimes'),
  cd('Drug Trafficking', 'drug-trafficking'),
  cd('Assault & Battery', 'assault'),
  cd('Domestic Violence', 'domestic-violence'),
  cd('Preliminary Hearings', 'preliminary-hearings'),
  cd('Probation Violations', 'probation-violations'),
  cd('Expungement', 'expungement'),
  cd('Theft', 'theft-crimes'),
];

// About page "How can we help" groups.
export const aboutHelpGroups = [
  {
    title: 'Family Law',
    links: [
      fl('Divorce', 'divorce'),
      fl('Child Custody', 'child-custody'),
      fl('Child Support', 'child-support'),
      fl('Alimony', 'alimony'),
      fl('Property Division', 'property-division'),
      fl('High Asset Divorce', 'fairhope-al-high-asset-divorce-lawyer'),
    ],
  },
  {
    title: 'Criminal Defense',
    links: [
      cd('DUI Defense', 'dui-defense'),
      cd('Drug Crimes', 'drug-crimes'),
      cd('Drug Trafficking', 'drug-trafficking'),
      cd('Assault & Battery', 'assault'),
      cd('Domestic Violence', 'domestic-violence'),
      cd('Preliminary Hearings', 'preliminary-hearings'),
      cd('Expungement', 'expungement'),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Locations                                                           */
/* ------------------------------------------------------------------ */

export const locations = [
  'Fairhope',
  'Daphne',
  'Gulf Shores',
  'Orange Beach',
  'Foley',
  'Summerdale',
  'Robertsdale',
  'Loxley',
  'Alberta',
].map((name) => ({ name, slug: slugify(name), to: locationPath(slugify(name)) }));

// Footer "Practice Areas" column.
export const footerPracticeLinks = [
  ...practiceMenu.map(({ label, to }) => ({ label, to })),
];

/* ------------------------------------------------------------------ */
/* Redirects: old URLs -> real pages                                   */
/* (vercel.json, Express and <Navigate> in the app all use this list)  */
/* ------------------------------------------------------------------ */

// URLs from the original site.
const originalSite = [
  ['/criminal-defense', practicePath('criminal-defense')],
  ['/battery-domestic-violence', cdPath('domestic-violence')],
  ['/drug-charges', cdPath('drug-crimes')],
  ['/dui-defense', cdPath('dui-defense')],
  ['/preliminary-hearings', cdPath('preliminary-hearings')],
  ['/family-law', practicePath('family-law')],
  ['/divorce', flPath('divorce')],
];

// Flat placeholder URLs used before the inner pages were built
// (/practice-areas/<slug>) now live under their practice-area hub.
const flatPlaceholders = [
  ...[...criminalDefenseItems, ...familyLawItems].map((i) => [practicePath(i.slug), i.to]),
  [practicePath('high-asset-divorce'), flPath('fairhope-al-high-asset-divorce-lawyer')],
];

export const redirects = [...originalSite, ...flatPlaceholders].map(([from, to]) => ({ from, to }));
// Back-compat name used by older code.
export const legacyRedirects = redirects;
