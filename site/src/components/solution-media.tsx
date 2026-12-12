import Image from "next/image";
import { CardVideo } from "./card-video";
import { IlloFrame } from "./illustrations/illo-frame";
import { solutionIllustrations } from "./illustrations/solution-illustrations";
import { MediaPlaceholder } from "./media-placeholder";
import type { Solution } from "@/lib/site";

// Card media for a solution, in order of preference (set in lib/site.ts):
// designer video -> static image -> animated stand-in illustration -> labelled placeholder.
export function SolutionMedia({ solution, className = "" }: { solution: Solution; className?: string }) {
  if (solution.video) {
    return (
      <div className={className}>
        <CardVideo {...solution.video} label={solution.imageBrief} />
      </div>
    );
  }
  if (solution.image) {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`}>
        <Image
          src={solution.image.src}
          alt={solution.imageBrief}
          fill
          sizes="(min-width: 1024px) 326px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }
  const Illo = solutionIllustrations[solution.slug];
  if (Illo) {
    return (
      <IlloFrame label={`Animated illustration: ${solution.imageBrief}`} className={className}>
        <Illo />
      </IlloFrame>
    );
  }
  return <MediaPlaceholder kind="Illustration" brief={solution.imageBrief} className={className} />;
}
