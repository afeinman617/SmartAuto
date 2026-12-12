// Temporary typographic wordmark until the official Smart Auto logo is supplied.
// The square is the brand's signal mark: carbon on light, lime on dark.
type Props = { tone?: "light" | "dark"; className?: string };

export function Wordmark({ tone = "light", className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-baseline gap-[0.32em] font-display text-[1.375rem] font-semibold leading-none tracking-[-0.035em] ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block size-[0.5em] translate-y-[-0.02em] ${tone === "dark" ? "bg-lime" : "bg-carbon"}`}
      />
      <span>
        Smart<span className="font-medium"> Auto</span>
      </span>
    </span>
  );
}
