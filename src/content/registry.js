// Builds the route map from the content files and the navigation data.
// Every page that has content renders through PageTemplate; menu items whose
// content is not written yet fall back to the "coming soon" placeholder.
import {
  AREAS_ROOT,
  PRACTICE_ROOT,
  cdPath,
  criminalDefenseItems,
  familyLawItems,
  flPath,
  locationPath,
  locations,
  practicePath,
} from '../data/navigation.js';
import criminalGeo from './criminal-geo.js';
import criminalTopics from './criminal-topics.js';
import familyLaw from './family-law.js';
import otherPractice from './other-practice.js';
import hubs from './hubs.js';
import locationContent from './locations.js';
import topLevel from './top-level.js';

const HOME = { name: 'Home', path: '/' };
const PRACTICE = { name: 'Practice Areas', path: PRACTICE_ROOT };
const AREAS = { name: 'Areas We Serve', path: AREAS_ROOT };
const HUB_NAMES = {
  'criminal-defense': 'Criminal Defense',
  'family-law': 'Family Law',
};

function pathFor(page) {
  switch (page.kind) {
    case 'service':
      if (page.parent === 'criminal-defense') return cdPath(page.slug);
      if (page.parent === 'family-law') return flPath(page.slug);
      return practicePath(page.slug);
    case 'hub':
      return practicePath(page.slug);
    case 'location':
      return locationPath(page.slug);
    case 'practice-overview':
      return PRACTICE_ROOT;
    case 'areas-overview':
      return AREAS_ROOT;
    case 'contact':
      return '/contact';
    default:
      throw new Error(`Unknown page kind "${page.kind}" for ${page.slug}`);
  }
}

function crumbsFor(page, path) {
  const self = { name: page.crumb, path };
  switch (page.kind) {
    case 'service':
      return page.parent
        ? [HOME, PRACTICE, { name: HUB_NAMES[page.parent], path: practicePath(page.parent) }, self]
        : [HOME, PRACTICE, self];
    case 'hub':
      return [HOME, PRACTICE, self];
    case 'location':
      return [HOME, AREAS, self];
    default:
      return [HOME, self];
  }
}

const raw = [
  ...topLevel,
  ...hubs,
  ...criminalGeo,
  ...criminalTopics,
  ...familyLaw,
  ...otherPractice,
  ...locationContent,
];

export const contentPages = raw.map((page) => {
  const path = pathFor(page);
  return { ...page, path, crumbs: crumbsFor(page, path) };
});

const byPath = new Map(contentPages.map((p) => [p.path, p]));
if (byPath.size !== contentPages.length) throw new Error('Duplicate content page paths');

export const pageBySlug = new Map(contentPages.map((p) => [p.slug, p]));
if (pageBySlug.size !== contentPages.length) throw new Error('Duplicate content page slugs');

export const getPage = (slug) => pageBySlug.get(slug);

/* ---------- Every route the site must serve ---------- */

const expected = [
  { path: PRACTICE_ROOT, label: 'Practice Areas' },
  { path: AREAS_ROOT, label: 'Areas We Serve' },
  { path: '/contact', label: 'Contact' },
  { path: practicePath('criminal-defense'), label: 'Criminal Defense' },
  { path: practicePath('family-law'), label: 'Family Law' },
  { path: practicePath('personal-injury'), label: 'Personal Injury' },
  { path: practicePath('wills-probate'), label: 'Wills & Probate' },
  ...criminalDefenseItems.map((i) => ({ path: i.to, label: i.label })),
  ...familyLawItems.map((i) => ({ path: i.to, label: i.label })),
  ...locations.map((l) => ({ path: l.to, label: `${l.name}, Alabama` })),
];

// Routes in the map whose content has not been written yet.
export const placeholderPages = expected
  .filter((e) => !byPath.has(e.path))
  .map((e) => ({
    path: e.path,
    heading: e.label,
    intro: 'James M. Burns, Attorney at Law, Baldwin County, Alabama. Full details for this page will be published here.',
    title: `${e.label} | James M. Burns, Attorney at Law`.slice(0, 120),
    description: `${e.label}: James M. Burns, Attorney at Law, serving Baldwin County, Alabama. Call for a free consultation.`,
    noindex: true,
    breadcrumb: e.label,
  }));

export const expectedPaths = expected.map((e) => e.path);

// Link data for any page by slug (content page, or a route still awaiting content).
const expectedBySlug = new Map(expected.map((e) => [e.path.split('/').pop(), e]));
export function linkFor(slug) {
  const page = pageBySlug.get(slug);
  if (page) return { path: page.path, name: page.crumb, card: page.card, icon: page.image?.icon };
  const e = expectedBySlug.get(slug);
  if (!e) throw new Error(`No page for slug "${slug}"`);
  return { path: e.path, name: e.label, card: '', icon: 'scale' };
}
