/**
 * All site content lives in this file.
 *
 * Anything wrapped in todo('...') is a placeholder that Aditya Group still has
 * to supply. Placeholders are underlined on the site while
 * `showPlaceholderMarks` is true, so they are easy to spot. Replace the text,
 * remove the todo( ) wrapper, and the mark disappears.
 *
 * `npm run build` refuses to finish while the marks are switched off and
 * something on a page is still not ready, so a made-up number, a stock
 * photograph standing in for a real building, or unapproved wording cannot go
 * live by accident.
 */

const placeholders = new Set<string>();
export const todo = (value: string): string => {
  placeholders.add(value);
  return value;
};
export const isPlaceholder = (value: string): boolean => placeholders.has(value);

export const site = {
  name: 'Aditya Group',
  /** Turn this off at launch, once every placeholder has been replaced. */
  showPlaceholderMarks: true,

  description:
    'Aditya Group is a Mumbai real-estate developer whose partners have built homes across Thane, Kalyan and Mumbai. Coming soon: Anant Shraddha, Bhandup.',

  contact: {
    phoneDisplay: '+91 98208 06099',
    /** Digits only, with country code, no plus sign. Used for call and WhatsApp links. */
    phoneDigits: '919820806099',
    whatsappDigits: '919820806099',
    whatsappMessage: 'Hello Aditya Group, I would like to know more about Anant Shraddha, Bhandup.',
    email: 'adityagroup1919@gmail.com',
    /** The project's own address (user, 6 December 2026). The non-breaking
     *  spaces keep "B. V." and the PIN code from splitting across lines. */
    officeAddress: ['Plot No. 8, Friends Colony', 'B. V. Juvekar Marg, Bhandup (East)', 'Mumbai 400 042'],
    hours: todo('Monday to Saturday, 10 am to 7 pm'),
  },

  /**
   * Enquiry form delivery. The site is hosted on Netlify, and Netlify Forms
   * collects the enquiries: there is no key to paste here. This is the name
   * the form appears under in the Netlify dashboard. Form detection and the
   * email notification are switched on in that dashboard (see the README).
   */
  form: {
    name: 'enquiry',
  },

  /**
   * The section about Bhandup the suburb: its station, roads, hills and lakes.
   * It describes the suburb, not the project, but shown beside a project that
   * is not yet registered it can read as advertising. It is switched on so you
   * can see it. Ask your lawyer whether it may stay before registration:
   *   - if yes, set `localityApprovedByLawyer` to true;
   *   - if no, set `showLocalityBeforeRegistration` to false.
   * The launch build stops until one of the two has been done. After
   * registration the section is always part of the project page.
   */
  showLocalityBeforeRegistration: true,
  localityApprovedByLawyer: false,

  /**
   * Stock photographs stand in wherever Aditya Group has not supplied its own
   * picture (see ASSETS.md). They are free to use, and none of them shows
   * Anant Shraddha. Set this to true once you have looked at each one and are
   * content for those that remain to go live. Past-project pictures are a
   * separate matter: those must always be the real buildings.
   */
  stockPhotosApproved: false,

  nav: [
    { label: 'Anant Shraddha', href: '/anant-shraddha/' },
    { label: 'About', href: '/#about' },
    { label: 'Past Work', href: '/past-work/' },
    { label: 'Contact', href: '/contact/' },
  ],
};

/**
 * THE BRAND COPY. Written for the redesign of December 2026. It speaks in the
 * partners' voice and makes promises in their name, so `npm run build` will not
 * finish with the placeholder marks switched off until `approvedByPartners` is
 * set to true. Change any line freely; nothing else depends on the wording.
 */
