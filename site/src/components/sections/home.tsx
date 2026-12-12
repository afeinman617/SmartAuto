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
import { solutionHref, solutions } from "@/lib/site";

/*
  Homepage sections, in Array's order (structure mirrored; copy, imagery and brand are
  Smart Auto's own). Every missing image, logo or figure is a labelled placeholder.
*/

/* 1 · Hero: soft colour field, headline + support left, rounded video card right */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-field">
      <div className="container-site grid min-h-[620px] items-center gap-12 py-16 lg:min-h-[740px] lg:grid-cols-2 lg:gap-8 lg:py-0">
        <div className="text-center lg:pr-6 lg:text-left">
          <h1 id="hero-title" className="h-hero text-navy" data-reveal>
            The Workforce Behind <span className="text-accent-ink">Better Operations</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[600px] text-[16px] leading-6 text-navy lg:mx-0" data-reveal>
            Smart Auto delivers specialized automotive workforce solutions that help businesses operate efficiently,
            adapt to changing demand and keep their fleets moving.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start" data-reveal>
            <PillLink href="/solutions">Explore Our Solutions</PillLink>
            <PillLink href="/contact" variant="white">
              Let&rsquo;s Talk
            </PillLink>
          </div>
        </div>

        <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] shadow-[0_24px_60px_rgba(8,28,73,0.22)]" data-reveal>
          <MediaPlaceholder
            kind="Video"
            tone="dark"
            brief="Hero film: aerial and ground footage of an airport ready line, crews cleaning and staging vehicles"
            compact
            className="absolute inset-0 justify-end pb-6"
          />
          <p className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[15px] font-bold uppercase leading-snug tracking-[0.08em] text-white/90 sm:text-[19px]">
            Keeping fleets
            <br />
            rental-ready
          </p>
        </div>
      </div>
    </section>
  );
}

const LOGO_SLOTS = Array.from({ length: 8 }, (_, i) => i);
function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden || undefined}>
      {LOGO_SLOTS.map((i) => (
        <li key={i}>
          <MediaPlaceholder kind="Logo" brief="Client logo" compact className="h-[72px] w-[184px] rounded-[10px]" />
        </li>
      ))}
    </ul>
  );
}

/* 2 · Logo strip: placeholders until approved client logos exist (no invented clients) */
export function LogoStrip() {
  return (
    <section aria-labelledby="logos-title" className="bg-white py-10">
      <h2 id="logos-title" className="px-5 text-center text-[20px] font-semibold tracking-[-0.015em] text-navy">
        Built for Rental Car, Airport and Fleet Operations
      </h2>
      <div className="marquee mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] text-muted">Client logos shown as placeholders until approved logos are supplied.</p>
    </section>
  );
}

