// Absolute site origin used for canonical URLs, Open Graph and JSON-LD.
// Set VITE_SITE_URL (e.g. https://www.example.com) in production.
export function siteUrl() {
  const fromEnv = import.meta.env.VITE_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  return typeof window !== 'undefined' ? window.location.origin : '';
}

export const absoluteUrl = (path) => `${siteUrl()}${path === '/' ? '/' : path}`;
