"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

/*
  Scroll reveal for every [data-reveal] element (matches arraycorp.com's cards, measured
  2026-12-12): start invisible and 30px lower, fade + rise over ~0.5s with an ease-out,
  cards entering together start 0.12s apart, plays once.

  - Render <RevealOnScroll /> inside each page (not the root layout): its effect then runs
    after that page's content has hydrated, so GSAP never touches un-hydrated nodes.
  - IntersectionObserver fires as soon as a card enters the viewport (same trigger as
    Array's Framer Motion `whileInView`).
  - The hidden start state comes from CSS (html.js [data-reveal]); reduced motion keeps
    everything visible and no tweens run.
*/
export function RevealOnScroll() {
  useEffect(() => {
    (window as Window & { __revealReady?: boolean }).__revealReady = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        if (!entering.length) return;
        entering.forEach((el) => io.unobserve(el));
        // Stagger only within a group of siblings (a row of cards), like Array's per-row
        // delays; separate groups entering together start at the same time.
        const groups = new Map<Element | null, Element[]>();
        entering.forEach((el) => {
          const key = el.parentElement;
          groups.set(key, [...(groups.get(key) ?? []), el]);
        });
        groups.forEach((els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.12, overwrite: true },
          ),
        );
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
