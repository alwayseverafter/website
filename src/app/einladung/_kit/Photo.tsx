import { Part } from "./sections";
import styles from "./extras.module.css";

/** A print of the couple, laid on the page. It comes closer a little as it passes. */
export function Photo({ src, alt, caption, ratio, focus = "50% 50%" }: {
  src: string; alt: string; caption?: string;
  /** CSS aspect ratio of the visible crop, for example "4 / 5". */
  ratio: string; focus?: string;
}) {
  return (
    <Part name="photo">
      <figure className={styles.photo}>
        <div style={{ aspectRatio: ratio }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src={src} alt={alt} loading="lazy" style={{ objectPosition: focus }} />
        </div>
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>
    </Part>
  );
}
