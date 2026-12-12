import type { LucideIcon } from "lucide-react";

// Tinted icon tile (Array uses light-blue squares, amber squares and amber circles).
type Props = { icon: LucideIcon; tone?: "navy" | "accent"; shape?: "square" | "circle"; size?: "sm" | "md" };

export function IconTile({ icon: Icon, tone = "navy", shape = "square", size = "md" }: Props) {
  const tones = {
    navy: "bg-navy-tint text-navy ring-navy-line",
    accent: "bg-accent-tint text-accent-ink ring-accent-line",
  };
  const dims = size === "sm" ? "size-10" : "size-12";
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center ring-1 ${dims} ${shape === "circle" ? "rounded-full" : "rounded-[10px]"} ${tones[tone]}`}
    >
      <Icon className="size-5" strokeWidth={1.6} />
    </span>
  );
}
