// Central site data: navigation, solutions and contact routes.
// Pages for these routes are built after the nav + hero are approved.

export type Solution = {
  index: string;
  slug: string;
  title: string;
  /** One line for menus and the hero index */
  short: string;
  /** What the final photograph for this solution should show (placeholder brief) */
  imageBrief: string;
  primary?: boolean;
};

export const solutions: Solution[] = [
  {
    index: "01",
    slug: "vehicle-cleaning-preparation",
    title: "Vehicle Cleaning & Preparation",
    short: "Interior and exterior cleaning, vacuuming and rental-ready production support.",
    imageBrief: "Crew detailing interiors on a cleaning production line",
    primary: true,
  },
  {
    index: "02",
    slug: "fleet-movement",
    title: "Fleet Movement",
    short: "Shuttling, fleet transfers, ready-line staging and lot organization.",
    imageBrief: "Drivers staging vehicles on an airport ready line",
    primary: true,
  },
  {
    index: "03",
    slug: "inventory-support",
    title: "Inventory Support",
    short: "Vehicle counts, inventory verification, inspections and fleet organization.",
    imageBrief: "Attendant verifying vehicles with a handheld in a parking structure",
  },
  {
    index: "04",
    slug: "customer-guest-services",
    title: "Customer & Guest Services",
    short: "Customer greeting, directional assistance and customer-facing support.",
    imageBrief: "Greeter assisting a traveller at a rental counter exit",
  },
  {
    index: "05",
    slug: "flexible-workforce",
    title: "Flexible Workforce Solutions",
    short: "Seasonal staffing, general labor and special projects as requirements change.",
    imageBrief: "Seasonal team briefing at the start of a peak-period shift",
  },
];

export const solutionHref = (s: Solution) => `/solutions/${s.slug}`;

export type NavItem = { label: string; href: string; menu?: "solutions" };

export const primaryNav: NavItem[] = [
  { label: "Solutions", href: "/solutions", menu: "solutions" },
  { label: "Our Approach", href: "/approach" },
  { label: "Company", href: "/company" },
  { label: "Careers", href: "/careers" },
];

export const contactNav: NavItem = { label: "Contact Us", href: "/contact" };