/* 3 · Flexible workforce: animated heading + four cards (Array's stat row, without invented numbers) */
export function FlexibleWorkforce() {
  const cards = [
    { title: "Seasonal Peaks", text: "Extra coverage for spring break, summer travel and holiday periods." },
    { title: "Event Surges", text: "Short-notice staffing when conventions, games or weather drive volume." },
    { title: "Unexpected Volume", text: "Fast backfill when returns spike or a shift comes up short." },
    { title: "Special Projects", text: "Teams for fleet defleets, transfers, audits and new-location openings." },
  ];
  return (
    <section aria-labelledby="flex-title" className="bg-[linear-gradient(#f4f6f9,#e8edf2)] pb-[60px] pt-[74px]">
      <div className="container-site">
        <h2 id="flex-title" className="h-section text-center text-navy" data-reveal>
          A Workforce That <WordRotator words={["Flexes", "Scales", "Adapts"]} /> With Demand.
        </h2>
        <ul className="mx-auto mt-12 grid max-w-[1240px] gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[86px] lg:px-6">
          {cards.map((c) => (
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
          <PillLink href="/solutions/flexible-workforce" className="h-[54px] px-8">
            See Flexible Workforce Solutions
          </PillLink>
        </div>
      </div>
    </section>
  );
}

/* 4 · The problem: three icon cards */
export function Challenge() {
  const items = [
    { icon: CalendarRange, text: "Rental demand swings with travel seasons, holidays and events, but most labor plans are built for an average day." },
    { icon: Timer, text: "When cleaning or shuttling falls behind, vehicles sit unready and customers wait at the counter for cars that aren't prepared." },
    { icon: Users, text: "Recruiting, training and retaining frontline staff pulls managers away from running the operation itself." },
  ];
  return (
    <section aria-labelledby="challenge-title" className="bg-white py-20">
      <div className="container-site">
        <SectionHeading id="challenge-title" before="Rental Operations Have a " accent="Workforce" after=" Problem" tone="ink" className="max-w-[560px]" />
        <ul className="mx-auto mt-14 grid max-w-[1046px] gap-3 md:grid-cols-3">
          {items.map((it) => (
            <li key={it.text} data-reveal className="flex gap-4 rounded-[14px] border border-line bg-white p-7">
              <IconTile icon={it.icon} size="sm" />
              <p className="text-[15.5px] leading-6 text-muted">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 5 · The Smart Auto Approach: five steps (to confirm with the company before publishing) */
export function Approach() {
  const steps = [
    { icon: Search, title: "Understand", text: "Identify client requirements and operational needs." },
    { icon: UserPlus, title: "Recruit", text: "Source personnel appropriate for the assignment." },
    { icon: Send, title: "Deploy", text: "Provide workforce coverage based on operational demand." },
    { icon: Gauge, title: "Manage", text: "Support workforce performance and service consistency." },
    { icon: RefreshCw, title: "Adapt", text: "Adjust staffing as business requirements change." },
  ];
  return (
    <section aria-labelledby="approach-title" className="bg-white pb-20">
      <div className="container-site">
        <SectionHeading
          id="approach-title"
          before="The Smart Auto Approach Is Built to "
          accent="Keep Your Fleet Moving"
          tone="ink"
          className="max-w-[760px]"
          intro="A simple, repeatable process that connects the right people to your operation and keeps coverage aligned with demand."
        />
        <ol className="mx-auto mt-6 grid max-w-[1060px] gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="rounded-[14px] border border-line bg-white p-6">
              <div className="flex items-center gap-3">
                <IconTile icon={s.icon} tone="accent" shape="circle" size="sm" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">Step {i + 1}</span>
              </div>
              <h3 className="mt-4 text-[18px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-6 text-ink/85">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-center text-[12px] text-muted">Process steps shown for review; to be confirmed with Smart Auto before publication.</p>
      </div>
    </section>
  );
}

/* 6 · Accountability banner (Array's dark promo banner) */
export function AccountabilityBanner() {
  return (
    <section aria-labelledby="banner-title" className="bg-white pb-16">
      <div className="container-site">
        <div
          data-reveal
          className="relative grid overflow-hidden rounded-[10px] bg-[linear-gradient(100deg,#0b2d6e_0%,#081c49_40%,#050f2b_100%)] text-white md:grid-cols-[1.25fr_1fr]"
        >
          <div className="p-8 sm:p-14">
            <h2 id="banner-title" className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.2] tracking-[-0.02em]">
              Built for Performance. Designed for Accountability.
            </h2>
            <p className="mt-4 text-[16px] text-white/85">Attendance, productivity, quality and consistency, managed on every shift.</p>
            <PillLink href="/approach#accountability" variant="accent" className="mt-8 h-12 px-7">
              Explore Our Approach
            </PillLink>
          </div>
          <div className="relative min-h-[220px]">
            <MediaPlaceholder
              kind="Photo"
              tone="dark"
              brief="Supervisor reviewing a shift checklist on a tablet beside a ready line"
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 7 · Solutions: illustrated cards with white pill buttons */
export function Solutions() {
  return (
    <section aria-labelledby="solutions-title" className="bg-white pb-24 pt-4">
      <div className="container-site">
        <SectionHeading
          id="solutions-title"
          before="Workforce Solutions for Every Stage of the "
          accent="Rental Cycle"
          className="max-w-[900px]"
          intro="From the return lane to the ready line, Smart Auto provides the people behind each step of your operation."
        />
        <ul className="mt-6 flex flex-wrap justify-center gap-4">
          {solutions.map((s) => (
            <li
              key={s.slug}
              data-reveal
              className="flex w-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_10px_30px_rgba(8,28,73,0.08)] ring-1 ring-line/70 sm:w-[calc(50%-8px)] lg:w-[326px]"
            >
              <SolutionMedia solution={s} className="h-[180px]" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[20px] font-medium tracking-[-0.02em] text-navy">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-ink/85">{s.short}</p>
                <div className="mt-auto pt-7 text-center">
                  <PillLink href={solutionHref(s)} variant="white" className="h-11 w-[88%] text-[14px]">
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
export function Industries() {
  const industries = [
    { icon: Car, label: "Rental Car Companies" },
    { icon: PlaneTakeoff, label: "Airport Rental Car Facilities" },
    { icon: Truck, label: "Automotive Fleet Operations" },
  ];
  const roles = [
    { icon: Sparkles, label: "Vehicle Cleaners & Detailers" },
    { icon: KeyRound, label: "Shuttlers & Drivers" },
    { icon: SquareParking, label: "Lot & Ready-Line Attendants" },
    { icon: ClipboardCheck, label: "Inventory & Check-In Support" },
    { icon: Handshake, label: "Customer Greeters" },
    { icon: HardHat, label: "General Labor" },
  ];
  return (
    <section aria-labelledby="industries-title" className="bg-slate-50 py-20">
      <div className="container-site">
        <SectionHeading
          id="industries-title"
          before="Where Smart Auto Delivers "
          accent="Impact"
          className="max-w-[820px]"
          intro="Smart Auto is built for automotive operations where vehicle readiness and workforce reliability directly shape the customer experience."
        />
        <p className="mt-10 text-center text-[18px] font-semibold text-ink" data-reveal>
          Industries &amp; Roles We Support:
        </p>
        <div className="mx-auto mt-5 grid max-w-[1070px] gap-3 md:grid-cols-2">
          <ListCard title="Industries" items={industries} />
          <ListCard title="Roles we staff" items={roles} />
        </div>
        <div className="mt-6 text-center" data-reveal>
          <PillLink href="/company#industries" className="h-[54px] px-8">
            Explore Industries
          </PillLink>
        </div>
      </div>
    </section>
  );
}

/* 9 · Positioning: "More than staffing" three centred cards */
export function Positioning() {
  const items = [
    { icon: Puzzle, title: "Embedded, Not Bolted On", text: "Our teams work inside your operation, to your standards and your schedule." },
    { icon: TrendingUp, title: "Scaled to Your Demand", text: "Coverage expands for peak periods and contracts when volume settles." },
    { icon: Layers, title: "One Accountable Partner", text: "One partner for recruiting, deployment and day-to-day workforce management." },
  ];
  return (
    <section aria-labelledby="positioning-title" className="bg-white py-20">
      <div className="container-site">
        <SectionHeading id="positioning-title" before="More Than Staffing. An Extension of Your Operations." className="max-w-[600px]" />
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <li key={it.title} data-reveal className="rounded-[14px] border border-line bg-white px-8 py-9 text-center shadow-[var(--shadow-card)]">
              <div className="flex justify-center">
                <IconTile icon={it.icon} />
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
export function Partnership() {
  const featured = solutions.filter((s) => ["vehicle-cleaning-preparation", "fleet-movement", "customer-guest-services"].includes(s.slug));
  return (
    <section aria-labelledby="partnership-title" className="bg-slate-50 py-20">
      <div className="container-site">
        <SectionHeading
          id="partnership-title"
          before="A Partnership That Works for Our People and Our Clients"
          className="max-w-[820px]"
          intro={
            <span className="text-[18px] text-muted">
              When frontline teams are supported, operations run better. Smart Auto invests in its people so clients get
              consistent, dependable service.
            </span>
          }
        />
        <div className="mx-auto mt-14 grid max-w-[1060px] gap-x-5 gap-y-4 md:grid-cols-2">
          <h3 className="text-center text-[24px] font-semibold tracking-[-0.02em] text-navy md:order-1">Good Work Starts With Good People</h3>
          <h3 className="hidden text-center text-[24px] font-semibold tracking-[-0.02em] text-navy md:order-2 md:block">Built for Rental Operations</h3>

          <div className="mt-8 grid gap-4 md:order-3">
            {["Team members on shift at a rental facility", "New hires in an on-site training session", "Driver and supervisor at the start of a shift"].map((b) => (
              <div key={b} data-reveal className="relative aspect-[3/2] overflow-hidden rounded-[12px] shadow-[var(--shadow-card)]">
                <MediaPlaceholder kind="Photo" brief={b} className="absolute inset-0" />
              </div>
            ))}
            <div className="mt-2 text-center">
              <PillLink href="/careers" className="h-[54px] px-10">
                Explore Careers
              </PillLink>
            </div>
          </div>

          <h3 className="mt-10 text-center text-[24px] font-semibold tracking-[-0.02em] text-navy md:hidden">Built for Rental Operations</h3>
          <div className="mt-8 grid gap-4 md:order-4">
            {featured.map((s) => (
              <Link
                key={s.slug}
                href={solutionHref(s)}
                data-reveal
                className="group relative block aspect-[3/2] overflow-hidden rounded-[12px] shadow-[var(--shadow-card)]"
              >
                <MediaPlaceholder kind="Photo" tone="dark" brief={s.imageBrief} className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[linear-gradient(transparent,rgba(5,9,25,0.75))] p-6 pt-16">
                  <span>
                    <span className="block text-[15px] font-semibold text-white/90">{s.short.split(",")[0]}</span>
                    <span className="mt-1 block text-[26px] font-bold leading-tight tracking-[-0.02em] text-white">{s.title}</span>
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-navy transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
            <div className="mt-2 text-center">
              <PillLink href="/solutions" className="h-[54px] px-10">
                See All Solutions
              </PillLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11 · CTA box */
export function CtaBox() {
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
            Ready to Build a Better Workforce?
          </h2>
          <p className="mt-4 text-[clamp(1.125rem,1.7vw,1.5rem)] font-medium tracking-[-0.02em]">
            Let&rsquo;s put together coverage tailored to your operation and your demand.
          </p>
          <PillLink href="/contact" size="lg" className="mt-10 bg-navy-deep">
            Talk to Our Team
          </PillLink>
        </div>
      </div>
    </section>
  );
}
