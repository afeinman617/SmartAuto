"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/i18n/config";

/*
  English / Español dropdown. Links to the same page in the other language (swaps the /en or
  /es prefix) and saves the choice in a cookie so src/proxy.ts sends the visitor back to it.
  Keyboard: Enter/Space opens, Escape closes and returns focus; clicking outside closes.
*/
// Remember the choice for a year; src/proxy.ts reads it on un-prefixed URLs.
function saveLocale(target: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ lang, label, variant = "header" }: { lang: Locale; label: string; variant?: "header" | "mobile" }) {
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pathFor = (target: Locale) => {
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  };
  const remember = (target: Locale) => {
    saveLocale(target);
    setOpen(false);
  };

  const mobile = variant === "mobile";
  return (
    <div ref={root} className={`relative ${mobile ? "w-full" : ""}`}>
      <button
        ref={button}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${localeNames[lang]}`}
        onClick={() => setOpen((o) => !o)}
        className={
          mobile
            ? "flex w-full items-center justify-between rounded-full border border-line px-5 py-3 text-[16px] font-semibold text-navy"
            : `inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-[14.5px] font-semibold transition-colors ${
                open ? "bg-slate-100 text-accent-ink" : "text-navy hover:text-accent-ink"
              }`
        }
      >
        <span className="inline-flex items-center gap-2">
          <Globe aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
          {mobile ? localeNames[lang] : lang.toUpperCase()}
        </span>
        <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={2.2} />
      </button>
      <ul
        hidden={!open}
        className={`absolute z-10 mt-2 min-w-[170px] overflow-hidden rounded-[10px] border border-line bg-white p-1.5 shadow-[0_18px_48px_rgba(8,28,73,0.14)] ${
          mobile ? "bottom-full left-0 mb-2 w-full" : "right-0 top-full"
        }`}
      >
        {locales.map((l) => (
          <li key={l}>
            {/* plain <a>: a language switch is a full page load (the root layout changes) */}
            <a
              href={pathFor(l)}
              hrefLang={l}
              lang={l}
              onClick={() => remember(l)}
              aria-current={l === lang ? "true" : undefined}
              className="flex items-center justify-between gap-4 rounded-md px-3 py-2.5 text-[15px] font-semibold text-navy hover:bg-slate-50 hover:text-accent-ink"
            >
              {localeNames[l]}
              {l === lang && <Check aria-hidden="true" className="size-4 text-accent-ink" strokeWidth={2.4} />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
