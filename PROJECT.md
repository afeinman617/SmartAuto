# Project

Smart Auto (`smart-auto`)

# Goal

Premium, editorial corporate website for **Smart Auto**, an automotive workforce and outsourced labor company (vehicle cleaning & preparation, fleet movement, inventory support, customer & guest services, flexible workforce) serving rental car companies, airport rental facilities and fleet operations. Positioned as an operational partner, not a staffing agency or car wash. Full brief: `reference/brief.md`.

# Type

Website.

# Current Status

**Full homepage rebuilt to mirror arraycorp.com (2026-12-12)** after the user rejected the editorial v0.1 hero ("mimic Array's website almost exactly"). 13 sections in Array's order (see `reference/design-system.md` v0.2), Array-style header with four split dropdowns, mobile menu, footer. Verified at 1440 and 390: no console or hydration errors, no horizontal scroll, dropdowns open on hover/click/Enter and close on Escape, mobile accordions work, reduced motion shows everything static. Awaiting user review.

# Requirements

- Follow `reference/brief.md`, with the direction decision below.
- No fabricated stats, testimonials, client logos or capability claims; process steps are "to confirm" with the client.
- **No technology-based management messaging** (user decision 2026-12-12): no digital timekeeping, GPS/geofencing, scheduling software, reporting dashboards, tablets, handhelds or scanners in copy, imagery briefs or illustrations. This overrides brief §8.6's "allow for future integration" list. Accountability is presented through people and supervision.
- No fake backend / simulated form success; integrations needing configuration must be identified.
- Every missing photo/video is a clearly labelled placeholder (`MediaPlaceholder`) stating what the final asset should show.
- Localhost only for now (dev server port 3100).

# Audience

Rental car executives, airport managers, city managers, regional operations managers, procurement teams, other commercial buyers of outsourced labor.

# Design Direction

`reference/design-system.md` **v0.2**: mirrors Array's layout, components, IBM Plex Sans typography and interactions; **official Smart Auto brand palette and logo (supplied 2026-12-12)**: Midnight Navy #081C49, Sky Blue #00A3ED, Graphite #343840, Platinum #E8EDF2, White; Smart Auto copy and labelled placeholders for all imagery, logos and figures. v0.1 (editorial ivory/carbon) is in git history.

# Pages

`/en` and `/es` (full homepage); `/` redirects to the visitor's language. Nav links already point to planned routes, which 404 until built: `/solutions`, `/solutions/<slug>` ×5, `/approach`, `/company`, `/careers`, `/contact`.

# Framework

Next.js 16.5 (App Router, `src/`), React 19.3, TypeScript, Tailwind CSS 4.3, in `site/`. **Next 16 note:** `site/AGENTS.md` says to read `site/node_modules/next/dist/docs/` before using APIs (breaking changes vs older Next). Dev: `cd site && npx next dev -p 3100`.

# Dependencies

`gsap` 3.15 + `@gsap/react`, `lucide-react` (icons, used for the Array-style icon tiles and chevrons). IBM Plex Sans via `next/font/google`.

# Architecture Decisions

