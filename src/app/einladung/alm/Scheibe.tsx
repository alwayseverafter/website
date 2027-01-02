import type { CSSProperties } from "react";
import styles from "./scheibe.module.css";

/* eslint-disable @next/next/no-img-element -- already sized and compressed */
const img = (name: string) => `/einladung/alm-${name}.webp`;

/** A slice of a tree trunk on two cords in front of the hazy meadow. It turns once and swings away. */
export function Scheibe() {
  return (
    <div className={styles.opening}>
      <img className={styles.haze} src={img("dunst")} alt="" />
      <div className={styles.space}>
        <div className={styles.swing}><div className={styles.sway}><div className={styles.turn}>
          <i className={styles.cord} /><i className={`${styles.cord} ${styles.second}`} />
          <div className={styles.disc}>
            <img className={styles.back} src={img("scheibe-leer")} alt="" />
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n) => <img key={n} style={{ "--n": n } as CSSProperties} className={styles.bark} src={img("rinde")} alt="" />)}
            <i className={styles.side} />
            <img className={styles.front} src={img("scheibe")} alt="Griaß eich! Jetzt werd g’heirat" fetchPriority="high" />
            <i className={styles.shade} />
            <img className={styles.flowersTop} src={img("strauss")} alt="" />
            <img className={styles.flowersFoot} src={img("strauss")} alt="" />
          </div>
        </div></div></div>
      </div>
    </div>
  );
}
