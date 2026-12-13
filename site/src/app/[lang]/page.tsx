import { notFound } from "next/navigation";
import { RevealOnScroll } from "@/components/reveal";
import {
  AccountabilityBanner,
  Approach,
  CtaBox,
  FlexibleWorkforce,
  Hero,
  Industries,
  Solutions,
} from "@/components/sections/home";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// Homepage (tightened 2026-12-12): animated hero, core solutions first, then accountability,
// flexible workforce, approach, industries and the CTA.
// /en and /es render the same layout with the matching dictionary.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = { t, lang };
  return (
    <>
      <Hero {...p} />
      <Solutions {...p} />
      <AccountabilityBanner {...p} />
      <FlexibleWorkforce {...p} />
      <Approach {...p} />
      <Industries {...p} />
      <CtaBox {...p} />
      {/* inside the page so reveals start after this content hydrates */}
      <RevealOnScroll />
    </>
  );
}
