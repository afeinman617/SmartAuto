"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/*
  02 · Fleet Movement card: a 9 s loop on a top-down rental lot.
  A sky-blue car drives in and curves into the open ready-line stall (brake lights flash),
  a navy car pulls out of the opposite row and leaves, and a check pops over the parked car. GSAP MotionPath steers the cars
  along real curves (autoRotate). Plays only while on screen; reduced motion shows the
  parked end state. Coordinates: 326x180 card space.
*/

const NAVY = "#081C49";
const SKY = "#00A3ED";
const SKY_LT = "#B8E4F9";

const PATH_IN = "M-40 92 L168 92 C194 92 204 84 204 66 L204 44";
const PATH_OUT = "M84 142 L84 118 C84 100 92 92 112 92 L380 92";

/* Top-down sedan traced from the user-supplied silhouette (2026-12-12): body with
   windshield, side and rear windows, roof panel outline, mirrors and hood creases.
   Drawn nose-up, then rotated 90deg so the nose points +x (the motion-path direction). */
export function Car({ color, className, transform }: { color: string; className?: string; transform?: string }) {
  const light = color === "#FFFFFF" || color === "#C9D2DE";
  const glass = light ? "#8EA3BA" : SKY_LT;
  const body =
    "M0 -23 C7 -23 10.5 -21 11 -16 L11.5 -4 L11.5 14 C11.5 20 9 23 0 23 C-9 23 -11.5 20 -11.5 14 L-11.5 -4 L-11 -16 C-10.5 -21 -7 -23 0 -23 Z";
  return (
    <g className={className} transform={transform}>
      <g transform="rotate(90)">
        <path d={body} fill={NAVY} opacity="0.14" transform="translate(-1.5 1)" />
        <ellipse cx="-12.6" cy="-8.5" rx="2.4" ry="1.3" fill={color} stroke={light ? "#B4C0CE" : "none"} strokeWidth="0.6" />
        <ellipse cx="12.6" cy="-8.5" rx="2.4" ry="1.3" fill={color} stroke={light ? "#B4C0CE" : "none"} strokeWidth="0.6" />
        <path d={body} fill={color} stroke={light ? "#B4C0CE" : "none"} strokeWidth="0.8" />
        {/* hood creases */}
        <path d="M-5.2 -12.4 C-4.4 -16.5 -3.6 -19.6 -2.6 -22" fill="none" stroke={glass} strokeWidth="0.7" opacity="0.6" />
        <path d="M5.2 -12.4 C4.4 -16.5 3.6 -19.6 2.6 -22" fill="none" stroke={glass} strokeWidth="0.7" opacity="0.6" />
        {/* windshield, side windows, rear window */}
        <path d="M-8.6 -10.2 C-5 -12.8 5 -12.8 8.6 -10.2 L7 -4.6 C3 -5.6 -3 -5.6 -7 -4.6 Z" fill={glass} />
        <path d="M-10.2 -3.4 L-8.3 -2.9 L-8.3 10.4 L-10.2 11 Z" fill={glass} />
        <path d="M10.2 -3.4 L8.3 -2.9 L8.3 10.4 L10.2 11 Z" fill={glass} />
        <path d="M-7.6 12 C-3 13.1 3 13.1 7.6 12 L8.6 16.6 C4 18.3 -4 18.3 -8.6 16.6 Z" fill={glass} />
        {/* roof panel outline */}
        <rect x="-4.2" y="-1.2" width="8.4" height="6.2" rx="1.2" fill="none" stroke={glass} strokeWidth="0.8" />
        {/* lights */}
        <ellipse cx="-7.4" cy="-21.6" rx="2" ry="0.9" fill="#FFF7D6" />
        <ellipse cx="7.4" cy="-21.6" rx="2" ry="0.9" fill="#FFF7D6" />
        <ellipse className="fm-brake" cx="-7.6" cy="22.2" rx="2.2" ry="0.9" fill="#E5484D" opacity="0.55" />
        <ellipse className="fm-brake" cx="7.6" cy="22.2" rx="2.2" ry="0.9" fill="#E5484D" opacity="0.55" />
      </g>
    </g>
  );
}

const STALLS = [24, 64, 104, 144, 184, 224, 264, 304];
const TOP_PARKED: [number, string][] = [
  [44, NAVY],
  [84, "#FFFFFF"],
  [124, NAVY],
  [164, "#C9D2DE"],
  [244, "#FFFFFF"],
  [284, NAVY],
];
const BOTTOM_PARKED: [number, string][] = [
  [44, "#C9D2DE"],
  [124, "#FFFFFF"],
  [164, NAVY],
  [244, "#C9D2DE"],
  [284, "#FFFFFF"],
];

