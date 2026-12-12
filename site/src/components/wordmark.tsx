// Temporary wordmark until the official Smart Auto logo is supplied.
type Props = { tone?: "light" | "dark"; className?: string };

export function Wordmark({ tone = "light", className = "" }: Props) {
  const text = tone === "dark" ? "text-white" : "text-navy";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 shrink-0">
        <rect width="32" height="32" rx="8" fill={tone === "dark" ? "#ffffff" : "#0a2254"} />
        <path d="M9 21.5 L19.5 9 H23 L12.5 21.5 Z" fill="#a3e635" />
        <path d="M15 23 L23 13.5 V18 L19 23 Z" fill={tone === "dark" ? "#0a2254" : "#ffffff"} opacity="0.9" />
      </svg>
      <span className={`text-[22px] font-bold leading-none tracking-[-0.03em] ${text}`}>
        Smart<span className="font-semibold"> Auto</span>
      </span>
    </span>
  );
}
