import Image from "next/image";

// Official Smart Auto Workforce Solutions logo (supplied 2026-12-12; original in
// reference/smart-auto-logo-original.png). public/brand/ holds a trimmed transparent version
// for light backgrounds and an "on dark" version (navy + graphite turned white, sky kept).
type Props = { tone?: "light" | "dark"; className?: string; priority?: boolean };

export function Logo({ tone = "light", className = "h-[52px] w-auto", priority = false }: Props) {
  return (
    <Image
      src={tone === "dark" ? "/brand/smart-auto-logo-on-dark.png" : "/brand/smart-auto-logo.png"}
      width={1611}
      height={506}
      alt="Smart Auto Workforce Solutions"
      priority={priority}
      className={className}
    />
  );
}
