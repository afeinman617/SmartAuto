import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Inter_Tight } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

// Open-source stand-ins for Helvetica Now / Neue Haas Grotesk (design-system.md §4)
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["500", "600"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: {
    default: "Smart Auto | Automotive Workforce Solutions",
    template: "%s | Smart Auto",
  },
  description:
    "Smart Auto delivers specialized automotive workforce solutions for rental car, airport and fleet operations: vehicle cleaning and preparation, fleet movement, inventory support, guest services and flexible staffing.",
};

export const viewport: Viewport = {
  themeColor: "#f4f3ed",
};

// Marks JS as available before first paint so the hero can stay hidden until its intro
// animation starts; the timeout is a failsafe if hydration never happens.
const jsFlag = `document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('hero-ready')},2500);`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script adds classes to <html> before hydration
    <html
      lang="en"
      className={`${interTight.variable} ${inter.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="min-h-dvh bg-ivory text-carbon">
        <a
          href="#main"
          className="label-mono fixed left-4 top-4 z-[60] -translate-y-20 bg-carbon px-4 py-3 text-ivory transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
