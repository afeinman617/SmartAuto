import { CardVideo } from "./card-video";
import { IlloFrame } from "./illustrations/illo-frame";
import { solutionIllustrations } from "./illustrations/solution-illustrations";
import { MediaPlaceholder } from "./media-placeholder";
import type { Solution } from "@/lib/site";

// Card media for a solution: designer video if one is registered in lib/site.ts,
// otherwise the animated stand-in illustration, otherwise a labelled placeholder.
export function SolutionMedia({ solution, className = "" }: { solution: Solution; className?: string }) {
  if (solution.video) {
    return (
      <div className={className}>
        <CardVideo {...solution.video} label={solution.imageBrief} />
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