export const brand = {
  approvedByPartners: false,

  devanagari: 'अनंत श्रद्धा',
  words: [
    { devanagari: 'अनंत', latin: 'Anant', meaning: 'without end' },
    { devanagari: 'श्रद्धा', latin: 'Shraddha', meaning: 'faith' },
  ],

  hero: {
    tagline: 'Faith finds its address in Bhandup.',
    lede: 'From Aditya Group, whose partners have built homes across Thane, Kalyan and Mumbai. Coming soon.',
    action: 'Register your interest',
    call: 'Call us',
    /** The second and third facts on the strip under the hero. */
    developer: 'Led by experienced partners',
    registration: 'Registration to follow',
  },

  /** The enquiry form, wherever it appears. */
  form: {
    heading: 'Register your interest',
    intro: 'Be among the first to hear when details are released.',
    submit: 'Request a call back',
    sending: 'Sending your request',
    note: 'This is not a booking. No payments are being accepted.',
    thanks: 'We have your number, and a member of our team will call you about Anant Shraddha.',
  },

  name: {
    heading: 'A name that is also a promise.',
    paragraphs: [
      'In Marathi, as in Sanskrit, anant is that which has no end, and shraddha is faith: the kind you place in something before you can see it finished.',
      'Every family that buys a home does exactly that. We chose the name so that we would never forget what we are being trusted with. Anant Shraddha carries the Aditya Group name, and it will be held to the meaning of both words.',
    ],
  },

  /* Decided on 4 December 2026: the copy does not present Aditya Group as a
     new company. It leads with the partners' experience instead. It still
     never says that Aditya Group itself built the earlier projects: those were
     delivered by the partners through their earlier firms. */
  about: {
    heading: 'Years of building homes, under one name.',
    paragraphs: [
      'Aditya Group is led by partners who have spent their working lives building homes in Thane, Kalyan and Mumbai, and handing them over to the families who trusted them.',
      'Aditya Group is where that experience comes together. Anant Shraddha, in Bhandup, carries it forward.',
    ],
    sun: {
      devanagari: 'आदित्य',
      text: 'Aditya is the Sanskrit name for the sun: constant, on time, and the same for everyone. It is a name we mean to live up to.',
    },
  },

  /* Revised on 7 December 2026, twice. Registration and plain-language
     paperwork are what any buyer expects, so they sit in the "As standard"
     strip. The six commitments are about how the homes are built, handed over
     and stood behind. `line` is the one sentence set over the photograph. The
     non-breaking space keeps "No corners cut." on one line. */
  promises: {
    heading: 'What our name commits us to.',
    lede: 'Six commitments, made in the partners’ own names. Hold us to every one.',
    line: 'A home is judged in its tenth monsoon, not on the day of handover.',
    items: [
      {
        title: 'No corners cut. Anywhere.',
        text: 'What we specify is what goes in. The same care goes into the parts you will never see: the structure, the waterproofing, the wiring behind the walls.',
      },
      {
        title: 'Built by people who have done it before.',
        text: 'Our partners have spent their working lives building homes across Thane, Kalyan and Mumbai. Every call on site is made by someone who has made it before.',
      },
      {
        title: 'Your keys on the date we give.',
        text: 'We name a possession date only when we know we can keep it. Then every month of the work is planned around that date.',
      },
      {
        title: 'What you sign for is what we build.',
        text: 'The plan in your agreement is the plan on site. No changes behind your back, and no surprises at the door.',
      },
      {
        title: 'A partner picks up.',
        text: 'From the first call to the handover, you can reach the people whose names stand behind the company.',
      },
      {
        title: 'We come back and put it right.',
        text: 'Handing over the keys is not where our part ends. If something we built needs attention, the people who built it return and see to it.',
      },
    ],
    standard: {
      label: 'As standard',
      items: ['MahaRERA registration before any booking', 'Clear title and 100% paperwork', 'Agreements explained in plain language'],
    },
  },

  past: {
    heading: 'The work that stands behind the name.',
    lede: 'Homes delivered by our partners across Thane, Kalyan and Mumbai, through their earlier firms. This is the experience Aditya Group is built on.',
    firmsHeading: 'The firms behind the work.',
    firmsLede: 'The names these homes were delivered under, and the experience Aditya Group draws on.',
  },

  questions: {
    heading: 'Before you ask.',
    items: [
      {
        q: 'When will Anant Shraddha be launched?',
        a: 'As soon as the project is registered with MahaRERA. Register your interest and you will hear from us first.',
      },
      {
        q: 'Can I book a home now?',
        a: 'Not yet. We accept bookings only after registration, and no payment of any kind is being taken today.',
      },
      {
        q: 'What happens after I register my interest?',
        a: 'A member of our team calls you once, to introduce Aditya Group and to note what you are looking for. After that, you hear from us when there is real news.',
      },
      {
        q: 'Why are there no plans or prices on this website?',
        a: 'They are published only together with the MahaRERA registration number. That is the law, and it is also our own rule. They will appear here on the day we have it.',
      },
      {
        q: 'Who is behind Aditya Group?',
        a: 'Partners who have built homes across Thane, Kalyan and Mumbai through their earlier firms. Their past work is shown on this website.',
      },
    ],
  },

  enquire: {
    heading: 'Leave your number. Hear it from us first.',
    lede: 'Register your interest in Anant Shraddha and a member of our team will call you. When the project is registered and its details are ready, you will be among the first to know.',
    steps: ['You register your interest.', 'We call to introduce ourselves.', 'You hear first when details are released.'],
  },

  contact: {
    heading: 'We would be glad to hear from you.',
    lede: 'Call, message, or leave your number and we will call you back.',
  },

  footer: 'A Mumbai developer, built on its partners’ record of homes across Thane, Kalyan and Mumbai.',
};