export function FleetIllo() {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = root.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(svg);
    const carIn = q(".fm-car-in");
    const carOut = q(".fm-car-out");
    const pathEl = (sel: string) => svg.querySelector<SVGPathElement>(sel) as SVGPathElement;
    const along = (path: string, end?: number) => ({
      path: pathEl(path),
      align: pathEl(path),
      alignOrigin: [0.5, 0.5] as [number, number],
      autoRotate: true,
      ...(end !== undefined ? { start: end, end } : {}),
    });
    let tl: gsap.core.Timeline | undefined;

    const ctx = gsap.context(() => {
      // resting frame: arriving car parked, departing car still in its stall
      gsap.set(carIn, { motionPath: along("#fm-path-in", 1), opacity: 1 });
      gsap.set(carOut, { motionPath: along("#fm-path-out", 0) });
      gsap.set(q(".fm-check"), { scale: 1, transformOrigin: "50% 50%" });
      if (reduce) return;

      tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power1.inOut" } });
      tl.set(q(".fm-check"), { scale: 0 }, 0)
        .set(q(".fm-target"), { opacity: 1 }, 0)
        // arriving car
        .fromTo(carIn, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 0)
        .to(carIn, { duration: 3, motionPath: along("#fm-path-in") }, 0)
        .to(q(".fm-target"), { opacity: 0.25, duration: 0.3, repeat: 7, yoyo: true, ease: "sine.inOut" }, 0.2)
        .to(q(".fm-car-in .fm-brake"), { opacity: 1, duration: 0.15, repeat: 3, yoyo: true, ease: "none" }, 2.6)
        .to(q(".fm-target"), { opacity: 0, duration: 0.3 }, 3)
        .to(q(".fm-check"), { scale: 1, duration: 0.45, ease: "back.out(2.2)" }, 3.15)
        // departing car pulls out of the opposite row
        .fromTo(carOut, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0)
        .to(q(".fm-car-out .fm-brake"), { opacity: 1, duration: 0.2, repeat: 1, yoyo: true, ease: "none" }, 1.1)
        .to(carOut, { duration: 3.4, motionPath: along("#fm-path-out"), ease: "power2.in" }, 1.4)
        // reset for the next loop
        .to([carIn, q(".fm-check")], { opacity: 0, duration: 0.5, ease: "none" }, 8.3)
        .set(q(".fm-check"), { opacity: 1 }, 9);
    }, svg);

    const io = new IntersectionObserver(([entry]) => {
      if (!tl) return;
      if (entry.isIntersecting) tl.play();
      else tl.pause();
    });
    io.observe(svg);
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <svg ref={root} viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="fm-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F6F9" />
          <stop offset="1" stopColor="#E8EDF2" />
        </linearGradient>
      </defs>
      <rect width="326" height="180" fill="url(#fm-bg)" />

      {/* lane */}
      <rect x="0" y="74" width="326" height="36" fill="#DDE3EA" />
      <line x1="0" y1="92" x2="326" y2="92" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="10 8" />
      {[40, 140, 260].map((x) => (
        <path key={x} d={`M${x} 86 l6 6 l-6 6`} fill="none" stroke="#C3CCD7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      ))}

      {/* stall lines */}
      <g stroke="#FFFFFF" strokeWidth="2">
        {STALLS.map((x) => (
          <line key={`t${x}`} x1={x} y1="14" x2={x} y2="70" />
        ))}
        {STALLS.map((x) => (
          <line key={`b${x}`} x1={x} y1="114" x2={x} y2="170" />
        ))}
      </g>

      {/* parked cars (nose toward the lane) */}
      {TOP_PARKED.map(([cx, c]) => (
        <Car key={`tp${cx}`} color={c} transform={`translate(${cx} 44) rotate(-90)`} />
      ))}
      {BOTTOM_PARKED.map(([cx, c]) => (
        <Car key={`bp${cx}`} color={c} transform={`translate(${cx} 142) rotate(-90)`} />
      ))}

      {/* open stall the arriving car is heading for */}
      <rect className="fm-target" x="187" y="17" width="34" height="50" rx="4" fill="none" stroke={SKY} strokeWidth="1.6" strokeDasharray="4 3" opacity="0" />

      {/* motion paths (invisible) */}
      <path id="fm-path-in" d={PATH_IN} fill="none" />
      <path id="fm-path-out" d={PATH_OUT} fill="none" />

      <Car color={NAVY} className="fm-car-out" />
      <Car color={SKY} className="fm-car-in" />

      {/* ready check over the parked car */}
      <g className="fm-check">
        <circle cx="224" cy="20" r="7" fill={SKY} stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M220.8 20 L223 22.3 L227.4 17.8" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
