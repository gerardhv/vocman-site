import type { Lang } from './routes';

// Teksten die op elke pagina terugkomen (navigatie, footer, knoppen).
export const ui = {
  nl: {
    skip: 'Naar de inhoud',
    nav: { features: 'Functies', useCases: 'Toepassingen', truth: 'Gedeelde waarheid', pricing: 'Prijzen' },
    login: 'Inloggen',
    trial: 'Gratis proberen',
    menu: 'Menu',
    switchTo: 'English',
    switchLabel: 'Deze pagina in het Engels',
    footer: {
      tagline: 'Begrippenkaders, thesauri en taxonomieën beheren in de EU.',
      product: 'Product',
      about: 'Vocman',
      sovereignty: 'Soevereine hosting',
      privacy: 'Privacy',
      contact: 'Contact',
      standards: 'Gebouwd op open standaarden: SKOS, NL-SBB, RDF.',
      rights: 'Alle rechten voorbehouden.',
    },
    cta: {
      title: 'Begin met één begrip dat ertoe doet.',
      body: 'Probeer Vocman {days} dagen gratis, met alle functies. Geen creditcard nodig, en je gegevens blijven in de EU.',
      primary: 'Start je proefperiode',
      secondary: 'Bekijk de prijzen',
    },
    example: 'Voorbeeld',
  },
  en: {
    skip: 'Skip to content',
    nav: { features: 'Features', useCases: 'Use cases', truth: 'Single source of truth', pricing: 'Pricing' },
    login: 'Log in',
    trial: 'Start free trial',
    menu: 'Menu',
    switchTo: 'Nederlands',
    switchLabel: 'This page in Dutch',
    footer: {
      tagline: 'Business glossaries, thesauri and taxonomies, managed in the EU.',
      product: 'Product',
      about: 'Vocman',
      sovereignty: 'Sovereign hosting',
      privacy: 'Privacy',
      contact: 'Contact',
      standards: 'Built on open standards: SKOS, NL-SBB, RDF.',
      rights: 'All rights reserved.',
    },
    cta: {
      title: 'Start with one term that matters.',
      body: 'Try Vocman free for {days} days, with every feature. No credit card needed, and your data stays in the EU.',
      primary: 'Start your free trial',
      secondary: 'See pricing',
    },
    example: 'Example',
  },
} satisfies Record<Lang, unknown>;

export const fmtMoney = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'nl' ? 'nl-NL' : 'en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

export const fmtNum = (n: number, lang: Lang) => new Intl.NumberFormat(lang === 'nl' ? 'nl-NL' : 'en-GB').format(n);
