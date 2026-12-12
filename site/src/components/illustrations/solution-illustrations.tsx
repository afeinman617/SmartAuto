/*
  Animated illustrations for the solution cards (Smart Auto palette).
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

/* Head-and-shoulders bust silhouette (drawn in-house in the style of the user's reference
   image, which was a watermarked stock preview and can't be used as-is). Origin = base centre. */
function Person({ x, y, color, scale = 1, className }: { x: number; y: number; color: string; scale?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className={className}>
      {/* head with ears */}
      <path
        d="M0 -31 C5.6 -31 8.2 -27 8.2 -21.5 C8.2 -19.6 8 -18 7.6 -16.6 C8.7 -16.9 9.4 -16 9.1 -14.6 C8.8 -13.1 8 -12.2 7 -12.3 C5.9 -8.6 3.3 -6.2 0 -6.2 C-3.3 -6.2 -5.9 -8.6 -7 -12.3 C-8 -12.2 -8.8 -13.1 -9.1 -14.6 C-9.4 -16 -8.7 -16.9 -7.6 -16.6 C-8 -18 -8.2 -19.6 -8.2 -21.5 C-8.2 -27 -5.6 -31 0 -31 Z"
        fill={color}
      />
      {/* neck + shoulders */}
      <path
        d="M-4 -8 L4 -8 L4.4 -3.4 C9.5 -2.2 14.6 -0.6 16.4 3.2 C17.2 5 17.6 7.6 17.6 10 L-17.6 10 C-17.6 7.6 -17.2 5 -16.4 3.2 C-14.6 -0.6 -9.5 -2.2 -4.4 -3.4 Z"
        fill={color}
      />
    </g>
  );
}

/* 01 · Vehicle Cleaning & Preparation: user-supplied silhouette (worker vacuuming a car),
   split into car (navy) and worker + vacuum (sky): public/media/illustrations/
   vehicle-cleaning-silhouette.png (456x350) + vehicle-cleaning-car-mask.png (car only, for the
   shine). The source is cropped at left/right/bottom, so those edges fade into the card.
   Motion: dust pulled into the nozzle, sparkles twinkle, a soft shine crosses the car.
   Overlay coordinates are in the 456x350 image space. Keyframes: vc-* in app/illustrations.css. */
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z`;

export function CleaningIllo() {
  return (
    <svg viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <Backdrop id="vc" />
      <defs>
        <linearGradient id="vc-gx" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.16" stopColor="#000" />
          <stop offset="0.28" stopColor="#fff" />
          <stop offset="0.72" stopColor="#fff" />
          <stop offset="0.84" stopColor="#000" />
        </linearGradient>
        <linearGradient id="vc-gy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.84" stopColor="#fff" />
          <stop offset="0.97" stopColor="#000" />
        </linearGradient>
        <mask id="vc-fade-y" maskUnits="userSpaceOnUse" x="0" y="0" width="326" height="180">
          <rect width="326" height="180" fill="url(#vc-gy)" />
        </mask>
        <mask id="vc-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="326" height="180">
          <g mask="url(#vc-fade-y)">
            <rect width="326" height="180" fill="url(#vc-gx)" />
          </g>
        </mask>
        <mask id="vc-car" maskUnits="userSpaceOnUse" x="0" y="0" width="456" height="350" style={{ maskType: "alpha" }}>
          <image href="/media/illustrations/vehicle-cleaning-car-mask.png" width="456" height="350" />
        </mask>
        <linearGradient id="vc-band" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g mask="url(#vc-fade)">
        <g transform="translate(53.5 6) scale(0.48)">
          <image href="/media/illustrations/vehicle-cleaning-silhouette.png" width="456" height="350" />
          {/* soft shine across the car body only */}
          <g mask="url(#vc-car)">
            <polygon className="vc-shine" points="40,0 110,0 30,350 -40,350" fill="url(#vc-band)" />
          </g>
          {/* dust pulled into the nozzle (tip at about 330,228) */}
          {[
            [372, 250, 0],
            [355, 262, 0.3],
            [384, 236, 0.6],
            [362, 244, 0.9],
            [378, 258, 1.2],
          ].map(([x, y, d]) => (
            <circle
              key={`d${x}-${y}`}
              className="vc-dust"
              style={{ animationDelay: `${d}s`, ["--dx" as string]: `${330 - x}px`, ["--dy" as string]: `${228 - y}px` }}
              cx={x}
              cy={y}
              r="3.5"
              fill="#8EA3BA"
            />
          ))}
        </g>
      </g>

      {/* sparkles (card space, outside the fade) */}
      {[
        [96, 30, 6, SKY, 0],
        [238, 52, 5, SKY, 0.8],
        [70, 96, 4, NAVY, 1.6],
        [262, 104, 4, SKY, 2.2],
      ].map(([x, y, r, c, d]) => (
        <path
          key={`s${x}`}
          className="vc-twinkle"
          style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }}
          d={sparkle(x as number, y as number, r as number)}
          fill={c as string}
        />
      ))}
    </svg>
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
    [214, 84],
    [244, 84],
    [274, 84],
    [214, 130],
    [244, 130],
    [274, 130],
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
        <Person key={i} x={x} y={y} color={i === 1 ? SKY : NAVY} scale={0.74} className={i >= 3 ? "illo-flex-person" : undefined} />
      ))}
      <text x="306" y="170" textAnchor="end" fontSize="9" fontFamily="var(--font-plex), sans-serif" fill="#5B616B">
        Illustrative
      </text>
    </svg>
  );
}

export const solutionIllustrations: Record<string, () => React.ReactElement> = {
  "vehicle-cleaning-preparation": CleaningIllo,
  "fleet-movement": FleetIllo,
  "inventory-support": InventoryIllo,
  "customer-guest-services": GuestIllo,
  "flexible-workforce": FlexIllo,
};
