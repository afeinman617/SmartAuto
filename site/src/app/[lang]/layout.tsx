import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hasLocale, href, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getNav } from "@/lib/site";
import "../globals.css";
import "../illustrations.css";

// Same open-source family Array uses (design-system.md v0.2)
const plex = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Pre-render both languages: /en and /es
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: { default: t.meta.title, template: t.meta.titleTemplate },
    description: t.meta.description,
    alternates: { languages: { en: "/en", es: "/es", "x-default": "/en" } },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Marks JS as available before first paint, so [data-reveal] content can start hidden and
// fade in on scroll. If GSAP never runs, the failsafe removes the flag after 2.5 s.
const jsFlag = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},2500);`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const nav = getNav(t, lang);
  return (
    // suppressHydrationWarning: the inline script adds a class to <html> before hydration
    <html lang={lang} className={plex.variable} suppressHydrationWarning>
      <body className="min-h-dvh bg-white text-ink">
        {/* runs before hydration; next/script avoids React warnings when the layout re-renders on a language switch */}
        <Script id="js-flag" strategy="beforeInteractive">
          {jsFlag}
        </Script>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-navy px-4 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          {t.common.skipToContent}
        </a>
        <AnnouncementBar lang={lang} t={t.announcement} />
        <SiteHeader lang={lang} nav={nav} t={t.common} homeHref={href(lang, "/")} contactHref={href(lang, "/contact")} />
        <main id="main">{children}</main>
        <SiteFooter lang={lang} nav={nav} t={t} />
      </body>
    </html>
  );
}
