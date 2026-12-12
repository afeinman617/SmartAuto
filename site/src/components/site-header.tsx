"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { PillLink } from "./ui/pill-link";
import { LanguageSwitcher } from "./language-switcher";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import type { NavGroup } from "@/lib/site";

/*
  Header (Array pattern): sticky translucent white bar; logo left, four dropdown menus centred,
  navy pill CTA right. Each dropdown is a split panel: highlighted intro on the left, links with
  chevrons on the right. Opens on mouse hover (short close delay) or click/Enter; Escape closes
  and returns focus; tabbing out closes. Mobile: menu button opens a full-height panel with
  accordions.
  Note: the blur lives on a sibling layer, not the header itself, because backdrop-filter
  would trap the fixed mobile panel inside the bar.
*/
type HeaderProps = { lang: Locale; nav: NavGroup[]; t: Dictionary["common"]; homeHref: string; contactHref: string };

export function SiteHeader({ lang, nav, t, homeHref, contactHref }: HeaderProps) {
  const [open, setOpen] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  // mobile panel starts right under the header, wherever it currently sits (the announcement
  // bar above it can push it down when the page is at the top)
  const [panelTop, setPanelTop] = useState(68);
  const toggleMobile = () => {
    if (!mobileOpen && headerRef.current) setPanelTop(Math.max(0, headerRef.current.getBoundingClientRect().bottom));
    setMobileOpen((o) => !o);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", mobileOpen);
    return () => document.documentElement.classList.remove("is-locked");
  }, [mobileOpen]);

  useEffect(() => {
    if (open === null && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open !== null) {
        triggers.current[open]?.focus();
        setOpen(null);
      }
      if (mobileOpen) {
        setMobileOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mobileOpen]);

  const closeAll = useCallback(() => {
    setOpen(null);
    setMobileOpen(false);
  }, []);

  const hoverOpen = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 150);
  };

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50">
        <div aria-hidden="true" className="absolute inset-0 border-b border-line/70 bg-white/85 backdrop-blur-md" />
        <div className="container-site relative flex h-[68px] items-center justify-between lg:h-[76px]">
          <Link href={homeHref} onClick={closeAll} aria-label={t.homeLabel} className="shrink-0">
            <Logo priority className="h-[42px] w-auto lg:h-[54px]" />
          </Link>

          <nav aria-label={t.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-2 xl:gap-6">
              {nav.map((group, i) => {
                const isOpen = open === i;
                return (
                  <li
                    key={group.label}
                    className="relative"
                    onPointerEnter={hoverOpen(i)}
                    onPointerLeave={hoverClose}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen((o) => (o === i ? null : o));
                    }}
                  >
                    <button
                      ref={(el) => {
                        triggers.current[i] = el;
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`menu-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[15.5px] font-semibold transition-colors duration-200 ${
                        isOpen ? "bg-slate-100 text-accent-ink" : "text-navy hover:text-accent-ink"
                      }`}
                    >
                      {group.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        strokeWidth={2.2}
                      />
                    </button>

                    {/* Split dropdown panel */}
                    <div
                      id={`menu-${i}`}
                      inert={!isOpen}
                      className={`absolute left-0 top-[calc(100%+14px)] w-[640px] overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_18px_48px_rgba(8,28,73,0.14)] transition-[opacity,transform,visibility] duration-300 ease-out ${
                        i >= 2 ? "lg:-left-40" : ""
                      } ${isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"}`}
                    >
                      {/* bridge so the pointer can cross the gap */}
                      <span aria-hidden="true" className="absolute -top-4 left-0 h-4 w-full" />
                      <div className="grid grid-cols-[38%_62%]">
                        <Link
                          href={group.introHref}
                          onClick={closeAll}
                          className="border-r border-line bg-[linear-gradient(180deg,#fff,#f4f6f9)] p-5 text-[16px] font-semibold leading-6 text-navy hover:bg-slate-50"
                        >
                          {group.intro[0]}
                          <span className="text-accent-ink">{group.intro[1]}</span>
                          {group.intro[2]}
                        </Link>
                        <ul className="p-2.5">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={closeAll}
                                className="group flex items-center justify-between rounded-md px-3.5 py-3 text-[15.5px] font-semibold text-navy transition-colors hover:bg-slate-50 hover:text-accent-ink"
                              >
                                {item.label}
                                <ChevronRight
                                  aria-hidden="true"
                                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                                  strokeWidth={2}
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher lang={lang} label={t.language} />
            <PillLink href={contactHref} onClick={closeAll} className="h-[54px] px-7">
              {t.talkToTeam}
            </PillLink>
          </div>

          <button
            ref={burgerRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            onClick={toggleMobile}
            className="grid size-11 place-items-center rounded-md text-navy lg:hidden"
          >
            {mobileOpen ? <X className="size-7" strokeWidth={2} /> : <Menu className="size-7" strokeWidth={2} />}
          </button>
        </div>
      </header>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        inert={!mobileOpen}
        style={{ top: panelTop }}
        className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white transition-[opacity,transform,visibility] duration-300 ease-out lg:hidden ${
          mobileOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label={t.mobileNav} className="container-site flex min-h-full flex-col pb-8 pt-2">
          <ul>
            {nav.map((group, i) => {
              const isOpen = mobileGroup === i;
              return (
                <li key={group.label} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`m-menu-${i}`}
                    onClick={() => setMobileGroup(isOpen ? null : i)}
                    className={`flex w-full items-center justify-between py-4 text-[18px] font-semibold ${isOpen ? "text-accent-ink" : "text-navy"}`}
                  >
                    {group.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      strokeWidth={2}
                    />
                  </button>
                  <ul id={`m-menu-${i}`} hidden={!isOpen} className="pb-3">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="flex items-center justify-between rounded-md px-3 py-3 text-[16px] font-medium text-navy hover:bg-slate-50"
                        >
                          {item.label}
                          <ChevronRight aria-hidden="true" className="size-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className="mt-8">
            <LanguageSwitcher lang={lang} label={t.language} variant="mobile" />
          </div>
          <PillLink href={contactHref} onClick={closeAll} size="lg" className="mt-4 w-full">
            {t.talkToTeam}
          </PillLink>
        </nav>
      </div>
    </>
  );
}
