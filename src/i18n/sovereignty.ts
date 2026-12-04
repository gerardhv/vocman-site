export const sovereignty = {
  nl: {
    title: 'Soevereine hosting in de EU, beveiliging en privacy',
    description:
      'Vocman draait bij Europese hostingpartijen in de EU. Over waar je gegevens staan, wie erbij kan, open standaarden zonder lock-in, AI binnen de EU en een verwerkersovereenkomst.',
    kicker: 'Soevereiniteit',
    h1: 'Jouw vocabulaire, in Europa, onder jouw regie.',
    lede: 'Een thesaurus of ander vocabulaire is kennis van je organisatie of je sector. Die hoort niet afhankelijk te zijn van één leverancier of van wetgeving buiten Europa. Zo hebben we Vocman ingericht.',
    pillars: [
      ['Europese grond', 'Gegevens, back-ups en verwerking blijven in datacenters in de Europese Unie.'],
      ['Europese partijen', 'We werken met Europese hostingpartijen, zodat je gegevens niet onder niet-Europese wetgeving vallen.'],
      ['Open standaarden', 'Alles wat je maakt, exporteer je als SKOS in Turtle of JSON-LD. Weggaan is ook een functie.'],
    ],
    detailsTitle: 'Hoe we het regelen',
    details: [
      ['opslag', 'Je gegevens staan in een database en objectopslag in de EU. Back-ups worden versleuteld opgeslagen, ook in de EU, en regelmatig teruggezet om te testen.'],
      ['scheiding', 'Elke organisatie heeft een eigen werkruimte. De scheiding wordt in de database zelf afgedwongen, niet alleen in de applicatie.'],
      ['versleuteling', 'Verkeer loopt altijd via TLS. Gegevens zijn versleuteld opgeslagen; gevoelige instellingen, zoals sleutels voor koppelingen, worden extra versleuteld.'],
      ['toegang', 'Rollen per vocabulaire, en in Premium inloggen met het account van je eigen organisatie (SAML of OpenID Connect). Beheerders zien wie wanneer wat heeft gedaan.'],
      ['AI', 'AI-hulp staat standaard uit. Zet je hem aan, dan loopt de verwerking via een Europees taalmodel binnen de EU. We loggen geen prompts en je gegevens worden niet gebruikt om modellen te trainen.'],
      ['bewaartermijnen', 'Logboeken en tussenversies worden na een vaste termijn opgeruimd. Na opzegging verwijderen we je werkruimte binnen 30 dagen, nadat je alles hebt kunnen exporteren.'],
      ['verwerkersovereenkomst', 'Standaard onderdeel van elk abonnement, ook tijdens de proefperiode. We passen de AVG toe en beschrijven welke subverwerkers we inzetten.'],
      ['deze website', 'Geen trackingcookies, geen advertentienetwerken, geen externe lettertypen. Wat je hier leest, wordt vanaf onze eigen server geladen.'],
    ],
    dedicatedTitle: 'Strengere eisen?',
    dedicatedBody: 'Voor overheden en organisaties met eigen eisen leveren we Vocman als afgeschermde omgeving bij een Europese hostingpartij naar keuze, of on-premises in je eigen datacenter. Neem contact op, dan bespreken we de mogelijkheden.',
  },
  en: {
    title: 'Sovereign EU hosting, security and privacy',
    description:
      'Vocman runs with European hosting providers in the EU. Where your data lives, who can access it, open standards without lock-in, AI within the EU and a data processing agreement.',
    kicker: 'Sovereignty',
    h1: 'Your vocabulary, in Europe, under your control.',
    lede: 'A thesaurus or any other vocabulary holds the knowledge of your organisation or your sector. It should not depend on a single vendor or on legislation outside Europe. That is how we set up Vocman.',
    pillars: [
      ['European ground', 'Data, backups and processing stay in data centres inside the European Union.'],
      ['European providers', 'We work with European hosting providers, so your data does not fall under non-European legislation.'],
      ['Open standards', 'Everything you create exports as SKOS in Turtle or JSON-LD. Leaving is a feature too.'],
    ],
    detailsTitle: 'How we handle it',
    details: [
      ['storage', 'Your data lives in a database and object storage in the EU. Backups are stored encrypted, also in the EU, and restored regularly as a test.'],
      ['isolation', 'Each organisation has its own workspace. Separation is enforced in the database itself, not just in the application.'],
      ['encryption', 'Traffic always runs over TLS. Data is encrypted at rest; sensitive settings, such as keys for integrations, get an extra layer of encryption.'],
      ['access', 'Roles per vocabulary, and on Premium, sign-in with your own organisation’s account (SAML or OpenID Connect). Administrators can see who did what, and when.'],
      ['AI', 'AI assistance is off by default. If you turn it on, processing runs through a European language model inside the EU. We do not log prompts, and your data is never used to train models.'],
      ['retention', 'Logs and intermediate versions are cleaned up after a fixed period. After you cancel, we delete your workspace within 30 days, once you have been able to export everything.'],
      ['data processing agreement', 'Included with every plan, including the trial. We apply the GDPR and list the sub-processors we use.'],
      ['this website', 'No tracking cookies, no ad networks, no external fonts. Everything you read here is served from our own server.'],
    ],
    dedicatedTitle: 'Stricter requirements?',
    dedicatedBody: 'For governments and organisations with their own requirements, we deliver Vocman as an isolated environment with a European hosting provider of your choice, or on-premises in your own data centre. Get in touch to discuss the options.',
  },
};
