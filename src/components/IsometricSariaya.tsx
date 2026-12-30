"use client";

type Props = {
  playing: boolean;
};

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="10" ry="4" fill="#1b211d" opacity="0.12" />
      <rect x="-1.4" y="0" width="2.8" height="12" fill="#6b5344" />
      <ellipse cx="0" cy="-4" rx="11" ry="9" fill="#2f6b52" />
      <ellipse cx="-4" cy="-1" rx="7" ry="6" fill="#3d7d62" />
      <ellipse cx="5" cy="-2" rx="6" ry="5" fill="#245743" />
    </g>
  );
}

function Coconut({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="14" rx="8" ry="3" fill="#1b211d" opacity="0.12" />
      <path d="M0 14 C-1 4 1 -2 0 -10" stroke="#7a5a3a" strokeWidth="2.2" fill="none" />
      <path d="M0 -10 C-12 -8 -14 0 -8 2" stroke="#2f6b52" strokeWidth="2" fill="none" />
      <path d="M0 -10 C12 -8 14 0 8 2" stroke="#3d7d62" strokeWidth="2" fill="none" />
      <path d="M0 -10 C-4 -18 4 -18 0 -10" stroke="#245743" strokeWidth="2" fill="none" />
    </g>
  );
}

function IsoBlock({
  x,
  y,
  w,
  d,
  h,
  top,
  left,
  right,
}: {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  top: string;
  left: string;
  right: string;
}) {
  const hw = w / 2;
  const hd = d / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon
        points={`${-hw},${-hd} ${hw},${-hd} ${hw + hd},${0} ${-hw + hd},${0}`}
        fill={top}
      />
      <polygon
        points={`${-hw + hd},${0} ${hw + hd},${0} ${hw + hd},${h} ${-hw + hd},${h}`}
        fill={right}
      />
      <polygon
        points={`${-hw},${-hd} ${-hw + hd},${0} ${-hw + hd},${h} ${-hw},${h - hd}`}
        fill={left}
      />
    </g>
  );
}

function House({
  x,
  y,
  w = 36,
  d = 24,
  h = 18,
  roof = "#c4622d",
}: {
  x: number;
  y: number;
  w?: number;
  d?: number;
  h?: number;
  roof?: string;
}) {
  return (
    <g>
      <IsoBlock x={x} y={y} w={w} d={d} h={h} top="#f4efe6" left="#ddd2c0" right="#cbbda8" />
      <polygon
        points={`${x},${y - d / 2 - 10} ${x + w / 2 + 4},${y - 2} ${x},${y + 6} ${x - w / 2 - 4},${y - 2}`}
        fill={roof}
      />
    </g>
  );
}

