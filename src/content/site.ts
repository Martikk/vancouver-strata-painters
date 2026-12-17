/**
 * All site copy and facts live here so pages are composed from data.
 *
 * `placeholder: true` marks something the previous site did not state.
 * It renders with a visible "Placeholder" tag and is left out of
 * structured data until it is filled in.
 */

export const site = {
  name: "Harbourline Painting",
  division: "Suite & common-area painting",
  // PLACEHOLDER: confirm the production domain (derived from the email address).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.harbourlinepainting.ca",
  phoneDisplay: "(604) 555-0142",
  phoneHref: "tel:+16045550142",
  email: "quotes@harbourlinepainting.ca",
  region: "Metro Vancouver",
  description:
    "A two-painter crew for strata councils and property managers across Metro Vancouver. Suite repaints, turnovers between tenants, and common-area painting, scheduled around your residents. WorkSafeBC insured.",
} as const;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Why us", href: "/#why-us" },
  { label: "Process", href: "/#process" },
  { label: "Projects", href: "/#projects" },
  { label: "FAQ", href: "/#faq" },
  { label: "Service area", href: "/#service-area" },
] as const;

export const hero = {
  eyebrow: "Suite & common-area painting in Metro Vancouver",
  title: "Two painters for the suites and common areas in your building",
  body: "We're a two-person crew. We repaint single suites, turn units over between tenants, and paint the parts of a building that need it — a hallway, a lobby, a stairwell — for strata councils and property managers across Metro Vancouver.",
};

