import { absoluteUrl, siteUrl } from '../utils/siteUrl';
import { cities, siteConfig } from '../data/site';
import { useIsSsr } from '../ssr';

// Per-page metadata. React 19 hoists <title>, <meta> and <link> into <head>.
export default function Seo({ path, title, description, ogTitle, ogDescription, breadcrumb, noindex = false }) {
  const isSsr = useIsSsr();
  const url = absoluteUrl(path);
  const image = `${siteUrl()}/images/hero-fairhope-pier-1024.webp`;
  const ogT = ogTitle || title;
  const ogD = ogDescription || description;

  // Structured data uses only facts published on the reference site. The
  // reference phone/email/address are placeholders, so they are omitted here.
  const legalService = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: `${siteConfig.name}, ${siteConfig.tagline}`,
    description:
      'Family law and criminal defense representation for Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and the surrounding communities.',
    url: absoluteUrl('/'),
    image,
    areaServed: [
      ...cities.map((c) => ({ '@type': 'City', name: `${c.name}, Alabama` })),
      { '@type': 'AdministrativeArea', name: 'Baldwin County, Alabama' },
    ],
    knowsAbout: ['Divorce', 'Family law', 'Criminal defense', 'DUI defense', 'Drug charges', 'Battery', 'Domestic violence', 'Preliminary hearings'],
  };

  const breadcrumbLd = breadcrumb && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
    ],
  };

  const jsonLd = !noindex && (
    <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(path === '/' ? legalService : breadcrumbLd)}</script>
  );

  // While prerendering, head tags are written by scripts/postbuild.mjs; only the
  // JSON-LD (rendered in place, not hoisted) is part of the server HTML.
  if (isSsr) return jsonLd;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="James Burns, Attorney at Law" />
      <meta property="og:title" content={ogT} />
      <meta property="og:description" content={ogD} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogT} />
      <meta name="twitter:description" content={ogD} />
      <meta name="twitter:image" content={image} />
      {jsonLd}
    </>
  );
}
