// Centred section heading with an optional accent phrase (Array pattern: "... a <accent>Word</accent> ...").
type Props = {
  before?: string;
  accent?: string;
  after?: string;
  intro?: React.ReactNode;
  id?: string;
  tone?: "navy" | "ink";
  className?: string;
};

export function SectionHeading({ before = "", accent, after = "", intro, id, tone = "navy", className = "" }: Props) {
  return (
    <div className={`mx-auto max-w-[720px] text-center ${className}`} data-reveal>
      <h2 id={id} className={`h-section ${tone === "navy" ? "text-navy" : "text-ink"}`}>
        {before}
        {accent && <span className="text-accent-ink">{accent}</span>}
        {after}
      </h2>
      {intro && <p className="mx-auto mt-4 max-w-[680px] text-[16px] font-medium leading-6 text-ink">{intro}</p>}
    </div>
  );
}
