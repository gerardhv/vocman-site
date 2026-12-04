export const langs = ['nl', 'en'] as const;
export type Lang = (typeof langs)[number];

// Prefix voor als de site in een submap draait (bijv. GitHub Pages: /vocman-site).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const withBase = (path: string) => `${BASE}${path}`;
const both = (nl: string, en: string) => ({ nl: withBase(nl), en: withBase(en) });

// Eén sleutel per pagina, met per taal een eigen (vindbare) URL.
export const routes = {
  home: both('/nl/', '/en/'),
  features: both('/nl/thesaurusbeheer/', '/en/thesaurus-management/'),
  truth: both('/nl/gedeelde-waarheid/', '/en/single-source-of-truth/'),
  useCases: both('/nl/toepassingen/', '/en/use-cases/'),
  pricing: both('/nl/prijzen/', '/en/pricing/'),
  sovereignty: both('/nl/soevereiniteit/', '/en/sovereignty/'),
  signup: both('/nl/aanmelden/', '/en/signup/'),
  privacy: both('/nl/privacy/', '/en/privacy/'),
};

export type RouteKey = keyof typeof routes;

export const r = (key: RouteKey, lang: Lang) => routes[key][lang];

export const storyBase = both('/nl/toepassingen/', '/en/use-cases/');

export const htmlLang = { nl: 'nl-NL', en: 'en-GB' } as const;
