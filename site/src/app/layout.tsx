import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import "./illustrations.css";

// Same open-source family Array uses (design-system.md v0.2)
const plex = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: {
    default: "Smart Auto Workforce Solutions | Automotive Workforce Solutions",
    template: "%s | Smart Auto Workforce Solutions",
  },
  description:
    "Smart Auto delivers specialized automotive workforce solutions for rental car, airport and fleet operations: vehicle cleaning and preparation, fleet movement, inventory support, guest services and flexible staffing.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Marks JS as available before first paint, so [data-reveal] content can start hidden and
// fade in on scroll. If GSAP never runs, the failsafe removes the flag after 2.5 s.
const jsFlag = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},2500);`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script adds a class to <html> before hydration
    <html lang="en" className={plex.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="min-h-dvh bg-white text-ink">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-navy px-4 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
