export const company = {
  name: 'Dijkhuizen Vloerverwarming',
  clientId: 'vandijkvloerverwarming',
  domain: 'https://dijkhuizenvloerverwarming.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '06 21 16 97 98',
  phoneLink: 'tel:0621169798',
  whatsapp: 'https://wa.me/31621169798',
  email: 'info@dijkhuizenvloerverwarming.nl',
  leadEmail: 'info@dijkhuizenvloerverwarming.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://vandijkvloerverwarming.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Europalaan 158',
  postalCode: '5283 AS',
  city: 'Boxtel',
  region: 'Noord-Brabant',
  geo: { lat: 51.5907, lng: 5.3196 },
  kvk: '',
  logo: '/logo.webp',
  openingHours: [
    { day: 'Maandag', hours: '07:00 - 18:00' },
    { day: 'Dinsdag', hours: '07:00 - 18:00' },
    { day: 'Woensdag', hours: '07:00 - 18:00' },
    { day: 'Donderdag', hours: '07:00 - 18:00' },
    { day: 'Vrijdag', hours: '07:00 - 18:00' },
    { day: 'Zaterdag', hours: '08:00 - 16:00' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
  defaultKeywords:
    'vloerverwarming Boxtel, vloerverwarming aanleggen Noord-Brabant, infrezen cementdek, infrezen fermacell, krimpnetten vloerverwarming, tackerplaten vloerverwarming, legplan vloerverwarming',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  shortDesc?: string;
}

export const services: Service[] = [
  { slug: 'infrezen-cementdek', name: 'Infrezen in cementdek', icon: 'drill', shortDesc: 'Stofvrij infrezen van sleuven in bestaande cementdekvloeren met minimale opbouwhoogte.' },
  { slug: 'infrezen-fermacell', name: 'Infrezen in fermacell', icon: 'layers', shortDesc: 'Frezen in gipsvezelplaten voor droogbouw en renovaties met lichte vloerconstructies.' },
  { slug: 'installatie-krimpnetten', name: 'Installatie op krimpnetten', icon: 'grid', shortDesc: 'Montage op staalnetten, optimaal voor nieuwbouw, uitbouwen en zandcement dekvloeren.' },
  { slug: 'installatie-tackerplaten', name: 'Installatie op tackerplaten', icon: 'shield', shortDesc: 'Snelle bevestiging met tackerkrammen op isolerende EPS platen voor extra thermische isolatie.' },
  { slug: 'custom-aanlegmethodes', name: 'Custom aanlegmethodes', icon: 'wrench', shortDesc: 'Maatwerk legmethodes voor specifieke ondergronden en afwijkende projecteisen.' },
  { slug: 'verzorgen-legplan', name: 'Verzorgen van legplan', icon: 'clipboard', shortDesc: 'Exacte berekening van groepenverdeling, slakkenhuispatronen en hydraulische inregeling.' },
];

export const specializations = services.map((s) => ({
  slug: s.slug,
  name: s.name,
  image: `/spec-${s.slug}.webp`,
  imageAlt: s.name + ' door Dijkhuizen Vloerverwarming',
  desc: s.shortDesc || s.name,
}));

export const heroImage = {
  src: '/0437fb25-7787-4b08-9d85-3720ba2ce28f.webp',
  alt: 'Vloerverwarmingsbuis netjes aangelegd tijdens de voorbereiding van een nieuwe dekvloer',
  width: 1600,
  height: 900,
};

export const galleryImages = [
  { src: '/0437fb25-7787-4b08-9d85-3720ba2ce28f.webp', alt: 'Vloerverwarmingsbuis netjes aangelegd tijdens de voorbereiding van een nieuwe dekvloer', width: 1600, height: 900 },
  { src: '/2d6183f7-bc88-4c5c-9ec3-b4a742872f1e.webp', alt: 'Ingefrezen sleuven in een cementdekvloer met opgelegde vloerverwarmingsbuis', width: 1600, height: 900 },
  { src: '/4817d573-bf0a-4e31-9661-40c29c0397ae.webp', alt: 'Slakkenhuispatroon van vloerverwarming vers gelegd vóór het storten van de dekvloer', width: 1600, height: 900 },
  { src: '/5a65a4a4-ac25-45a3-919f-c267133595dc.webp', alt: 'Vloerverwarmingsbuis bevestigd op isolatieplaten met tackerkrammen', width: 1600, height: 900 },
  { src: '/5e0f0093-14e3-401c-b5ac-add623a3cce1.webp', alt: 'Vloerverwarmingsleidingen netjes verlegd op een krimpnet in een nieuwbouwwoning', width: 1600, height: 900 },
  { src: '/7158dcca-4c0e-4a03-98e6-705125330db1.webp', alt: 'Detail van een aangelegde vloerverwarmingsinstallatie vóór het afwerken van de vloer', width: 1600, height: 900 },
  { src: '/78234ce8-8e46-4717-a404-1a0df4c8d174.webp', alt: 'Nette aansluiting van verdeler en leidingen bij een nieuwe vloerverwarmingsinstallatie', width: 1600, height: 900 },
  { src: '/93d85336-0b2d-4750-8fb8-c489ecdbacbb.webp', alt: 'Vloerverwarmingsbuis in gelijkmatig slakkenhuispatroon op een staalnet', width: 1600, height: 900 },
  { src: '/9613ebed-9a09-4769-a6ab-35aee2890cd0.webp', alt: 'Afgewerkte dekvloer met vloerverwarming, klaar voor oplevering', width: 1600, height: 900 },
  { src: '/9b063b5c-1f13-456c-8852-478c5e760ece.webp', alt: 'Frezen van sleuven in een bestaande dekvloer met minimale opbouwhoogte', width: 1600, height: 900 },
  { src: '/a37d2512-83c8-410e-bfdf-41c5b91d7ea4.webp', alt: 'Groepenverdeling en leidingwerk van een vloerverwarmingsinstallatie in aanleg', width: 1600, height: 900 },
  { src: '/fd20144a-5720-45b5-b8bf-82105f2bbe1b.webp', alt: 'Vloerverwarmingsbuis op isolatie, klaar voor het storten van een nieuwe dekvloer', width: 1600, height: 900 },
];

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  keywords: string;
  readingTime: string;
  content: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'vloerverwarming-infrezen-of-nieuwe-dekvloer',
    title: 'Vloerverwarming infrezen of een nieuwe dekvloer?',
    description: 'Infrezen in uw bestaande dekvloer of opnieuw storten? Zo kiest u de juiste aanlegmethode voor vloerverwarming, met gevolgen voor opbouwhoogte en warmtekarakter.',
    date: '2025-01-14',
    author: 'Dijkhuizen Vloerverwarming',
    keywords: 'vloerverwarming infrezen, infrezen cementdek, vloerverwarming bestaande vloer, dekvloer vervangen',
    readingTime: '4 min leestijd',
    content: [
      {
        id: 'keuze',
        heading: 'Twee wegen naar een warme vloer',
        paragraphs: [
          'De belangrijkste vraag bij vloerverwarming in een bestaande woning is of de huidige dekvloer kan blijven. Bij infrezen freest u sleuven in de bestaande vloer en verdwijnt de buis er vrijwel volledig in: de opbouwhoogte blijft beperkt tot een paar centimeter. Kiest u voor een nieuwe dekvloer, dan verwijdert u de oude vloer en legt u de buis op isolatie of krimpnetten, waarna een verse dekvloer wordt gestort.',
          'Beide methoden geven een gelijkmatig warmende vloer, maar het karakter verschilt. Een ingefrezen vloer warmt sneller op en is ideaal bij renovatie. Een nieuwe dekvloer met isolatie werkt als warmteplaat: iets trager, maar zeer zuinig in combinatie met een warmtepomp of lage aanvoertemperatuur.',
        ],
      },
      {
        id: 'waarom-infrezen',
        heading: 'Wanneer infrezen de beste keuze is',
        paragraphs: [
          'Infrezen is de logische keuze wanneer de dekvloer goed is en u de vloerhoogte wilt behouden. Denk aan een nieuwbouwwoning waar de trappen, deuren en plinten al op de huidige vloer zijn afgestemd, of een renovatie waar u geen drempels wilt krijgen bij aansluitende ruimtes.',
          'Met een frees met directe stofafzuiging werken wij vrijwel stofvrij. De sleuven krijgen een vaste slakkenhuispatroon-indeling, waardoor de warmteafgifte per vierkante meter exact te berekenen is. Na het frezen volgt een druktest, daarna wordt de vloer netjes gestopt met een speciaal dekmortel.',
        ],
        bullets: [
          'Minimale opbouwhoogte: vaak slechts 12 tot 15 mm',
          'Vrijwel stofvrij werken door directe afzuiging',
          'Snel opleverbaar, doorgaans binnen enkele dagen',
          'Ideaal voor renovatie, uitbouw en één of meerdere kamers',
        ],
      },
      {
        id: 'waarom-dekvloer',
        heading: 'Wanneer een nieuwe dekvloer slimmer is',
        paragraphs: [
          'Is de bestaande vloer beschadigd, te dun of van slechte kwaliteit? Dan is een nieuwe dekvloer vaak voordeliger op termijn. De vloerverwarmingsbuis wordt dan op een isolatielaag of krimpnet gelegd, met een vorstvrije, vlakke dekvloer erover die de warmte gelijkmatig verdeelt.',
          'Een nieuwe dekvloer vraagt meer voorbereiding en droogtijd, maar levert de laagste aanvoertemperatuur op. Dat betekent meer comfort en lagere stookkosten, zeker in combinatie met een warmtepomp. In nieuwbouw is dit de standaardmethode.',
        ],
        bullets: [
          'Maximale zuinigheid dankzij isolatie onder de buis',
          'Perfect vlakke vloer, klaar voor elk type afwerking',
          'Standaard in nieuwbouw en bij complete verbouwingen',
          'Laagste aanvoertemperatuur, dus zuinigst in exploitatie',
        ],
      },
      {
        id: 'advies',
        heading: 'Wat kost het en hoe snel kunt u terecht?',
        paragraphs: [
          'De juiste keuze hangt af van de staat van uw vloer, de opbouwhoogte die u heeft en de aanvoertemperatuur van uw warmtebron. Wij denken graag met u mee, komen vrijblijvend kijken en geven vooraf een heldere maatwerkofferte zonder verrassingen achteraf.',
          'Wilt u weten wat infrezen of een nieuwe dekvloer in uw situatie betekent? Vraag vandaag nog een offerte aan of bel ons — wij plannen snel een plaatsing in Boxtel en omgeving.',
        ],
      },
    ],
    faqs: [
      { question: 'Hoeveel opbouwhoogte kost infrezen?', answer: 'In de meeste gevallen 12 tot 15 mm inclusief stopmortel. Uw deuren en plinten blijven dus gewoon op hun plek.' },
      { question: 'Is frezen stofvrij?', answer: 'Wij frezen met een freesmachine met directe stofafzuiging. In de praktijk blijft het werk zo goed als stofvrij; wij nemen de rest netjes mee.' },
      { question: 'Hoe lang duurt het voordat ik de vloer kan gebruiken?', answer: 'Na het frezen en stopten is de vloer na korte uitharding weer belastbaar. Een nieuwe dekvloer heeft meer droogtijd nodig; wij geven vooraf een duidelijk planning.' },
    ],
  },
  {
    slug: 'kosten-vloerverwarming-per-m2',
    title: 'Wat kost vloerverwarming per m² (en waarom offers verschillen)',
    description: 'Waarom verschilt de prijs van vloerverwarming per vierkante meter zoveel? Alles over aanlegmethode, oppervlakte, isolatie en waarom een doorgerekend legplan geld bespaart.',
    date: '2025-02-04',
    author: 'Dijkhuizen Vloerverwarming',
    keywords: 'kosten vloerverwarming, prijs vloerverwarming per m2, vloerverwarming offerte, legplan kosten',
    readingTime: '4 min leestijd',
    content: [
      {
        id: 'prijsfactoren',
        heading: 'Waarom elke prijs per m² anders is',
        paragraphs: [
          'Vloerverwarming is geen standaardproduct met vaste prijs per vierkante meter. De aanlegmethode maakt het grootste verschil: infrezen in een bestaande dekvloer vraagt andere materialen en uren dan het leggen van buis op krimpnetten in nieuwbouw. Ook de oppervlakte telt mee — in grote ruimtes werken wij efficiënter dan in veel kleine losse kamers.',
          'Verder spelen de kwaliteit van de ondergrond, de gewenste afwerking, het aantal groepen en de staat van de verdeler een rol. Daarom werkt Dijkhuizen Vloerverwarming niet met losse vuistregels, maar met een exact doorgerekend legplan en een heldere maatwerkofferte vooraf.',
        ],
      },
      {
        id: 'legplan',
        heading: 'Het legplan bepaalt de zuinigheid',
        paragraphs: [
          'Een goed legplan is meer dan een tekening met slakkenhuispatronen. Het bepaalt hoeveel buis per vierkante meter komt, welke groepenverdeling nodig is en hoe snel elke ruimte op temperatuur is. Een doorrekend legplan voorkomt koude zones, overdimensionering en onnodig hoge aanvoertemperaturen.',
          'Dat vertaalt zich direct naar de exploitatie: een zuinig ingerichte vloerverwarming warmt met een lagere aanvoertemperatuur en verbruikt dus minder. Het legplan is daarmee de goedkoopste besparing die u bij de aanleg kunt maken.',
        ],
      },
      {
        id: 'besparen',
        heading: 'Slim besparen zonder in te leveren op comfort',
        paragraphs: [
          'Wilt u kosten drukken zonder kwaliteitsverlies? Let dan op deze aandachtspunten: kies niet automatisch voor de goedkoopste offerte, maar vraag wat er precies is doorgerekend. Controleer of de offerte uitgaat van de juiste aanlegmethode voor uw vloer. En vraag na of de hydraulische inregeling is inbegrepen — zonder inregeling blijft zelfs de beste installatie onnodig duur in gebruik.',
        ],
        bullets: [
          'Vraag altijd wat het legplan inhoudt en of het is doorgerekend',
          'Check of hydraulische inregeling en oplevering zijn inbegrepen',
          'Combineer werkzaamheden in dezelfde ruimte: frezen, stoppen en afwerken tegelijk',
          'Twijfel u? Kies eerst één of meerdere kamers en breid later uit',
        ],
      },
      {
        id: 'offerte',
        heading: 'Heldere offerte vooraf, geen verrassingen',
        paragraphs: [
          'U ontvangt van ons altijd vooraf een duidelijke maatwerkofferte met de gekozen aanlegmethode, de doorrekening van uw legplan en een realistische planning. Geen verrassingen achteraf, wel een vloer die gelijkmatig en zuinig warmt.',
          'Wilt u weten wat vloerverwarming in uw woning kost? Vraag vandaag nog een vrijblijvende offerte aan of bel ons voor een kort adviesgesprek.',
        ],
      },
    ],
    faqs: [
      { question: 'Geven jullie vaste prijzen per m²?', answer: 'Nee, wij werken met een heldere maatwerkofferte die is afgestemd op uw vloer, uw aanlegmethode en uw legplan. Zo weten u vooraf exact waar u aan toe bent.' },
      { question: 'Is het legplan inbegrepen bij een aanleg?', answer: 'Ja, bij elke aanleg van vloerverwarming stellen wij een exact doorgerekend legplan op en regelen wij de hydraulische inregeling. Het legplan is de basis van een zuinige installatie.' },
      { question: 'Werken jullie ook in deeltjes of fase-gewijs?', answer: 'Ja, wij leggen graag eerst één of meerdere kamers aan zodat u het resultaat ervaart, en breiden daarna uit naar de rest van de woning.' },
    ],
  },
  {
    slug: 'vloerverwarming-klaar-voor-de-winter',
    title: 'Vloerverwarming klaar voor de winter: 7 checks vóór het koud wordt',
    description: 'Zo heeft u elke winter een warme vloer: 7 praktische checks voor uw vloerverwarming, van druk en verdeler tot inregeling en onderhoud. Zo ontloopt u koude zones.',
    date: '2025-02-25',
    author: 'Dijkhuizen Vloerverwarming',
    keywords: 'vloerverwarming winter, vloerverwarming inregelen, onderhoud vloerverwarming, koude zones vloerverwarming',
    readingTime: '4 min leestijd',
    content: [
      {
        id: 'waarom',
        heading: 'Waarom voorbereiden zoveel verschil maakt',
        paragraphs: [
          'Vloerverwarming is betrouwbaar, maar kleine onvolkomenheden komen pas naar boven als het echt koud wordt: een luchtbel in een groep, een druk die net te laag is of een verdeler die niet goed is ingesteld. Door vóór de winter de belangrijkste punten na te lopen, start uw vloerverwarming het verwarmingsseizoen probleemloos.',
          'Deze checks kosten samen weinig tijd en voorkomen koude zones, langere opwarmtijden en onnodig hogere stookkosten.',
        ],
      },
      {
        id: 'checks',
        heading: 'De 7 checks die u zelf kunt doen',
        paragraphs: [
          'Loop deze punten langs voordat het winter wordt. Twijfelt u over een van de punten of klopt er iets niet? Bel of app ons dan, dan lossen wij het vakkundig voor u op.',
        ],
        bullets: [
          'Controleer de druk op de verdeler of het ketelbord: zit die in het groene vlak?',
          'Ontlucht alle groepen met de ontluchters op de verdeler',
          'Check of alle groepen open staan en de thermostatische knoppen goed zijn ingesteld',
          'Verwijder stof en obstakels van de vloer, vooral bij koudere zones',
          'Laat meubels met rubberen poten of zware belasting zoveel mogelijk vrij',
          'Test de vloer in elke ruimte en wacht 24 uur op een stabiel resultaat',
          'Zet de thermostaat niet uit bij korte afwezigheid: vloerverwarming heeft lange opwarmtijd',
        ],
      },
      {
      id: 'inregelen',
        heading: 'Wanneer professionele inregeling nodig is',
        paragraphs: [
          'Blijft een ruimte koud, warmt de vloer ongelijkmatig of is de rekenstroom hoger dan verwacht? Dan is hydraulische inregeling nodig. Daarbij stelt de specialist de doorstroom per groep exact in, zodat elke ruimte precies de warmte krijgt die het legplan voorschrijft.',
          'Wij regelen de hydraulische inregeling bij elke nieuwe aanleg, en werken dit graag bij als er later iets wijzigt in uw woning of warmtebron.',
        ],
      },
      {
        id: 'afspraak',
        heading: 'Plan uw wintercheck in Boxtel en omgeving',
        paragraphs: [
          'Twijfelt u over de staat van uw vloerverwarming, of wilt u de wintercheck liever aan ons overlaten? Wij plannen snel een afspraak in Boxtel en omgeving, met een heldere offerte vooraf.',
          'Vraag vandaag nog een offerte aan of bel ons — dan gaat uw vloerverwarming voorbereid de winter in.',
        ],
      },
    ],
    faqs: [
      { question: 'Hoe vaak heeft vloerverwarming onderhoud nodig?', answer: 'Vloerverwarming vraagt weinig onderhoud. Een jaarlijkse controle van druk, ontluchting en verdelerinstelling vóór de winter is meestal voldoende.' },
      { question: 'Waarom is mijn vloer koud in één ruimte?', answer: 'Meestal is dat een kwestie van lucht in de groep, een dichte groep of onjuiste doorstroom. Hydraulische inregeling lost dit in de meeste gevallen op.' },
      { question: 'Kan ik de vloerverwarming uitzetten als ik een dag weg ben?', answer: 'Beter niet: vloerverwarming heeft lange opwarmtijd. Zet de temperatuur enkele graden lager in plaats van het systeem uit te schakelen.' },
    ],
  },
];

export const usps = [
  { icon: 'star', title: 'Vakmanschap', subtext: 'Specialisten met jarenlange ervaring in vloerverwarming, van eerste schets tot oplevering.' },
  { icon: 'drill', title: 'Stofvrij frezen', subtext: 'Moderne freesapparatuur met directe afzuiging: stofvrij werken in uw woning.' },
  { icon: 'clipboard', title: 'Heldere offerte vooraf', subtext: 'Vooraf een duidelijke maatwerkofferte. Geen verrassingen achteraf.' },
];
