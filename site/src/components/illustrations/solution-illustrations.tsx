/*
  Animated stand-in illustrations for the five solution cards (Smart Auto palette).
  Pure SVG + CSS keyframes (see app/illustrations.css). Each element's base style is the
  "resting" frame, so reduced motion shows a complete static picture.
  Replace any of these with a designer video by adding `video` to the solution in lib/site.ts.
*/
const NAVY = "#081C49";
const SKY = "#00A3ED";
const GRAPHITE = "#343840";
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

/* 01 · Vehicle Cleaning & Preparation: shine sweeps across the car, sparkles and bubbles */
export function CleaningIllo() {
  const body =
    "M58 128 L58 112 Q60 100 76 98 L110 94 L134 76 Q140 71 150 71 L200 71 Q210 71 218 78 L238 94 L262 98 Q272 100 272 112 L272 128 Z";
  return (
    <svg viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <Backdrop id="ic" />
      <defs>
        <clipPath id="ic-car">
          <path d={body} />
        </clipPath>
      </defs>
      <ellipse cx="165" cy="146" rx="118" ry="8" fill="#DCE2E9" />
      <path d={body} fill={NAVY} />
      <path d="M141 79 L131 94 L167 94 L167 79 Z" fill={SKY_LT} />
      <path d="M173 79 L173 94 L227 94 L213 79 Z" fill={SKY_LT} />
      <rect x="236" y="104" width="22" height="6" rx="3" fill={SKY} />
      <g clipPath="url(#ic-car)">
        {/* slanted band drawn as a polygon (a CSS transform would replace a skew attribute) */}
        <polygon className="illo-shine" points="36,50 70,50 34,150 0,150" fill="#FFFFFF" opacity="0.5" />
      </g>
      {[100, 230].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="130" r="15" fill={GRAPHITE} />
          <circle cx={cx} cy="130" r="6" fill={PLAT} />
        </g>
      ))}
      {[
        [122, 62, 0],
        [252, 84, 0.7],
        [196, 52, 1.4],
      ].map(([x, y, d]) => (
        <path
          key={x}
          className="illo-sparkle"
          style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }}
          d={`M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5} Z`}
          fill={SKY}
        />
      ))}
      {[
        [70, 0],
        [150, 0.9],
        [285, 1.8],
      ].map(([x, d]) => (
        <circle key={x} className="illo-bubble" style={{ animationDelay: `${d}s` }} cx={x} cy="140" r="4" fill="none" stroke={SKY} strokeWidth="1.5" />
      ))}
    </svg>
  );
}

