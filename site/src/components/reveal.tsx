"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/*
  Page-level scroll reveal: every [data-reveal] element fades up as it enters the viewport,
  batched so items entering together stagger (Array's card entrances).
  - The hidden start state comes from CSS (html.js [data-reveal]), so nothing is mutated
    during hydration; GSAP only starts once the page has loaded and hydrated (two frames
    after `load`), otherwise inline styles on not-yet-hydrated nodes cause mismatches.
  - Reduced motion: CSS keeps everything visible and no tweens run.
*/
export function RevealOnScroll() {
  useEffect(() => {
    (window as Window & { __revealReady?: boolean }).__revealReady = true;
    let ctx: gsap.Context | undefined;
    let raf = 0;

    const init = () => {
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          ctx = gsap.context(() => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
              ScrollTrigger.batch("[data-reveal]", {
                start: "top 90%",
                once: true,
                onEnter: (els) =>
                  gsap.fromTo(
                    els,
                    { opacity: 0, y: 24 },
                    { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true },
                  ),
              });
            });
          });
        });
      });
    };

    if (document.readyState === "complete") init();
    else window.addEventListener("load", init, { once: true });

    return () => {
      window.removeEventListener("load", init);
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, []);
  return null;
}
