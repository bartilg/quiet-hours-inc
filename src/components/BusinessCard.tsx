import type { Ref } from "react";

export type CardTheme = "noir" | "corporate" | "hoa";

export type CardData = {
  name: string;
  title: string;
  phone: string;
  tagline: string;
  theme: CardTheme;
};

export const THEMES: Record<
  CardTheme,
  { label: string; bg: string; fg: string; accent: string; muted: string }
> = {
  noir: { label: "Noir", bg: "#0c0b0a", fg: "#f3eee4", accent: "#d7262e", muted: "#8b857c" },
  corporate: { label: "Dentist Chic", bg: "#fbfaf7", fg: "#15171c", accent: "#1f4fd1", muted: "#6b6f78" },
  hoa: { label: "HOA Pastel", bg: "#fde8ee", fg: "#3a2433", accent: "#d9467a", muted: "#94707f" },
};

// 100 user units per inch: a standard 3.5in x 2in card.
const W = 350;
const H = 200;

const DISPLAY = "Impact, 'Anton', 'Arial Narrow Bold', 'Arial Black', sans-serif";
const MONO = "'Courier New', Courier, monospace";
const SERIF = "Georgia, 'Times New Roman', serif";

function fit(text: string, max: number, budget: number) {
  return Math.min(max, budget / Math.max(text.length, 1));
}

type Props = {
  data: CardData;
  side: "front" | "back";
  className?: string;
  ref?: Ref<SVGSVGElement>;
};

export function BusinessCard({ data, side, className, ref }: Props) {
  const t = THEMES[data.theme];
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label={`${side === "front" ? "Front" : "Back"} of business card for ${data.name}`}
    >
      <rect width={W} height={H} fill={t.bg} />
      {side === "front" ? <Front data={data} t={t} /> : <Back t={t} />}
    </svg>
  );
}

type T = (typeof THEMES)[CardTheme];

function Crosshair({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g stroke={color} fill="none" strokeWidth={1.4}>
      <circle cx={x} cy={y} r={r} />
      <circle cx={x} cy={y} r={r * 0.45} />
      <line x1={x - r - 6} y1={y} x2={x - r * 0.2} y2={y} />
      <line x1={x + r * 0.2} y1={y} x2={x + r + 6} y2={y} />
      <line x1={x} y1={y - r - 6} x2={x} y2={y - r * 0.2} />
      <line x1={x} y1={y + r * 0.2} x2={x} y2={y + r + 6} />
      <circle cx={x} cy={y} r={1.6} fill={color} stroke="none" />
    </g>
  );
}

function Front({ data, t }: { data: CardData; t: T }) {
  const name = data.name || "Your Name";
  return (
    <>
      <rect x={0} y={0} width={8} height={H} fill={t.accent} />
      <text x={24} y={30} fill={t.muted} fontFamily={MONO} fontSize={9} letterSpacing={2.4}>
        QUIET HOURS INC.
      </text>
      <Crosshair x={308} y={42} r={20} color={t.accent} />
      <text
        x={24}
        y={96}
        fill={t.fg}
        fontFamily={DISPLAY}
        fontSize={fit(name, 30, 520)}
        letterSpacing={0.5}
      >
        {name.toUpperCase()}
      </text>
      <text x={24} y={115} fill={t.accent} fontFamily={MONO} fontSize={fit(data.title, 10, 300)} letterSpacing={1.2}>
        {data.title.toUpperCase()}
      </text>
      <line x1={24} y1={130} x2={326} y2={130} stroke={t.muted} strokeWidth={0.6} />
      <text x={24} y={152} fill={t.fg} fontFamily={MONO} fontSize={11}>
        {data.phone}
      </text>
      <text x={24} y={180} fill={t.muted} fontFamily={SERIF} fontStyle="italic" fontSize={fit(data.tagline, 10, 420)}>
        {data.tagline}
      </text>
      <text x={326} y={180} textAnchor="end" fill={t.muted} fontFamily={MONO} fontSize={7} letterSpacing={1}>
        $500 FLAT
      </text>
    </>
  );
}

function Back({ t }: { t: T }) {
  const holes = Array.from({ length: 10 }, (_, i) => i);
  return (
    <>
      <rect x={0} y={0} width={W} height={8} fill={t.accent} />
      <text x={W / 2} y={38} textAnchor="middle" fill={t.fg} fontFamily={DISPLAY} fontSize={18} letterSpacing={1}>
        NEIGHBOR LOYALTY CARD
      </text>
      <text x={W / 2} y={54} textAnchor="middle" fill={t.muted} fontFamily={MONO} fontSize={8} letterSpacing={1}>
        SILENCE 9 NEIGHBORS, YOUR 10TH IS ON US
      </text>
      {holes.map((i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const cx = 75 + col * 50;
        const cy = 84 + row * 38;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={13} fill="none" stroke={i === 9 ? t.accent : t.muted} strokeWidth={1.2} strokeDasharray={i === 9 ? "0" : "2 2"} />
            {i === 9 ? (
              <text x={cx} y={cy + 2.5} textAnchor="middle" fill={t.accent} fontFamily={MONO} fontSize={7} fontWeight="bold">
                FREE
              </text>
            ) : (
              <text x={cx} y={cy + 3} textAnchor="middle" fill={t.muted} fontFamily={MONO} fontSize={8}>
                {i + 1}
              </text>
            )}
          </g>
        );
      })}
      <text x={24} y={180} fill={t.muted} fontFamily={MONO} fontSize={8}>
        NEXT APPOINTMENT: ______________ @ ______
      </text>
      <text x={326} y={192} textAnchor="end" fill={t.muted} fontFamily={MONO} fontSize={5.5}>
        PARODY. NOT A REAL SERVICE. PLEASE JUST TALK TO YOUR NEIGHBOR.
      </text>
    </>
  );
}
