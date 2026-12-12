import { Hero } from "@/components/hero";

// Homepage. Only the hero is built so far: the remaining sections (brief §8.2–8.10)
// follow once the navigation + hero direction is approved.
export default function Home() {
  return (
    <>
      <Hero />
      <section aria-label="Next sections" className="shell py-24">
        <p className="label-mono border-t border-line pt-4 text-stone-ink">
          Awaiting approval · Company introduction, solutions, workforce model, approach, accountability,
          industries, careers, contact and footer come next.
        </p>
      </section>
    </>
  );
}
