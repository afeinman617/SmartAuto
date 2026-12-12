# Project

Smart Auto (`smart-auto`)

# Goal

Premium, editorial corporate website for **Smart Auto**, an automotive workforce and outsourced labor company (vehicle cleaning & preparation, fleet movement, inventory support, customer & guest services, flexible workforce) serving rental car companies, airport rental facilities and fleet operations. Positioned as an operational partner, not a staffing agency or car wash. Full brief: `reference/brief.md`.

# Type

Website.

# Current Status

**Step 7 of the brief's process: navigation + hero built, awaiting user approval (2026-12-12).** Nothing else on the homepage is built yet (a labelled "awaiting approval" note sits below the hero). Verified at 1440 and 390: no console errors or hydration warnings, no horizontal scroll, mega-menu opens on hover/click/Enter and closes on Escape/blur with focus returned, mobile overlay + Solutions accordion work, reduced motion shows the final state with no movement.

# Requirements

- Follow `reference/brief.md`, with the direction decision below.
- No fabricated stats, testimonials, client logos or capability claims; process steps and technology items are "to confirm" with the client.
- No fake backend / simulated form success; integrations needing configuration must be identified.
- Every missing photo/video is a clearly labelled placeholder (`MediaPlaceholder`) stating what the final asset should show.
- Localhost only for now (dev server port 3100).

# Audience

Rental car executives, airport managers, city managers, regional operations managers, procurement teams, other commercial buyers of outsourced labor.

# Design Direction

`reference/design-system.md` (v0.1): ivory/carbon with a single lime accent, Inter Tight display + Inter body + Geist Mono labels, 12-col grid, 2px radius (no pills, no rounded cards), documentary imagery, GSAP motion behind `gsap.matchMedia` with reduced-motion branches.

# Pages

Only `/` (hero). Nav links already point to planned routes, which 404 until built: `/solutions`, `/solutions/<slug>` ×5, `/approach`, `/company`, `/careers`, `/contact`.

# Framework

Next.js 16.5 (App Router, `src/`), React 19.3, TypeScript, Tailwind CSS 4.3, in `site/`. **Next 16 note:** `site/AGENTS.md` says to read `site/node_modules/next/dist/docs/` before using APIs (breaking changes vs older Next). Dev: `cd site && npx next dev -p 3100`.

# Dependencies

`gsap` 3.15 + `@gsap/react` (useGSAP). Fonts via `next/font/google` (self-hosted at build). No icon library yet (arrow/chevron are inline SVG).

# Architecture Decisions

- `site/src/app/globals.css`: Tailwind `@theme` tokens (colours, fonts, ease, radius) + utilities `shell`, `grid-12`, `label-mono`, `display-xl`, `display-m`, `body-l`, `.link-draw`, `.line-mask`.
- `site/src/lib/site.ts`: nav + solutions data (titles, one-liners, slugs, placeholder image briefs). Menus, hero index and future pages read from here.
- `site/src/lib/gsap.ts`: single GSAP import point (registers ScrollTrigger + useGSAP).
- Components: `SiteHeader` (desktop split mega-menu: intro left, numbered links centre, preview right following hover/focus; full-width, clip-path reveal, scrim; mobile full-screen carbon overlay), `Hero` (3-line statement, line 2 indented one column, lime highlighter on "better", 16:9 media frame rising beside "operations." on desktop and bleeding off the right edge, solutions index as the hero base; accepts a `video` prop for the future hero film), `MediaPlaceholder`, `ButtonLink`/`Arrow`, `Wordmark` (temporary: square mark + "Smart Auto").
- Hero FOUC guard: inline script in `layout.tsx` adds `html.js` (+ a 2.5 s failsafe `hero-ready`); CSS hides `[data-hero-intro]` until GSAP adds `hero-ready`. `<html suppressHydrationWarning>` because of that script.

# External Services

None yet. Contact form backend (email/CRM) will need configuring when the contact section is built.

# Confirmed Information

From the brief only: services and their descriptions, navigation structure, audience, suggested headlines. Nothing about company size, locations, clients, process or technology is confirmed.

# Important Decisions

- **2026-12-12, design direction:** Array's live site (captured that day) is a conventional SaaS layout (gradient hero, rounded icon cards, pills, IBM Plex Sans) that conflicts with the brief's avoid list. User chose: **the brief's editorial direction leads; Array contributes structure/UX only** (split mega-menu, text + media hero, positioning, section order, animated headline, footer IA). See `reference/design-system.md` §2.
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

- All imagery is placeholder (hero video, five solution previews).
- Wordmark is temporary until the official logo arrives.

# Next Tasks

1. **User approval of nav + hero** (brief step 7). Apply feedback.
2. Homepage sections 2–10 (brief §8) in the approved language.
3. Additional pages (solutions ×5, approach, company, careers, contact) and the contact form with real validation + an identified backend integration.
4. Responsiveness / accessibility / performance pass (Lighthouse), SEO metadata per page, OG image.
