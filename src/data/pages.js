// Route inventory and per-page SEO. Inner pages come from the content
// registry (src/content/registry.js), which is built from src/content/*.js
// and the navigation data in src/data/navigation.js.
import { contentPages, placeholderPages } from '../content/registry.js';
import { redirects } from './navigation.js';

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

export { contentPages, placeholderPages };
export const legacyRedirects = redirects;
export { redirects };

// Every prerendered route, with whether it belongs in sitemap.xml.
export const allRoutes = [
  { ...homeSeo, sitemap: true },
  { ...aboutSeo, sitemap: true },
  ...contentPages.map((p) => ({ path: p.path, title: p.title, description: p.description, sitemap: true })),
  ...placeholderPages.map((p) => ({ ...p, sitemap: false })),
];

export const allPaths = allRoutes.map((r) => r.path);
