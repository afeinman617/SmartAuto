import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "accent" | "text" | "text-light";

type Props = ComponentProps<typeof Link> & { variant?: Variant };

const base =
  "group inline-flex items-center gap-3 font-display text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300";

const variants: Record<Variant, string> = {
  // rectangular, 2px radius: no pills (design-system.md §6)
  primary: "h-[52px] rounded-xs bg-carbon px-6 text-ivory hover:bg-carbon-2",
  accent: "h-[52px] rounded-xs bg-lime px-6 text-carbon hover:bg-[#c8f86a]",
  text: "h-[52px] text-carbon",
  "text-light": "h-[52px] text-ivory",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-[14px] shrink-0 transition-transform duration-300 ease-expo group-hover:translate-x-1 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function ButtonLink({ variant = "primary", className = "", children, ...rest }: Props) {
  const isText = variant === "text" || variant === "text-light";
  return (
    <Link {...rest} className={`${base} ${variants[variant]} ${className}`}>
      <span className={isText ? "link-draw pb-0.5" : ""}>{children}</span>
      <Arrow />
    </Link>
  );
}
