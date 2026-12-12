import { ImageIcon, PlayCircle } from "lucide-react";

// Clearly labelled stand-in for photography/video/illustration Smart Auto doesn't have yet.
// `brief` states what the final asset should show, so it can be commissioned or licensed.
type Props = {
  kind?: "Photo" | "Video" | "Illustration" | "Logo";
  brief: string;
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
};

export function MediaPlaceholder({ kind = "Photo", brief, tone = "light", className = "", compact = false }: Props) {
  const dark = tone === "dark";
  const Icon = kind === "Video" ? PlayCircle : ImageIcon;
  return (
    <div
      role="img"
      aria-label={`Placeholder ${kind.toLowerCase()}: ${brief}`}
      className={`${/\babsolute\b/.test(className) ? "" : "relative"} flex flex-col items-center justify-center gap-2 overflow-hidden text-center ${
        dark
          ? "bg-[linear-gradient(135deg,#1c2a4a,#0b1430)] text-white/80"
          : "bg-[repeating-linear-gradient(135deg,#eef2f7_0_12px,#e8edf4_12px_24px)] text-muted"
      } ${className}`}
    >
      <Icon aria-hidden="true" className={compact ? "size-5 opacity-60" : "size-8 opacity-60"} strokeWidth={1.4} />
      <span
        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
          dark ? "bg-accent text-navy" : "bg-navy text-white"
        }`}
      >
        Placeholder · {kind}
      </span>
      {!compact && <span className="max-w-[32ch] px-4 text-[13px] leading-snug">{brief}</span>}
    </div>
  );
}
