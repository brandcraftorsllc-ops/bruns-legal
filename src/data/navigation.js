// Single source of truth for navigation, practice areas, buttons and locations.
// Used by the header, footer, homepage sections, About page, placeholder routes and the prerender step.

export const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\|/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const practicePath = (slug) => `/practice-areas/${slug}`;
const locationPath = (slug) => `/areas-we-serve/${slug}`;

/* ------------------------------------------------------------------ */
/* Practice-area pages (placeholder routes)                            */
/* ------------------------------------------------------------------ */

// Pages that replace the original site's inner pages keep that page's
// heading, intro and SEO title/description (the old URLs redirect here).
const legacyPracticePages = {
  'family-law': {
    title: 'Family Law',
    intro:
      'Custody, visitation, child support, modifications and the family law questions that follow a separation. This page is being prepared.',
    seoTitle: 'Baldwin County Family Law Attorney | James Burns',
    seoDescription:
      'Family law representation in Fairhope, Daphne, Gulf Shores and Orange Beach, Alabama — custody, support, property division and modifications.',
    legacyPath: '/family-law',
  },
  divorce: {
    title: 'Divorce',
    intro:
      'Contested and uncontested divorce, property and asset division, support and the decisions that follow — with careful, discreet representation. This page is being prepared.',
    seoTitle: 'Fairhope Divorce Attorney | James Burns',
    seoDescription:
      'Divorce representation in Fairhope and Daphne, Alabama, including careful, discreet handling of complex and high-value divorces.',
    legacyPath: '/divorce',
  },
  'criminal-defense': {
    title: 'Criminal Defense',
    intro:
      'DUI charges, marijuana possession, drug charges and trafficking, battery, domestic violence and preliminary hearings. This page is being prepared.',
    seoTitle: 'Baldwin County Criminal Defense Attorney | James Burns',
    seoDescription:
      'Criminal defense in Baldwin County, Alabama — DUI, drug charges, battery, domestic violence and preliminary hearings, defended from the first court date.',
    legacyPath: '/criminal-defense',
  },
  'dui-defense': {
    title: 'DUI Defense',
    intro:
      'DUI charges, license issues and the stops that lead to them — reviewed line by line. This page is being prepared.',
    seoTitle: 'Baldwin County DUI Lawyer | James Burns',
    seoDescription:
      'DUI defense for residents and visitors in Baldwin County, Alabama, including the traffic stops that lead to charges on Highway 59 and the coast.',
    legacyPath: '/dui-defense',
  },
  'drug-crimes': {
    title: 'Drug Crimes',
    intro:
      'Simple marijuana possession, drug charges and trafficking allegations, defended from the first appearance. This page is being prepared.',
    seoTitle: 'Foley Drug Charges Lawyer | James Burns',
    seoDescription:
      'Defense for marijuana possession, drug charges and trafficking allegations in Foley, Robertsdale, Loxley, Summerdale and across Baldwin County, Alabama.',
    legacyPath: '/drug-charges',
  },
  'domestic-violence': {
    title: 'Domestic Violence',
    intro:
      'Battery and assault charges, domestic violence accusations and protective orders. This page is being prepared.',
    seoTitle: 'Battery & Domestic Violence Defense | Baldwin County',
    seoDescription:
      'Defense for battery and domestic violence charges in Baldwin County, Alabama — including protective orders and the consequences that follow.',
    legacyPath: '/battery-domestic-violence',
  },
  'preliminary-hearings': {
    title: 'Preliminary Hearings',
    intro:
      "A preliminary hearing is often the first real look at the State's case — where probable cause is tested and where weaknesses surface. This page is being prepared.",
    seoTitle: 'Preliminary Hearing Attorney in Alabama | James Burns',
    seoDescription:
      'Why the first court date matters in a criminal case. Preliminary hearing representation in Baldwin County, Alabama, from James Burns.',
    legacyPath: '/preliminary-hearings',
  },
};

// label shown in menus -> page title (when they differ)
const titleOverrides = {
  assault: 'Assault & Battery',
  'paternity-law': 'Paternity',
};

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
  // 'Military Divorce',  // Removed at the client's request. Uncomment to add it back.
];

const toItem = (label, group) => ({ label, to: practicePath(slugify(label)), group });

export const criminalDefenseItems = criminalDefenseLabels.map((l) => toItem(l, 'Criminal Defense'));
export const familyLawItems = familyLawLabels.map((l) => toItem(l, 'Family Law'));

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
  { label: 'Practice Areas', hash: 'practice-areas', menu: practiceMenu },
  { label: 'Areas We Serve', hash: 'areas-we-serve' },
  { label: 'Contact', hash: 'contact' },
];

