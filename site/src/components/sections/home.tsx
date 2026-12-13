import Image from "next/image";
import {
  Car,
  ClipboardCheck,
  Gauge,
  Handshake,
  HardHat,
  KeyRound,
  PlaneTakeoff,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  SquareParking,
  Truck,
  UserPlus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HeroScene } from "../illustrations/hero-scene";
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

/* 1 · Hero: full-width animated ready line (HeroScene) behind the headline; a white fade on
   the left (top on mobile) keeps the text readable. */
export function Hero({ t, lang }: SectionProps) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-slate-100">
      <div className="absolute inset-0 -z-20 max-lg:top-auto max-lg:h-[300px]">
        <HeroScene label={t.hero.sceneLabel} />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#fff_0%,#fff_55%,rgba(255,255,255,0.4)_72%,rgba(255,255,255,0)_85%)] lg:bg-[linear-gradient(90deg,#fff_0%,#fff_30%,rgba(255,255,255,0.88)_42%,rgba(255,255,255,0)_62%)]"
      />
      <div className="container-site flex min-h-[640px] items-start pb-[320px] pt-14 lg:min-h-[680px] lg:items-center lg:pb-16 lg:pt-16">
        <div className="max-w-[540px]">
          <p className="inline-flex items-center gap-2 rounded-full bg-accent-tint px-3.5 py-1.5 text-[13px] font-semibold text-accent-ink ring-1 ring-accent-line" data-reveal>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {t.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-navy" data-reveal>
            {t.hero.titleBefore}
            <span className="text-accent-ink">{t.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-[480px] text-[17px] leading-7 text-ink" data-reveal>
            {t.hero.text}
          </p>
          <div className="mt-9 flex flex-wrap gap-3" data-reveal>
            <PillLink href={href(lang, "/solutions")} className="h-[52px] px-7">
              {t.hero.primaryCta}
            </PillLink>
            <PillLink href={href(lang, "/contact")} variant="white" className="h-[52px] px-7">
              {t.hero.secondaryCta}
            </PillLink>
          </div>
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

/* 5 · The Smart Auto Approach: five steps (to confirm with the company before publishing) */
const STEP_ICONS: LucideIcon[] = [Search, UserPlus, Send, Gauge, RefreshCw];
export function Approach({ t }: SectionProps) {
  return (
    <section aria-labelledby="approach-title" className="bg-white py-20">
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
