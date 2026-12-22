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

export const usps = [
  { icon: 'star', title: 'Vakmanschap', subtext: 'Specialisten met jarenlange ervaring in vloerverwarming, van eerste schets tot oplevering.' },
  { icon: 'drill', title: 'Stofvrij frezen', subtext: 'Moderne freesapparatuur met directe afzuiging: stofvrij werken in uw woning.' },
  { icon: 'clipboard', title: 'Heldere offerte vooraf', subtext: 'Vooraf een duidelijke maatwerkofferte. Geen verrassingen achteraf.' },
];
