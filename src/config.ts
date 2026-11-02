/**
 * Single source of truth for the SEO entity-binding variables required to
 * anchor this site to the "Dhauli Shanti Stupa" entity in Google. The
 * production domain itself lives in `astro.config.mjs` (`SITE`) — everything
 * else (canonical URLs, JSON-LD, og:url, sitemap) reads the resolved value
 * from `import.meta.env.SITE` so there is no duplicate copy of the domain.
 *
 * Adding or renaming an attraction only requires editing this file plus the
 * 5-line `entity` block below.
 */

const RAW_SITE = (import.meta.env.SITE ?? '').toString().replace(/\/+$/, '');

export const SITE_URL = RAW_SITE; // e.g. "https://dhaulistupa.com" (no trailing slash)
export const DOMAIN = SITE_URL ? new URL(SITE_URL).host : '';

/** Resolve a path (e.g. "/images/hero.jpg") to an absolute URL when a site is configured. */
export const abs = (path: string): string | undefined =>
  SITE_URL ? new URL(path, `${SITE_URL}/`).toString() : undefined;

/** The reviewed-on date that JSON-LD `dateModified` and the editorial footer reference. */
export const CONTENT_DATE = '2026-11-02';

export const entity = {
  /** Google-visible full name. Appears in title, H1 alt, JSON-LD, breadcrumb, alt text. */
  fullName: 'Dhauli Shanti Stupa',
  fullNameLocal: 'ଧଉଳି ଶାନ୍ତି ସ୍ତୂପ',
  /** Short name matching the domain. */
  shortName: 'Dhauli Stupa',
  shortNameLocal: 'ଧଉଳି ସ୍ତୂପ',
  /** Alternate, descriptive label used in JSON-LD `alternateName`. */
  alsoKnownAs: ['Peace Pagoda Dhauli', 'Dhauligiri Shanti Stupa'],

  city: 'Bhubaneswar',
  cityLocal: 'ଭୁବନେଶ୍ୱର',
  state: 'Odisha',
  stateLocal: 'ଓଡ଼ିଶା',
  country: 'India',
  countryLocal: 'ଭାରତ',
  countryCode: 'IN',
  postalCode: '751002',
  streetAddress: 'Puri Road, Dhauli, Bhubaneswar',

  latitude: 20.1924285,
  longitude: 85.839466,

  mapsUrl: 'https://maps.app.goo.gl/7qV2Q1HFgcDgmCJj7',
  mapsEmbedSrc: 'https://www.google.com/maps?q=20.1924285,85.839466&output=embed',

  nearbyLandmarks: [
    'Ashokan Rock Edicts & Rock-Cut Elephant (Dhauli)',
    'Lingaraj Temple (Old Town Bhubaneswar)',
  ],

  /** Indian government / official tourism sources. */
  sources: [
    {label:'Odisha Tourism — Dhauli',url:'https://odishatourism.gov.in/en/places/dhauli-shanti-stupa-dhauli-hills'},
    {label:'Odisha Tourism — Light & Sound Shows',url:'https://odishatourism.gov.in/en/light-sound-shows'},
    {label:'Odisha Tourism — historical context (2019)',url:'https://apps.odishatourism.gov.in/blog-detail/mens-hockey-team-enjoys-visit-to-dhauli-shanti-stupa'},
  ],

  ratingValue: 4.5,
  reviewCount: 28595,

  hours: { opens: '06:30', closes: '18:30' },
} as const;