/** The partners' combined record. Shown on the home page and on Past Work. */
export const trackRecord = [
  { value: todo('00+'), label: 'years of combined experience' },
  { value: todo('00'), label: 'projects delivered' },
  { value: todo('0.0 mn'), label: 'sq ft built' },
  { value: '3', label: 'cities: Thane, Kalyan, Mumbai' },
];

/**
 * The partners' earlier firms: the names the past projects were delivered
 * under. Decided on 4 December 2026: the Past Work page names these firms and
 * does not name the partners themselves. Add or remove rows as needed.
 */
export const firms = [
  {
    name: todo('Firm name one'),
    where: todo('Thane'),
    summary: todo('Building homes since 19XX. Projects: project names.'),
  },
  {
    name: todo('Firm name two'),
    where: todo('Kalyan'),
    summary: todo('Building homes since 19XX. Projects: project names.'),
  },
  {
    name: todo('Firm name three'),
    where: todo('Mumbai'),
    summary: todo('Building homes since 19XX. Projects: project names.'),
  },
];

export type City = 'Thane' | 'Kalyan' | 'Mumbai';

/**
 * Projects the partners delivered through their earlier firms.
 * Add a photo by saving it as src/assets/media/<image>.jpg (see ASSETS.md).
 * Until then a stock photograph stands in, and the launch build will not finish.
 */
export const pastProjects: {
  name: string;
  city: City;
  locality: string;
  year: string;
  detail: string;
  image: string;
}[] = [
  { name: todo('Project name 1'), city: 'Thane', locality: todo('Locality'), year: todo('20XX'), detail: todo('Residential, 00 homes'), image: 'past-01' },
  { name: todo('Project name 2'), city: 'Thane', locality: todo('Locality'), year: todo('20XX'), detail: todo('Residential, 00 homes'), image: 'past-02' },
  { name: todo('Project name 3'), city: 'Kalyan', locality: todo('Locality'), year: todo('20XX'), detail: todo('Residential, 00 homes'), image: 'past-03' },
  { name: todo('Project name 4'), city: 'Kalyan', locality: todo('Locality'), year: todo('20XX'), detail: todo('Residential, 00 homes'), image: 'past-04' },
  { name: todo('Project name 5'), city: 'Mumbai', locality: todo('Locality'), year: todo('20XX'), detail: todo('Residential, 00 homes'), image: 'past-05' },
  { name: todo('Project name 6'), city: 'Mumbai', locality: todo('Locality'), year: todo('20XX'), detail: todo('Residential, 00 homes'), image: 'past-06' },
];

