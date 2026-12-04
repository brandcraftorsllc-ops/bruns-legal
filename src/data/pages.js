// Route inventory and per-page SEO. Practice-area and location placeholder
// pages are generated from src/data/navigation.js.
import { legacyRedirects, locationPages, practicePages } from './navigation.js';

export const homeSeo = {
  path: '/',
  title: 'Baldwin County Family Law and Criminal Defense Attorney | James Burns',
  description:
    'James Burns, Attorney at Law, represents clients in divorce, family law, DUI, drug charges and criminal defense in Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and throughout Baldwin County, Alabama.',
  ogTitle: 'Baldwin County Family Law and Criminal Defense Attorney | James Burns',
  ogDescription:
    'Family law and criminal defense representation for Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and the surrounding communities.',
};

export const aboutSeo = {
  path: '/about',
  title: 'About James M. Burns | Baldwin County Attorney at Law',
  description:
    'Meet James M. Burns, a Gulf Coast native and Baldwin County, Alabama attorney representing individuals and families in family law and criminal defense matters.',
  breadcrumb: 'About',
};

// Placeholder pages rendered by ComingSoonPage.
export const placeholderPages = [...practicePages, ...locationPages];

export { legacyRedirects };

// Every prerendered route, with whether it belongs in sitemap.xml.
export const allRoutes = [
  { ...homeSeo, sitemap: true },
  { ...aboutSeo, sitemap: true },
  ...placeholderPages.map((p) => ({ ...p, sitemap: !p.noindex })),
];

export const allPaths = allRoutes.map((r) => r.path);
