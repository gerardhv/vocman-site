export const home = {
  nl: {
    title: 'Thesaurusbeheer en vocabulairebeheer in SKOS | Vocman',
    description:
      'Vocman is software voor thesaurusbeheer. Beheer en publiceer thesauri, taxonomieën, waardelijsten, begrippenkaders en business glossaries in SKOS, met voorkeurstermen, synoniemen en hiërarchie. Gehost in de EU.',
    kicker: 'Software voor thesaurusbeheer',
    h1: 'Eén plek voor je thesaurus.',
    lede:
      'Vocman is software voor het beheren en publiceren van thesauri, taxonomieën en andere gecontroleerde vocabulaires. Je legt voorkeurstermen, synoniemen en relaties vast, bespreekt elke wijziging en publiceert in SKOS. Een begrippenkader volgens NL-SBB beheer je er net zo goed mee.',
    ctaPrimary: 'Probeer 30 dagen gratis',
    ctaSecondary: 'Bekijk wat Vocman doet',
    reassure: ['Geen creditcard nodig', 'Gehost in de EU', 'Exporteer alles, altijd'],
    kindsLabel: 'Wat je ermee beheert',
    kinds: ['thesaurus', 'taxonomie', 'waardelijst', 'begrippenkader', 'business glossary'],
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
      search: {
        h: 'Hetzelfde geldt voor zoeken.',
        intro:
          'Wie zoekt op “klimaatbestendigheid”, mist alles wat als “klimaatadaptatie” is ontsloten. Een thesaurus legt vast welke woorden bij elkaar horen en welke term de voorkeur heeft.',
        items: [
          ['vindbaarheid', 'Niet-voorkeurstermen verwijzen naar één voorkeursterm. Een zoekmachine die de thesaurus gebruikt, vindt ook wat met een ander woord is beschreven.'],
          ['consistente ontsluiting', 'Redacteuren kiezen trefwoorden uit de thesaurus in plaats van ze te bedenken. Hetzelfde onderwerp krijgt overal dezelfde term.'],
          ['over talen heen', 'Labels in meerdere talen bij hetzelfde begrip. Een Engelse zoekvraag komt zo ook bij Nederlandse documenten uit.'],
        ],
      },
      link: 'Lees waarom een gedeelde waarheid loont',
    },

    flow: {
      kicker: 'Hoe het werkt',
      h2: 'Iedereen mag voorstellen. Niets verandert ongemerkt.',
      intro:
        'Termen veranderen, en dat hoort zo. Vocman zorgt dat elke wijziging zichtbaar, besproken en terug te vinden is. Daardoor durven mensen te vertrouwen op wat er staat.',
      steps: [
        { term: 'voorstellen', body: 'Een collega stelt een nieuwe term, een synoniem of een betere scope note voor. Per begrip staat er hooguit één wijziging open, dus er ontstaan geen tegenstrijdige versies.' },
        { term: 'bespreken', body: 'Redacteuren reageren, vragen door en passen aan. De discussie blijft bij het begrip bewaard, ook na het besluit.' },
        { term: 'vaststellen', body: 'De eigenaar keurt goed. Vocman controleert eerst op SKOS-regels, en waar je NL-SBB gebruikt ook op die regels, zoals dubbele voorkeurstermen of kringverwijzingen.' },
        { term: 'publiceren', body: 'Je zet een versie vast en publiceert die: als doorzoekbare website, als Turtle of JSON-LD, en via de API.' },
      ],
    },

    features: {
      kicker: 'Wat je ermee doet',
      h2: 'Alles voor een thesaurus die in gebruik is.',
      intro: 'Geen losse spreadsheet en geen wiki die niemand bijhoudt. Een plek die is gemaakt om gecontroleerde vocabulaires te beheren.',
      more: 'Alle functies voor thesaurusbeheer',
      items: [
        { term: 'termen en relaties', pos: 'vastleggen', body: 'Voorkeursterm, niet-voorkeurstermen, definitie, scope note en bronnen. Bredere, smallere en verwante termen (BT, NT, RT), ook polyhiërarchie, en mappings naar andere vocabulaires.' },
        { term: 'governance', pos: 'workflow', body: 'Rollen voor lezers, bijdragers, redacteuren en eigenaren. Voorstellen, beoordelen en vaststellen, met een volledige wijzigingsgeschiedenis.' },
        { term: 'validatie', pos: 'controle', body: 'Automatische controles volgens SKOS en NL-SBB, voordat iets wordt vastgesteld. Fouten zie je bij het begrip, niet pas bij de export.' },
        { term: 'publicatie', pos: 'delen', body: 'Een openbare, doorzoekbare website voor je thesaurus of ander vocabulaire, met vaste URI’s die je in standaarden, API’s en documenten kunt gebruiken.' },
        { term: 'import en export', pos: 'uitwisselen', body: 'Lees bestaande thesauri en vocabulaires in en exporteer naar Turtle, JSON-LD of een leesbaar Word-document. Je gegevens zijn altijd van jou.' },
        { term: 'profielen', pos: 'uitbreiden', body: 'NL-SBB is een van de ondersteunde profielen. Daarnaast voeg je eigen eigenschappen toe, zoals een eigenaar-afdeling of een wettelijke grondslag. Zonder code, en de schermen passen zich aan.' },
      ],
    },

    stories: {
      kicker: 'Toepassingen',
      h2: 'Ter inspiratie: thesauri, taxonomieën en begrippenkaders in de praktijk.',
      intro: 'Voorbeeldverhalen uit verschillende sectoren. Ze laten zien wat er gebeurt als termen eindelijk één keer goed staan.',
      more: 'Alle toepassingen',
    },

    sovereign: {
      kicker: 'Soeverein',
      h2: 'Je vocabulaire is van jou. En het blijft in Europa.',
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
      intro: 'Een vocabulaire werkt pas als iedereen het kan raadplegen. Daarom betaal je bij Vocman alleen voor redacteuren. Lezers zijn onbeperkt.',
      link: 'Vergelijk Pro en Premium',
    },
  },

  en: {
    title: 'Thesaurus management software for SKOS vocabularies | Vocman',
    description:
      'Vocman is thesaurus management software. Manage and publish thesauri, taxonomies, code lists, concept schemes and business glossaries in SKOS, with preferred terms, synonyms and hierarchies. Hosted in the EU.',
    kicker: 'Thesaurus management software',
    h1: 'One place for your thesaurus.',
    lede:
      'Vocman is software for managing and publishing thesauri, taxonomies and other controlled vocabularies. Record preferred terms, synonyms and relationships, review every change, and publish in SKOS. It handles NL-SBB concept schemes just as well.',
    ctaPrimary: 'Try free for 30 days',
    ctaSecondary: 'See what Vocman does',
    reassure: ['No credit card needed', 'Hosted in the EU', 'Export everything, anytime'],
    kindsLabel: 'What you manage with it',
    kinds: ['thesaurus', 'taxonomy', 'code list', 'concept scheme', 'business glossary'],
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
      after: 'With a shared concept scheme',
      afterBody:
        'every meaning gets its own concept with a definition, an owner and a stable URI. Whoever says “home” refers to the same thing. And where you really do mean something else, it sits right next to it, with the relationship spelled out.',
      search: {
        h: 'Search has the same problem.',
        intro:
          'Search for “climate resilience” and you miss everything indexed under “climate adaptation”. A thesaurus records which words belong together and which one is preferred.',
        items: [
          ['findability', 'Non-preferred terms point to a single preferred term. A search engine that uses the thesaurus also finds what was described in other words.'],
          ['consistent indexing', 'Indexers pick keywords from the thesaurus instead of making them up. The same subject gets the same term everywhere.'],
          ['across languages', 'Labels in several languages on the same concept. A query in English can then lead to documents written in Dutch.'],
        ],
      },
      link: 'Why a single source of truth pays off',
    },

    flow: {
      kicker: 'How it works',
      h2: 'Anyone can propose. Nothing changes unnoticed.',
      intro:
        'Terms change, and they should. Vocman makes every change visible, discussed and traceable. That is what lets people rely on what is written.',
      steps: [
        { term: 'propose', body: 'A colleague proposes a new term, a synonym or a better scope note. Each concept has at most one open change, so conflicting versions never pile up.' },
        { term: 'discuss', body: 'Editors comment, ask questions and refine. The discussion stays with the concept, long after the decision.' },
        { term: 'approve', body: 'The owner signs off. Vocman first checks the SKOS rules, plus the NL-SBB rules where you use that profile, such as duplicate preferred labels or circular hierarchies.' },
        { term: 'publish', body: 'Freeze a version and publish it: as a searchable website, as Turtle or JSON-LD, and through the API.' },
      ],
    },

    features: {
      kicker: 'What you do with it',
      h2: 'Everything a thesaurus in daily use needs.',
      intro: 'Not a loose spreadsheet, not a wiki nobody maintains. One place built for managing controlled vocabularies.',
      more: 'All thesaurus management features',
      items: [
        { term: 'terms and relations', pos: 'define', body: 'Preferred term, non-preferred terms, definition, scope note and sources. Broader, narrower and related terms (BT, NT, RT), polyhierarchy included, plus mappings to other vocabularies.' },
        { term: 'governance', pos: 'workflow', body: 'Roles for readers, contributors, editors and owners. Propose, review and approve, with a complete change history.' },
        { term: 'validation', pos: 'quality', body: 'Automatic SKOS and NL-SBB checks before anything is approved. Issues show up on the concept, not at export time.' },
        { term: 'publishing', pos: 'share', body: 'A public, searchable website for your thesaurus or any other vocabulary, with stable URIs you can use in standards, APIs and documents.' },
        { term: 'import and export', pos: 'exchange', body: 'Bring in existing thesauri and vocabularies and export to Turtle, JSON-LD or a readable Word document. Your data is always yours.' },
        { term: 'profiles', pos: 'extend', body: 'NL-SBB is one of the supported profiles. On top of that you add your own properties, such as an owning department or a legal basis. No code needed, and the screens adapt.' },
      ],
    },

    stories: {
      kicker: 'Use cases',
      h2: 'For inspiration: thesauri, taxonomies and glossaries at work.',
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
