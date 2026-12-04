type Entry = { term: string; pos: string; body: string; see?: string };
type Group = { id: string; name: string; intro: string; entries: Entry[] };

export const features: Record<'nl' | 'en', { title: string; description: string; kicker: string; h1: string; lede: string; index: string; seeLabel: string; groups: Group[]; scaleTitle: string; scale: { n: string; l: string }[] }> = {
  nl: {
    title: 'Thesaurusbeheer: functies voor thesauri, taxonomieën en vocabulaires',
    description:
      'Alle functies van Vocman voor thesaurusbeheer: voorkeurstermen en niet-voorkeurstermen, hiërarchie en polyhiërarchie (BT, NT, RT), scope notes, meertaligheid, mappings, workflow, validatie, publicatie met vaste URI’s, export naar Turtle, JSON-LD en Word, API en profielen zoals NL-SBB.',
    kicker: 'Functies voor thesaurusbeheer',
    h1: 'Een naslagwerk dat bij blijft.',
    lede: 'Vocman combineert de redactie van een thesaurus met de precisie van een datastandaard. Hieronder staat wat het doet, opgeschreven als lemma’s met verwijzingen, zoals in een thesaurus.',
    index: 'Op deze pagina',
    seeLabel: 'zie ook',
    groups: [
      {
        id: 'vastleggen', name: 'Vastleggen', intro: 'Alles wat je over een term wilt weten, op één plek, in een vaste structuur.',
        entries: [
          { term: 'begrip', pos: 'zn., het', body: 'De eenheid waar het om draait. Een term in een thesaurus is in Vocman een begrip met labels: één voorkeursterm per taal, en daarnaast zoveel niet-voorkeurstermen als nodig. Elk begrip heeft een vaste URI en kan een definitie, scope note, voorbeelden, een bron en opmerkingen voor redacteuren krijgen.', see: 'voorkeursterm' },
          { term: 'voorkeursterm', pos: 'zn., de', body: 'De term waarmee je een begrip aanduidt, bij het ontsluiten en in publicaties. Per taal één. Vocman controleert dat twee begrippen in hetzelfde vocabulaire niet dezelfde voorkeursterm krijgen.', see: 'niet-voorkeursterm' },
          { term: 'niet-voorkeursterm', pos: 'zn., de', body: 'Een synoniem, afkorting, oude schrijfwijze of andere variant die naar de voorkeursterm verwijst (UF, “gebruik voor”). Wie zoekt met het andere woord, komt zo toch bij het goede begrip uit. Verborgen termen, zoals veelgemaakte spelfouten, tellen mee voor zoeken maar verschijnen niet in de weergave.' },
          { term: 'hiërarchie', pos: 'zn., de', body: 'Bredere en smallere termen (BT en NT) ordenen een vocabulaire van algemeen naar specifiek. Zo bouw je een thesaurus of taxonomie waarin gebruikers kunnen navigeren. Een begrip kan meer dan één bredere term hebben (polyhiërarchie), zodat het overal staat waar het logisch thuishoort. Vocman signaleert kringverwijzingen voordat iets wordt vastgesteld.', see: 'relatie' },
          { term: 'relatie', pos: 'zn., de', body: 'Naast de hiërarchie leg je verwante termen vast (RT): begrippen die met elkaar te maken hebben zonder boven of onder elkaar te staan. Verwijzingen naar begrippen in andere vocabulaires leg je vast als mapping.', see: 'mapping' },
          { term: 'scope note', pos: 'zn., de', body: 'Een toelichting op het gebruik van een term: wat er wel en niet onder valt, en welke term je in plaats daarvan kiest. Zo ontsluiten redacteuren hetzelfde onderwerp op dezelfde manier.' },
          { term: 'meertaligheid', pos: 'zn., de', body: 'Voorkeurstermen, niet-voorkeurstermen en definities in meerdere talen bij hetzelfde begrip. Eén thesaurus werkt zo voor zoekers in elke taal, zonder losse vertaaltabel.' },
          { term: 'vocabulaire', pos: 'zn., het', body: 'Een samenhangende verzameling begrippen met een eigen eigenaar, eigen redactie en eigen publicaties: een thesaurus, taxonomie, waardelijst, begrippenkader of business glossary. Je kunt er meerdere naast elkaar beheren, bijvoorbeeld per domein of per standaard. Onder de motorkap is het een SKOS ConceptScheme.' },
          { term: 'collectie', pos: 'zn., de', body: 'Een groepering van begrippen los van de hiërarchie, bijvoorbeeld alle begrippen die bij één rapportage, één collectie of één wet horen.' },
        ],
      },
      {
        id: 'samenwerken', name: 'Samenwerken en besluiten', intro: 'Begrippen zijn afspraken. Vocman maakt het maken en wijzigen van die afspraken zichtbaar.',
        entries: [
          { term: 'voorstel', pos: 'zn., het', body: 'Elke wijziging begint als voorstel: een nieuw begrip, een betere definitie, een extra relatie. Per begrip staat er hooguit één voorstel open, zodat er nooit twee versies tegelijk in de maak zijn.' },
          { term: 'rol', pos: 'zn., de', body: 'Lezers raadplegen, bijdragers doen voorstellen en reageren, redacteuren bewerken en beoordelen, eigenaren stellen vast. Rollen gelden per vocabulaire.' },
          { term: 'vaststellen', pos: 'ww.', body: 'De formele goedkeuring van een voorstel door de eigenaar. Pas daarna verandert het begrip voor iedereen. Vocman controleert vooraf op fouten die het vocabulaire zouden breken.', see: 'validatie' },
          { term: 'geschiedenis', pos: 'zn., de', body: 'Bij elk begrip zie je wat er wanneer is gewijzigd, door wie, en met welke toelichting. Discussies blijven bewaard bij het begrip zelf.' },
          { term: 'AI-hulp', pos: 'zn., de', body: 'Op verzoek vult Vocman een formulier voor met een conceptdefinitie of synoniemen, via een Europees taalmodel. Een mens beoordeelt altijd; AI stelt nooit iets vast. Standaard uitgeschakeld.' },
        ],
      },
      {
        id: 'kwaliteit', name: 'Kwaliteit', intro: 'Een thesaurus is pas bruikbaar als hij consistent is. Vocman controleert dat doorlopend.',
        entries: [
          { term: 'validatie', pos: 'zn., de', body: 'Controles volgens SKOS, en volgens NL-SBB als je dat profiel gebruikt: dubbele voorkeurstermen, ontbrekende definities, kringverwijzingen in de hiërarchie, ongeldige relaties. Bevindingen staan bij het begrip, met uitleg hoe je ze oplost.' },
          { term: 'NL-SBB', pos: 'afk.', body: 'De Nederlandse standaard voor het beschrijven van begrippen, gebaseerd op SKOS. Vocman ondersteunt NL-SBB als profiel. Beheer je een begrippenkader voor een overheid of sector, dan sluit het direct aan bij wat in Nederland wordt gebruikt.', see: 'profiel' },
          { term: 'schaal', pos: 'zn., de', body: 'Gemaakt voor grote vocabulaires: tot 100.000 begrippen per vocabulaire in Premium, met import, export en validatie die daar op berekend zijn.' },
        ],
      },
      {
        id: 'publiceren', name: 'Publiceren en koppelen', intro: 'Een thesaurus die niemand kan vinden, bestaat niet. Vocman zet het op de plekken waar het gebruikt wordt.',
        entries: [
          { term: 'publicatie', pos: 'zn., de', body: 'Een vastgezette versie van je vocabulaire. Publicaties blijven beschikbaar, zodat een rapportage of standaard altijd kan verwijzen naar de versie die gold.' },
          { term: 'openbare weergave', pos: 'zn., de', body: 'Een doorzoekbare website voor je thesaurus of ander vocabulaire, met een pagina per begrip en een overzicht van de hiërarchie en relaties. Op een vocman.eu-adres of, in Premium, op je eigen domein.' },
          { term: 'URI', pos: 'afk.', body: 'Het vaste webadres van een begrip. Je gebruikt het in datasets, berichten, API’s en documenten om ondubbelzinnig naar een betekenis te verwijzen. Het adres verandert niet als de term verandert.' },
          { term: 'export', pos: 'zn., de', body: 'Download een vocabulaire of publicatie als Turtle of JSON-LD (SKOS), of als opgemaakt Word-document voor wie liever leest dan query’s schrijft.' },
          { term: 'import', pos: 'zn., de', body: 'Lees bestaande thesauri en andere vocabulaires in vanuit Turtle of JSON-LD (SKOS). Vocman toont vooraf wat er verandert en wat niet past.' },
          { term: 'API', pos: 'afk.', body: 'Een gedocumenteerde REST-API om begrippen op te halen in je eigen systemen, zoals een datacatalogus, een zoekmachine of een AI-assistent. In Premium ook om voorstellen in te dienen.' },
          { term: 'mapping', pos: 'zn., de', body: 'Een vastgelegde relatie tussen jouw begrip en een begrip in een ander vocabulaire, bijvoorbeeld een internationale thesaurus of standaard, met exactMatch, closeMatch en verwante mappings. Daarmee wordt jouw vocabulaire een brug in plaats van een eiland.' },
        ],
      },
      {
        id: 'uitbreiden', name: 'Uitbreiden', intro: 'Elke organisatie wil net iets meer vastleggen dan de standaard voorschrijft.',
        entries: [
          { term: 'profiel', pos: 'zn., het', body: 'Een uitbreiding van het basismodel, dat op SKOS is gebaseerd. NL-SBB is een van de ondersteunde profielen. Met een eigen profiel voeg je eigenschappen toe, zoals een eigenaar-afdeling, een wettelijke grondslag of een status in een externe registratie. Vocman maakt er automatisch invoerschermen, controles en exportregels bij. Zonder code.', see: 'NL-SBB' },
          { term: 'werkruimte', pos: 'zn., de', body: 'De afgeschermde omgeving van je organisatie, met eigen gebruikers, vocabulaires en instellingen. Gegevens van organisaties zijn strikt van elkaar gescheiden.' },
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
      { n: '100.000', l: 'begrippen per vocabulaire (Premium)' },
      { n: '1', l: 'open voorstel per begrip, nooit meer' },
      { n: '0', l: 'lezers waarvoor je betaalt' },
      { n: '100%', l: 'exporteerbaar in open standaarden' },
    ],
  },

  en: {
    title: 'Thesaurus management features for thesauri, taxonomies and vocabularies',
    description:
      'Everything Vocman does for thesaurus management: preferred and non-preferred terms, hierarchies and polyhierarchies (BT, NT, RT), scope notes, multilingual labels, mappings, review workflow, validation, publishing with stable URIs, export to Turtle, JSON-LD and Word, a REST API and profiles such as NL-SBB.',
    kicker: 'Thesaurus management features',
    h1: 'A reference work that stays current.',
    lede: 'Vocman combines the editorial care of a thesaurus with the precision of a data standard. Here is what it does, set out as entries with cross-references, the way a thesaurus would.',
    index: 'On this page',
    seeLabel: 'see also',
    groups: [
      {
        id: 'define', name: 'Define', intro: 'Everything you want to know about a term, in one place, in a consistent structure.',
        entries: [
          { term: 'concept', pos: 'n.', body: 'The unit everything revolves around. In Vocman, a term in a thesaurus is a concept with labels: one preferred term per language, plus as many non-preferred terms as you need. Each concept has a stable URI and can carry a definition, scope note, examples, a source and editorial notes.', see: 'preferred term' },
          { term: 'preferred term', pos: 'n.', body: 'The term you use to refer to a concept, when indexing and in publications. One per language. Vocman checks that no two concepts in the same vocabulary share a preferred term.', see: 'non-preferred term' },
          { term: 'non-preferred term', pos: 'n.', body: 'A synonym, abbreviation, old spelling or other variant that points to the preferred term (UF, “used for”). Someone searching with the other word still lands on the right concept. Hidden terms, such as common misspellings, count for search but do not appear in the public view.' },
          { term: 'hierarchy', pos: 'n.', body: 'Broader and narrower terms (BT and NT) arrange a vocabulary from general to specific. That is how you build a thesaurus or taxonomy people can browse. A concept can have more than one broader term (polyhierarchy), so it appears wherever it logically belongs. Vocman flags circular hierarchies before anything is approved.', see: 'relation' },
          { term: 'relation', pos: 'n.', body: 'Beyond the hierarchy, record related terms (RT): concepts that belong together without one sitting above the other. Links to concepts in other vocabularies are recorded as mappings.', see: 'mapping' },
          { term: 'scope note', pos: 'n.', body: 'A note on how a term is used: what it covers, what it does not, and which term to pick instead. It keeps indexers applying the same subject in the same way.' },
          { term: 'multilingual', pos: 'adj.', body: 'Preferred terms, non-preferred terms and definitions in several languages on the same concept. One thesaurus serves searchers in every language, without a separate translation table.' },
          { term: 'vocabulary', pos: 'n.', body: 'A coherent set of concepts with its own owner, editors and publications: a thesaurus, taxonomy, code list, concept scheme or business glossary. Manage several side by side, for instance per domain or per standard. Under the hood it is a SKOS ConceptScheme.' },
          { term: 'collection', pos: 'n.', body: 'A grouping of concepts independent of the hierarchy, such as all concepts belonging to one report, one collection or one piece of legislation.' },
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
        id: 'quality', name: 'Quality', intro: 'A thesaurus is only useful when it is consistent. Vocman checks that continuously.',
        entries: [
          { term: 'validation', pos: 'n.', body: 'SKOS checks, plus NL-SBB checks if you use that profile: duplicate preferred terms, missing definitions, cycles in the hierarchy, invalid relations. Findings appear on the concept, with an explanation of how to fix them.' },
          { term: 'NL-SBB', pos: 'abbr.', body: 'The Dutch standard for describing concepts, based on SKOS. Vocman supports NL-SBB as a profile. If you manage a concept scheme for a Dutch public body or sector, it fits what they already use.', see: 'profile' },
          { term: 'scale', pos: 'n.', body: 'Built for large vocabularies: up to 100,000 concepts per vocabulary on Premium, with import, export and validation designed for it.' },
        ],
      },
      {
        id: 'publish', name: 'Publish and connect', intro: 'A thesaurus nobody can find does not exist. Vocman puts it where it gets used.',
        entries: [
          { term: 'publication', pos: 'n.', body: 'A frozen version of your vocabulary. Publications remain available, so a report or standard can always refer to the version that applied.' },
          { term: 'public view', pos: 'n.', body: 'A searchable website for your thesaurus or any other vocabulary, with a page per concept and an overview of its hierarchy and relations. On a vocman.eu address or, on Premium, on your own domain.' },
          { term: 'URI', pos: 'abbr.', body: 'The stable web address of a concept. Use it in datasets, messages, APIs and documents to refer to a meaning without ambiguity. The address does not change when the label does.' },
          { term: 'export', pos: 'n.', body: 'Download a vocabulary or publication as Turtle or JSON-LD (SKOS), or as a formatted Word document for people who would rather read than query.' },
          { term: 'import', pos: 'n.', body: 'Bring in existing thesauri and other vocabularies from Turtle or JSON-LD (SKOS). Vocman shows what will change, and what does not fit, before anything happens.' },
          { term: 'API', pos: 'abbr.', body: 'A documented REST API to retrieve concepts in your own systems, such as a data catalogue, a search engine or an AI assistant. On Premium, also to submit proposals.' },
          { term: 'mapping', pos: 'n.', body: 'A recorded relation between your concept and one in another vocabulary, such as an international thesaurus or standard, using exactMatch, closeMatch and related mappings. It turns your vocabulary into a bridge rather than an island.' },
        ],
      },
      {
        id: 'extend', name: 'Extend', intro: 'Every organisation wants to record a little more than the standard prescribes.',
        entries: [
          { term: 'profile', pos: 'n.', body: 'An extension of the base model, which builds on SKOS. NL-SBB is one of the supported profiles. With a profile of your own you add properties, such as an owning department, a legal basis or a status in an external register. Vocman generates the forms, checks and export rules for it. No code.', see: 'NL-SBB' },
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
