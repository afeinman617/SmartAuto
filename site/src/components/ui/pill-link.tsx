import Link from "next/link";
import type { ComponentProps } from "react";

// Array-style pill buttons.
type Variant = "navy" | "accent" | "white";
type Props = ComponentProps<typeof Link> & { variant?: Variant; size?: "md" | "lg" };

const variants: Record<Variant, string> = {
  navy: "bg-navy text-white shadow-[var(--shadow-pill)] hover:bg-[#0b2660]",
  accent: "bg-accent text-navy hover:bg-[#19b0f2]",
  white: "bg-white text-navy shadow-[var(--shadow-soft)] ring-1 ring-line hover:ring-navy/30",
};

export function PillLink({ variant = "navy", size = "md", className = "", children, ...rest }: Props) {
  const sizing = size === "lg" ? "h-14 px-12 text-[15px]" : "h-11 px-6 text-[14px]";
  return (
    <Link
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] transition-[background-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-px ${sizing} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
