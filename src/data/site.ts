/**
 * All site content lives in this file.
 *
 * Anything wrapped in todo('...') is a placeholder that Aditya Group still has
 * to supply. Placeholders are underlined on the site while
 * `showPlaceholderMarks` is true, so they are easy to spot. Replace the text,
 * remove the todo( ) wrapper, and the mark disappears.
 *
 * `npm run build` refuses to finish while the marks are switched off and a
 * placeholder is still on a page, so a made-up number cannot go live by accident.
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
    'Aditya Group is a Mumbai real-estate developer. Its partners have built homes across Thane, Kalyan and Mumbai. Coming soon: Anant Shradda, Bhandup.',

  contact: {
    phoneDisplay: todo('+91 00000 00000'),
    /** Digits only, with country code, no plus sign. Used for call and WhatsApp links. */
    phoneDigits: todo('910000000000'),
    whatsappDigits: todo('910000000000'),
    whatsappMessage: 'Hello Aditya Group, I would like to know more about Anant Shradda, Bhandup.',
    email: todo('email@example.com'),
    officeAddress: [todo('Office address, line one'), todo('Area, City, PIN code')],
    hours: todo('Monday to Saturday, 10 am to 7 pm'),
  },

  /**
   * Enquiry form delivery. The default works with Web3Forms: create a free
   * access key at web3forms.com using the email address that should receive
   * enquiries, and paste it below. Any service that accepts a JSON POST works.
   */
  form: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '',
  },

  nav: [
    { label: 'Anant Shradda', href: '/anant-shradda/' },
    { label: 'About', href: '/#about' },
    { label: 'Past Work', href: '/past-work/' },
    { label: 'Contact', href: '/contact/' },
  ],
};

/** The partners' combined record. Shown in the hero strip and on Past Work. */
export const trackRecord = [
  { value: todo('00+'), label: 'years of combined experience' },
  { value: todo('00'), label: 'projects delivered' },
  { value: todo('0.0 mn'), label: 'sq ft built' },
  { value: '3', label: 'cities: Thane, Kalyan, Mumbai' },
];

export const about = {
  heading: 'A new name. Experienced hands.',
  paragraphs: [
    'Aditya Group is a new company. The people behind it are not new to this work.',
    'Our partners have spent years building homes across Thane, Kalyan and Mumbai. Aditya Group brings that experience together under one name, beginning with Anant Shradda in Bhandup.',
  ],
  /**
   * Draft commitments. These are promises made in the partners' name, so they
   * stay marked as placeholders until the partners confirm or rewrite them.
   */
  commitments: [
    {
      title: todo('Registered before we sell'),
      text: todo('We take bookings only after a project is registered with MahaRERA, and we publish the registration number on this website.'),
    },
    {
      title: todo('Paperwork in plain words'),
      text: todo('Approvals and agreements are explained clearly, before you sign anything.'),
    },
    {
      title: todo('People you can reach'),
      text: todo('When you call, you speak to our own team, and the partners stay answerable for every home.'),
    },
  ],
};

export const partners = [
  {
    name: todo('Partner name one'),
    role: todo('Partner'),
    summary: todo('00 years in real estate. Earlier work: project names, Thane.'),
  },
  {
    name: todo('Partner name two'),
    role: todo('Partner'),
    summary: todo('00 years in real estate. Earlier work: project names, Kalyan.'),
  },
  {
    name: todo('Partner name three'),
    role: todo('Partner'),
    summary: todo('00 years in real estate. Earlier work: project names, Mumbai.'),
  },
];

export type City = 'Thane' | 'Kalyan' | 'Mumbai';

