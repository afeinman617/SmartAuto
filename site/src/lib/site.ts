// Central site data: navigation, solutions and routes.
// Pages for these routes are built after the homepage is approved.

export type Solution = {
  slug: string;
  title: string;
  short: string;
  /** Short button label */
  cta: string;
  /** What the final image for this solution should show (placeholder brief) */
  imageBrief: string;
  /** Designer card video (Array-style loop). Files go in public/media/solutions/. When set, it
   *  replaces the animated stand-in illustration on the solution card. */
  video?: { webm?: string; mp4?: string; poster?: string };
  /** Static card image (used when there is no video). Files go in public/media/illustrations/. */
  image?: { src: string };
  primary?: boolean;
};

export const solutions: Solution[] = [
  {
    slug: "vehicle-cleaning-preparation",
    cta: "Explore Vehicle Cleaning",
    title: "Vehicle Cleaning & Preparation",
    short: "Interior and exterior cleaning, vacuuming, vehicle preparation and rental-ready production support.",
    imageBrief: "Crew detailing vehicle interiors on a cleaning line",
    image: { src: "/media/illustrations/vehicle-cleaning.webp" },
    primary: true,
  },
  {
    slug: "fleet-movement",
    cta: "Explore Fleet Movement",
    title: "Fleet Movement",
    short: "Vehicle shuttling, fleet transfers, ready-line staging, lot organization and repositioning.",
    imageBrief: "Drivers staging vehicles on an airport ready line",
    primary: true,
  },
  {
    slug: "inventory-support",
    cta: "Explore Inventory Support",
    title: "Inventory Support",
    short: "Vehicle counts, inventory verification, inspections and fleet organization.",
    imageBrief: "Attendant counting and checking vehicles in a parking structure",
  },
  {
    slug: "customer-guest-services",
    cta: "Explore Guest Services",
    title: "Customer & Guest Services",
    short: "Customer greeting, directional assistance and other customer-facing operational support.",
    imageBrief: "Greeter assisting a traveller at a rental facility",
  },
  {
    slug: "flexible-workforce",
    cta: "Explore Flexible Workforce",
    title: "Flexible Workforce Solutions",
    short: "Seasonal staffing, general labor, special projects and deployment as requirements change.",
    imageBrief: "Seasonal team briefing at the start of a peak shift",
  },
];

export const solutionHref = (s: Solution) => `/solutions/${s.slug}`;

export type NavLink = { label: string; href: string };
export type NavGroup = {
  label: string;
  /** Intro panel: plain text with one highlighted phrase (Array-style split menu) */
  intro: [string, string, string];
  introHref: string;
  items: NavLink[];
};

export const nav: NavGroup[] = [
  {
    label: "Solutions",
    intro: ["How Smart Auto Delivers ", "Results", " for Rental Operations"],
    introHref: "/solutions",
    items: solutions.map((s) => ({ label: s.title, href: solutionHref(s) })),
  },
  {
    label: "Our Approach",
    intro: ["How We ", "Manage", " Your Workforce"],
    introHref: "/approach",
    items: [
      { label: "The Smart Auto Approach", href: "/approach" },
      { label: "Flexible Workforce Model", href: "/approach#flexible-workforce" },
      { label: "Performance & Accountability", href: "/approach#accountability" },
    ],
  },
  {
    label: "Company",
    intro: ["Learn More ", "About", " Smart Auto"],
    introHref: "/company",
    items: [
      { label: "About Smart Auto", href: "/company" },
      { label: "Industries We Serve", href: "/company#industries" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Careers",
    intro: ["Good Work Starts With ", "Good People", ""],
    introHref: "/careers",
    items: [
      { label: "Open Positions", href: "/careers#positions" },
      { label: "Why Work With Us", href: "/careers" },
      { label: "Apply Now", href: "/careers#apply" },
    ],
  },
];

export const contactHref = "/contact";
