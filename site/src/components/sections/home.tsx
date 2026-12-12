import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarRange,
  Car,
  ClipboardCheck,
  Gauge,
  Handshake,
  HardHat,
  KeyRound,
  Layers,
  PlaneTakeoff,
  Puzzle,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  SquareParking,
  Timer,
  TrendingUp,
  Truck,
  UserPlus,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MediaPlaceholder } from "../media-placeholder";
import { SolutionMedia } from "../solution-media";
import { IconTile } from "../ui/icon-tile";
import { PillLink } from "../ui/pill-link";
import { SectionHeading } from "../ui/section-heading";
import { WordRotator } from "../word-rotator";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { getSolutions } from "@/lib/site";

/*
  Homepage sections, in Array's order (structure mirrored; copy, imagery and brand are
  Smart Auto's own). All text comes from the dictionaries in src/i18n/ (English / Spanish).
  Every missing image, logo or figure is a labelled placeholder.
*/
type SectionProps = { t: Dictionary; lang: Locale };

const badge = (t: Dictionary, kind: keyof Dictionary["common"]["kinds"]) => `${t.common.placeholder} · ${t.common.kinds[kind]}`;

/* 1 · Hero: soft colour field, headline + support left, rounded video card right */
export function Hero({ t, lang }: SectionProps) {
  return (
    <section aria-labelledby="hero-title" className="hero-field">
      <div className="container-site grid min-h-[620px] items-center gap-12 py-16 lg:min-h-[740px] lg:grid-cols-2 lg:gap-8 lg:py-0">
        <div className="text-center lg:pr-6 lg:text-left">
          <h1 id="hero-title" className="h-hero text-navy" data-reveal>
            {t.hero.titleBefore}
            <span className="text-accent-ink">{t.hero.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[600px] text-[16px] leading-6 text-navy lg:mx-0" data-reveal>
            {t.hero.text}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start" data-reveal>
            <PillLink href={href(lang, "/solutions")}>{t.hero.primaryCta}</PillLink>
            <PillLink href={href(lang, "/contact")} variant="white">
              {t.hero.secondaryCta}
            </PillLink>
          </div>
        </div>

        <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] shadow-[0_24px_60px_rgba(8,28,73,0.22)]" data-reveal>
          <MediaPlaceholder
            kind="Video"
            badge={badge(t, "Video")}
            tone="dark"
            brief={t.hero.videoBrief}
            compact
            className="absolute inset-0 justify-end pb-6"
          />
          <p className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[15px] font-bold uppercase leading-snug tracking-[0.08em] text-white/90 sm:text-[19px]">
            {t.hero.videoOverlay[0]}
            <br />
            {t.hero.videoOverlay[1]}
          </p>
        </div>
      </div>
    </section>
  );
}

