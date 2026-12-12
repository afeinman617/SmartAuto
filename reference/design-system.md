# Smart Auto — Design System (v0.2, Array-mirroring)

**2026-12-12 change of direction:** the user reviewed v0.1 (editorial ivory/carbon/lime) and rejected it: *"mimic Array's website almost exactly."* v0.2 mirrors arraycorp.com's layout, section order, components, typography and interactions. v0.1 is in git history (commit `e285ebb`).

Code source of truth: `site/src/app/globals.css` (`@theme`), `site/src/lib/site.ts` (nav + solutions data), `site/src/components/`.

## What is mirrored vs. what stays Smart Auto's

| Mirrored from Array (structure/style) | Smart Auto's own (never copied) |
|---|---|
| Section order, grid widths (1240px container), spacing (80px section padding, 74/60 on the stats band) | Wordmark/logo (temporary), all copy, all imagery |
| IBM Plex Sans (same open-source family), sizes: hero 46/55 w600, section 32/38 w600, body 16/24 | Accent colour: **lime** instead of Array's gold |
| Announcement bar, sticky translucent header, split dropdown panels with chevrons, navy pill CTA | No client logos, statistics or testimonials (placeholders instead) |
| Pastel colour-field hero with a rounded video card | No source code, assets or text taken from Array |
| Rounded white cards (14px), tinted icon tiles, white shadowed pills inside cards | |
| Dark gradient promo banner, two-column list cards, image cards with caption + round arrow badge | |
| Gradient CTA box with grid lines, navy gradient footer with accent column headings | |
| Logo marquee, rotating accent word in a heading, cards fading up on scroll | |

## Colour

| Token | Hex | Use |
|---|---|---|
| `navy` | `#0A2254` | Headings, nav, primary pills |
| `navy-deep` | `#08133F` | Footer end, dark banners |
| `ink` | `#221F1F` | Body text |
| `muted` | `#475569` | Secondary text |
| `accent` | `#A3E635` | Fills on dark (announcement pill, banner pill, arrow badges, footer headings) |
| `accent-ink` | `#4D7C0F` | Accent words in headings on light (≥4.5:1) |
| `accent-tint` / `accent-line` | `#F3FBE4` / `#D6EFA8` | Icon tiles |
| `navy-tint` / `navy-line` | `#EEF3FB` / `#D5E0F2` | Icon tiles |
| `slate-50` / `slate-100` | `#F8FAFC` / `#F1F5F9` | Alternating section backgrounds |
| `line` | `#E5E9F0` | Card borders |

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

## Content rules

No fabricated stats, testimonials, client logos or capabilities. Approach steps and accountability/technology items are "to confirm". Every missing asset is a `MediaPlaceholder` with a brief of what the final asset should show.
