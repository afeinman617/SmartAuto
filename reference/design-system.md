# Smart Auto — Design System (v0.2, Array-mirroring)

**2026-12-12 change of direction:** the user reviewed v0.1 (editorial ivory/carbon/lime) and rejected it: *"mimic Array's website almost exactly."* v0.2 mirrors arraycorp.com's layout, section order, components, typography and interactions. v0.1 is in git history (commit `e285ebb`).

Code source of truth: `site/src/app/globals.css` (`@theme`), `site/src/lib/site.ts` (nav + solutions data), `site/src/components/`.

## What is mirrored vs. what stays Smart Auto's

| Mirrored from Array (structure/style) | Smart Auto's own (never copied) |
|---|---|
| Section order, grid widths (1240px container), spacing (80px section padding, 74/60 on the stats band) | Logo (official, supplied), all copy, all imagery |
| IBM Plex Sans (same open-source family), sizes: hero 46/55 w600, section 32/38 w600, body 16/24 | Brand palette: Midnight Navy / Sky Blue / Graphite / Platinum (not Array's gold) |
| Announcement bar, sticky translucent header, split dropdown panels with chevrons, navy pill CTA | No client logos, statistics or testimonials (placeholders instead) |
| Pastel colour-field hero with a rounded video card | No source code, assets or text taken from Array |
| Rounded white cards (14px), tinted icon tiles, white shadowed pills inside cards | |
| Dark gradient promo banner, two-column list cards, image cards with caption + round arrow badge | |
| Gradient CTA box with grid lines, navy gradient footer with accent column headings | |
| Logo marquee, rotating accent word in a heading, cards fading up on scroll | |

## Brand assets

- **Logo** (supplied by the user 2026-12-12): original `reference/smart-auto-logo-original.png`; web versions in `site/public/brand/`: `smart-auto-logo.png` (trimmed, transparent, for light backgrounds) and `smart-auto-logo-on-dark.png` (navy + graphite turned white, sky kept; footer). Rendered by `components/logo.tsx`.
- **App icon** `site/src/app/icon.png` + `apple-icon.png`: stand-in "SA" monogram (white S, sky A, navy square). Cropping the logo's people mark from the raster didn't give a clean result; replace with a designer-made icon / vector logo when available.

## Colour (brand palette supplied 2026-12-12)

| Brand colour | Hex | Token(s) | Use |
|---|---|---|---|
| Midnight Navy | `#081C49` | `navy` | Headings, nav, primary pills, dark bands (with shade `navy-deep` #050F2B) |
| Sky Blue | `#00A3ED` | `accent` | Fills (announcement/banner pills, arrow badges, icon strokes), accents on navy, footer headings |
| Graphite | `#343840` | `ink` | Body text (tint `muted` #5B616B for secondary text) |
| Platinum | `#E8EDF2` | `slate-100` | Neutral backgrounds (lighter tint `slate-50` #F4F6F9 for alternating sections; shade `line` #DCE2E9 for borders) |
| Pure White | `#FFFFFF` | `white` | Base background, cards |

Derived for accessibility: `accent-ink` **#0080BD** for accent words on light backgrounds, because Sky Blue on white is ~2.9:1 (below the 3:1 minimum even for large text). Tints `accent-tint` #E6F6FD / `accent-line` #B8E4F9 and `navy-tint` #EAEEF5 / `navy-line` #CBD4E3 for icon tiles. Gradients use navy, its shade and sky only (CTA box: sky → #0566B8 → navy).

## Homepage map (Array section → Smart Auto)

1. Announcement bar → "Peak season is coming. Is your workforce ready?"
2. Hero → "The Workforce Behind **Better Operations**" + video card (placeholder) + Explore Our Solutions / Let's Talk
3. Logo marquee → "Built for Rental Car, Airport and Fleet Operations" (logo placeholders)
4. Stats band → "A Workforce That [Flexes/Scales/Adapts] With Demand." with four scenario cards (no invented numbers)
5. "Measurement problem" cards → "Rental Operations Have a **Workforce** Problem"
6. PBA system cards → The Smart Auto Approach, 5 steps (to confirm with client)
7. HQ promo banner → "Built for Performance. Designed for Accountability."
8. Product cards → five solution cards (illustration placeholders)
9. Industries list → Industries (3) + Roles we staff (6)
10. "Not staffing. Not software." → "More Than Staffing. An Extension of Your Operations."
11. Talent + case-study columns → people photos + solution image cards
12. CTA box → "Ready to Build a Better Workforce?"
13. Footer

## Motion

`RevealOnScroll` matches Array's cards (measured 2026-12-12): start opacity 0 and 30px lower; on entering the viewport (IntersectionObserver, like Framer Motion `whileInView`) fade + rise over 0.5s `power2.out`, staggered 0.12s **within each row of sibling cards only** (rows entering together start together), once. Rendered inside each page, not the layout, so it starts after that page hydrates. Hidden start state is CSS (`html.js [data-reveal]`) with a 2.5s failsafe. Add `data-reveal` to any element to animate it.

## Card media

Array-style looping card videos via `CardVideo` (lazy, plays only on screen). Until designer videos exist, each solution card shows an animated SVG stand-in in the brand palette (one motion idea per service, 2–7 s loops, paused off screen, static under reduced motion). Commission brief: isometric scene, Smart Auto palette, 6–10 s seamless loop, no text, WebM + MP4 ~1300×720 + poster frame.

## Content rules

No fabricated stats, testimonials, client logos or capabilities. Approach steps are "to confirm". **No technology-based management messaging** (no timekeeping/GPS/scheduling/reporting tech, tablets, handhelds or scanners), per the user 2026-12-12. Every missing asset is a `MediaPlaceholder` with a brief of what the final asset should show.