/* 3 · Flexible workforce: animated heading + four cards (Array's stat row, without invented numbers) */
export function FlexibleWorkforce({ t, lang }: SectionProps) {
  return (
    <section aria-labelledby="flex-title" className="bg-[linear-gradient(#f4f6f9,#e8edf2)] pb-[60px] pt-[74px]">
      <div className="container-site">
        <h2 id="flex-title" className="h-section text-center text-navy" data-reveal>
          {t.flex.titleBefore}
          <WordRotator words={t.flex.words} />
          {t.flex.titleAfter}
        </h2>
        <ul className="mx-auto mt-12 grid max-w-[1240px] gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[86px] lg:px-6">
          {t.flex.cards.map((c) => (
            <li
              key={c.title}
              data-reveal
              className="rounded-[14px] border border-line bg-white/90 px-5 py-6 text-center shadow-[var(--shadow-card)]"
            >
              <p className="text-[22px] font-semibold tracking-[-0.02em] text-navy">{c.title}</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-navy/85">{c.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-11 text-center" data-reveal>
          <PillLink href={href(lang, "/solutions/flexible-workforce")} className="h-[54px] px-8">
            {t.flex.cta}
          </PillLink>
        </div>
      </div>
    </section>
  );
}

/* 4 · The problem: three icon cards */
const CHALLENGE_ICONS: LucideIcon[] = [CalendarRange, Timer, Users];
export function Challenge({ t }: SectionProps) {
  return (
    <section aria-labelledby="challenge-title" className="bg-white py-20">
      <div className="container-site">
        <SectionHeading
          id="challenge-title"
          before={t.challenge.before}
          accent={t.challenge.accent}
          after={t.challenge.after}
          tone="ink"
          className="max-w-[620px]"
        />
        <ul className="mx-auto mt-14 grid max-w-[1046px] gap-3 md:grid-cols-3">
          {t.challenge.items.map((text, i) => (
            <li key={text} data-reveal className="flex gap-4 rounded-[14px] border border-line bg-white p-7">
              <IconTile icon={CHALLENGE_ICONS[i]} size="sm" />
              <p className="text-[15.5px] leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 5 · The Smart Auto Approach: five steps (to confirm with the company before publishing) */
const STEP_ICONS: LucideIcon[] = [Search, UserPlus, Send, Gauge, RefreshCw];
export function Approach({ t }: SectionProps) {
  return (
    <section aria-labelledby="approach-title" className="bg-white pb-20">
      <div className="container-site">
        <SectionHeading
          id="approach-title"
          before={t.approach.before}
          accent={t.approach.accent}
          tone="ink"
          className="max-w-[760px]"
          intro={t.approach.intro}
        />
        <ol className="mx-auto mt-6 grid max-w-[1060px] gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {t.approach.steps.map((s, i) => (
            <li key={s.title} data-reveal className="rounded-[14px] border border-line bg-white p-6">
              <div className="flex items-center gap-3">
                <IconTile icon={STEP_ICONS[i]} tone="accent" shape="circle" size="sm" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                  {t.approach.step} {i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-6 text-ink/85">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-center text-[12px] text-muted">{t.approach.note}</p>
      </div>
    </section>
  );
}

/* 6 · Accountability banner (Array's dark promo banner) */
export function AccountabilityBanner({ t, lang }: SectionProps) {
  return (
    <section aria-labelledby="banner-title" className="bg-white pb-16">
      <div className="container-site">
        <div
          data-reveal
          className="relative grid overflow-hidden rounded-[10px] bg-[linear-gradient(100deg,#0b2d6e_0%,#081c49_40%,#050f2b_100%)] text-white md:grid-cols-[1.25fr_1fr]"
        >
          <div className="p-8 sm:p-14">
            <h2 id="banner-title" className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.2] tracking-[-0.02em]">
              {t.banner.title}
            </h2>
            <p className="mt-4 text-[16px] text-white/85">{t.banner.text}</p>
            <PillLink href={href(lang, "/approach#accountability")} variant="accent" className="mt-8 h-12 px-7">
              {t.banner.cta}
            </PillLink>
          </div>
          <div className="relative aspect-[16/9] md:aspect-auto md:min-h-[220px]">
            <Image
              src="/media/photos/supervisor-crew-lead-ready-line.jpg"
              alt={t.banner.imageAlt}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-[38%_center]"
            />
            {/* soft blend from the navy panel into the photo on desktop */}
            <span aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-[#081c49] to-transparent md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 7 · Solutions: illustrated cards with white pill buttons */
export function Solutions({ t, lang }: SectionProps) {
  const labels = {
    animatedIllustration: t.common.animatedIllustration,
    illustrative: t.common.illustrative,
    placeholderBadge: badge(t, "Illustration"),
  };
  return (
    <section aria-labelledby="solutions-title" className="bg-white pb-24 pt-4">
      <div className="container-site">
        <SectionHeading
          id="solutions-title"
          before={t.solutionsSection.before}
          accent={t.solutionsSection.accent}
          className="max-w-[900px]"
          intro={t.solutionsSection.intro}
        />
        <ul className="mt-6 flex flex-wrap justify-center gap-4">
          {getSolutions(t, lang).map((s) => (
            <li
              key={s.slug}
              data-reveal
              className="flex w-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_10px_30px_rgba(8,28,73,0.08)] ring-1 ring-line/70 sm:w-[calc(50%-8px)] lg:w-[326px]"
            >
              <SolutionMedia solution={s} labels={labels} className="h-[180px]" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[20px] font-medium tracking-[-0.02em] text-navy">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-ink/85">{s.short}</p>
                <div className="mt-auto pt-7 text-center">
                  <PillLink href={s.href} variant="white" className="h-11 w-[88%] text-[14px]">
                    {s.cta}
                  </PillLink>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type ListItem = { icon: LucideIcon; label: string };
function ListCard({ title, items }: { title: string; items: ListItem[] }) {
  return (
    <div data-reveal className="rounded-[14px] border border-line bg-white p-7">
      <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">{title}</h3>
      <ul className="mt-4 grid gap-1">
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-4 py-1.5">
            <IconTile icon={it.icon} tone="accent" size="md" />
            <span className="text-[18px] font-medium tracking-[-0.01em] text-navy">{it.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 8 · Industries + roles: two list cards with tinted icons */
const INDUSTRY_ICONS: LucideIcon[] = [Car, PlaneTakeoff, Truck];
const ROLE_ICONS: LucideIcon[] = [Sparkles, KeyRound, SquareParking, ClipboardCheck, Handshake, HardHat];
export function Industries({ t, lang }: SectionProps) {
  const industries = t.industries.industryItems.map((label, i) => ({ icon: INDUSTRY_ICONS[i], label }));
  const roles = t.industries.roleItems.map((label, i) => ({ icon: ROLE_ICONS[i], label }));
  return (
    <section aria-labelledby="industries-title" className="bg-slate-50 py-20">
      <div className="container-site">
        <SectionHeading
          id="industries-title"
          before={t.industries.before}
          accent={t.industries.accent}
          className="max-w-[820px]"
          intro={t.industries.intro}
        />
        <p className="mt-10 text-center text-[18px] font-semibold text-ink" data-reveal>
          {t.industries.lead}
        </p>
        <div className="mx-auto mt-5 grid max-w-[1070px] gap-3 md:grid-cols-2">
          <ListCard title={t.industries.industriesTitle} items={industries} />
          <ListCard title={t.industries.rolesTitle} items={roles} />
        </div>
        <div className="mt-6 text-center" data-reveal>
          <PillLink href={href(lang, "/company#industries")} className="h-[54px] px-8">
            {t.industries.cta}
          </PillLink>
        </div>
      </div>
    </section>
  );
}

/* 9 · Positioning: "More than staffing" three centred cards */
const POSITIONING_ICONS: LucideIcon[] = [Puzzle, TrendingUp, Layers];
export function Positioning({ t }: SectionProps) {
  return (
    <section aria-labelledby="positioning-title" className="bg-white py-20">
      <div className="container-site">
        <SectionHeading id="positioning-title" before={t.positioning.title} className="max-w-[600px]" />
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {t.positioning.items.map((it, i) => (
            <li key={it.title} data-reveal className="rounded-[14px] border border-line bg-white px-8 py-9 text-center shadow-[var(--shadow-card)]">
              <div className="flex justify-center">
                <IconTile icon={POSITIONING_ICONS[i]} />
              </div>
              <h3 className="mt-5 text-[22px] font-medium tracking-[-0.02em] text-navy">{it.title}</h3>
              <p className="mx-auto mt-2 max-w-[34ch] text-[15.5px] leading-6 text-ink">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 10 · People + clients: two columns of image cards */
export function Partnership({ t, lang }: SectionProps) {
  const featured = getSolutions(t, lang).filter((s) =>
    ["vehicle-cleaning-preparation", "fleet-movement", "customer-guest-services"].includes(s.slug),
  );
  return (
    <section aria-labelledby="partnership-title" className="bg-slate-50 py-20">
      <div className="container-site">
        <SectionHeading
          id="partnership-title"
          before={t.partnership.title}
          className="max-w-[820px]"
          intro={<span className="text-[18px] text-muted">{t.partnership.intro}</span>}
        />
        <div className="mx-auto mt-14 grid max-w-[1060px] gap-x-5 gap-y-4 md:grid-cols-2">
          <h3 className="text-center text-[24px] font-semibold tracking-[-0.02em] text-navy md:order-1">{t.partnership.peopleTitle}</h3>
          <h3 className="hidden text-center text-[24px] font-semibold tracking-[-0.02em] text-navy md:order-2 md:block">
            {t.partnership.opsTitle}
          </h3>

          <div className="mt-8 grid gap-4 md:order-3">
            {t.partnership.peopleBriefs.map((b) => (
              <div key={b} data-reveal className="relative aspect-[3/2] overflow-hidden rounded-[12px] shadow-[var(--shadow-card)]">
                <MediaPlaceholder kind="Photo" badge={badge(t, "Photo")} brief={b} className="absolute inset-0" />
              </div>
            ))}
            <div className="mt-2 text-center">
              <PillLink href={href(lang, "/careers")} className="h-[54px] px-10">
                {t.partnership.careersCta}
              </PillLink>
            </div>
          </div>

          <h3 className="mt-10 text-center text-[24px] font-semibold tracking-[-0.02em] text-navy md:hidden">{t.partnership.opsTitle}</h3>
          <div className="mt-8 grid gap-4 md:order-4">
            {featured.map((s) => (
              <Link
                key={s.slug}
                href={s.href}
                data-reveal
                className="group relative block aspect-[3/2] overflow-hidden rounded-[12px] shadow-[var(--shadow-card)]"
              >
                <MediaPlaceholder
                  kind="Photo"
                  badge={badge(t, "Photo")}
                  tone="dark"
                  brief={s.imageBrief}
                  className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[linear-gradient(transparent,rgba(5,9,25,0.75))] p-6 pt-16">
                  <span>
                    <span className="block text-[15px] font-semibold text-white/90">{s.tagline}</span>
                    <span className="mt-1 block text-[26px] font-bold leading-tight tracking-[-0.02em] text-white">{s.title}</span>
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-navy transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
            <div className="mt-2 text-center">
              <PillLink href={href(lang, "/solutions")} className="h-[54px] px-10">
                {t.partnership.solutionsCta}
              </PillLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11 · CTA box */
export function CtaBox({ t, lang }: SectionProps) {
  return (
    <section aria-labelledby="cta-title" className="bg-white px-2 py-20">
      <div
        data-reveal
        className="relative mx-auto max-w-[1424px] overflow-hidden rounded-[10px] bg-[linear-gradient(90deg,#00a3ed_0%,#0566b8_42%,#081c49_100%)] px-6 py-20 text-white sm:px-12"
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:154px_154px] [mask-image:linear-gradient(90deg,transparent,#000_60%)]"
        />
        <div className="relative max-w-[720px]">
          <h2 id="cta-title" className="text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.2] tracking-[-0.02em]">
            {t.cta.title}
          </h2>
          <p className="mt-4 text-[clamp(1.125rem,1.7vw,1.5rem)] font-medium tracking-[-0.02em]">{t.cta.text}</p>
          <PillLink href={href(lang, "/contact")} size="lg" className="mt-10 bg-navy-deep">
            {t.cta.button}
          </PillLink>
        </div>
      </div>
    </section>
  );
}
