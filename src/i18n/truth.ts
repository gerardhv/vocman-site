export const truth = {
  nl: {
    title: 'Eén gedeelde waarheid: waarom een thesaurus of begrippenkader loont',
    description:
      'Wat levert een gedeeld vocabulaire op? Over zoeken over synoniemen en talen heen, consistente ontsluiting, rapportages die aansluiten, data delen zonder vertaalslag, AI die je begrippen kent en verantwoording die klopt.',
    kicker: 'Gedeelde waarheid',
    h1: 'Waarom een gedeelde waarheid loont.',
    lede: 'De meeste misverstanden over data zijn geen datafouten. Het zijn woorden die voor verschillende mensen iets anders betekenen. Wie dat oplost, lost een hoop andere problemen mee op.',
    s1: {
      h: 'Het probleem zit niet in de data, maar in de woorden',
      p: [
        'Elke organisatie heeft begrippen die zo vanzelfsprekend lijken dat niemand ze opschrijft. Klant. Woning. Zending. Medewerker. Tot twee rapportages verschillende getallen tonen, of een koppeling met een partner hapert op een veld dat aan beide kanten hetzelfde heet.',
        'Dat komt zelden doordat iemand slordig werkt. Het komt doordat betekenis impliciet is: opgeslagen in hoofden, in oude handleidingen of in de logica van een systeem. Zodra je gegevens gaat combineren, delen of laten analyseren, wordt dat zichtbaar.',
        'Bij zoeken en ontsluiten speelt hetzelfde. Documenten over één onderwerp krijgen verschillende trefwoorden, de een schrijft “klimaatbestendigheid”, de ander “klimaatadaptatie”. Wie het ene woord gebruikt, vindt het andere niet.',
      ],
    },
    s2: {
      h: 'Wat een gedeelde waarheid is, en wat niet',
      p: 'Een gedeelde waarheid is geen dwang om overal hetzelfde te bedoelen. Het is een afspraak over waar je vastlegt wat je bedoelt. In de praktijk komt het neer op vijf dingen:',
      items: [
        ['één plek', 'waar alle begrippen staan, voor iedereen te raadplegen'],
        ['één eigenaar', 'per begrip, die besluit over de betekenis'],
        ['één geldende versie', 'met een geschiedenis van wat eraan voorafging'],
        ['één adres', 'een vaste URI waar mensen en systemen naar verwijzen'],
        ['één route', 'om iets te veranderen: voorstellen, bespreken, vaststellen'],
      ],
      note: 'Bedoelen twee afdelingen echt iets anders, dan worden het twee begrippen, met de relatie ertussen. Dat is ook een waarheid, en een eerlijkere dan een compromis.',
    },
    s3: {
      h: 'Wat het oplevert',
      items: [
        ['Vindbaarheid over synoniemen en talen heen', 'Een thesaurus koppelt niet-voorkeurstermen en vertalingen aan één voorkeursterm. Een zoekmachine die de thesaurus gebruikt, vindt ook de stukken die een ander woord of een andere taal gebruiken.'],
        ['Consistente ontsluiting', 'Wie documenten, collecties of datasets beschrijft, kiest uit dezelfde termen. Hetzelfde onderwerp krijgt overal hetzelfde trefwoord, en navigeren van breed naar specifiek werkt omdat de hiërarchie klopt.'],
        ['Rapportages die op elkaar aansluiten', 'Als elk getal verwijst naar een begrip met een definitie, kun je verschillen verklaren in plaats van wegpoetsen. Bestuurders en toezichthouders krijgen cijfers die ze kunnen herleiden.'],
        ['Gegevens delen zonder vertaalslag', 'In ketens en data spaces is een gedeeld vocabulaire net zo belangrijk als de technische standaard. Nieuwe partners sluiten sneller aan, omdat de betekenis van de gegevens niet per verbinding hoeft te worden uitgezocht.'],
        ['AI die jouw begrippen kent', 'Taalmodellen zijn goed in taal, maar weten niet wat jij met “actieve klant” bedoelt. Een gecontroleerde vocabulaire, met definities en synoniemen, geeft een AI-assistent de context om consistente antwoorden te geven.'],
        ['Minder discussie, snellere besluiten', 'De discussie over een definitie voer je één keer, met de juiste mensen, en het besluit is terug te vinden. Daarna hoeft niemand het wiel opnieuw uit te vinden.'],
        ['Verantwoording die klopt', 'Wie wil weten waarom een cijfer vorig jaar anders werd berekend, ziet welke definitie toen gold, wie die wijzigde en waarom. Dat is precies wat audits en toezicht vragen.'],
      ],
    },
    s4: {
      h: 'Waarom een spreadsheet of wiki niet volstaat',
      p: 'Veel thesauri en begrippenlijsten beginnen in Excel of op een wikipagina. Dat is een prima begin. Maar zodra meerdere mensen en systemen ervan afhankelijk zijn, lopen die gereedschappen tegen hun grenzen aan.',
      head: ['', 'Spreadsheet', 'Wiki', 'Vocman'],
      rows: [
        ['Wijzigingen lopen via een vast proces', 'nee', 'deels', 'ja'],
        ['Vaste URI per begrip', 'nee', 'deels', 'ja'],
        ['Machineleesbaar (SKOS, JSON-LD)', 'nee', 'nee', 'ja'],
        ['Hiërarchie en relaties gecontroleerd', 'nee', 'nee', 'ja'],
        ['Synoniemen en vertalingen bij één begrip', 'deels', 'deels', 'ja'],
        ['Gepubliceerde versies om naar te verwijzen', 'nee', 'nee', 'ja'],
        ['Iedereen kan meelezen', 'deels', 'ja', 'ja'],
      ],
    },
    s5: {
      h: 'Hoe je begint',
      steps: [
        ['Kies één domein waar het schuurt', 'Een zoekfunctie die te weinig vindt, een rapportage die niet sluit, een koppeling die steeds hapert, een AI-assistent die rare antwoorden geeft. Daar zit de energie.'],
        ['Leg twintig tot vijftig begrippen vast', 'Met een voorkeursterm, synoniemen, een definitie en een eigenaar per begrip. Volledigheid komt later; eigenaarschap nu.'],
        ['Publiceer en verwijs ernaar', 'Laat datasets, dashboards en afspraken naar de URI’s verwijzen. Vanaf dat moment werkt het vocabulaire voor je.'],
      ],
    },
  },

  en: {
    title: 'A single source of truth for your terms: why a thesaurus or shared vocabulary pays off',
    description:
      'What does a shared vocabulary get you? Search across synonyms and languages, consistent indexing, reports that reconcile, data sharing without translation, AI that knows your terms and an audit trail that holds.',
    kicker: 'Single source of truth',
    h1: 'Why a single source of truth pays off.',
    lede: 'Most misunderstandings about data are not data errors. They are words that mean different things to different people. Fix that, and a lot of other problems get fixed along the way.',
    s1: {
      h: 'The problem is not the data, it is the words',
      p: [
        'Every organisation has terms that seem so obvious nobody writes them down. Customer. Home. Shipment. Employee. Until two reports show different numbers, or an integration with a partner breaks on a field that has the same name on both sides.',
        'That is rarely because someone was careless. It is because meaning is implicit: stored in people’s heads, in old manuals or in the logic of a system. The moment you start combining, sharing or analysing data, it shows.',
        'Search and indexing suffer from the same thing. Documents on one subject end up with different keywords: one person writes “climate resilience”, another “climate adaptation”. Whoever searches for one word misses the other.',
      ],
    },
    s2: {
      h: 'What a single source of truth is, and what it is not',
      p: 'A single source of truth does not force everyone to mean the same thing. It is an agreement about where you record what you mean. In practice it comes down to five things:',
      items: [
        ['one place', 'where every concept lives, open to everyone'],
        ['one owner', 'per concept, who decides on its meaning'],
        ['one current version', 'with a history of what came before'],
        ['one address', 'a stable URI that people and systems refer to'],
        ['one route', 'to change anything: propose, discuss, approve'],
      ],
      note: 'If two departments genuinely mean different things, those become two concepts, with the relationship between them. That is a truth too, and a more honest one than a compromise.',
    },
    s3: {
      h: 'What it gets you',
      items: [
        ['Findability across synonyms and languages', 'A thesaurus ties non-preferred terms and translations to one preferred term. A search engine that uses it also finds the documents written with another word or in another language.'],
        ['Consistent indexing', 'Everyone who describes documents, collections or datasets picks from the same terms. One subject gets one keyword everywhere, and browsing from broad to specific works because the hierarchy is sound.'],
        ['Reports that reconcile', 'When every figure refers to a concept with a definition, you can explain differences instead of smoothing them over. Boards and regulators get numbers they can trace.'],
        ['Data sharing without translation', 'In supply chains and data spaces, a shared vocabulary matters as much as the technical standard. New partners connect faster, because the meaning of the data no longer has to be worked out per connection.'],
        ['AI that knows your terms', 'Language models are good at language, but they do not know what you mean by “active customer”. A controlled vocabulary, with definitions and synonyms, gives an AI assistant the context to answer consistently.'],
        ['Less debate, faster decisions', 'You have the discussion about a definition once, with the right people, and the decision can be found later. After that, nobody has to reinvent it.'],
        ['Accountability that holds', 'Anyone who wants to know why a figure was calculated differently last year can see which definition applied, who changed it and why. That is exactly what audits and regulators ask for.'],
      ],
    },
    s4: {
      h: 'Why a spreadsheet or wiki is not enough',
      p: 'Many thesauri and glossaries start in Excel or on a wiki page. That is a fine start. But once several people and systems depend on it, those tools reach their limits.',
      head: ['', 'Spreadsheet', 'Wiki', 'Vocman'],
      rows: [
        ['Changes follow a defined process', 'no', 'partly', 'yes'],
        ['Stable URI per concept', 'no', 'partly', 'yes'],
        ['Machine-readable (SKOS, JSON-LD)', 'no', 'no', 'yes'],
        ['Hierarchy and relations validated', 'no', 'no', 'yes'],
        ['Synonyms and translations on one concept', 'partly', 'partly', 'yes'],
        ['Published versions to refer to', 'no', 'no', 'yes'],
        ['Everyone can read along', 'partly', 'yes', 'yes'],
      ],
    },
    s5: {
      h: 'How to start',
      steps: [
        ['Pick one domain where it hurts', 'A search that finds too little, a report that doesn’t reconcile, an integration that keeps breaking, an AI assistant giving odd answers. That is where the energy is.'],
        ['Define twenty to fifty concepts', 'With a preferred term, synonyms, a definition and an owner for each. Completeness comes later; ownership comes now.'],
        ['Publish and refer to it', 'Have datasets, dashboards and agreements point to the URIs. From then on, the vocabulary works for you.'],
      ],
    },
  },
};
