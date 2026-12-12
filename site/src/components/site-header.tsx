"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "./button-link";
import { MediaPlaceholder } from "./media-placeholder";
import { Wordmark } from "./wordmark";
import { contactNav, primaryNav, solutionHref, solutions } from "@/lib/site";

/*
  Header
  - Desktop (>=1024px): wordmark on column 1, nav starting on column 5 of the 12-col grid,
    Contact Us on the right. "Solutions" opens a full-width split mega-menu (Array pattern:
    intro panel left, numbered links centre, image preview right that follows the hovered link).
    Opens on mouse hover (with a short close delay) or click/Enter; Escape or leaving with Tab closes.
  - Mobile: "Menu" opens a full-screen carbon overlay with large links; Solutions expands inline.
*/
export function SiteHeader() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutions, setMobileSolutions] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // hairline + solid background once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll behind the mobile overlay
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", mobileOpen);
    return () => document.documentElement.classList.remove("is-locked");
  }, [mobileOpen]);

  const closeAll = useCallback(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, []);

  // Escape closes whichever menu is open and returns focus to its trigger
  useEffect(() => {
    if (!megaOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (megaOpen) {
        setMegaOpen(false);
        triggerRef.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen, mobileOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };
  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") openMega();
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") scheduleClose();
  };

  const dark = mobileOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,border-color] duration-500 ${
          dark ? "bg-carbon text-ivory" : "bg-ivory text-carbon"
        } border-b ${scrolled || megaOpen ? (dark ? "border-line-dark" : "border-line") : "border-transparent"}`}
      >
        <div className="shell grid-12 h-[68px] items-center lg:h-[84px]">
          <Link
            href="/"
            onClick={closeAll}
            className="col-span-6 justify-self-start lg:col-span-3"
            aria-label="Smart Auto, home"
          >
            <Wordmark tone={dark ? "dark" : "light"} />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="col-span-9 hidden items-center lg:col-start-5 lg:col-end-13 lg:flex">
            <ul className="flex items-center gap-[clamp(20px,2.4vw,40px)]">
              {primaryNav.map((item) =>
                item.menu ? (
                  <li
                    key={item.label}
                    onPointerEnter={onPointerEnter}
                    onPointerLeave={onPointerLeave}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setMegaOpen(false);
                    }}
                  >
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="solutions-menu"
                      onClick={() => (megaOpen ? setMegaOpen(false) : openMega())}
                      className="link-draw inline-flex items-center gap-2 py-1 font-display text-[15.5px] font-medium tracking-[-0.01em]"
                    >
                      {item.label}
                      <svg
                        viewBox="0 0 10 6"
                        aria-hidden="true"
                        className={`h-[6px] w-[10px] transition-transform duration-300 ease-expo ${megaOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      >
                        <path d="M1 1l4 4 4-4" />
                      </svg>
                    </button>

                    {/* Mega-menu: positioned against the header, full width */}
                    <div
                      id="solutions-menu"
                      inert={!megaOpen}
                      className={`absolute inset-x-0 top-full border-b border-line bg-ivory transition-[clip-path,opacity] duration-500 ease-expo ${
                        megaOpen
                          ? "visible opacity-100 [clip-path:inset(0_0_0_0)]"
                          : "invisible opacity-0 [clip-path:inset(0_0_100%_0)]"
                      }`}
                    >
                      <div className="shell grid-12 py-12">
                        <div className="col-span-3 flex flex-col justify-between pr-6">
                          <div>
                            <p className="label-mono text-stone-ink">Solutions</p>
                            <p className="mt-5 font-display text-[28px] font-medium leading-[1.08] tracking-[-0.03em]">
                              The workforce behind every stage of the rental cycle.
                            </p>
                          </div>
                          <Link
                            href="/solutions"
                            onClick={closeAll}
                            className="group mt-10 inline-flex items-center gap-3 font-display text-[15px] font-medium"
                          >
                            <span className="link-draw pb-0.5">All solutions</span>
                            <Arrow />
                          </Link>
                        </div>

                        <ul className="col-span-5 col-start-5 border-t border-line" onPointerLeave={() => setActive(0)}>
                          {solutions.map((s, i) => (
                            <li
                              key={s.slug}
                              className={`border-b border-line transition-[opacity,transform] duration-500 ease-expo ${
                                megaOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                              }`}
                              style={{ transitionDelay: megaOpen ? `${80 + i * 40}ms` : "0ms" }}
                            >
                              <Link
                                href={solutionHref(s)}
                                onClick={closeAll}
                                onPointerEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-2 py-4"
                              >
                                <span className="label-mono text-stone-ink">{s.index}</span>
                                <span>
                                  <span className="block font-display text-[22px] font-medium tracking-[-0.02em] transition-transform duration-500 ease-expo group-hover:translate-x-2 group-focus-visible:translate-x-2">
                                    {s.title}
                                  </span>
                                  <span
                                    className={`block overflow-hidden text-[14px] leading-snug text-stone-ink transition-[max-height,opacity,margin] duration-500 ease-expo ${
                                      active === i ? "mt-1.5 max-h-12 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                                  >
                                    {s.short}
                                  </span>
                                </span>
                                <Arrow
                                  className={`transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>

                        {/* Preview follows the hovered/focused solution */}
                        <div className="relative col-span-3 col-start-10 aspect-[4/5]" aria-hidden="true">
                          {solutions.map((s, i) => (
                            <MediaPlaceholder
                              key={s.slug}
                              brief={s.imageBrief}
                              className={`absolute inset-0 rounded-xs transition-opacity duration-500 ${
                                active === i ? "opacity-100" : "opacity-0"
                              }`}
                            >
                              <span className="absolute inset-0 grid place-items-center font-display text-[120px] font-medium tracking-[-0.05em] text-line-dark">
                                {s.index}
                              </span>
                            </MediaPlaceholder>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className="link-draw py-1 font-display text-[15.5px] font-medium tracking-[-0.01em]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>

            <Link
              href={contactNav.href}
              onClick={closeAll}
              className="group ml-auto inline-flex h-11 items-center gap-3 rounded-xs bg-carbon px-5 font-display text-[15px] font-medium text-ivory transition-colors duration-300 hover:bg-carbon-2"
            >
              {contactNav.label}
              <Arrow />
            </Link>
          </nav>

          {/* Mobile trigger */}
          <button
            ref={burgerRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="col-span-6 inline-flex items-center gap-3 justify-self-end py-2 lg:hidden"
          >
            <span className="label-mono">{mobileOpen ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-[10px] w-[22px]">
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-expo ${
                  mobileOpen ? "top-[4px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-expo ${
                  mobileOpen ? "top-[4px] -rotate-45" : "top-[8.5px]"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Desktop scrim under the open mega-menu */}
      <div
        aria-hidden="true"
        onClick={() => setMegaOpen(false)}
        className={`fixed inset-0 z-40 hidden bg-carbon/25 transition-opacity duration-500 lg:block ${
          megaOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        inert={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col bg-carbon pt-[68px] text-ivory transition-[clip-path] duration-700 ease-expo lg:hidden ${
          mobileOpen ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Mobile" className="shell flex flex-1 flex-col overflow-y-auto pb-8 pt-6">
          <ul className="border-t border-line-dark">
            {primaryNav.map((item) =>
              item.menu ? (
                <li key={item.label} className="border-b border-line-dark">
                  <button
                    type="button"
                    aria-expanded={mobileSolutions}
                    aria-controls="mobile-solutions"
                    onClick={() => setMobileSolutions((o) => !o)}
                    className="flex w-full items-center justify-between py-5 font-display text-[34px] font-medium tracking-[-0.03em]"
                  >
                    {item.label}
                    <span aria-hidden="true" className="label-mono text-lime">
                      {mobileSolutions ? "−" : "+"}
                    </span>
                  </button>
                  <ul
                    id="mobile-solutions"
                    hidden={!mobileSolutions}
                    className="pb-5"
                  >
                    {solutions.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={solutionHref(s)}
                          onClick={closeAll}
                          className="grid grid-cols-[2.5rem_1fr] items-baseline py-2.5 text-[17px] text-ivory/85"
                        >
                          <span className="label-mono text-ivory/50">{s.index}</span>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/solutions" onClick={closeAll} className="label-mono mt-2 inline-block py-2 text-lime">
                        All solutions →
                      </Link>
                    </li>
                  </ul>
                </li>
              ) : (
                <li key={item.label} className="border-b border-line-dark">
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    className="block py-5 font-display text-[34px] font-medium tracking-[-0.03em]"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <Link
            href={contactNav.href}
            onClick={closeAll}
            className="group mt-auto inline-flex h-[56px] items-center justify-between rounded-xs bg-lime px-6 font-display text-[16px] font-medium text-carbon"
          >
            {contactNav.label}
            <Arrow />
          </Link>
        </nav>
      </div>
    </>
  );
}