/* 02 · Fleet Movement: a vehicle drives the lane and parks in the open stall */
export function FleetIllo() {
  const stallsX = [20, 64, 108, 152, 196, 240, 284];
  const topParked = [0, 1, 2, 3, 5];
  const bottomParked = [0, 2, 3, 4, 5];
  const parked = (x: number, y: number, k: string) => (
    <g key={k}>
      <rect x={x + 7} y={y} width="30" height="44" rx="7" fill={NAVY} />
      <rect x={x + 11} y={y + 8} width="22" height="8" rx="2" fill={SKY_LT} opacity="0.85" />
    </g>
  );
  return (
    <svg viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <Backdrop id="if" />
      <rect x="0" y="76" width="326" height="28" fill="#DCE2E9" />
      <line x1="0" y1="90" x2="326" y2="90" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="12 10" />
      <g stroke="#FFFFFF" strokeWidth="2.5">
        {stallsX.map((x) => (
          <line key={`t${x}`} x1={x} y1="18" x2={x} y2="72" />
        ))}
        {stallsX.map((x) => (
          <line key={`b${x}`} x1={x} y1="108" x2={x} y2="162" />
        ))}
      </g>
      {topParked.map((i) => parked(stallsX[i], 24, `t${i}`))}
      {bottomParked.map((i) => parked(stallsX[i], 114, `b${i}`))}
      <rect className="illo-target" x="198" y="20" width="40" height="50" rx="6" fill="none" stroke={SKY} strokeWidth="2" strokeDasharray="5 4" />
      {/* moving vehicle, drawn facing +x and centred on its own origin */}
      <g className="illo-drive">
        <rect x="-22" y="-14" width="44" height="28" rx="7" fill={SKY} />
        <rect x="6" y="-10" width="8" height="20" rx="2" fill="#FFFFFF" opacity="0.85" />
        <circle cx="21" cy="-9" r="1.8" fill="#FFFFFF" />
        <circle cx="21" cy="9" r="1.8" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/* 03 · Inventory Support: checklist ticks off as a scan beam passes the vehicles */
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
      {/* vehicle row being counted */}
      {[176, 222, 268].map((x, i) => (
        <g key={x}>
          <rect x={x - 18} y="104" width="36" height="20" rx="6" fill={NAVY} />
          <rect x={x - 11} y="96" width="20" height="12" rx="4" fill={NAVY} />
          <rect x={x - 8} y="99" width="14" height="6" rx="2" fill={SKY_LT} />
          <circle cx={x - 10} cy="125" r="5" fill={GRAPHITE} />
          <circle cx={x + 10} cy="125" r="5" fill={GRAPHITE} />
          <g className="illo-badge" style={{ animationDelay: `${0.8 + i * 0.6}s`, transformOrigin: `${x}px 78px` }}>
            <circle cx={x} cy="78" r="9" fill={SKY} />
            <path d={`M${x - 4} ${78} L${x - 1} ${81} L${x + 4.5} ${75}`} fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <line x1="150" y1="138" x2="300" y2="138" stroke="#DCE2E9" strokeWidth="2" />
      <rect className="illo-scan" x="152" y="88" width="4" height="46" rx="2" fill={SKY} opacity="0.7" />
    </svg>
  );
}

/* 04 · Customer & Guest Services: greeter points the way, sign arrow nudges */
export function GuestIllo() {
  return (
    <svg viewBox="0 0 326 180" className="size-full" aria-hidden="true">
      <Backdrop id="ig" />
      <line x1="20" y1="150" x2="306" y2="150" stroke="#DCE2E9" strokeWidth="2" />
      {/* overhead direction sign */}
      <line x1="248" y1="10" x2="248" y2="28" stroke={LINE} strokeWidth="2" />
      <rect x="196" y="28" width="104" height="32" rx="7" fill={NAVY} />
      <rect x="208" y="38" width="20" height="12" rx="3" fill="#FFFFFF" opacity="0.9" />
      <g className="illo-nudge">
        <path d="M242 44 H278 M270 37 L278 44 L270 51" fill="none" stroke={SKY} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* greeter (sky, like the logo's centre figure) with pointing arm */}
      <g className="illo-point" style={{ transformOrigin: "136px 104px" }}>
        <line x1="136" y1="104" x2="160" y2="90" stroke={SKY} strokeWidth="7" strokeLinecap="round" />
      </g>
      <Person x={124} y={112} color={SKY} scale={1.6} />
      <rect x="112" y="134" width="24" height="16" rx="4" fill={SKY} />
      {/* guest with suitcase */}
      <Person x={208} y={116} color={NAVY} scale={1.45} />
      <rect x="197" y="136" width="22" height="14" rx="4" fill={NAVY} />
      <rect x="226" y="118" width="20" height="30" rx="4" fill={GRAPHITE} />
      <rect x="232" y="112" width="8" height="7" rx="2" fill="none" stroke={GRAPHITE} strokeWidth="2" />
      {/* speech bubble */}
      <g className="illo-bubble-pop" style={{ transformOrigin: "100px 66px" }}>
        <rect x="70" y="36" width="56" height="30" rx="9" fill="#FFFFFF" stroke={SKY_LT} strokeWidth="1.5" />
        <path d="M96 66 L100 74 L106 66 Z" fill="#FFFFFF" stroke={SKY_LT} strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="95" y="64" width="12" height="3" fill="#FFFFFF" />
        <path d="M84 51 H110 M104 45 L110 51 L104 57" fill="none" stroke={SKY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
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
  "vehicle-cleaning-preparation": CleaningIllo,
  "fleet-movement": FleetIllo,
  "inventory-support": InventoryIllo,
  "customer-guest-services": GuestIllo,
  "flexible-workforce": FlexIllo,
};
