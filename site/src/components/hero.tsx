"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Arrow, ButtonLink } from "./button-link";
import { MediaPlaceholder } from "./media-placeholder";
import { solutionHref, solutions } from "@/lib/site";

/*
  Hero
  Oversized three-line statement hung on the grid (line 2 indented one column), one lime
  "highlighter" moment on "better", a 16:9 media frame that bleeds off the right edge
  (built for the future hero video), and an index of the five solutions as the hero's base.
  Intro motion: labels fade, lines rise out of masks, the highlighter draws, the media frame
  wipes up. Reduced motion: everything renders in its final state.
*/

type HeroProps = {
  /** Set once the professionally produced hero video exists */
  video?: { src: string; poster: string };
};

export function Hero({ video }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        document.documentElement.classList.add("hero-ready");
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-hero-label]", { autoAlpha: 0, y: 10, duration: 0.8, stagger: 0.06 })
          .from("[data-line] > span", { yPercent: 112, duration: 1.25, stagger: 0.09 }, 0.1)
          .from("[data-media]", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" }, 0.3)
          .from("[data-media-inner]", { scale: 1.14, duration: 2, ease: "expo.out" }, 0.3)
          .from("[data-mark]", { scaleX: 0, duration: 0.9, ease: "expo.inOut" }, 0.85)
          .from("[data-fade]", { autoAlpha: 0, y: 22, duration: 0.9, stagger: 0.08 }, 0.9)
          .from("[data-index] > li", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.05 }, 1.05);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        document.documentElement.classList.add("hero-ready");
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative overflow-hidden pb-0 pt-10 lg:pt-14" data-hero-intro>
      <div className="shell">
        {/* Top labels */}
        <div className="grid-12 items-baseline border-b border-line pb-4">
          <p data-hero-label className="label-mono col-span-12 text-stone-ink sm:col-span-6">
            Automotive workforce solutions
          </p>
          <p data-hero-label className="label-mono col-span-6 hidden text-right text-stone-ink sm:block sm:col-start-7">
            Rental car · Airport · Fleet operations
          </p>
        </div>

        {/* Statement */}
        <h1 id="hero-title" className="display-xl mt-[clamp(32px,5vw,72px)]">
          <span data-line className="line-mask">
            <span>The workforce</span>
          </span>
          <span data-line className="line-mask sm:pl-[8.333%]">
            <span>
              behind{" "}
              <span className="relative inline-block px-[0.06em]">
                <span
                  data-mark
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.1em] top-[0.14em] -z-10 origin-left bg-lime"
                />
                better
              </span>
            </span>
          </span>
          <span data-line className="line-mask">
            <span>operations.</span>
          </span>
        </h1>

        {/* Support + media */}
        {/* On desktop the media frame rises beside the last headline line ("operations."),
            so statement and image interlock instead of stacking. */}
        <div className="grid-12 mt-[clamp(40px,6vw,96px)] gap-y-12">
          <div className="col-span-12 flex flex-col justify-end lg:col-span-5 lg:row-start-1">
            <div>
              <p data-fade className="body-l max-w-[30ch] text-carbon">
                Smart Auto delivers specialized automotive workforce solutions that help businesses operate
                efficiently, adapt to changing demand and keep their fleets moving.
              </p>
              <div data-fade className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
                <ButtonLink href="/solutions" variant="primary">
                  Explore Our Solutions
                </ButtonLink>
                <ButtonLink href="/contact" variant="text">
                  Let&rsquo;s Talk
                </ButtonLink>
              </div>
            </div>
          </div>

          <div
            data-media
            className="relative col-span-12 -mr-[clamp(20px,4vw,56px)] aspect-[16/10] overflow-hidden rounded-l-xs sm:aspect-[16/9] lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:-mt-[calc(0.92*clamp(3.5rem,9.6vw,10.5rem)+clamp(40px,6vw,96px))]"
          >
            <div data-media-inner className="absolute inset-0">
              {video ? (
                <video
                  className="size-full object-cover"
                  src={video.src}
                  poster={video.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-hidden="true"
                />
              ) : (
                <MediaPlaceholder
                  kind="Video"
                  brief="aerial of an airport rental ready line: rows of staged vehicles, crew moving cars between return, cleaning and ready lanes. 16:9, 10–20 s seamless loop."
                  className="size-full"
                >
                  <ReadyLineSketch />
                </MediaPlaceholder>
              )}
            </div>
          </div>
        </div>

        {/* Solutions index: the hero's base, and a first taste of the service navigation */}
        <nav aria-label="Solutions" className="mt-[clamp(48px,6vw,88px)]">
          <ol data-index className="grid border-t border-carbon sm:grid-cols-2 lg:grid-cols-5">
            {solutions.map((s) => (
              <li key={s.slug} className="border-b border-line lg:border-b-0 lg:border-r lg:last:border-r-0">
                <Link
                  href={solutionHref(s)}
                  className="group relative flex h-full flex-col gap-6 py-5 pr-5 transition-colors duration-300 lg:min-h-[152px] lg:px-5 lg:py-6 lg:first:pl-0 lg:hover:bg-ivory-2"
                >
                  <span className="flex items-center justify-between">
                    <span className="label-mono text-stone-ink">{s.index}</span>
                    <Arrow className="opacity-40 transition-opacity group-hover:opacity-100" />
                  </span>
                  <span className="mt-auto font-display text-[19px] font-medium leading-[1.15] tracking-[-0.02em]">
                    {s.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-lime transition-transform duration-500 ease-expo group-hover:scale-x-100 lg:group-first:left-0"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

/* Minimal top-down sketch of a ready line inside the video placeholder: stalls, staged
   vehicles, and one lime vehicle travelling the lane. Purely a placeholder illustration. */
function ReadyLineSketch() {
  const stalls = Array.from({ length: 14 }, (_, i) => i);
  const filledTop = new Set([0, 1, 2, 4, 5, 7, 8, 9, 11, 12]);
  const filledBottom = new Set([0, 2, 3, 4, 6, 7, 9, 10, 12, 13]);
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      <g stroke="#343834" strokeWidth="2" fill="none">
        {stalls.map((i) => (
          <line key={`t${i}`} x1={40 + i * 112} y1={110} x2={40 + i * 112} y2={330} />
        ))}
        {stalls.map((i) => (
          <line key={`b${i}`} x1={40 + i * 112} y1={570} x2={40 + i * 112} y2={790} />
        ))}
        <line x1="0" y1="450" x2="1600" y2="450" strokeDasharray="28 22" />
      </g>
      <g fill="#2b2f2b" stroke="#3d423d" strokeWidth="2">
        {stalls.map((i) =>
          filledTop.has(i) ? <rect key={`ct${i}`} x={58 + i * 112} y={140} width={76} height={170} rx={12} /> : null,
        )}
        {stalls.map((i) =>
          filledBottom.has(i) ? <rect key={`cb${i}`} x={58 + i * 112} y={590} width={76} height={170} rx={12} /> : null,
        )}
      </g>
      <g className="ready-line-car">
        <rect x={0} y={402} width={170} height={76} rx={12} fill="none" stroke="#b8f34a" strokeWidth="3" />
      </g>
    </svg>
  );
}
