import { useId } from "react";

export type JerseyPattern = "stripe" | "sash" | "half" | "yoke" | "pin" | "fade" | "block";

type Props = {
  base: string;
  accent: string;
  ink: string;
  pattern?: JerseyPattern;
  name?: string;
  number?: string;
  className?: string;
};

const BODY =
  "M122 36 L100 30 L22 96 L58 156 L78 142 L76 306 Q150 316 224 306 L222 142 L242 156 L278 96 L200 30 L178 36 C172 60 128 60 122 36 Z";

/** Mockup jersey berbasis SVG. Tidak memakai logo klub mana pun. */
export default function Jersey({ base, accent, ink, pattern = "block", name, number, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const clip = `body-${uid}`;
  const fade = `fade-${uid}`;
  const shade = `shade-${uid}`;

  return (
    <svg viewBox="0 0 300 340" className={`jersey-svg ${className ?? ""}`} role="img" aria-label={`Mockup jersey ${name ?? "custom"}${number ? ` nomor ${number}` : ""}`}>
      <defs>
        <clipPath id={clip}>
          <path d={BODY} />
        </clipPath>
        <linearGradient id={fade} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={base} />
          <stop offset="1" stopColor={accent} />
        </linearGradient>
        <linearGradient id={shade} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".06" />
          <stop offset=".62" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>

      <path d={BODY} fill={pattern === "fade" ? `url(#${fade})` : base} />

      <g clipPath={`url(#${clip})`}>
        {pattern === "stripe" && <g fill={accent} opacity=".9">{Array.from({ length: 7 }, (_, i) => <rect key={i} x={40 + i * 36} y="0" width="18" height="340" />)}</g>}
        {pattern === "pin" && <g fill={accent} opacity=".55">{Array.from({ length: 18 }, (_, i) => <rect key={i} x={30 + i * 15} y="0" width="2.5" height="340" />)}</g>}
        {pattern === "sash" && <path d={`M0 0 L110 0 L300 250 L300 340 L190 340 L0 60 Z`} fill={accent} opacity=".92" />}
        {pattern === "half" && <rect x="150" y="0" width="150" height="340" fill={accent} />}
        {pattern === "yoke" && <path d="M0 0 H300 V96 L0 120 Z" fill={accent} />}
        {pattern === "block" && <path d="M0 0 H300 V118 L0 158 Z" fill={accent} />}
        <rect x="0" y="0" width="300" height="340" fill={`url(#${shade})`} />
      </g>

      <path d={BODY} fill="none" stroke="#000" strokeOpacity=".25" strokeWidth="1.5" />
      <path d="M76 302 Q150 312 224 302" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.5" />
      <path d="M80 148 L78 302" fill="none" stroke="#000" strokeOpacity=".18" strokeWidth="1.2" />
      <path d="M220 148 L222 302" fill="none" stroke="#000" strokeOpacity=".18" strokeWidth="1.2" />
      <path d="M30 100 L64 152" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="1.5" />
      <path d="M270 100 L236 152" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="1.5" />
      <path d="M122 36 C128 60 172 60 178 36" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" />
      <path d="M122 36 C128 60 172 60 178 36" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="1" />

      <text x="108" y="98" fill={ink} opacity=".85" fontSize="13" fontWeight="700" fontFamily="var(--font-display), Impact, sans-serif" letterSpacing="1">MR</text>

      {name && (
        <text x="150" y="136" textAnchor="middle" fill={ink} fontFamily="var(--font-display), Impact, sans-serif" fontWeight="600" fontSize="18" letterSpacing="2.5">
          {name.toUpperCase().slice(0, 12)}
        </text>
      )}
      {number && (
        <text x="150" y="248" textAnchor="middle" fill={ink} fontFamily="var(--font-display), Impact, sans-serif" fontWeight="600" fontSize="112" letterSpacing="1">
          {number.slice(0, 2)}
        </text>
      )}
    </svg>
  );
}
