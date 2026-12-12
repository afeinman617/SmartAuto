// Central site structure: solutions, navigation and routes. All visible text lives in the
// dictionaries (src/i18n/en.ts, es.ts); these helpers merge structure + text for one locale.
// Pages for these routes are built after the homepage is approved.
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";

export type SolutionSlug = keyof Dictionary["solutions"];

type SolutionBase = {
  slug: SolutionSlug;
  /** Designer card video (Array-style loop). Files go in public/media/solutions/. When set, it
   *  replaces the animated illustration on the solution card. */
  video?: { webm?: string; mp4?: string; poster?: string };
  /** Static card image (used when there is no video). Files go in public/media/illustrations/. */
  image?: { src: string };
  primary?: boolean;
};

const SOLUTIONS: SolutionBase[] = [
  { slug: "vehicle-cleaning-preparation", primary: true },
  { slug: "fleet-movement", primary: true },
  { slug: "inventory-support" },
  { slug: "customer-guest-services" },
  { slug: "flexible-workforce" },
];

export type Solution = SolutionBase & Dictionary["solutions"][SolutionSlug] & { href: string };

export const getSolutions = (t: Dictionary, lang: Locale): Solution[] =>
  SOLUTIONS.map((s) => ({ ...s, ...t.solutions[s.slug], href: href(lang, `/solutions/${s.slug}`) }));

export type NavLink = { label: string; href: string };
export type NavGroup = {
  label: string;
  /** Intro panel: plain text with one highlighted phrase (Array-style split menu) */
  intro: string[];
  introHref: string;
  items: NavLink[];
};

export const getNav = (t: Dictionary, lang: Locale): NavGroup[] => {
  const h = (path: string) => href(lang, path);
  const zip = (labels: string[], paths: string[]) => labels.map((label, i) => ({ label, href: h(paths[i]) }));
  return [
    {
      label: t.nav.solutions.label,
      intro: t.nav.solutions.intro,
      introHref: h("/solutions"),
      items: getSolutions(t, lang).map((s) => ({ label: s.title, href: s.href })),
    },
    {
      label: t.nav.approach.label,
      intro: t.nav.approach.intro,
      introHref: h("/approach"),
      items: zip(t.nav.approach.items, ["/approach", "/approach#flexible-workforce", "/approach#accountability"]),
    },
    {
      label: t.nav.company.label,
      intro: t.nav.company.intro,
      introHref: h("/company"),
      items: zip(t.nav.company.items, ["/company", "/company#industries", "/contact"]),
    },
    {
      label: t.nav.careers.label,
      intro: t.nav.careers.intro,
      introHref: h("/careers"),
      items: zip(t.nav.careers.items, ["/careers#positions", "/careers", "/careers#apply"]),
    },
  ];
};

export const legalPaths = ["/privacy", "/terms", "/accessibility"];
