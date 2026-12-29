import styles from "./rosenbogen.module.css";

/* One drawing, used twice: painted on the cover, as a line behind the date.
   Drawn rather than photographed, so no real person is put in the scene. */
const GROOM = {
  hair: "M128 47c-1-13 6-21 15-21s16 8 15 21c-1 9-6 16-15 16s-14-7-15-16Z",
  neck: "M136 58h14v13h-14Z",
  jacket: "M136 68c-12 3-22 6-25 16-4 14-6 32-9 52l-5 24 10 3 10-30 2 44c16 5 32 5 48 0l1-46 8 32 10-3-6-32c-2-17-5-32-9-44-3-10-13-13-25-16-3 3-7 3-10 0Z",
  legs: "M119 172l3 118h17l5-92 5 92h17l1-118c-16 5-32 5-48 0Z",
};
const BRIDE = {
  bodice: "M57 83c-7 4-9 10-8 20l5 34h34l5-34c1-10-2-16-9-20-8 5-19 5-27 0Z",
  arm: "M88 88c6 12 9 28 11 44l1 26-7 1-5-26-5-22Z",
  skirt: "M54 134c-4 32-16 78-33 112-8 17-15 32-19 44 34 8 76 9 108 2-4-54-10-114-22-158-11 4-23 4-34 0Z",
  hair: "M56 57c-2-14 5-23 15-23s16 9 14 23c-1 9-6 15-14 15s-14-6-15-15Z",
  bun: "M62 40a9 8 0 1 0 18 0 9 8 0 1 0-18 0Z",
  veil: "M60 47c-14 20-20 66-27 116-5 36-13 76-22 112 26 10 62 11 84 5-1-50-1-100-5-150-2-34-5-66-9-83-6 5-15 5-21 0Z",
};

/** `covered` paints the bride with an opaque veil, long sleeves and no visible hair. */
export function PaintedCouple({ className, covered = false }: { className?: string; covered?: boolean }) {
  return (
    <svg className={className} viewBox="-4 18 204 282" aria-hidden="true">
      <defs>
        <linearGradient id="rb-suit" x1="0" x2="1"><stop stopColor="#1c2431" /><stop offset=".55" stopColor="#35415a" /><stop offset="1" stopColor="#161c28" /></linearGradient>
        <linearGradient id="rb-gown" x1="0" x2="1" y2=".4"><stop stopColor="#fffaf0" /><stop offset=".6" stopColor="#f3e7d6" /><stop offset="1" stopColor="#cdb9a2" /></linearGradient>
        <linearGradient id="rb-veil" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".82" /><stop offset="1" stopColor="#fff8ec" stopOpacity=".5" /></linearGradient>
        <filter id="rb-brush" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
        <filter id="rb-soft"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <ellipse cx="92" cy="290" rx="92" ry="8" fill="#20180f" opacity=".5" filter="url(#rb-soft)" />
      <g filter="url(#rb-brush)">
        <path d={GROOM.legs} fill="#1a212d" />
        <path d={GROOM.neck} fill="#d9a889" />
        <path d={GROOM.jacket} fill="url(#rb-suit)" />
        <path d="M143 74v100M119 100l-3 36M167 100l3 34" stroke="#0f141d" strokeWidth="1.2" fill="none" opacity=".7" />
        <path d="M134 68c6 5 12 5 18 0l-1-4h-16Z" fill="#f4eee4" />
        <path d={GROOM.hair} fill="#4a3222" />
        <path d="M133 40c4-9 14-11 21-4" stroke="#7a573b" strokeWidth="2" fill="none" />
        <path d="M65 66h13v18H65Z" fill={covered ? "#f3e7d6" : "#e6b99b"} />
        <path d={BRIDE.arm} fill={covered ? "#eadbc6" : "#e3b596"} />
        <path d={BRIDE.bodice} fill="url(#rb-gown)" />
        <path d={BRIDE.skirt} fill="url(#rb-gown)" />
        <path d="M66 145c-6 46-18 96-32 140M76 145c-2 50-4 96-8 146M84 145c6 46 10 92 13 146" stroke="#b9a58d" strokeWidth="1.6" fill="none" opacity=".6" />
        <path d={BRIDE.hair} fill={covered ? "#f7eddd" : "#a06d3f"} />
        {covered ? null : <path d={BRIDE.bun} fill="#8a5a32" />}
        <path d={BRIDE.veil} fill={covered ? "#f6ecdc" : "url(#rb-veil)"} />
        <path d="M66 52c-8 60-18 140-34 222M72 52c0 70-4 150-10 230M79 52c5 70 8 150 8 228" stroke="#fff" strokeWidth="1.3" fill="none" opacity=".6" />
        <g fill={covered ? "#cda45a" : "#b5313b"}><circle cx="63" cy="46" r="3" /><circle cx="70" cy="48" r="3.4" /><circle cx="77" cy="46" r="3" /></g>
        <path d="M94 154c3-3 8-3 11 1 1 5-2 9-6 9s-7-5-5-10Z" fill="#dca888" />
      </g>
    </svg>
  );
}

export function LineCouple({ drawn }: { drawn: boolean }) {
  const paths = [...Object.values(GROOM), ...Object.values(BRIDE),
    "M66 145c-6 46-18 96-32 140M84 145c6 46 10 92 13 146", "M143 74v100",
    "M-60 292c50-8 92 4 150 0s110-6 170 0"];
  return (
    <svg className={styles.lineCouple} data-drawn={drawn} viewBox="-60 18 320 282" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={d} d={d} pathLength={1} style={{ transitionDelay: `${i * 0.16}s` }} />
      ))}
    </svg>
  );
}
