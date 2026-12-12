"use client";

import { useEffect, useRef } from "react";

/*
  Wrapper for the animated SVG illustrations: animations run only while the card is on
  screen (CSS pauses everything inside unless data-playing="true"), like Array's videos.
  Reduced motion is handled in illustrations.css (static final frame).
*/
export function IlloFrame({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.playing = entry.isIntersecting ? "true" : "false";
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} role="img" aria-label={label} className={`illo relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
