// Centrale instellingen. Prijzen en limieten staan hier op één plek,
// zodat de prijspagina, de homepage en de aanmeldflow altijd gelijk lopen.

export const site = {
  name: 'Vocman',
  domain: 'vocman.eu',
  appUrl: 'https://app.vocman.eu',
  contactEmail: 'hallo@vocman.eu',
  // Zolang aanmelden en betalen nog niet gekoppeld zijn, toont de aanmeldflow
  // een melding dat er niets is verstuurd. Zet op false zodra de echte flow er is.
  signupMock: true,
  trialDays: 30,
};

export type PlanId = 'pro' | 'premium';

export const plans: Record<PlanId, { monthly: number; yearly: number; editors: number; vocabularies: number | null; concepts: number }> = {
  // yearly = prijs per maand bij jaarlijkse betaling (excl. btw)
  pro: { monthly: 179, yearly: 149, editors: 5, vocabularies: 3, concepts: 10_000 },
  premium: { monthly: 649, yearly: 549, editors: 25, vocabularies: null, concepts: 100_000 },
};

export const extraEditor = { pro: 25, premium: 19 }; // per redacteur per maand