/* ------------------------------------------------------------------ */
/* Homepage button grids                                               */
/* ------------------------------------------------------------------ */

const btn = (label, slug) => ({ label, to: practicePath(slug) });

export const familyLawButtons = [
  btn('Alimony', 'alimony'),
  btn('Child Custody', 'child-custody'),
  btn('Child Relocation', 'child-relocation'),
  btn('Child Support', 'child-support'),
  btn('Divorce', 'divorce'),
  btn('Divorce Modifications', 'divorce-modifications'),
  btn('High Asset Divorce', 'high-asset-divorce'),
  btn('Paternity', 'paternity-law'),
  btn('Property Division', 'property-division'),
];

export const criminalDefenseButtons = [
  btn('DUI Defense', 'dui-defense'),
  btn('Drug Crimes', 'drug-crimes'),
  btn('Drug Trafficking', 'drug-trafficking'),
  btn('Assault & Battery', 'assault'),
  btn('Domestic Violence', 'domestic-violence'),
  btn('Preliminary Hearings', 'preliminary-hearings'),
  btn('Probation Violations', 'probation-violations'),
  btn('Expungement', 'expungement'),
  btn('Theft', 'theft-crimes'),
];

// About page "How can we help" groups.
export const aboutHelpGroups = [
  {
    title: 'Family Law',
    links: [
      btn('Divorce', 'divorce'),
      btn('Child Custody', 'child-custody'),
      btn('Child Support', 'child-support'),
      btn('Alimony', 'alimony'),
      btn('Property Division', 'property-division'),
      btn('High Asset Divorce', 'high-asset-divorce'),
    ],
  },
  {
    title: 'Criminal Defense',
    links: [
      btn('DUI Defense', 'dui-defense'),
      btn('Drug Crimes', 'drug-crimes'),
      btn('Drug Trafficking', 'drug-trafficking'),
      btn('Assault & Battery', 'assault'),
      btn('Domestic Violence', 'domestic-violence'),
      btn('Preliminary Hearings', 'preliminary-hearings'),
      btn('Expungement', 'expungement'),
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
].map((name) => ({ name, to: locationPath(slugify(name)) }));

// Footer "Practice Areas" column.
export const footerPracticeLinks = practiceMenu.map(({ label, to }) => ({ label, to }));

/* ------------------------------------------------------------------ */
/* Placeholder page registry (drives routes, prerendering and sitemap) */
/* ------------------------------------------------------------------ */

function collectPracticePages() {
  const pages = new Map();
  const add = (label, to) => {
    const slug = to.split('/').pop();
    if (pages.has(slug)) return;
    const legacy = legacyPracticePages[slug];
    const title = legacy?.title || titleOverrides[slug] || label;
    pages.set(slug, {
      path: to,
      heading: title,
      intro:
        legacy?.intro ||
        'James M. Burns, Attorney at Law, Baldwin County, Alabama. Full details for this practice area will be published here.',
      title: legacy?.seoTitle || `${title} | James M. Burns, Attorney at Law`,
      description:
        legacy?.seoDescription ||
        `${title} — James M. Burns, Attorney at Law, serving Baldwin County, Alabama. Call for a free consultation.`,
      // New placeholder pages stay out of search results until they have real content.
      noindex: !legacy,
      legacyPath: legacy?.legacyPath,
      breadcrumb: title,
    });
  };
  practiceMenu.forEach((item) => {
    add(item.label, item.to);
    item.children?.forEach((c) => add(c.label, c.to));
  });
  [...familyLawButtons, ...criminalDefenseButtons].forEach((b) => add(b.label, b.to));
  return [...pages.values()];
}

export const practicePages = collectPracticePages();

export const locationPages = locations.map(({ name, to }) => ({
  path: to,
  heading: `${name}, Alabama`,
  intro: `Family law and criminal defense for clients in ${name} and across Baldwin County. This page is being prepared.`,
  title: `${name}, AL Attorney | James M. Burns, Attorney at Law`,
  description: `James M. Burns, Attorney at Law, represents clients in ${name}, Alabama and throughout Baldwin County. Call for a free consultation.`,
  noindex: true,
  breadcrumb: name,
}));

// Old URLs from the original site -> new placeholder routes (301 on Vercel/Express, <Navigate> in the app).
export const legacyRedirects = practicePages
  .filter((p) => p.legacyPath)
  .map((p) => ({ from: p.legacyPath, to: p.path }));