- `site/src/app/globals.css`: `@theme` tokens + `container-site`, `h-hero`, `h-section`, `.hero-field` (pastel colour field), marquee and reveal CSS.
- `site/src/lib/site.ts`: solutions (title, one-liner, short CTA label, image brief) and the four nav groups (intro text with highlighted phrase + links). Header, footer and homepage read from here.
- Components: `AnnouncementBar`, `SiteHeader` (blur on a sibling layer so the fixed mobile panel isn't trapped), `SiteFooter`, `sections/home.tsx` (all homepage sections), `ui/PillLink`, `ui/IconTile`, `ui/SectionHeading`, `WordRotator`, `RevealOnScroll`, `MediaPlaceholder`, `Logo` (official logo via next/image; light + on-dark versions in `public/brand/`).
- Reveal (`components/reveal.tsx`, rendered in `page.tsx`): CSS hides `[data-reveal]` once `html.js` is set; an IntersectionObserver fades each element up (30px, 0.5s, power2.out) the moment it enters view, staggering 0.12s only among siblings, matching Array's timing (measured). Must live inside each page so it runs after that page hydrates (in the layout it mutated un-hydrated nodes). A global stagger across everything entering at once caused ~0.85s delays after fast scrolls; per-group stagger fixed it.
- **Solution card media** (`components/solution-media.tsx`): designer video if `video` is set on the solution in `lib/site.ts`, else a static `image`, else an animated stand-in illustration, else a placeholder. Array's product cards (checked 2026-12-12) are looping WebM videos of isometric illustrations: muted/loop/playsInline, preload none, lazy-loaded near the viewport, paused off screen, no hover effect.
  - `CardVideo` reproduces that behaviour (verified with a test clip: no request until near, plays when visible, pauses when away, never autoplays with reduced motion). **To add a video:** put `<slug>.webm` / `.mp4` / `-poster.jpg` in `site/public/media/solutions/` and add `video: { webm, mp4, poster }` to that solution.
  - Stand-in illustrations (`components/illustrations/`, keyframes in `app/illustrations.css`): cleaning = **user-supplied silhouette** of a worker vacuuming a car, full version (original `reference/vehicle-cleaning-silhouette-full-original.png`), split by connected regions into navy car + sky worker/vacuum (`public/media/illustrations/vehicle-cleaning-silhouette.webp`, plus `vehicle-cleaning-car-mask.webp` for a car-only shine); no edge fades (user request); motion = dust into the nozzle, sparkles, soft shine; cropped source edges fade into the card; motion = dust into the nozzle, sparkles, soft shine. (Earlier full-colour illustration and layer-scene attempts are kept in `reference/`.); original `reference/illustration-vehicle-cleaning-original.png`). Two animation attempts were rejected by the user on 2026-12-12 (an effects overlay, then a scene loop built from separate layers saved in `reference/cleaning-layers/`), so it stays still; original `reference/illustration-vehicle-cleaning-original.png`, made with ChatGPT from the prompt given 2026-12-12) with an animated SVG overlay in the artwork's 1672x941 coordinates: shine sweep (screen blend, clipped to the car), twinkling sparkles, rising bubbles, a glint circling under the hood cloth, dust pulled into the vacuum nozzle; fleet = `components/illustrations/fleet-illo.tsx` (GSAP MotionPath, 9 s loop): cars traced from the user's top-down silhouette; a sky car drives in and curves into the open stall (brake lights flash, check pops) while a navy car pulls out of the opposite row and leaves; no labels or walking figure (removed at the user's request); inventory = checklist ticks + badges as each vehicle is counted; the three cars use the user's front-view silhouette (`public/media/illustrations/car-front-navy.png`, navy, transparent; original `reference/car-front-silhouette-original.png`). Note: its twin-kidney grille resembles a BMW, flagged to the user; guest services = user-supplied silhouettes: greeter (`greeter-sky.png`, sky) and traveller with suitcase (`traveler-navy.png`, navy, mirrored to face the greeter); speech bubble pops, sign arrow nudges (originals in `reference/person-*-silhouette-original.png`); flexible workforce = demand bars wave, extra team members join at peaks (labelled Illustrative); people are an in-house head-and-shoulders bust drawn to match the user's reference (the reference was a watermarked Shutterstock preview, so it was not used). Pure SVG/CSS; `IlloFrame` pauses them off screen; reduced motion shows a static resting frame.
- Footer year is a literal (Next 16 flags `new Date()` during prerender).

- **English / Spanish (2026-12-12):** locale-prefixed routes `/en/...` and `/es/...` (`src/app/[lang]/`, static params for both). `src/proxy.ts` redirects un-prefixed URLs using the `NEXT_LOCALE` cookie (set by the header dropdown), then `Accept-Language`, then English. All visible text lives in `src/i18n/en.ts` and `src/i18n/es.ts` (es typed against en, so missing keys fail the type check); `src/lib/site.ts` holds structure only (`getNav`, `getSolutions` merge in the locale's text and prefix links). `LanguageSwitcher` (header + mobile menu) uses plain `<a>` links: a language switch is a full page load because the root layout changes (client navigation re-rendered the beforeInteractive script and warned). Spanish targets a US Hispanic audience and still needs a native-speaker review before launch. The JS-flag script now uses `next/script` beforeInteractive.
- Mobile menu panel is positioned from the header's actual bottom edge when opened (the announcement bar can push the header down).

- **Landing page v2 (2026-12-12, user: "too generic / long", "hero feels empty", chose a big animated scene):** hero is a full-width animated ready line (`components/illustrations/hero-scene.tsx`, GSAP MotionPath, 12 s loop: car drives in and parks with check badge, car pulls out, through traffic, wash bay with circling worker + bubbles) behind the headline with a white fade (left on desktop, top on mobile); eyebrow pill = the brief's "More than staffing. An extension of your operations." Page order now Hero, Solutions, Accountability banner, Flexible workforce, Approach, Industries, CTA (7 sections). Removed: the workforce-problem cards, the positioning cards and the people/partnership section (mostly placeholders); recoverable from git history.

# External Services

None yet. Contact form backend (email/CRM) will need configuring when the contact section is built.

# Confirmed Information

From the brief: services and their descriptions, navigation structure, audience, suggested headlines.

**Clients (confirmed by the user 2026-12-12):** Avis Budget Group and Sixt, the only two. Not shown on the site (user decision: removed the client-logo strip). Naming or showing their logos publicly would also need their permission.
 Nothing about company size, locations, clients, process or technology is confirmed.

# Important Decisions

- **2026-12-12, client logos removed:** Smart Auto has two clients (Avis Budget Group, Sixt), too few for an Array-style logo strip, so the strip was removed; the homepage goes hero → "A Workforce That Adapts With Demand."
- **2026-12-12, no technology messaging:** user asked to remove anything about managing through technology. Removed the inventory illustration's scanner beam and the "handheld" / "tablet" photo briefs; nothing else on the site referenced technology.
- **2026-12-12, brand:** user supplied the official logo and palette (Midnight Navy #081C49, Sky Blue #00A3ED, Graphite #343840, Platinum #E8EDF2, White). Replaced the temporary wordmark and the lime accent. Sky Blue is too light for text on white, so accent words use a derived deeper sky #0080BD.
- **2026-12-12, design direction (second decision, supersedes the first):** after seeing v0.1 the user asked to mimic Array almost exactly. v0.2 mirrors Array's structure and style; brand, copy and imagery stay Smart Auto's own; no invented stats/logos/testimonials (placeholders).
- **2026-12-12, design direction (first decision, superseded):** Array's live site (captured that day) is a conventional SaaS layout (gradient hero, rounded icon cards, pills, IBM Plex Sans) that conflicts with the brief's avoid list. User chose: **the brief's editorial direction leads; Array contributes structure/UX only** (split mega-menu, text + media hero, positioning, section order, animated headline, footer IA). See `reference/design-system.md` §2.
- Stack per brief §11 (Next.js + TS + Tailwind + GSAP).
- Palette refinement: added `stone-ink` #5C605B for AA body text (brief's stone #797D78 is 3.9:1 on ivory); lime never used as text on ivory.

# Constraints

Do not copy Array's code, assets, logo or copy.

# References

- `reference/brief.md` (client brief), `reference/design-system.md`.
- Design benchmark: https://arraycorp.com/ (structure only). Industry: managedlabor.net (rental car scope: shuttling between turn-in, QTA and ready lines; service attendants; lot alignment), fleetlogix.com, trooperusa.com.

# Completed

- 2026-12-12: project created; Array + industry sites analysed; design system v0.1; Next.js app scaffolded; navigation (desktop mega-menu + mobile overlay) and hero built and verified.

# Current Issues

- **Photos in use:** `site/public/media/photos/supervisor-crew-lead-ready-line.jpg` (supplied by the user 2026-12-12, original in `reference/`) in the Accountability banner. Note: the supervisor holds a tablet, which sits awkwardly with the no-technology-messaging decision; flagged to the user.
- Hero video and remaining photos are placeholders; solution cards use animated stand-in illustrations until designer videos exist (brief for a motion designer: isometric scene in the brand palette, 6–10 s seamless loop, no text, WebM + MP4 ~1300×720 + poster).
- Footer contact details missing. App icon is a stand-in "SA" monogram until a designer icon / vector logo exists (logo is a raster PNG).
- Nav links point to pages not built yet (404).

# Next Tasks

1. User review of the Array-style homepage with the new logo + palette; apply feedback.
   Ask for a vector (SVG/AI) version of the logo for sharper rendering and a proper app icon.
2. Inner pages in the same style: solutions ×5, approach, company, careers, contact (form with real validation; backend integration identified, not simulated).
3. Real content from the client: logo, photos/video, contact details, confirmed process and capabilities.
4. Lighthouse / accessibility pass, per-page metadata, OG image.
