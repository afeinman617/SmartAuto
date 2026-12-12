# Smart Auto — Design System (v0.1, for approval)

Established 2026-12-12 from the client brief (`reference/brief.md`). Direction chosen by the user: **the brief's editorial direction leads**; Array (arraycorp.com) contributes structure and UX only (see "What we take from Array").

Code source of truth: `site/src/app/globals.css` (`@theme` tokens) and `site/src/lib/` (nav data, motion helpers). This document explains the rules.

---

## 1. Positioning in one line

The workforce behind efficient automotive operations: an operational partner, not a staffing agency or a car wash.

## 2. What we take from Array (and what we don't)

Array's live site (captured 2026-12-12) is a conventional SaaS layout: pastel blue/purple gradient hero, IBM Plex Sans, rounded icon cards in 3-column grids, navy pill buttons, logo strip, stat cards, gradient CTA box. Most of that is on the brief's "avoid" list, so we **do not** use its visual treatment.

We **do** adopt:

| Array pattern | Smart Auto use |
|---|---|
| Split mega-menu: intro panel on the left, links on the right | Solutions menu: intro + numbered links + image preview that follows the hovered link |
| Hero split: statement text + media frame | Oversized statement across the page, asymmetric media frame bleeding to the right edge |
| "Not staffing. Not software." positioning | "More than staffing. An extension of your operations." |
| Animated headline words | Line-by-line mask reveal on load; scroll-triggered reveals later |
| Homepage order: hero → proof → model → industries → talent → CTA → footer | Mapped to the brief's 10 sections |
| Footer: four labelled link columns + legal row | Editorial footer with the same information architecture |

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `ivory` | `#F4F3ED` | Default page background |
| `ivory-2` | `#EBEAE2` | Secondary surface, image placeholders on light |
| `carbon` | `#171917` | Text, dark sections, primary button |
| `carbon-2` | `#222522` | Surfaces on carbon (menu panels, frames) |
| `lime` | `#B8F34A` | Accent. **Only on carbon, or as a fill behind carbon text.** Never lime text on ivory (1.3:1). |
| `stone` | `#797D78` | Decorative rules, large display text only (3.9:1 on ivory) |
| `stone-ink` | `#5C605B` | Muted body text on ivory (5.9:1, passes AA) |
| `line` | `#D7D6CD` | Hairlines on ivory |
| `line-dark` | `#343834` | Hairlines on carbon |

Refinement vs the brief: added `stone-ink` because the brief's stone fails AA for body text, and the two surface/line tones. Lime is used sparingly: one accent moment per screen.

## 4. Typography

Licensing-free stand-ins for Helvetica Now / Neue Haas Grotesk:

- **Display:** Inter Tight (500/600), tight tracking. Headlines, nav, wordmark.
- **Body:** Inter (400/500).
- **Labels / data:** Geist Mono (400/500), uppercase, tracked. Used for indices (01–05), section labels and data captions: the "operational" voice.

| Role | Size (fluid) | Weight | Tracking | Line height |
|---|---|---|---|---|
| Display XL (hero) | 56 → 168px (`clamp(3.5rem, 9.6vw, 10.5rem)`) | 500 | -0.045em | 0.92 |
| Display L (section) | 40 → 96px | 500 | -0.04em | 0.98 |
| Display M | 30 → 56px | 500 | -0.03em | 1.05 |
| Title | 22 → 28px | 500 | -0.015em | 1.2 |
| Body L | 18 → 21px | 400 | -0.005em | 1.55 |
| Body | 16 → 17px | 400 | 0 | 1.6 |
| Label (mono) | 11 → 12px | 500 | +0.08em, uppercase | 1.3 |

Rules: no centred paragraphs over 2 lines; headings hang on the grid's left edge; max text measure 34em.

## 5. Grid and spacing

- 12 columns, gutter 24px (mobile 16px), outer margin `clamp(20px, 4vw, 56px)`, max width 1600px (`shell` utility).
- Asymmetry: content blocks start on columns 1, 5 or 7; text columns are 4–5 wide next to 7–8 wide media.
- Vertical rhythm (section padding): 96 / 144 / 192px desktop tiers; 64 / 88 / 112px mobile.
- Hairlines (`line`) separate index rows and footer columns instead of cards.

## 6. Shape

- Radius: **2px** on buttons, inputs and media frames. No pills (except none), no large rounded cards.
- Buttons: rectangular, 52px tall. Primary = carbon fill / ivory text; Accent = lime fill / carbon text (one per view); Text = label + arrow with an underline that draws on hover.

## 7. Imagery

Documentary, industrial, real operations (rental fleets, airport facilities, cleaning lines, staging). No smiling-at-camera stock, no AI-looking people. Until real photography/video exists, every media slot is a **clearly labelled placeholder** (`MediaPlaceholder` component) stating what the final asset should show. The hero slot is built for a future 16:9 video (poster + MP4/WebM sources).

## 8. Motion

GSAP 3 + ScrollTrigger via `@gsap/react` (`useGSAP`). All motion lives behind `gsap.matchMedia()` with a `prefers-reduced-motion: no-preference` condition; reduced motion = final state, no movement.

| Pattern | Spec |
|---|---|
| Line reveal (headlines) | Each line in an overflow mask; text from `yPercent: 110` → 0, 1.1s, `expo.out`, 0.08s stagger |
| Media reveal | Frame `clip-path: inset(100% 0 0 0)` → `inset(0)`, 1.3s `expo.inOut`; inner media scale 1.12 → 1 |
| Fade-up (body, CTAs) | `y: 24, opacity: 0` → rest, 0.9s `expo.out` |
| Menu | CSS transitions, 0.45s `cubic-bezier(.16,1,.3,1)`; panel clips down, items stagger 40ms |
| Hover | Underline draws left→right 0.35s; image previews crossfade 0.4s |
| Parallax (later) | Max 8% translate, scrubbed, desktop only |

Never animate layout-critical text on scroll-up; no scroll-jacking; no smooth-scroll library.

## 9. Components (so far)

`SiteHeader` (desktop mega-menu + mobile overlay), `Wordmark` (temporary typographic logo), `Hero`, `ButtonLink`, `MediaPlaceholder`.

## 10. Content rules

- Copy follows the brief; anything about process or technology is marked **to confirm** with the client before publishing (brief §8.5, §8.6).
- No fabricated statistics, testimonials, client logos or capability claims.
- Illustrative data (e.g. the future demand/capacity graphic) is labelled "Illustrative" on the page.
