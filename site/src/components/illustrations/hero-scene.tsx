"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { Car } from "./fleet-illo";

/*
  Hero scene: a top-down rental ready line that fills the hero behind the headline.
  12 s GSAP loop: a sky car drives in along lane 1 and parks in the open ready-line stall
  (brake lights, check badge), a navy car pulls out and leaves along lane 2, a white car
  passes through, and in the wash bay a worker circles a car while bubbles rise.
  Cars are the user's top-down silhouette (Car from fleet-illo). The left part of the lot sits
  under the headline's white fade. Plays only on screen; reduced motion shows the parked frame.
  Coordinates: 1440x620; the SVG is anchored right (xMaxYMid slice) so the action stays in view.
*/

const NAVY = "#081C49";
const SKY = "#00A3ED";
const PARKED = ["#081C49", "#FFFFFF", "#C9D2DE", "#081C49", "#FFFFFF", "#081C49", "#C9D2DE"];

const X0 = 470; // first stall line
const STALL = 70;
const COLS = 14;
const cx = (i: number) => X0 + STALL / 2 + i * STALL;

const ROW_A = { top: 30, bottom: 140, cy: 85 };
const LANE_1 = { top: 150, bottom: 226, cy: 188 };
const ROW_B = { top: 236, bottom: 346, cy: 291 };
const LANE_2 = { top: 356, bottom: 432, cy: 394 };
const ROW_C = { top: 442, bottom: 552, cy: 497 };

const TARGET = 7; // open ready-line stall (row B)
const LEAVER = 10; // car that pulls out (row B)
const WASH = 4; // wash bay (row A)

const PATH_IN = `M1520 ${LANE_1.cy - 10} L${cx(TARGET) + 45} ${LANE_1.cy - 10} C${cx(TARGET) + 8} ${LANE_1.cy - 10} ${cx(TARGET)} ${LANE_1.cy + 6} ${cx(TARGET)} ${LANE_1.bottom + 4} L${cx(TARGET)} ${ROW_B.cy}`;
const PATH_OUT = `M${cx(LEAVER)} ${ROW_B.cy} L${cx(LEAVER)} ${LANE_2.top + 6} C${cx(LEAVER)} ${LANE_2.cy} ${cx(LEAVER) + 12} ${LANE_2.cy + 10} ${cx(LEAVER) + 46} ${LANE_2.cy + 10} L1520 ${LANE_2.cy + 10}`;
const PATH_PASS = `M-80 ${LANE_1.cy + 14} L1520 ${LANE_1.cy + 14}`;
const PATH_WORKER = (() => {
  const x = cx(WASH), y = ROW_A.cy, rx = 30, ry = 46;
  return `M${x} ${y - ry} A${rx} ${ry} 0 1 1 ${x - 0.1} ${y - ry} Z`;
})();

