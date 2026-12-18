import { useLocation } from 'react-router-dom';
import { SITE, SOCIAL } from '../config.js';
import { SERVICES } from '../data/services.js';

const DEFAULT_TITLE = 'Leadership Coaching in Mumbai & Online | Radiant Best';
const DEFAULT_IMAGE = '/images/og-cover.jpg';

/* Business details shared by every page's structured data. */
export const businessLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/favicon-512.png`,
  image: `${SITE.url}/images/coach-portrait.jpg`,
  description: 'Leadership coaching for high-potential individuals, leaders and entrepreneurs, in person in Mumbai and by video worldwide.',
  telephone: SITE.phoneE164,
  email: SITE.email,
  priceRange: 'On request',
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: 'Maharashtra', addressCountry: 'IN' },
  areaServed: [{ '@type': 'City', name: SITE.city }, { '@type': 'Place', name: 'Worldwide (online)' }],
  founder: { '@id': `${SITE.url}/about#rohini` },
  // Social profiles: listed once their links are added in src/config.js (SOCIAL).
  ...([SOCIAL.instagram, SOCIAL.linkedin, SOCIAL.youtube].some(Boolean) && { sameAs: [SOCIAL.instagram, SOCIAL.linkedin, SOCIAL.youtube].filter(Boolean) }),
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: SITE.phoneE164, email: SITE.email, availableLanguage: ['English'] },
  // Each service has its own page (/services/<slug>), described there as a Service with the same @id.
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Leadership coaching services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': `${SITE.url}/services/${s.slug}#service`, name: s.name, url: `${SITE.url}/services/${s.slug}` },
    })),
  },
  knowsAbout: ['Leadership coaching', 'Executive coaching', 'CXO coaching', 'Team coaching', 'Women in leadership', 'Entrepreneur coaching'],
};

const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: `${SITE.url}/`,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE.url}/#business` },
};

/**
 * Per-page metadata. React 19 hoists <title>, <meta> and <link> into <head>, both in the browser and
 * when the build prerenders each route to static HTML (scripts/prerender.mjs).
 * Pass `jsonLd` (object or array) for structured data.
 */
export default function Seo({ title, description, image = DEFAULT_IMAGE, imageAlt, type = 'website', jsonLd, noindex, published, modified }) {
  const { pathname } = useLocation();
  const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const url = SITE.url + path;
  const fullTitle = title ? `${title} | Radiant Best` : DEFAULT_TITLE;
  const img = image.startsWith('http') ? image : SITE.url + image;
  const ld = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  if (path === '/') ld.unshift(businessLd, websiteLd);

  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'} />
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      {published && <meta property="article:published_time" content={published} />}
      {modified && <meta property="article:modified_time" content={modified} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={img} />
      {ld.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
    </>
  );
}

export const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.path })),
});
