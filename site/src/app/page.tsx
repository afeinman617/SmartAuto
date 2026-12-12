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

// Homepage: section order mirrors arraycorp.com (see reference/design-system.md v0.2).
export default function Home() {
  return (
    <>
      <Hero />
      <FlexibleWorkforce />
      <Challenge />
      <Approach />
      <AccountabilityBanner />
      <Solutions />
      <Industries />
      <Positioning />
      <Partnership />
      <CtaBox />
      {/* inside the page so reveals start after this content hydrates */}
      <RevealOnScroll />
    </>
  );
}
