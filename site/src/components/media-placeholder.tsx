// Clearly labelled stand-in for photography/video Smart Auto doesn't have yet.
// `brief` states exactly what the final asset should show, so it can be commissioned.
type Props = {
  kind?: "Photo" | "Video";
  brief: string;
  tone?: "dark" | "light";
  className?: string;
  children?: React.ReactNode; // optional illustration layer
};

export function MediaPlaceholder({ kind = "Photo", brief, tone = "dark", className = "", children }: Props) {
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={`Placeholder ${kind.toLowerCase()}: ${brief}`}
      className={`${/\babsolute\b/.test(className) ? "" : "relative"} isolate overflow-hidden ${dark ? "bg-carbon-2 text-ivory" : "bg-ivory-2 text-carbon"} ${className}`}
    >
      {children}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:p-5">
        <span className={`label-mono inline-flex items-center gap-2 ${dark ? "text-lime" : "text-carbon"}`}>
          <span aria-hidden="true" className={`size-1.5 ${dark ? "bg-lime" : "bg-carbon"}`} />
          Placeholder · {kind}
        </span>
      </div>
      <p
        className={`label-mono pointer-events-none absolute inset-x-0 bottom-0 max-w-[46ch] p-4 normal-case tracking-[0.02em] sm:p-5 ${dark ? "text-ivory/70" : "text-stone-ink"}`}
      >
        Final asset: {brief}
      </p>
    </div>
  );
}