export type Stat = {
  /** Number the count-up animates to. */
  to: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

/** Every figure here comes from copy already on the site. */
export const proof: Stat[] = [
  { to: 1, suffix: " business day", label: "to follow up on a quote request" },
  { prefix: "24–", to: 48, suffix: " hr", label: "standard suite turnover" },
  { to: 12, label: "Metro Vancouver municipalities served" },
];

export const services = [
  {
    icon: "door",
    concern: "Between tenants",
    title: "Suite turnover painting",
    description:
      "Move-out to move-in repaints scheduled around your leasing calendar, so vacant units spend less time off the market.",
  },
  {
    icon: "building",
    concern: "One suite at a time",
    title: "Single-suite repaints",
    description:
      "One apartment painted start to finish, vacant or lived-in, booked as its own job rather than as part of a building-wide project.",
  },
  {
    icon: "layers",
    concern: "Parts of the building",
    title: "Common-area painting",
    description:
      "A hallway, a lobby, a stairwell, or an amenity room — one area at a time, painted after hours or in phases to avoid disrupting residents.",
  },
  {
    icon: "palette",
    concern: "Bylaw consistency",
    title: "Colour consulting & bylaw matching",
    description:
      "We keep every unit and common area we paint consistent with your strata's approved palette and finish specifications.",
  },
] as const;

export const reasons = [
  {
    icon: "calendar",
    title: "Flexible scheduling",
    description: "Evening, weekend, and phased scheduling built around tenant move dates.",
  },
  {
    icon: "wind",
    title: "Low-VOC, odour-conscious paint",
    description: "Products chosen so occupied floors and adjacent suites aren't disrupted.",
  },
  {
    icon: "user",
    title: "The same two painters",
    description:
      "You deal with the people doing the work — the same two painters on every job, not a new crew every time.",
  },
  {
    icon: "percent",
    title: "Per-suite pricing",
    description: "Transparent per-suite rates for buildings with regular turnovers.",
  },
  {
    icon: "timer",
    title: "Fast turnaround",
    description: "Standard suite turnovers completed in 24–48 hours to minimize vacancy days.",
  },
] as const;

export type TrustItem = { label: string; detail: string; placeholder?: boolean };

/** What a council checks before it votes. */
export const trust: TrustItem[] = [
  {
    label: "WorkSafeBC insured & licensed",
    detail: "Full liability coverage with certificates provided directly to your office.",
  },
  {
    label: "Liability coverage amount",
    detail: "Add the policy limit and insurer (for example: $5M commercial general liability).",
    placeholder: true,
  },
  {
    label: "WorkSafeBC clearance letter",
    detail: "Add the account number or confirm a current clearance letter is supplied with each quote.",
    placeholder: true,
  },
  {
    label: "Workmanship warranty",
    detail: "Add the warranty length and what it covers.",
    placeholder: true,
  },
  {
    label: "References",
    detail: "Add strata or property-manager references a council can call, with their permission.",
    placeholder: true,
  },
];

export const processSteps = [
  {
    title: "Request a quote",
    description: "Tell us the building, the suite or area, and how often units turn over.",
  },
  {
    title: "Site walkthrough",
    description: "We assess scope, access, and any strata-specific requirements.",
  },
  {
    title: "Council-ready quote",
    description:
      "A scoped quote you can table at your next council meeting — usually within one business day.",
  },
  {
    title: "Scheduled painting",
    description: "Work completed on your timeline — often within the same week.",
  },
  {
    title: "Final walkthrough & sign-off",
    description: "Final walkthrough with you before the next tenant arrives.",
  },
] as const;

export type Project = {
  slug: string;
  buildingType: string;
  location: string;
  scope: string;
  placeholder: boolean;
  /** Image names from images-src/ (see scripts/images.mjs). */
  before: string;
  after: string;
};

/** PLACEHOLDER: the previous site had no project case studies. */
export const projects: Project[] = [
  {
    slug: "project-1",
    buildingType: "Job (e.g. two-bedroom suite in a concrete high-rise)",
    location: "Municipality",
    scope: "Scope (e.g. full suite repaint between tenants)",
    placeholder: true,
    before: "project-1-before",
    after: "project-1-after",
  },
  {
    slug: "project-2",
    buildingType: "Job (e.g. third-floor hallway in a wood-frame strata)",
    location: "Municipality",
    scope: "Scope (e.g. hallway and stairwell, painted after hours)",
    placeholder: true,
    before: "project-2-before",
    after: "project-2-after",
  },
];

export type Faq = { q: string; a: string; placeholder?: boolean };

/** Answers reuse statements already made on the site. */
export const faqs: Faq[] = [
  {
    q: "Do you repaint whole buildings?",
    a: "No. We're a two-person crew, so we take on single suites and individual parts of a building — a hallway, a lobby, a stairwell, an amenity room. A full-building repaint needs a larger contractor.",
  },
  {
    q: "Can you work around residents in an occupied building?",
    a: "Yes. We offer evening, weekend, and phased scheduling. Hallways, lobbies, stairwells, and amenity rooms are painted after hours or in phases to avoid disrupting residents.",
  },
  {
    q: "Will paint odour be a problem on occupied floors?",
    a: "We use low-VOC, odour-conscious products chosen so occupied floors and adjacent suites aren't disrupted.",
  },
  {
    q: "Are you insured, and can council get the paperwork?",
    a: "We are WorkSafeBC insured and licensed, with full liability coverage. Certificates are provided directly to your office.",
  },
  {
    q: "How quickly can we get a quote for our next council meeting?",
    a: "We follow up on quote requests within one business day, and can typically schedule a walkthrough within the week.",
  },
  {
    q: "How is work priced for buildings with regular turnovers?",
    a: "We use transparent per-suite rates for buildings with regular turnovers.",
  },
  {
    q: "Will the colours match our strata's approved palette?",
    a: "Yes. We keep every unit and common area consistent with your strata's approved palette and finish specifications.",
  },
  {
    q: "Who will council or our property manager deal with?",
    a: "The two painters doing the work. It's the same two people on every job, not a new crew every time.",
  },
  {
    q: "What warranty do you provide?",
    a: "Add warranty terms here.",
    placeholder: true,
  },
];

export const cities = [
  "Vancouver",
  "Burnaby",
  "Richmond",
  "Surrey",
  "Coquitlam",
  "North Vancouver",
  "New Westminster",
  "Port Moody",
  "Port Coquitlam",
  "Langley",
  "Delta",
  "White Rock",
] as const;

/** Quote form options (shared by the form and the Pages Function copy). */
export const quoteOptions = {
  buildingTypes: [
    "Strata condo building",
    "Townhouse complex",
    "Rental apartment building",
    "Mixed-use or commercial",
  ],
  scopes: [
    "Suite turnover (between tenants)",
    "Single-suite repaint",
    "Common area (lobby, hallway, stairwell)",
    "Amenity room",
    "Not sure yet",
  ],
  timings: [
    "As soon as possible",
    "In the next 1–3 months",
    "In 3–6 months",
    "Planning for next year's budget",
  ],
  roles: ["Strata council member", "Property manager", "Building owner", "Other"],
} as const;
