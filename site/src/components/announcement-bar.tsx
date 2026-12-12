import { PillLink } from "./ui/pill-link";

// Top announcement strip (Array pattern: dark gradient bar, headline + subline, accent pill).
export function AnnouncementBar() {
  return (
    <div className="bg-[linear-gradient(90deg,#08133f_0%,#0a2254_45%,#0b0f1c_100%)] text-white">
      <div className="container-site flex flex-col items-center gap-3 py-3 text-center sm:flex-row sm:justify-between sm:gap-6 sm:py-2.5 sm:text-left">
        <div>
          <p className="text-[17px] font-bold leading-tight tracking-[-0.01em] sm:text-[20px]">
            Peak season is coming. Is your workforce ready?
          </p>
          <p className="mt-0.5 text-[12px] text-white/80">
            Vehicle cleaning, fleet movement and guest services, staffed to your demand.
          </p>
        </div>
        <PillLink href="/contact" variant="accent" className="shrink-0">
          Plan Your Coverage
        </PillLink>
      </div>
    </div>
  );
}
