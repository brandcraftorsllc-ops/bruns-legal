import { absoluteUrl, siteUrl } from '../utils/siteUrl';
import { cities, siteConfig } from '../data/site';
import { useIsSsr } from '../ssr';

// Per-page metadata. React 19 hoists <title>, <meta> and <link> into <head>.
//
// Inner pages also pass:
//   crumbs   [{ name, path }, ...]  -> BreadcrumbList with every level
//   faq      [[question, answer], ...] -> FAQPage
//   service  { name, description, areaServed? } -> LegalService for that page
export default function Seo({
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  breadcrumb,
  crumbs,
  faq,
  service,
  noindex = false,
}) {
  const isSsr = useIsSsr();
  const url = absoluteUrl(path);
  const image = `${siteUrl()}/images/hero-fairhope-pier-1024.webp`;
  const ogT = ogTitle || title;
  const ogD = ogDescription || description;

  const areaServed = [
    ...cities.map((c) => ({ '@type': 'City', name: `${c.name}, Alabama` })),
    { '@type': 'AdministrativeArea', name: 'Baldwin County, Alabama' },
  ];

  // Structured data uses only facts published on the site. The phone, email
  // and address are still placeholders, so they are deliberately left out.
  const legalService = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: `${siteConfig.name}, ${siteConfig.tagline}`,
    description:
      'Family law and criminal defense representation for Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and the surrounding communities.',
    url: absoluteUrl('/'),
    image,
    areaServed,
    knowsAbout: ['Divorce', 'Family law', 'Criminal defense', 'DUI defense', 'Drug charges', 'Battery', 'Domestic violence', 'Preliminary hearings'],
  };

  const crumbList = crumbs || (breadcrumb && [{ name: 'Home', path: '/' }, { name: breadcrumb, path }]);
  const breadcrumbLd = crumbList && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbList.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };

  const faqLd = faq?.length && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const serviceLd = service && {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: service.name,
    description: service.description,
    url,
    image,
    areaServed: service.areaServed
      ? [{ '@type': 'City', name: service.areaServed }, { '@type': 'AdministrativeArea', name: 'Baldwin County, Alabama' }]
      : areaServed,
    provider: {
      '@type': 'Attorney',
      name: 'James M. Burns',
      url: absoluteUrl('/about'),
    },
  };

  const blocks = noindex ? [] : path === '/' ? [legalService] : [breadcrumbLd, serviceLd, faqLd].filter(Boolean);
  const jsonLd = blocks.map((b, i) => (
    <script key={i} type="application/ld+json" suppressHydrationWarning>{JSON.stringify(b)}</script>
  ));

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
