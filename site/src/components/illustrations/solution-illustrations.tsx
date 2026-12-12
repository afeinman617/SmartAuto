/*
  Animated stand-in illustrations for the solution cards (Vehicle Cleaning uses a static
  image instead, set in lib/site.ts) (Smart Auto palette).
  Pure SVG + CSS keyframes (see app/illustrations.css). Each element's base style is the
  "resting" frame, so reduced motion shows a complete static picture.
  Replace any of these with a designer video by adding `video` to the solution in lib/site.ts.
*/
import { FleetIllo } from "./fleet-illo";
const NAVY = "#081C49";
const SKY = "#00A3ED";
const PLAT = "#E8EDF2";
const SKY_LT = "#B8E4F9";
const LINE = "#CBD4E3";

function Backdrop({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E8EDF2" />
        </linearGradient>
      </defs>
      <rect width="326" height="180" fill={`url(#${id}-bg)`} />
    </>
  );
}

/* Logo-style person: round head + rounded shoulders, centred on (0,0) at the shoulders */
function Person({ x, y, color, scale = 1, className }: { x: number; y: number; color: string; scale?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className={className}>
      <circle cx="0" cy="-14" r="8" fill={color} />
      <path d="M-13 14 Q-13 -2 0 -2 Q13 -2 13 14 Z" fill={color} />
    </g>
  );
}

/* 03 · Inventory Support: checklist ticks off as each vehicle is counted */
export function InventoryIllo() {
  const rows = [58, 82, 106, 130];
  return (
    <svg viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <Backdrop id="ii" />
      <rect x="38" y="24" width="104" height="138" rx="10" fill="#FFFFFF" stroke={LINE} strokeWidth="1.5" />
      <rect x="68" y="16" width="44" height="16" rx="5" fill={NAVY} />
      <rect x="54" y="40" width="52" height="6" rx="3" fill={NAVY} opacity="0.85" />
      {rows.map((y, i) => (
        <g key={y}>
          <rect x="54" y={y} width="14" height="14" rx="3" fill="#FFFFFF" stroke={LINE} strokeWidth="1.5" />
          <rect x="76" y={y + 4} width={i % 2 ? 40 : 52} height="6" rx="3" fill={PLAT} />
          <path
            className="illo-check"
            style={{ animationDelay: `${0.5 + i * 0.6}s` }}
            d={`M57 ${y + 7} L60 ${y + 10.5} L66 ${y + 3.5}`}
            fill="none"
            stroke={SKY}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
        </g>
      ))}
      {/* vehicle row being counted: front-view car from the user-supplied silhouette
          (public/media/illustrations/car-front-navy.png, 240x182) */}
      {[176, 222, 268].map((x, i) => (
        <g key={x}>
          <image href="/media/illustrations/car-front-navy.png" x={x - 19} y="106.2" width="38" height="28.8" />
          <g className="illo-badge" style={{ animationDelay: `${0.8 + i * 0.6}s`, transformOrigin: `${x}px 78px` }}>
            <circle cx={x} cy="78" r="9" fill={SKY} />
            <path d={`M${x - 4} ${78} L${x - 1} ${81} L${x + 4.5} ${75}`} fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <line x1="150" y1="138" x2="300" y2="138" stroke="#DCE2E9" strokeWidth="2" />
    </svg>
  );
}

/* 04 · Customer & Guest Services: greeter (user-supplied standing silhouette, sky) welcomes
   a traveller (user-supplied silhouette with suitcase, navy, mirrored to face the greeter).
   A speech bubble with a direction arrow pops and the overhead sign arrow nudges.
   Images: public/media/illustrations/greeter-sky.png (98x300), traveler-navy.png (161x300). */
export function GuestIllo() {
  return (
    <svg viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <Backdrop id="ig" />
      <line x1="20" y1="152" x2="306" y2="152" stroke="#DCE2E9" strokeWidth="2" />
      {/* overhead direction sign */}
      <line x1="266" y1="4" x2="266" y2="16" stroke={LINE} strokeWidth="2" />
      <rect x="222" y="16" width="88" height="28" rx="7" fill={NAVY} />
      <rect x="232" y="25" width="16" height="10" rx="3" fill="#FFFFFF" opacity="0.9" />
      <g className="illo-nudge">
        <path d="M258 30 H290 M283 24 L290 30 L283 36" fill="none" stroke={SKY} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* floor shadows */}
      <ellipse cx="113" cy="152" rx="22" ry="3.5" fill="#DCE2E9" />
      <ellipse cx="197" cy="152" rx="30" ry="3.5" fill="#DCE2E9" />
      {/* greeter (faces right) */}
      <image href="/media/illustrations/greeter-sky.png" x="96.6" y="52" width="32.7" height="100" />
      {/* traveller, mirrored to face the greeter */}
      <image href="/media/illustrations/traveler-navy.png" x="171.2" y="56" width="51.5" height="96" transform="translate(394 0) scale(-1 1)" />
      {/* speech bubble from the greeter */}
      <g className="illo-bubble-pop" style={{ transformOrigin: "136px 47px" }}>
        <rect x="128" y="16" width="50" height="27" rx="8" fill="#FFFFFF" stroke={SKY_LT} strokeWidth="1.5" />
        <path d="M134 42 L131 50 L141 42 Z" fill="#FFFFFF" stroke={SKY_LT} strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="133.5" y="40" width="7" height="3" fill="#FFFFFF" />
        <path d="M140 29.5 H164 M158 24 L164 29.5 L158 35" fill="none" stroke={SKY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* 05 · Flexible Workforce Solutions: demand bars rise and fall, the team scales with them */
export function FlexIllo() {
  const bars = [0, 1, 2, 3, 4, 5];
  const people = [
    [214, 74],
    [244, 74],
    [274, 74],
    [214, 124],
    [244, 124],
    [274, 124],
  ];
  return (
    <svg viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <Backdrop id="iw" />
      <line x1="34" y1="148" x2="176" y2="148" stroke={LINE} strokeWidth="2" />
      {bars.map((i) => (
        <rect
          key={i}
          className="illo-bar"
          style={{ animationDelay: `${-i * 0.35}s`, transformOrigin: `${44 + i * 22 + 7}px 148px` }}
          x={44 + i * 22}
          y="48"
          width="14"
          height="100"
          rx="3"
          fill={i % 2 ? SKY : NAVY}
        />
      ))}
      {people.map(([x, y], i) => (
        <Person key={i} x={x} y={y} color={i === 1 ? SKY : NAVY} scale={1.1} className={i >= 3 ? "illo-flex-person" : undefined} />
      ))}
      <text x="306" y="170" textAnchor="end" fontSize="9" fontFamily="var(--font-plex), sans-serif" fill="#5B616B">
        Illustrative
      </text>
    </svg>
  );
}

export const solutionIllustrations: Record<string, () => React.ReactElement> = {
  "fleet-movement": FleetIllo,
  "inventory-support": InventoryIllo,
  "customer-guest-services": GuestIllo,
  "flexible-workforce": FlexIllo,
};
