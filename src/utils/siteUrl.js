// Absolute site origin used for canonical URLs, Open Graph and JSON-LD.
// VITE_SITE_URL overrides it (e.g. for a staging deployment).
export const PRODUCTION_ORIGIN = 'https://www.foleydefenselawyers.com';

export function siteUrl() {
  const fromEnv = import.meta.env?.VITE_SITE_URL;
  if (fromEnv && !/example\.com/.test(fromEnv)) return fromEnv.replace(/\/$/, '');
  return PRODUCTION_ORIGIN;
}

export const absoluteUrl = (path) => `${siteUrl()}${path === '/' ? '/' : path}`;