export function IsometricSariaya({ playing }: Props) {
  const houses = [
    [680, 470],
    [710, 500],
    [650, 520],
    [700, 545],
    [960, 500],
    [1000, 530],
    [940, 560],
    [1020, 455],
    [1080, 490],
    [640, 450],
  ] as const;

  return (
    <svg
      viewBox="0 0 1600 1000"
      className="h-full w-full"
      role="img"
      aria-label="Illustrated isometric map of Sariaya from Mount Banahaw to Tayabas Bay"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d5e4dc" />
          <stop offset="55%" stopColor="#e7eee8" />
          <stop offset="100%" stopColor="#cfd8d2" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7aa0b0" />
          <stop offset="100%" stopColor="#4d7384" />
        </linearGradient>
        <linearGradient id="peak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef4f0" />
          <stop offset="35%" stopColor="#8eae98" />
          <stop offset="100%" stopColor="#2f6b52" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#1b211d" floodOpacity="0.12" />
        </filter>
      </defs>

      <rect width="1600" height="1000" fill="url(#sky)" />

      <ellipse cx="820" cy="230" rx="460" ry="160" fill="#c5d5cb" />
      <path d="M390 270 L820 28 L1250 270 L1100 330 L820 145 L540 330 Z" fill="url(#peak)" />
      <path d="M820 28 L910 118 L820 145 L748 112 Z" fill="#f7faf8" opacity="0.9" />
      <path d="M748 112 L820 145 L798 220 L720 198 Z" fill="#5d8570" />
      <path d="M910 118 L980 200 L900 230 L820 145 Z" fill="#3f6d58" opacity="0.7" />

      {Array.from({ length: 22 }).map((_, i) => (
        <Tree
          key={`up-${i}`}
          x={500 + (i % 11) * 62}
          y={255 + Math.floor(i / 11) * 34 + (i % 3) * 7}
          s={0.8 + (i % 4) * 0.08}
        />
      ))}

      <path
        d="M160 620 C 360 555, 530 645, 710 588 S 1050 515, 1290 578 S 1490 642, 1550 608"
        fill="none"
        stroke="#d9c7a4"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M160 620 C 360 555, 530 645, 710 588 S 1050 515, 1290 578 S 1490 642, 1550 608"
        fill="none"
        stroke="#f3ead7"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M820 300 C 800 380, 790 430, 800 500 S 790 700, 780 860"
        fill="none"
        stroke="#d9c7a4"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M820 300 C 800 380, 790 430, 800 500 S 790 700, 780 860"
        fill="none"
        stroke="#f3ead7"
        strokeWidth="8"
        strokeLinecap="round"
      />

      <g filter="url(#soft)">
        {houses.map(([x, y], i) => (
          <House key={`h-${i}`} x={x} y={y} roof={i % 2 ? "#b85a3a" : "#8a6a45"} />
        ))}

        <IsoBlock x={790} y={455} w={78} d={50} h={42} top="#f7f2e8" left="#ddd3c4" right="#cbbda8" />
        <polygon points="790,388 822,408 790,428 758,408" fill="#b85a3a" />
        <rect x="783" y="396" width="14" height="32" fill="#f3ebdd" />
        <rect x="787" y="386" width="6" height="16" fill="#8a3d28" />
        <rect x="768" y="430" width="10" height="14" fill="#7a9bb0" />
        <rect x="802" y="430" width="10" height="14" fill="#7a9bb0" />

        <IsoBlock x={742} y={512} w={86} d={44} h={30} top="#efe6d4" left="#d2c3aa" right="#c0ae93" />
        <polygon points="742,464 772,480 742,496 712,480" fill="#c9b48a" />
        <rect x="734" y="476" width="16" height="12" fill="#7a9bb0" />

        <IsoBlock x={905} y={432} w={70} d={46} h={36} top="#f7f1e6" left="#e0d2bc" right="#cdbda4" />
        <circle cx="886" cy="400" r="8" fill="#efe4d0" />
        <circle cx="924" cy="400" r="8" fill="#efe4d0" />

        <IsoBlock x={934} y={548} w={78} d={48} h={34} top="#f4eee3" left="#ddd0bb" right="#cbbba3" />
        <rect x="916" y="508" width="36" height="8" fill="#c4622d" opacity="0.75" />

        <IsoBlock x={990} y={478} w={96} d={54} h={24} top="#e7efe8" left="#c9d6cc" right="#b7c6bb" />
        <IsoBlock x={1058} y={428} w={58} d={38} h={44} top="#f0f3f1" left="#d5ddd8" right="#c3cdc7" />
      </g>

      <ellipse cx="860" cy="505" rx="50" ry="24" fill="#cfe0c8" />
      <rect x="856" y="476" width="8" height="24" fill="#8a8175" />
      <circle cx="860" cy="472" r="6" fill="#d9c7a4" />

      {Array.from({ length: 16 }).map((_, i) => (
        <Coconut
          key={`coco-${i}`}
          x={400 + (i % 8) * 46}
          y={675 + Math.floor(i / 8) * 38}
          s={0.9}
        />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <Coconut
          key={`coco2-${i}`}
          x={1070 + (i % 6) * 44}
          y={685 + Math.floor(i / 6) * 40}
          s={0.95}
        />
      ))}

      <text x="820" y="78" textAnchor="middle" fill="#1f4d3a" fontSize="18" fontWeight="700">
        Mount Banahaw
      </text>
      <text x="860" y="575" textAnchor="middle" fill="#1b211d" fontSize="14" fontWeight="700">
        Poblacion
      </text>
      <text x="780" y="910" textAnchor="middle" fill="#f4efe6" fontSize="16" fontWeight="700">
        Tayabas Bay · Castañas
      </text>

      <rect x="0" y="820" width="1600" height="180" fill="url(#sea)" />
      <path d="M0 820 C 200 800, 420 840, 640 818 S 1100 800, 1600 828 L 1600 860 L 0 860 Z" fill="#3f3a36" />
      <path d="M0 848 C 240 834, 500 862, 760 844 S 1200 830, 1600 852 L 1600 870 L 0 870 Z" fill="#2b2826" opacity="0.7" />

      <IsoBlock x={620} y={800} w={54} d={30} h={16} top="#f2efe8" left="#d8d2c6" right="#c6bfb2" />
      <IsoBlock x={700} y={812} w={48} d={28} h={14} top="#f2efe8" left="#d8d2c6" right="#c6bfb2" />
      <IsoBlock x={980} y={808} w={58} d={32} h={16} top="#f2efe8" left="#d8d2c6" right="#c6bfb2" />

      <g className={playing ? "journey-jeep" : undefined} transform={playing ? undefined : "translate(430 600)"}>
        <rect x="0" y="0" width="46" height="16" rx="3" fill="#d4452f" />
        <rect x="6" y="3" width="10" height="7" rx="1" fill="#f4efe6" />
        <rect x="20" y="3" width="10" height="7" rx="1" fill="#f4efe6" />
        <circle cx="10" cy="17" r="3.2" fill="#1b211d" />
        <circle cx="36" cy="17" r="3.2" fill="#1b211d" />
      </g>

      <g className={playing ? "journey-boat" : undefined} transform={playing ? undefined : "translate(520 900)"}>
        <ellipse cx="0" cy="0" rx="18" ry="6" fill="#f4efe6" />
        <polygon points="-4,-2 10,-2 4,-12" fill="#d4452f" />
      </g>
    </svg>
  );
}