export function HeroScene({ label }: { label: string }) {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = root.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(svg);
    const pathEl = (sel: string) => svg.querySelector<SVGPathElement>(sel) as SVGPathElement;
    const along = (sel: string, opts: { end?: number; rotate?: boolean } = {}) => ({
      path: pathEl(sel),
      align: pathEl(sel),
      alignOrigin: [0.5, 0.5] as [number, number],
      autoRotate: opts.rotate ?? true,
      ...(opts.end !== undefined ? { start: opts.end, end: opts.end } : {}),
    });
    let tl: gsap.core.Timeline | undefined;
    const loops: gsap.core.Animation[] = [];

    const ctx = gsap.context(() => {
      gsap.set(q(".hs-in"), { motionPath: along("#hs-path-in", { end: 1 }), opacity: 1 });
      gsap.set(q(".hs-out"), { motionPath: along("#hs-path-out", { end: 0 }), opacity: 1 });
      gsap.set(q(".hs-pass"), { motionPath: along("#hs-path-pass", { end: 0 }), opacity: 0 });
      gsap.set(q(".hs-worker"), { motionPath: along("#hs-path-worker", { end: 0, rotate: false }) });
      gsap.set(q(".hs-check"), { scale: 1, transformOrigin: "50% 50%" });
      if (reduce) return;

      // wash bay: worker circles the car, bubbles rise (independent loops)
      loops.push(
        gsap.to(q(".hs-worker"), { duration: 8, ease: "none", repeat: -1, motionPath: along("#hs-path-worker", { rotate: false }), paused: true }),
      );
      q(".hs-bubble").forEach((el, i) => {
        loops.push(
          gsap.fromTo(
            el,
            { y: 0, scale: 0.6 },
            { y: -70, scale: 1.1, duration: 2.6, ease: "sine.out", repeat: -1, delay: i * 0.55, paused: true,
              keyframes: { opacity: [0, 0.9, 0.9, 0] } },
          ),
        );
      });
      q(".hs-sparkle").forEach((el, i) => {
        loops.push(
          gsap.fromTo(el, { scale: 0.3, opacity: 0, transformOrigin: "50% 50%" },
            { scale: 1.15, opacity: 1, duration: 0.7, yoyo: true, repeat: -1, repeatDelay: 1.4, delay: i * 0.8, ease: "sine.inOut", paused: true }),
        );
      });

      tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power1.inOut" } });
      tl.set(q(".hs-check"), { scale: 0, opacity: 1 }, 0)
        // arriving car
        .fromTo(q(".hs-in"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 0)
        .to(q(".hs-in"), { duration: 4.4, motionPath: along("#hs-path-in") }, 0)
        .fromTo(q(".hs-target"), { opacity: 0 }, { opacity: 1, duration: 0.35, repeat: 9, yoyo: true, ease: "sine.inOut" }, 0.2)
        .to(q(".hs-in .fm-brake"), { opacity: 1, duration: 0.15, repeat: 3, yoyo: true, ease: "none" }, 3.9)
        .to(q(".hs-target"), { opacity: 0, duration: 0.3 }, 4.3)
        .to(q(".hs-check"), { scale: 1, duration: 0.45, ease: "back.out(2.2)" }, 4.5)
        // departing car
        .fromTo(q(".hs-out"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, 0)
        .to(q(".hs-out .fm-brake"), { opacity: 1, duration: 0.2, repeat: 1, yoyo: true, ease: "none" }, 2.2)
        .to(q(".hs-out"), { duration: 4.6, motionPath: along("#hs-path-out"), ease: "power2.in" }, 2.6)
        // through traffic
        .set(q(".hs-pass"), { opacity: 1 }, 6)
        .to(q(".hs-pass"), { duration: 5, ease: "none", motionPath: along("#hs-path-pass") }, 6)
        // reset
        .to([q(".hs-in"), q(".hs-check")], { opacity: 0, duration: 0.6, ease: "none" }, 11.2)
        .set({}, {}, 12);
    }, svg);

    const io = new IntersectionObserver(([entry]) => {
      const on = entry.isIntersecting;
      for (const anim of tl ? [tl, ...loops] : loops) {
        if (on) anim.play();
        else anim.pause();
      }
    });
    io.observe(svg);
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const stallLines = Array.from({ length: COLS + 1 }, (_, i) => X0 + i * STALL);

  return (
    <svg ref={root} viewBox="0 0 1440 620" preserveAspectRatio="xMaxYMid slice" className="size-full" role="img" aria-label={label}>
      <rect width="1440" height="620" fill="#E8EDF2" />
      {[LANE_1, LANE_2].map((l) => (
        <g key={l.cy}>
          <rect x="0" y={l.top} width="1440" height={l.bottom - l.top} fill="#DDE3EA" />
          <line x1="0" y1={l.cy} x2="1440" y2={l.cy} stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="18 14" />
        </g>
      ))}
      {[ROW_A, ROW_B, ROW_C].map((r) => (
        <g key={r.cy} stroke="#FFFFFF" strokeWidth="3">
          {stallLines.map((x) => (
            <line key={x} x1={x} y1={r.top} x2={x} y2={r.bottom} />
          ))}
        </g>
      ))}

      {/* parked cars */}
      {Array.from({ length: COLS }, (_, i) =>
        i === WASH ? null : (
          <Car key={`a${i}`} color={PARKED[i % PARKED.length]} transform={`translate(${cx(i)} ${ROW_A.cy}) rotate(90) scale(1.3)`} />
        ),
      )}
      {Array.from({ length: COLS }, (_, i) =>
        i === TARGET || i === LEAVER ? null : (
          <Car key={`b${i}`} color={PARKED[(i + 3) % PARKED.length]} transform={`translate(${cx(i)} ${ROW_B.cy}) rotate(90) scale(1.3)`} />
        ),
      )}
      {Array.from({ length: COLS }, (_, i) => (
        <Car key={`c${i}`} color={PARKED[(i + 5) % PARKED.length]} transform={`translate(${cx(i)} ${ROW_C.cy}) rotate(-90) scale(1.3)`} />
      ))}

      {/* wash bay: highlighted stall, car, bubbles, sparkles, worker */}
      <rect x={X0 + WASH * STALL + 4} y={ROW_A.top + 4} width={STALL - 8} height={ROW_A.bottom - ROW_A.top - 8} rx="8" fill="#E6F6FD" stroke="#B8E4F9" strokeWidth="2" />
      <Car color={NAVY} transform={`translate(${cx(WASH)} ${ROW_A.cy}) rotate(90) scale(1.3)`} />
      {[
        [-14, 20, 7],
        [10, 10, 5],
        [2, 32, 6],
        [18, 28, 4],
      ].map(([dx, dy, r], i) => (
        <circle key={i} className="hs-bubble" cx={cx(WASH) + dx} cy={ROW_A.cy + dy} r={r} fill="rgba(0,163,237,0.15)" stroke={SKY} strokeWidth="2" opacity="0" />
      ))}
      {[
        [-26, -30, 9],
        [26, 10, 7],
      ].map(([dx, dy, r], i) => {
        const x = cx(WASH) + dx, y = ROW_A.cy + dy;
        return (
          <path
            key={i}
            className="hs-sparkle"
            d={`M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z`}
            fill={SKY}
          />
        );
      })}
      <g className="hs-worker">
        <ellipse cx="0" cy="0" rx="9" ry="6" fill={SKY} />
        <circle cx="0" cy="0" r="4.4" fill={NAVY} />
      </g>

      {/* open stall the arriving car is heading for */}
      <rect className="hs-target" x={X0 + TARGET * STALL + 5} y={ROW_B.top + 5} width={STALL - 10} height={ROW_B.bottom - ROW_B.top - 10} rx="7" fill="none" stroke={SKY} strokeWidth="2.5" strokeDasharray="7 5" opacity="0" />

      {/* motion paths (invisible) */}
      <path id="hs-path-in" d={PATH_IN} fill="none" />
      <path id="hs-path-out" d={PATH_OUT} fill="none" />
      <path id="hs-path-pass" d={PATH_PASS} fill="none" />
      <path id="hs-path-worker" d={PATH_WORKER} fill="none" />

      {/* moving cars (drawn nose +x; scaled up to match the parked ones) */}
      <g className="hs-pass">
        <Car color="#FFFFFF" transform="scale(1.3)" />
      </g>
      <g className="hs-out">
        <Car color={NAVY} transform="scale(1.3)" />
      </g>
      <g className="hs-in">
        <Car color={SKY} transform="scale(1.3)" />
      </g>

      {/* ready check over the parked car */}
      <g className="hs-check">
        <circle cx={cx(TARGET) + 26} cy={ROW_B.top + 4} r="13" fill={SKY} stroke="#FFFFFF" strokeWidth="2.5" />
        <path
          d={`M${cx(TARGET) + 20} ${ROW_B.top + 4} L${cx(TARGET) + 24.5} ${ROW_B.top + 8.5} L${cx(TARGET) + 32.5} ${ROW_B.top - 0.5}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