export const project = {
  name: 'Anant Shraddha',
  locality: 'Bhandup',
  city: 'Mumbai',
  status: 'Coming soon',
  href: '/anant-shraddha/',

  /**
   * THE SWITCH. While `number` is empty the site shows only the name, the
   * locality and "coming soon". Enter the MahaRERA registration number (and
   * save the QR code as src/assets/media/rera-qr.png) to switch on the full
   * project page with everything below.
   */
  rera: {
    number: '',
    website: 'https://maharera.maharashtra.gov.in',
  },

  /** The Anant Shraddha page before registration. */
  teaserTagline: 'Coming soon to Bhandup, Mumbai.',
  teaser: 'Anant Shraddha is a project from Aditya Group, proposed for Bhandup, Mumbai.',
  teaserNote: 'Project details will be published here once Anant Shraddha is registered with MahaRERA.',
  today: {
    heading: 'What we can share today, and what follows.',
    intro: 'Anant Shraddha is a proposed project. Until it is registered with MahaRERA, this is everything we are permitted, and willing, to say.',
    known: [
      { label: 'Name', value: 'Anant Shraddha' },
      { label: 'Location', value: 'Bhandup, Mumbai' },
      { label: 'Developer', value: 'Aditya Group' },
      { label: 'MahaRERA', value: 'Registration to follow' },
    ],
    laterHeading: 'Published here on the day of registration',
    later: [
      'The MahaRERA registration number and QR code',
      'Floor plans and carpet areas',
      'Specifications and amenities',
      'Prices and payment terms',
      'The date of possession',
    ],
  },

  /* ---- Everything from here down is shown only after registration. ---- */
  headline: todo('One line that says what living here is like.'),
  facts: [
    { label: 'Location', value: 'Bhandup (East), Mumbai 400 042' },
    { label: 'Configuration', value: todo('0 and 0 BHK') },
    { label: 'Built form', value: todo('Ground + 00 storeys') },
    { label: 'Possession', value: todo('Month 20XX') },
  ],
  overview: [
    todo('Two or three sentences about the project: what stood here, what is being built, and who it is for.'),
    todo('One short paragraph about the design: light, ventilation, layout and the thinking behind it.'),
  ],
  residences: [
    { type: todo('0 BHK'), carpet: todo('000 to 000 sq ft'), note: todo('Short note') },
    { type: todo('0 BHK'), carpet: todo('000 to 000 sq ft'), note: todo('Short note') },
  ],
  amenities: [
    todo('Amenity one'),
    todo('Amenity two'),
    todo('Amenity three'),
    todo('Amenity four'),
    todo('Amenity five'),
    todo('Amenity six'),
  ],
  gallery: [
    { image: 'anant-shraddha-gallery-01', caption: todo('Caption one') },
    { image: 'anant-shraddha-gallery-02', caption: todo('Caption two') },
    { image: 'anant-shraddha-gallery-03', caption: todo('Caption three') },
  ],
  /** Measure these from the actual site before publishing. */
  minutes: [
    { place: 'Bhandup station', time: todo('00 min') },
    { place: 'Nahur station', time: todo('00 min') },
    { place: 'LBS Marg', time: todo('00 min') },
    { place: 'Eastern Express Highway', time: todo('00 min') },
    { place: 'Powai', time: todo('00 min') },
    { place: 'Vikhroli', time: todo('00 min') },
    { place: 'Thane', time: todo('00 min') },
    { place: 'Airoli', time: todo('00 min') },
    { place: 'Fortis Hospital, Mulund', time: todo('00 min') },
  ],
};

export const reraRegistered = project.rera.number.trim().length > 0;

/** Whether the Bhandup section is on the pages a visitor sees today. */
export const showLocality = reraRegistered || site.showLocalityBeforeRegistration;

type LocalityIcon = 'train' | 'road' | 'metro' | 'pin';
interface LocalityItem {
  title: string;
  text?: string;
  /** A short status tag, for works still being built. */
  status?: string;
  /** Distance by road from Bhandup station, e.g. '6 km'. */
  km?: string;
}
interface LocalityGroup {
  label: string;
  icon: LocalityIcon;
  items: LocalityItem[];
}

/**
 * Facts about the suburb itself, checked in December 2026. Not claims about the project.
 * Every distance is by road from Bhandup station, never from the plot.
 * Refresh the status tags as the works progress, and the month in the caption with them.
 */
export const bhandup: { eyebrow: string; heading: string; intro: string; groups: LocalityGroup[]; caption: string } = {
  eyebrow: 'Bhandup, Mumbai',
  heading: 'A forest at its back. The city at its door.',
  intro:
    'Bhandup sits between the hills of Sanjay Gandhi National Park and Thane Creek, on the Central line and between Mumbai’s two eastern arteries. The metro and the roads of the next decade are already being built through it.',
  groups: [
    {
      label: 'By rail',
      icon: 'train',
      items: [
        { title: 'Bhandup station', text: 'Central line, between Kanjurmarg and Nahur.' },
        { title: 'Nahur station', text: 'The next stop north, towards Mulund and Thane.' },
        { title: 'Ghatkopar', text: 'Three stops south. Metro Line 1 to Andheri.' },
      ],
    },
    {
      label: 'By road',
      icon: 'road',
      items: [
        { title: 'LBS Marg', text: 'Kurla to Thane, through the west of the suburb.' },
        { title: 'Eastern Express Highway', text: 'Sion to Thane, along its eastern edge.' },
        { title: 'Mulund–Airoli bridge', text: 'Across the creek to Navi Mumbai.' },
      ],
    },
    {
      label: 'Being built',
      icon: 'metro',
      items: [
        { title: 'Metro Line 4', text: 'Wadala to Thane, along LBS Marg.', status: 'Thane first · Bhandup to follow' },
        {
          title: 'Goregaon–Mulund Link Road',
          text: 'Twin tunnels under the national park to the western suburbs.',
          status: 'Tunnelling · target 2028–29',
        },
        { title: 'Eastern Freeway extension', text: 'Elevated, Ghatkopar to Thane.', status: 'Under construction' },
      ],
    },
    {
      /* Measured on 5 December 2026 with OpenStreetMap routing, by road from
         Bhandup station, rounded to the nearest kilometre. Mulund is left out:
         the routing gave 7 km for a 3.6 km straight-line gap, which could not
         be trusted. Add it back once checked on Google Maps. */
      label: 'Within reach',
      icon: 'pin',
      items: [
        { title: 'Powai', km: '5 km' },
        { title: 'Vikhroli', km: '6 km' },
        { title: 'Thane', km: '8 km' },
        { title: 'Airoli', km: '12 km' },
        { title: 'Mumbai airport (T2)', km: '13 km' },
        { title: 'BKC', km: '17 km' },
      ],
    },
  ],
  caption:
    'Distances are approximate, by road from Bhandup station. Status of public works as reported in December 2026. Photographs are representative. Facts about the suburb come from public sources and are not a description of the project.',
};

