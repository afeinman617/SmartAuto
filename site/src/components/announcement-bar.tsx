import { PillLink } from "./ui/pill-link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";

// Top announcement strip (Array pattern: dark gradient bar, headline + subline, accent pill).
export function AnnouncementBar({ lang, t }: { lang: Locale; t: Dictionary["announcement"] }) {
  return (
    <div className="bg-[linear-gradient(90deg,#050f2b_0%,#081c49_45%,#050f2b_100%)] text-white">
      <div className="container-site flex flex-col items-center gap-3 py-3 text-center sm:flex-row sm:justify-between sm:gap-6 sm:py-2.5 sm:text-left">
        <div>
          <p className="text-[17px] font-bold leading-tight tracking-[-0.01em] sm:text-[20px]">
            {t.title}
          </p>
          <p className="mt-0.5 text-[12px] text-white/80">
            {t.text}
          </p>
        </div>
        <PillLink href={href(lang, "/contact")} variant="accent" className="shrink-0">
          {t.cta}
        </PillLink>
      </div>
    </div>
  );
}
