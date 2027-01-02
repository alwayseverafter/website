import type { CSSProperties } from "react";
import styles from "./ring.module.css";
import { BERRIES, BUNCHES, LEAVES, PLACED, RIM, STEMS, SWEEPS, TENDRILS } from "./vine";

/* eslint-disable @next/next/no-img-element -- already sized and compressed */
const after = (s: number) => ({ "--d": `${s.toFixed(2)}s` }) as CSSProperties;

/** A label in gold foil. The tap turns its ring into a round window that grows past the screen. */
export function VineRing({ initials, above, below }: { initials: [string, string]; above: string; below: string }) {
  return (
    <div className={styles.label} aria-hidden="true">
      <div className={styles.border} />
      <svg className={styles.disc} viewBox="0 0 1000 1000">
        <defs>
          <linearGradient id="wg-letter" gradientUnits="userSpaceOnUse" x1="300" y1="340" x2="700" y2="660">
            <stop offset="0" stopColor="#b48a3c" /><stop offset=".3" stopColor="#f3dfa4" /><stop offset=".52" stopColor="#c79d4b" /><stop offset=".74" stopColor="#f0d998" /><stop offset="1" stopColor="#a67c32" />
          </linearGradient>
          <path id="wg-above" d="M 237 500 A 263 263 0 0 1 763 500" />
          <path id="wg-below" d="M 202 500 A 298 298 0 0 0 798 500" />
        </defs>
        <g className={styles.letters}>
          <text><textPath href="#wg-above" startOffset="50%">{above}</textPath></text>
          <text><textPath href="#wg-below" startOffset="50%">{below}</textPath></text>
          <path d="M215 522l9 9-9 9-9-9zM785 522l9 9-9 9-9-9z" />
        </g>
        {[styles.sunk, styles.monogram].map((name) => (
          <g key={name} className={name}>
            <text x="392" y="570">{initials[0]}</text>
            <text className={styles.and} x="505" y="556">&amp;</text>
            <text x="612" y="570">{initials[1]}</text>
          </g>
        ))}
      </svg>
      <div className={styles.window}><img src="/einladung/wein-szene.webp" alt="" /></div>
      <div className={styles.depth} />
      <div className={styles.ring}><svg viewBox="0 0 1000 1000">
        <defs>
          <linearGradient id="wg-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbeebf" /><stop offset=".35" stopColor="#d6b161" /><stop offset=".62" stopColor="#f2dc9b" /><stop offset="1" stopColor="#a87d33" />
          </linearGradient>
          <linearGradient id="wg-rim" gradientUnits="userSpaceOnUse" x1="170" y1="170" x2="830" y2="830">
            <stop offset="0" stopColor="#f8e8b4" /><stop offset=".25" stopColor="#b88e40" /><stop offset=".5" stopColor="#f1da98" /><stop offset=".75" stopColor="#a67b31" /><stop offset="1" stopColor="#ecd28c" />
          </linearGradient>
          <linearGradient id="wg-body" x1=".2" y1="0" x2=".7" y2="1">
            <stop offset="0" stopColor="#8f7b3a" /><stop offset=".5" stopColor="#4d5527" /><stop offset="1" stopColor="#26391f" />
          </linearGradient>
          <radialGradient id="wg-berry" cx=".36" cy=".3" r=".78">
            <stop offset="0" stopColor="#fff3c8" /><stop offset=".22" stopColor="#e2c071" /><stop offset=".62" stopColor="#97742f" /><stop offset="1" stopColor="#3c3a1a" />
          </radialGradient>
          {LEAVES.map((l, i) => (
            <g key={i}>
              <path id={`wg-edge${i}`} d={l.edge} pathLength="1" />
              <g id={`wg-leaf${i}`}>
                <path d={l.edge} fill="#0b1a10" opacity=".5" transform="translate(3 5)" />
                <path d={l.edge} fill="url(#wg-body)" />
                <path d={l.shade} fill="#0e1f13" opacity=".34" />
                <path d={l.fine} fill="#dcbd72" opacity=".85" />
                <path d={l.veins + l.contour} fill="url(#wg-gold)" />
              </g>
            </g>
          ))}
          <g id="wg-bunch">
            <path d="M-2 -8 2 -8 3 22-3 22Z" fill="url(#wg-gold)" />
            {BERRIES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="url(#wg-berry)" stroke="#1a2a15" strokeWidth="1.6" />)}
          </g>
          {SWEEPS.map((d, i) => (
            <mask key={d} id={`wg-sweep${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
              <path className={styles.sweep} d={d} pathLength="1" />
            </mask>
          ))}
        </defs>
        <g fill="none" stroke="url(#wg-rim)">
          <circle className={styles.rim} cx="500" cy="500" r={RIM + 1} strokeWidth="5.5" pathLength="1" transform="rotate(90 500 500)" />
          <circle className={styles.rim} cx="500" cy="500" r={RIM + 11} strokeWidth="2" pathLength="1" transform="rotate(90 500 500)" />
        </g>
        {TENDRILS.map((t) => <path key={t.d} className={styles.appear} style={after(t.delay)} d={t.d} fill="url(#wg-gold)" />)}
        {STEMS.map((lines, i) => (
          <g key={i} mask={`url(#wg-sweep${i})`}>{lines.map((d) => <path key={d} d={d} fill="url(#wg-rim)" />)}</g>
        ))}
        {PLACED.map((l) => (
          <g key={l.place} style={after(l.delay)}>
            <path className={styles.appear} d={l.stalk} fill="url(#wg-gold)" />
            <use className={styles.pen} href={`#wg-edge${l.kind}`} transform={l.place} />
            <use className={styles.detail} href={`#wg-leaf${l.kind}`} transform={l.place} />
          </g>
        ))}
        {BUNCHES.map((b) => <use key={b.place} className={styles.detail} style={after(b.delay)} href="#wg-bunch" transform={b.place} />)}
      </svg></div>
    </div>
  );
}
