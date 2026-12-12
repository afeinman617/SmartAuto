import Image from "next/image";
import { CardVideo } from "./card-video";
import { IlloFrame } from "./illustrations/illo-frame";
import { solutionIllustrations } from "./illustrations/solution-illustrations";
import { MediaPlaceholder } from "./media-placeholder";
import type { Solution } from "@/lib/site";

// Card media for a solution, in order of preference (set in lib/site.ts):
// designer video -> static image -> animated stand-in illustration -> labelled placeholder.
type Labels = { animatedIllustration: string; illustrative: string; placeholderBadge: string };

export function SolutionMedia({ solution, labels, className = "" }: { solution: Solution; labels: Labels; className?: string }) {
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
      <IlloFrame label={`${labels.animatedIllustration}: ${solution.imageBrief}`} className={className}>
        <Illo illustrative={labels.illustrative} />
      </IlloFrame>
    );
  }
  return <MediaPlaceholder kind="Illustration" badge={labels.placeholderBadge} brief={solution.imageBrief} className={className} />;
}