/**
 * Projects the partners delivered through their earlier firms.
 * Add a photo by saving it as src/assets/media/<image>.jpg (see ASSETS.md).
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
  name: 'Anant Shradda',
  locality: 'Bhandup',
  city: 'Mumbai',
  status: 'Coming soon',
  href: '/anant-shradda/',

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

  teaser:
    'Anant Shradda is the first project from Aditya Group: a residential redevelopment in Bhandup, Mumbai.',
  teaserNote:
    'Project details will be published here once Anant Shradda is registered with MahaRERA.',

  /* ---- Everything from here down is shown only after registration. ---- */
  headline: todo('One line that says what living here is like.'),
  facts: [
    { label: 'Location', value: todo('Bhandup (West), Mumbai 400078') },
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
    { image: 'anant-shradda-gallery-01', caption: todo('Caption one') },
    { image: 'anant-shradda-gallery-02', caption: todo('Caption two') },
    { image: 'anant-shradda-gallery-03', caption: todo('Caption three') },
  ],
  /** Measure these from the actual site before publishing. */
  minutes: [
    { place: 'Bhandup station', time: todo('00 min') },
    { place: 'LBS Marg', time: todo('00 min') },
    { place: 'Eastern Express Highway', time: todo('00 min') },
    { place: 'Powai', time: todo('00 min') },
    { place: 'Mulund', time: todo('00 min') },
    { place: 'Thane', time: todo('00 min') },
  ],
};

export const reraRegistered = project.rera.number.trim().length > 0;

const strings = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

/**
 * Everything that would mislead a visitor if the site went live today: the
 * placeholders that are on a page right now, and an enquiry form with nowhere
 * to send to. Project details count only once the full project page is on.
 */
export function launchBlockers(): string[] {
  const onPages: unknown[] = [site.contact, trackRecord, about, partners, pastProjects];
  if (reraRegistered) {
    const { headline, facts, overview, residences, amenities, gallery, minutes } = project;
    onPages.push([headline, facts, overview, residences, amenities, gallery, minutes]);
  }
  const blockers = [...new Set(onPages.flatMap(strings).filter(isPlaceholder))].map(
    (value) => `placeholder still in use: "${value}"`,
  );
  if (!site.form.accessKey.trim()) {
    blockers.push('form.accessKey is empty, so the enquiry form has nowhere to send to');
  }
  return blockers;
}

/** Stops `npm run build` when the marks are off but placeholders remain. */
export function assertReadyToLaunch(): void {
  if (site.showPlaceholderMarks || !import.meta.env.PROD) return;
  const blockers = launchBlockers();
  if (blockers.length === 0) return;
  throw new Error(
    [
      `showPlaceholderMarks is off, but ${blockers.length} thing(s) in src/data/site.ts are not ready to go live:`,
      ...blockers.map((line) => `  - ${line}`),
      'Replace them, or turn showPlaceholderMarks back on.',
    ].join('\n'),
  );
}

/** Facts about the suburb itself, checked in December 2026. Not claims about the project. */
export const bhandup = {
  heading: 'Bhandup, on the Central line.',
  intro:
    'One of Mumbai’s older suburbs, between the hills of Sanjay Gandhi National Park and Thane Creek. The factories along LBS Marg have been giving way to homes.',
  facts: [
    { icon: 'train', title: 'Bhandup station', text: 'On the Central line, between Kanjur Marg and Nahur.' },
    { icon: 'road', title: 'Two arterial roads', text: 'LBS Marg on the west side and the Eastern Express Highway on the east.' },
    { icon: 'pin', title: 'Powai and Mulund', text: 'Each about five to six kilometres away.' },
    { icon: 'metro', title: 'Being built', text: 'Metro Line 4 along LBS Marg and the Goregaon-Mulund Link Road are under construction.' },
  ],
};

export const legal = {
  preRegistration:
    'Anant Shradda is a proposed project and is not yet registered with MahaRERA. Nothing on this website is an advertisement, an offer for sale or an invitation to purchase any unit. Project details will be published only after registration.',
  consent:
    'I authorise Aditya Group and its representatives to contact me by call, SMS, email or WhatsApp about its projects. This consent overrides any DNC or NDNC registration.',
  imagery:
    'Images and illustrations on this website are for representation only.',
};
