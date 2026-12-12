import { ImageIcon, PlayCircle } from "lucide-react";

// Clearly labelled stand-in for photography/video/illustration Smart Auto doesn't have yet.
// `brief` states what the final asset should show, so it can be commissioned or licensed.
type Props = {
  kind?: "Photo" | "Video" | "Illustration" | "Logo";
  brief: string;
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
  /** Translated badge text, e.g. "Placeholder · Photo" / "Marcador · Foto" */
  badge?: string;
};

export function MediaPlaceholder({ kind = "Photo", brief, tone = "light", className = "", compact = false, badge }: Props) {
  const dark = tone === "dark";
  const Icon = kind === "Video" ? PlayCircle : ImageIcon;
  return (
    <div
      role="img"
      aria-label={`${badge ?? `Placeholder · ${kind}`}: ${brief}`}
      className={`${/\babsolute\b/.test(className) ? "" : "relative"} flex flex-col items-center justify-center gap-2 overflow-hidden text-center ${
        dark
          ? "bg-[linear-gradient(135deg,#14306a,#081c49)] text-white/80"
          : "bg-[repeating-linear-gradient(135deg,#f0f3f7_0_12px,#e8edf2_12px_24px)] text-muted"
      } ${className}`}
    >
      <Icon aria-hidden="true" className={compact ? "size-5 opacity-60" : "size-8 opacity-60"} strokeWidth={1.4} />
      <span
        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
          dark ? "bg-accent text-navy" : "bg-navy text-white"
        }`}
      >
        {badge ?? `Placeholder · ${kind}`}
      </span>
      {!compact && <span className="max-w-[32ch] px-4 text-[13px] leading-snug">{brief}</span>}
    </div>
  );
}
