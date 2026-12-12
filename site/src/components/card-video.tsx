"use client";

import { useEffect, useRef } from "react";

/*
  Looping card video, set up the way arraycorp.com's product cards are:
  muted + loop + playsInline, preload="none", sources attached only when the card comes
  near the viewport (lazy), playing while visible and paused when scrolled away.
  Reduced motion: the poster frame shows and the video never autoplays.

  Usage: drop files in public/media/solutions/ and add them to the solution in lib/site.ts:
    video: { webm: "/media/solutions/fleet-movement.webm", mp4: "...mp4", poster: "...jpg" }
*/
type Props = { webm?: string; mp4?: string; poster?: string; label: string; className?: string };

export function CardVideo({ webm, mp4, poster, label, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loaded = false;

    // near the viewport: attach sources once (lazy load)
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || loaded) return;
        video.querySelectorAll("source").forEach((s) => {
          if (s.dataset.src) s.src = s.dataset.src;
        });
        video.load();
        loaded = true;
        loader.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    // actually visible: play; otherwise pause
    const player = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduce) video.play().catch(() => {});
      else video.pause();
    });

    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      className={`size-full object-cover ${className}`}
    >
      {webm && <source data-src={webm} type="video/webm" />}
      {mp4 && <source data-src={mp4} type="video/mp4" />}
    </video>
  );
}
