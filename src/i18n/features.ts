type Entry = { term: string; pos: string; body: string; see?: string };
type Group = { id: string; name: string; intro: string; entries: Entry[] };

export const features: Record<'nl' | 'en', { title: string; description: string; kicker: string; h1: string; lede: string; index: string; seeLabel: string; groups: Group[]; scaleTitle: string; scale: { n: string; l: string }[] }> = {
  nl: {
    title: 'Functies: begrippenkader, thesaurus en business glossary beheren',
    description:
      'Alle functies van Vocman: begrippen en relaties vastleggen in SKOS en NL-SBB, governance-workflow, validatie, publicatie met vaste URI’s, import en export in Turtle en JSON-LD, API en profielen.',
    kicker: 'Functies',
    h1: 'Een naslagwerk dat bij blijft.',
    lede: 'Vocman combineert de redactie van een woordenboek met de precisie van een datastandaard. Hieronder staat wat het doet, opgeschreven zoals een begrippenkader het zou doen.',
    index: 'Op deze pagina',
    seeLabel: 'zie ook',
    groups: [
      {
        id: 'vastleggen', name: 'Vastleggen', intro: 'Alles wat je over een begrip wilt weten, op één plek, in een vaste structuur.',
        entries: [
          { term: 'begrip', pos: 'zn., het', body: 'De eenheid waar het om draait. Elk begrip heeft een voorkeursterm, een definitie en een vaste URI. Daaromheen leg je alternatieve en verborgen termen vast, een toelichting, voorbeelden, een bron en opmerkingen voor redacteuren.', see: 'URI' },
          { term: 'relatie', pos: 'zn., de', body: 'Begrippen staan niet los. Je legt bredere en smallere begrippen vast (een hiërarchie), verwante begrippen, en verwijzingen naar begrippen in andere kaders met exactMatch, closeMatch en verwante mappings.', see: 'mapping' },
          { term: 'begrippenkader', pos: 'zn., het', body: 'Een samenhangende verzameling begrippen met een eigen eigenaar, eigen redactie en eigen publicaties. Je kunt er meerdere naast elkaar beheren, bijvoorbeeld per domein of per standaard. Onder de motorkap is het een SKOS ConceptScheme.' },
          { term: 'collectie', pos: 'zn., de', body: 'Een groepering van begrippen los van de hiërarchie, bijvoorbeeld alle begrippen die bij één rapportage of één wet horen.' },
          { term: 'meertaligheid', pos: 'zn., de', body: 'Termen en definities in meerdere talen bij hetzelfde begrip. Handig voor thesauri, internationale ketens en publicaties voor een breder publiek.' },
        ],
      },
      {
        id: 'samenwerken', name: 'Samenwerken en besluiten', intro: 'Begrippen zijn afspraken. Vocman maakt het maken en wijzigen van die afspraken zichtbaar.',
        entries: [
          { term: 'voorstel', pos: 'zn., het', body: 'Elke wijziging begint als voorstel: een nieuw begrip, een betere definitie, een extra relatie. Per begrip staat er hooguit één voorstel open, zodat er nooit twee versies tegelijk in de maak zijn.' },
          { term: 'rol', pos: 'zn., de', body: 'Lezers raadplegen, bijdragers doen voorstellen en reageren, redacteuren bewerken en beoordelen, eigenaren stellen vast. Rollen gelden per begrippenkader.' },
          { term: 'vaststellen', pos: 'ww.', body: 'De formele goedkeuring van een voorstel door de eigenaar. Pas daarna verandert het begrip voor iedereen. Vocman controleert vooraf op fouten die het kader zouden breken.', see: 'validatie' },
          { term: 'geschiedenis', pos: 'zn., de', body: 'Bij elk begrip zie je wat er wanneer is gewijzigd, door wie, en met welke toelichting. Discussies blijven bewaard bij het begrip zelf.' },
          { term: 'AI-hulp', pos: 'zn., de', body: 'Op verzoek vult Vocman een formulier voor met een conceptdefinitie of synoniemen, via een Europees taalmodel. Een mens beoordeelt altijd; AI stelt nooit iets vast. Standaard uitgeschakeld.' },
        ],
      },
      {
        id: 'kwaliteit', name: 'Kwaliteit', intro: 'Een begrippenkader is pas bruikbaar als het consistent is. Vocman controleert dat doorlopend.',
        entries: [
          { term: 'validatie', pos: 'zn., de', body: 'Controles volgens SKOS en NL-SBB: dubbele voorkeurstermen, ontbrekende definities, kringverwijzingen in de hiërarchie, ongeldige relaties. Bevindingen staan bij het begrip, met uitleg hoe je ze oplost.' },
          { term: 'NL-SBB', pos: 'afk.', body: 'De Nederlandse standaard voor het beschrijven van begrippen, gebaseerd op SKOS. Vocman ondersteunt hem standaard, zodat je kader direct aansluit bij wat overheden en sectoren in Nederland gebruiken.' },
          { term: 'schaal', pos: 'zn., de', body: 'Gemaakt voor grote kaders: tot 100.000 begrippen per kader in Premium, met import, export en validatie die daar op berekend zijn.' },
        ],
      },
      {
        id: 'publiceren', name: 'Publiceren en koppelen', intro: 'Een begrippenkader dat niemand kan vinden, bestaat niet. Vocman zet het op de plekken waar het gebruikt wordt.',
        entries: [
          { term: 'publicatie', pos: 'zn., de', body: 'Een vastgezette versie van je begrippenkader. Publicaties blijven beschikbaar, zodat een rapportage of standaard altijd kan verwijzen naar de versie die gold.' },
          { term: 'openbare weergave', pos: 'zn., de', body: 'Een doorzoekbare website voor je begrippenkader, met een pagina per begrip en een overzicht van de relaties. Op een vocman.eu-adres of, in Premium, op je eigen domein.' },
          { term: 'URI', pos: 'afk.', body: 'Het vaste webadres van een begrip. Je gebruikt het in datasets, berichten, API’s en documenten om ondubbelzinnig naar een betekenis te verwijzen. Het adres verandert niet als de term verandert.' },
          { term: 'export', pos: 'zn., de', body: 'Download een kader of publicatie als Turtle of JSON-LD (SKOS), of als opgemaakt Word-document voor wie liever leest dan query’s schrijft.' },
          { term: 'import', pos: 'zn., de', body: 'Lees bestaande begrippenkaders in vanuit Turtle of JSON-LD. Vocman toont vooraf wat er verandert en wat niet past.' },
          { term: 'API', pos: 'afk.', body: 'Een gedocumenteerde REST-API om begrippen op te halen in je eigen systemen, zoals een datacatalogus, een zoekmachine of een AI-assistent. In Premium ook om voorstellen in te dienen.' },
          { term: 'mapping', pos: 'zn., de', body: 'Een vastgelegde relatie tussen jouw begrip en een begrip in een ander kader, bijvoorbeeld een internationale standaard. Daarmee wordt jouw kader een brug in plaats van een eiland.' },
        ],
      },
      {
        id: 'uitbreiden', name: 'Uitbreiden', intro: 'Elke organisatie wil net iets meer vastleggen dan de standaard voorschrijft.',
        entries: [
          { term: 'profiel', pos: 'zn., het', body: 'Een uitbreiding van het basismodel met eigen eigenschappen, zoals een eigenaar-afdeling, een wettelijke grondslag of een status in een externe registratie. Vocman maakt er automatisch invoerschermen, controles en exportregels bij. Zonder code.' },
          { term: 'werkruimte', pos: 'zn., de', body: 'De afgeschermde omgeving van je organisatie, met eigen gebruikers, kaders en instellingen. Gegevens van organisaties zijn strikt van elkaar gescheiden.' },
        ],
      },
      {
        id: 'beheer', name: 'Beheer en veiligheid', intro: 'Zodat ook de afdeling informatiebeveiliging tevreden is.',
        entries: [
          { term: 'SSO', pos: 'afk.', body: 'Inloggen met het account van je eigen organisatie via SAML of OpenID Connect. Beschikbaar in Premium.' },
          { term: 'audittrail', pos: 'zn., de', body: 'Een volledig logboek van handelingen in de werkruimte, exporteerbaar voor controle en verantwoording.' },
          { term: 'soevereine hosting', pos: 'zn., de', body: 'Vocman draait bij Europese hostingpartijen in de EU. Gegevens, back-ups en verwerking blijven binnen de Europese Unie.', see: 'soevereiniteit' },
        ],
      },
    ],
    scaleTitle: 'In getallen',
    scale: [
      { n: '100.000', l: 'begrippen per kader (Premium)' },
      { n: '1', l: 'open voorstel per begrip, nooit meer' },
      { n: '0', l: 'lezers waarvoor je betaalt' },
      { n: '100%', l: 'exporteerbaar in open standaarden' },
    ],
  },

  en: {
    title: 'Features: manage your business glossary, thesaurus and taxonomy',
    description:
      'Everything Vocman does: define concepts and relations in SKOS, governance workflow, validation, publishing with stable URIs, import and export in Turtle and JSON-LD, REST API and custom profiles.',
    kicker: 'Features',
    h1: 'A reference work that stays current.',
    lede: 'Vocman combines the editorial care of a dictionary with the precision of a data standard. Here is what it does, written the way a vocabulary would write it.',
    index: 'On this page',
    seeLabel: 'see also',
    groups: [
      {
        id: 'define', name: 'Define', intro: 'Everything you want to know about a concept, in one place, in a consistent structure.',
        entries: [
          { term: 'concept', pos: 'n.', body: 'The unit everything revolves around. Each concept has a preferred label, a definition and a stable URI. Around it you record alternative and hidden labels, a scope note, examples, a source and editorial notes.', see: 'URI' },
          { term: 'relation', pos: 'n.', body: 'Concepts do not stand alone. Record broader and narrower concepts (a hierarchy), related concepts, and links to concepts in other vocabularies with exactMatch, closeMatch and related mappings.', see: 'mapping' },
          { term: 'vocabulary', pos: 'n.', body: 'A coherent set of concepts with its own owner, editors and publications. Manage several side by side, for instance per domain or per standard. Under the hood it is a SKOS ConceptScheme.' },
          { term: 'collection', pos: 'n.', body: 'A grouping of concepts independent of the hierarchy, such as all concepts belonging to one report or one piece of legislation.' },
          { term: 'multilingual', pos: 'adj.', body: 'Labels and definitions in several languages on the same concept. Useful for thesauri, international supply chains and publishing to a wider audience.' },
        ],
      },
      {
        id: 'collaborate', name: 'Collaborate and decide', intro: 'Concepts are agreements. Vocman makes creating and changing those agreements visible.',
        entries: [
          { term: 'proposal', pos: 'n.', body: 'Every change starts as a proposal: a new concept, a better definition, an extra relation. Each concept has at most one open proposal, so two versions are never in progress at once.' },
          { term: 'role', pos: 'n.', body: 'Readers consult, contributors propose and comment, editors edit and review, owners approve. Roles apply per vocabulary.' },
          { term: 'approve', pos: 'v.', body: 'The owner’s formal sign-off on a proposal. Only then does the concept change for everyone. Vocman checks beforehand for errors that would break the vocabulary.', see: 'validation' },
          { term: 'history', pos: 'n.', body: 'For each concept you see what changed, when, by whom and why. Discussions are kept with the concept itself.' },
          { term: 'AI assistance', pos: 'n.', body: 'On request, Vocman pre-fills a form with a draft definition or synonyms, using a European language model. A person always reviews; AI never approves anything. Off by default.' },
        ],
      },
      {
        id: 'quality', name: 'Quality', intro: 'A vocabulary is only useful when it is consistent. Vocman checks that continuously.',
        entries: [
          { term: 'validation', pos: 'n.', body: 'SKOS and NL-SBB checks: duplicate preferred labels, missing definitions, cycles in the hierarchy, invalid relations. Findings appear on the concept, with an explanation of how to fix them.' },
          { term: 'NL-SBB', pos: 'abbr.', body: 'The Dutch standard for describing concepts, based on SKOS. Vocman supports it out of the box, so your vocabulary fits what Dutch government bodies and sectors use.' },
          { term: 'scale', pos: 'n.', body: 'Built for large vocabularies: up to 100,000 concepts per vocabulary on Premium, with import, export and validation designed for it.' },
        ],
      },
      {
        id: 'publish', name: 'Publish and connect', intro: 'A vocabulary nobody can find does not exist. Vocman puts it where it gets used.',
        entries: [
          { term: 'publication', pos: 'n.', body: 'A frozen version of your vocabulary. Publications remain available, so a report or standard can always refer to the version that applied.' },
          { term: 'public view', pos: 'n.', body: 'A searchable website for your vocabulary, with a page per concept and an overview of its relations. On a vocman.eu address or, on Premium, on your own domain.' },
          { term: 'URI', pos: 'abbr.', body: 'The stable web address of a concept. Use it in datasets, messages, APIs and documents to refer to a meaning without ambiguity. The address does not change when the label does.' },
          { term: 'export', pos: 'n.', body: 'Download a vocabulary or publication as Turtle or JSON-LD (SKOS), or as a formatted Word document for people who would rather read than query.' },
          { term: 'import', pos: 'n.', body: 'Bring in existing vocabularies from Turtle or JSON-LD. Vocman shows what will change, and what does not fit, before anything happens.' },
          { term: 'API', pos: 'abbr.', body: 'A documented REST API to retrieve concepts in your own systems, such as a data catalogue, a search engine or an AI assistant. On Premium, also to submit proposals.' },
          { term: 'mapping', pos: 'n.', body: 'A recorded relation between your concept and one in another vocabulary, such as an international standard. It turns your vocabulary into a bridge rather than an island.' },
        ],
      },
      {
        id: 'extend', name: 'Extend', intro: 'Every organisation wants to record a little more than the standard prescribes.',
        entries: [
          { term: 'profile', pos: 'n.', body: 'An extension of the base model with your own properties, such as an owning department, a legal basis or a status in an external register. Vocman generates the forms, checks and export rules for it. No code.' },
          { term: 'workspace', pos: 'n.', body: 'Your organisation’s isolated environment, with its own users, vocabularies and settings. Data from different organisations is strictly separated.' },
        ],
      },
      {
        id: 'admin', name: 'Administration and security', intro: 'So your information security team is happy too.',
        entries: [
          { term: 'SSO', pos: 'abbr.', body: 'Sign in with your own organisation’s account via SAML or OpenID Connect. Available on Premium.' },
          { term: 'audit trail', pos: 'n.', body: 'A complete log of actions in the workspace, exportable for audits and accountability.' },
          { term: 'sovereign hosting', pos: 'n.', body: 'Vocman runs with European hosting providers in the EU. Data, backups and processing stay inside the European Union.', see: 'sovereignty' },
        ],
      },
    ],
    scaleTitle: 'By the numbers',
    scale: [
      { n: '100,000', l: 'concepts per vocabulary (Premium)' },
      { n: '1', l: 'open proposal per concept, never more' },
      { n: '0', l: 'readers you pay for' },
      { n: '100%', l: 'exportable in open standards' },
    ],
  },
};
