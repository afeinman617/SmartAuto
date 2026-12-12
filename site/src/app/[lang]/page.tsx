import { notFound } from "next/navigation";
import { RevealOnScroll } from "@/components/reveal";
import {
  AccountabilityBanner,
  Approach,
  Challenge,
  CtaBox,
  FlexibleWorkforce,
  Hero,
  Industries,
  Partnership,
  Positioning,
  Solutions,
} from "@/components/sections/home";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// Homepage: section order mirrors arraycorp.com (see reference/design-system.md v0.2).
// /en and /es render the same layout with the matching dictionary.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = { t, lang };
  return (
    <>
      <Hero {...p} />
      <FlexibleWorkforce {...p} />
      <Challenge {...p} />
      <Approach {...p} />
      <AccountabilityBanner {...p} />
      <Solutions {...p} />
      <Industries {...p} />
      <Positioning {...p} />
      <Partnership {...p} />
      <CtaBox {...p} />
      {/* inside the page so reveals start after this content hydrates */}
      <RevealOnScroll />
    </>
  );
}
