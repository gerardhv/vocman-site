export const home = {
  nl: {
    title: 'Vocman | Software voor begrippenkaders, thesauri en taxonomieën',
    description:
      'Leg begrippen één keer goed vast en deel ze met iedereen. Vocman is software voor het beheren en publiceren van begrippenkaders, business glossaries en thesauri in SKOS en NL-SBB. Gehost in de EU.',
    kicker: 'Begrippenbeheer voor organisaties en sectoren',
    h1: 'Dezelfde woorden. Dezelfde betekenis.',
    lede:
      'Vocman is de werkplek waar je begrippen vastlegt, bespreekt en publiceert. Als begrippenkader dat mensen kunnen lezen en systemen kunnen gebruiken. Elke wijziging loopt via een vast proces, dus er is altijd één versie die klopt.',
    ctaPrimary: 'Probeer 30 dagen gratis',
    ctaSecondary: 'Bekijk wat Vocman doet',
    reassure: ['Geen creditcard nodig', 'Gehost in de EU', 'Exporteer alles, altijd'],
    standardsLabel: 'Werkt met open standaarden',
    standards: ['SKOS', 'NL-SBB', 'RDF Turtle', 'JSON-LD', 'Persistente URI’s', 'REST-API'],

    truth: {
      kicker: 'Waarom het ertoe doet',
      h2: 'Drie afdelingen, drie antwoorden. Niemand zit ernaast.',
      intro:
        'Vraag drie afdelingen hoeveel woningen jullie hebben en je krijgt drie getallen. Iedereen telt goed, maar ze bedoelen iets anders met “woning”. Zolang dat verschil nergens is vastgelegd, kost het tijd, vertrouwen en soms geld.',
      question: 'Hoeveel woningen hebben we?',
      answers: [
        { who: 'Financiën', n: '12.480', note: 'telt verhuureenheden met een huurcontract' },
        { who: 'Vastgoed', n: '12.912', note: 'telt ook leegstand en woningen in renovatie' },
        { who: 'Verhuur', n: '12.377', note: 'telt alleen zelfstandige woonruimte' },
      ],
      after: 'Met een gedeeld begrippenkader',
      afterBody:
        'krijgt elke betekenis een eigen begrip met een definitie, een eigenaar en een vaste URI. Wie “woning” zegt, verwijst naar hetzelfde. En waar je echt iets anders bedoelt, staat dat er gewoon naast, met de relatie ertussen.',
      link: 'Lees waarom een gedeelde waarheid loont',
    },

    flow: {
      kicker: 'Hoe het werkt',
      h2: 'Iedereen mag voorstellen. Niets verandert ongemerkt.',
      intro:
        'Begrippen veranderen, en dat hoort zo. Vocman zorgt dat elke wijziging zichtbaar, besproken en terug te vinden is. Daardoor durven mensen te vertrouwen op wat er staat.',
      steps: [
        { term: 'voorstellen', body: 'Een collega stelt een nieuw begrip of een betere definitie voor. Per begrip staat er hooguit één wijziging open, dus er ontstaan geen tegenstrijdige versies.' },
        { term: 'bespreken', body: 'Redacteuren reageren, vragen door en passen aan. De discussie blijft bij het begrip bewaard, ook na het besluit.' },
        { term: 'vaststellen', body: 'De eigenaar keurt goed. Vocman controleert eerst op NL-SBB- en SKOS-regels, zoals dubbele voorkeurstermen of kringverwijzingen.' },
        { term: 'publiceren', body: 'Je zet een versie vast en publiceert die: als doorzoekbare website, als Turtle of JSON-LD, en via de API.' },
      ],
    },

    features: {
      kicker: 'Wat je ermee doet',
      h2: 'Alles voor een begrippenkader dat in gebruik is.',
      intro: 'Geen losse spreadsheet en geen wiki die niemand bijhoudt. Een plek die is gemaakt om begrippen te beheren.',
      more: 'Alle functies',
      items: [
        { term: 'begrippen en relaties', pos: 'vastleggen', body: 'Voorkeursterm, synoniemen, definitie, toelichting, voorbeelden en bronnen. Bredere, smallere en verwante begrippen, en verwijzingen naar andere kaders.' },
        { term: 'governance', pos: 'workflow', body: 'Rollen voor lezers, bijdragers, redacteuren en eigenaren. Voorstellen, beoordelen en vaststellen, met een volledige wijzigingsgeschiedenis.' },
        { term: 'validatie', pos: 'controle', body: 'Automatische controles volgens SKOS en NL-SBB, voordat iets wordt vastgesteld. Fouten zie je bij het begrip, niet pas bij de export.' },
        { term: 'publicatie', pos: 'delen', body: 'Een openbare, doorzoekbare website voor je begrippenkader, met vaste URI’s die je in standaarden, API’s en documenten kunt gebruiken.' },
        { term: 'import en export', pos: 'uitwisselen', body: 'Lees bestaande kaders in en exporteer naar Turtle, JSON-LD of een leesbaar Word-document. Je gegevens zijn altijd van jou.' },
        { term: 'profielen', pos: 'uitbreiden', body: 'Voeg eigen eigenschappen toe aan begrippen, zoals een eigenaar-afdeling of een wettelijke grondslag. Zonder code, en de schermen passen zich aan.' },
      ],
    },

    stories: {
      kicker: 'Toepassingen',
      h2: 'Ter inspiratie: waar een gedeeld begrippenkader het verschil maakt.',
      intro: 'Voorbeeldverhalen uit verschillende sectoren. Ze laten zien wat er gebeurt als begrippen eindelijk één keer goed staan.',
      more: 'Alle toepassingen',
    },

    sovereign: {
      kicker: 'Soeverein',
      h2: 'Je begrippen zijn van jou. En ze blijven in Europa.',
      body: 'Vocman draait bij Europese hostingpartijen in datacenters in de EU. We gebruiken open standaarden, dus je kunt altijd alles exporteren en ergens anders verder. Geen tracking, geen verborgen datastromen.',
      points: [
        { t: 'Hosting in de EU', b: 'Gegevens, back-ups en verwerking blijven binnen de Europese Unie.' },
        { t: 'Geen lock-in', b: 'Alles exporteerbaar als SKOS in Turtle of JSON-LD.' },
        { t: 'AI alleen als je wilt', b: 'Hulp bij definities via een Europees taalmodel. Standaard uit, nooit gebruikt voor training.' },
      ],
      link: 'Meer over hosting en beveiliging',
    },

    pricing: {
      kicker: 'Prijzen',
      h2: 'Betaal voor de mensen die schrijven. Lezen is gratis.',
      intro: 'Een begrippenkader werkt pas als iedereen het kan raadplegen. Daarom betaal je bij Vocman alleen voor redacteuren. Lezers zijn onbeperkt.',
      link: 'Vergelijk Pro en Premium',
    },
  },

  en: {
    title: 'Vocman | Business glossary, thesaurus and taxonomy management software',
    description:
      'Define your terms once and share them with everyone. Vocman is software for managing and publishing business glossaries, controlled vocabularies and thesauri in SKOS. Hosted in the EU.',
    kicker: 'Vocabulary management for organisations and sectors',
    h1: 'Same words. Same meaning.',
    lede:
      'Vocman is where you define, discuss and publish your concepts. As a vocabulary that people can read and systems can use. Every change follows a clear process, so there is always one version that holds.',
    ctaPrimary: 'Try free for 30 days',
    ctaSecondary: 'See what Vocman does',
    reassure: ['No credit card needed', 'Hosted in the EU', 'Export everything, anytime'],
    standardsLabel: 'Built on open standards',
    standards: ['SKOS', 'NL-SBB', 'RDF Turtle', 'JSON-LD', 'Persistent URIs', 'REST API'],

    truth: {
      kicker: 'Why it matters',
      h2: 'Three departments, three answers. None of them is wrong.',
      intro:
        'Ask three departments how many homes you own and you get three numbers. Everyone counts correctly, but they mean something different by “home”. As long as that difference is not written down anywhere, it costs time, trust and sometimes money.',
      question: 'How many homes do we own?',
      answers: [
        { who: 'Finance', n: '12,480', note: 'counts rental units with a lease' },
        { who: 'Property', n: '12,912', note: 'also counts vacant units and renovations' },
        { who: 'Lettings', n: '12,377', note: 'counts self-contained homes only' },
      ],
      after: 'With a shared vocabulary',
      afterBody:
        'every meaning gets its own concept with a definition, an owner and a stable URI. Whoever says “home” refers to the same thing. And where you really do mean something else, it sits right next to it, with the relationship spelled out.',
      link: 'Why a single source of truth pays off',
    },

    flow: {
      kicker: 'How it works',
      h2: 'Anyone can propose. Nothing changes unnoticed.',
      intro:
        'Concepts change, and they should. Vocman makes every change visible, discussed and traceable. That is what lets people rely on what is written.',
      steps: [
        { term: 'propose', body: 'A colleague proposes a new concept or a better definition. Each concept has at most one open change, so conflicting versions never pile up.' },
        { term: 'discuss', body: 'Editors comment, ask questions and refine. The discussion stays with the concept, long after the decision.' },
        { term: 'approve', body: 'The owner signs off. Vocman first checks SKOS and NL-SBB rules, such as duplicate preferred labels or circular hierarchies.' },
        { term: 'publish', body: 'Freeze a version and publish it: as a searchable website, as Turtle or JSON-LD, and through the API.' },
      ],
    },

    features: {
      kicker: 'What you do with it',
      h2: 'Everything a vocabulary in daily use needs.',
      intro: 'Not a loose spreadsheet, not a wiki nobody maintains. One place built for managing terms and their meaning.',
      more: 'All features',
      items: [
        { term: 'concepts and relations', pos: 'define', body: 'Preferred label, synonyms, definition, scope note, examples and sources. Broader, narrower and related concepts, plus mappings to other vocabularies.' },
        { term: 'governance', pos: 'workflow', body: 'Roles for readers, contributors, editors and owners. Propose, review and approve, with a complete change history.' },
        { term: 'validation', pos: 'quality', body: 'Automatic SKOS and NL-SBB checks before anything is approved. Issues show up on the concept, not at export time.' },
        { term: 'publishing', pos: 'share', body: 'A public, searchable website for your vocabulary, with stable URIs you can use in standards, APIs and documents.' },
        { term: 'import and export', pos: 'exchange', body: 'Bring in existing vocabularies and export to Turtle, JSON-LD or a readable Word document. Your data is always yours.' },
        { term: 'profiles', pos: 'extend', body: 'Add your own properties to concepts, such as an owning department or a legal basis. No code needed, and the screens adapt.' },
      ],
    },

    stories: {
      kicker: 'Use cases',
      h2: 'For inspiration: where a shared vocabulary makes the difference.',
      intro: 'Example stories from different sectors. They show what happens when terms are finally defined once, properly.',
      more: 'All use cases',
    },

    sovereign: {
      kicker: 'Sovereign',
      h2: 'Your vocabulary is yours. And it stays in Europe.',
      body: 'Vocman runs with European hosting providers in EU data centres. We use open standards, so you can always export everything and carry on elsewhere. No tracking, no hidden data flows.',
      points: [
        { t: 'Hosted in the EU', b: 'Data, backups and processing stay inside the European Union.' },
        { t: 'No lock-in', b: 'Everything exports as SKOS in Turtle or JSON-LD.' },
        { t: 'AI only if you want it', b: 'Help with definitions via a European language model. Off by default, never used for training.' },
      ],
      link: 'More on hosting and security',
    },

    pricing: {
      kicker: 'Pricing',
      h2: 'Pay for the people who write. Reading is free.',
      intro: 'A vocabulary only works when everyone can consult it. That is why Vocman charges for editors only. Readers are unlimited.',
      link: 'Compare Pro and Premium',
    },
  },
};
