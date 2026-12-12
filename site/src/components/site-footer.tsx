import Link from "next/link";
import { Logo } from "./logo";
import { nav } from "@/lib/site";

// Footer (Array pattern): navy gradient, four labelled link columns, legal row.
export function SiteFooter() {
  const legal = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Accessibility Statement", href: "/accessibility" },
  ];
  return (
    <footer className="bg-[linear-gradient(180deg,#0b2d6e_0%,#081c49_45%,#050f2b_100%)] text-white">
      <div className="container-site grid gap-12 pb-16 pt-16 lg:grid-cols-[1fr_3fr]">
        <div>
          <Link href="/" aria-label="Smart Auto Workforce Solutions, home" className="inline-block">
            <Logo tone="dark" className="h-[64px] w-auto" />
          </Link>
          <p className="mt-5 max-w-[30ch] text-[14px] leading-6 text-white/75">
            Automotive workforce solutions for rental car, airport and fleet operations.
          </p>
          <p className="mt-4 text-[12px] text-white/50">Address, phone and email to be added.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {nav.map((group) => (
            <div key={group.label}>
              <h2 className="text-[16px] font-semibold text-accent">{group.label}</h2>
              <ul className="mt-4 grid gap-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[14px] font-medium text-white/90 hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-4 py-6 text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/80">&copy; 2026 Smart Auto Workforce Solutions. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-2 font-medium">
            {legal.map((l, i) => (
              <li key={l.href} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="text-white/40">|</span>}
                <Link href={l.href} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
