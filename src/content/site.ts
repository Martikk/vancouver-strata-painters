export const site = {
  name: "Harbourline Painting",
  division: "Metro Vancouver interiors",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vancouver-strata-painters.pages.dev",
  region: "Metro Vancouver",
  description: "Interior painting in Metro Vancouver for homes, condos, offices and shops. Request a quote for a room, a rental suite between tenants or a strata common area.",
} as const;

export const nav = [
  { label: "Process", href: "/#process" },
  { label: "Paint Studio", href: "/#estimate" },
  { label: "Services", href: "/#services" },
  { label: "Planning", href: "/#why-us" },
  { label: "FAQ", href: "/#faq" },
  { label: "Service area", href: "/#service-area" },
] as const;

export const hero = {
  eyebrow: "Residential · Commercial · Strata",
  title: "Interior painters in Metro Vancouver",
  body: "From a single bedroom to an office, a rental suite between tenants or a shared strata lobby, we paint the spaces you use every day.",
};

export type Stat = { to: number; prefix?: string; suffix?: string; label: string };

export const services = [
  {
    concern: "Residential",
    title: "House and condo painting",
    description: "Repaint a single bedroom or carry a new colour through your home. Tell us which rooms to include and whether the ceilings, doors and trim need paint too.",
  },
  {
    concern: "Commercial",
    title: "Office and retail painting",
    description: "From a reception area to a shop interior, tell us where customers and staff need access and which hours work for your business.",
  },
  {
    concern: "Rental properties",
    title: "Suite repaints and tenant turnovers",
    description: "Book a single apartment repaint or plan around a change of tenants. Share the move-out date and when you need the keys back.",
  },
  {
    concern: "Strata",
    title: "Common-area painting",
    description: "Request a quote for one shared space, such as a lobby or hallway. Include any approved colours and the access rules for residents.",
  },
] as const;

export const reasons = [
  { icon: "user", title: "Rooms and surfaces", description: "List the spaces and flag any holes, scuffs or peeling paint. A wall repaint and a full room with trim need different amounts of prep." },
  { icon: "wind", title: "Colours and finishes", description: "Have a paint code or a strata colour schedule? Include it so we can check the colour and sheen for each surface." },
  { icon: "calendar", title: "Access and timing", description: "Let us know about elevator bookings, business hours or a move-in deadline. We’ll check availability against those dates." },
] as const;

export const checklist = [
  { label: "Scope", detail: "Which areas and surfaces should the quote cover?" },
  { label: "Approvals", detail: "When does council meet and who approves the colours?" },
  { label: "Documents", detail: "Does council require proof of insurance, WorkSafeBC clearance or warranty terms?" },
];

export const processSteps = [
  { title: "Request a quote", description: "Send the address, rooms and preferred dates." },
  { title: "Walk the space", description: "We check the surfaces, prep work and access with you." },
  { title: "Review the quote", description: "Check which areas and finishes are included before you approve the work." },
  { title: "Schedule the painting", description: "We agree on dates and access, then prep and paint the space." },
  { title: "Check the finish", description: "Walk through the painted areas with us and point out any touch-ups." },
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

export const faqs: Faq[] = [
  { q: "Can I book just one room or condo?", a: "Yes. Tell us which room or suite you want painted and whether you want walls only or other surfaces included." },
  { q: "What affects the price of interior painting?", a: "Room size, surface condition, ceiling height and trim all affect the work involved. Include those details for a quote specific to your space." },
  { q: "Can you paint an office or shop while it’s open?", a: "Tell us your opening hours and which areas need to stay accessible. We’ll discuss whether the work can be split into stages before booking." },
  { q: "Can you repaint between tenants?", a: "Yes. Send both move dates and the condition of the suite so we can check whether prep, painting and drying will fit the available time." },
  { q: "Do you repaint entire strata buildings?", a: "No. We paint individual suites and common areas such as a hallway or lobby. We don’t take on full-building repaints." },
  { q: "What should I send for a strata quote?", a: "Include the area, approved colour codes, access restrictions and any documents council needs to review. Add your meeting date if you have one." },
];

export const quoteOptions = {
  buildingTypes: [
    "House or townhouse",
    "Individual condo or apartment",
    "Office or retail space",
    "Strata condo building",
    "Townhouse complex",
    "Rental apartment building",
    "Mixed-use or commercial",
  ],
  scopes: [
    "Home interior",
    "Commercial interior",
    "Suite turnover (between tenants)",
    "Single-suite repaint",
    "Common area (lobby or hallway)",
    "Not sure yet",
  ],
  timings: [
    "As soon as possible",
    "In the next 1–3 months",
    "In 3–6 months",
    "Planning for next year's budget",
  ],
  roles: ["Homeowner", "Business owner or manager", "Strata council member", "Property manager", "Building owner", "Other"],
} as const;
