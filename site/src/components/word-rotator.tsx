"use client";

import { useEffect, useState } from "react";

/*
  Rotating accent word inside a heading (Array's animated "Outcomes You Can Bank" headline).
  Screen readers get the full phrase list once; the visible word cycles every 2.4 s.
  Reduced motion: shows the first word only.
*/
export function WordRotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-grid align-bottom">
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, n) => (
        <span
          key={w}
          aria-hidden="true"
          className={`col-start-1 row-start-1 text-accent-ink transition-[opacity,transform] duration-500 ease-out ${
            n === i ? "translate-y-0 opacity-100" : n === (i - 1 + words.length) % words.length ? "-translate-y-3 opacity-0" : "translate-y-3 opacity-0"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