export const legal = {
  preRegistration:
    'Anant Shraddha is a proposed project and is not yet registered with MahaRERA. Nothing on this website is an advertisement, an offer for sale or an invitation to purchase any unit. Project details will be published only after registration.',
  consent:
    'I authorise Aditya Group and its representatives to contact me by call, SMS, email or WhatsApp about its projects. This consent overrides any DNC or NDNC registration.',
  imagery: 'Images on this website are for representation only.',
};

const strings = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

const slotNames = (paths: Record<string, unknown>): string[] =>
  Object.keys(paths).map((path) => path.replace(/^.*\/([^/]+)\.[^.]+$/, '$1'));

/** Photographs Aditya Group has supplied itself (see ASSETS.md). */
const suppliedMedia = slotNames(import.meta.glob('/src/assets/media/*.{jpg,jpeg,png,webp,avif}'));
/** Stock photographs still standing in, other than those for past projects. */
const stockInUse = slotNames(import.meta.glob('/src/assets/stock/*.{jpg,jpeg,png,webp,avif}')).filter(
  (slot) => !suppliedMedia.includes(slot) && !slot.startsWith('past-'),
);

/**
 * Everything that would mislead a visitor if the site went live today: the
 * placeholders that are on a page right now, stock photographs standing in for
 * real buildings, and wording nobody has signed off. Project details count
 * only once the full project page is on. The enquiry form is not checked
 * here: Netlify collects it, and its settings live in the Netlify dashboard.
 */
export function launchBlockers(): string[] {
  const onPages: unknown[] = [site.contact, trackRecord, firms, pastProjects];
  if (reraRegistered) {
    const { headline, facts, overview, residences, amenities, gallery, minutes } = project;
    onPages.push([headline, facts, overview, residences, amenities, gallery, minutes]);
  }
  const blockers = [...new Set(onPages.flatMap(strings).filter(isPlaceholder))].map(
    (value) => `placeholder still in use: "${value}"`,
  );
  for (const item of pastProjects) {
    if (!suppliedMedia.includes(item.image)) {
      blockers.push(`past project photo missing: save the real photograph as src/assets/media/${item.image}.jpg (a stock photo is standing in)`);
    }
  }
  if (stockInUse.length > 0 && !site.stockPhotosApproved) {
    blockers.push(
      `stock photographs are still standing in for: ${stockInUse.join(', ')}. Replace them, or set stockPhotosApproved to true to keep them`,
    );
  }
  if (!brand.approvedByPartners) {
    blockers.push('brand.approvedByPartners is false: the partners have not confirmed the brand copy and the six commitments');
  }
  if (!reraRegistered && site.showLocalityBeforeRegistration && !site.localityApprovedByLawyer) {
    blockers.push(
      'the Bhandup section is showing before registration: set localityApprovedByLawyer to true once your lawyer agrees, or set showLocalityBeforeRegistration to false',
    );
  }
  return blockers;
}

/** Stops `npm run build` when the marks are off but something is not ready. */
export function assertReadyToLaunch(): void {
  if (site.showPlaceholderMarks || !import.meta.env.PROD) return;
  const blockers = launchBlockers();
  if (blockers.length === 0) return;
  throw new Error(
    [
      `showPlaceholderMarks is off, but ${blockers.length} thing(s) in src/data/site.ts are not ready to go live:`,
      ...blockers.map((line) => `  - ${line}`),
      'Fix them, or turn showPlaceholderMarks back on.',
    ].join('\n'),
  );
}
