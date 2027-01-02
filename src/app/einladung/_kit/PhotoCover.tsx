import styles from "./kit.module.css";

/** A landscape, optionally framed by plants that part as the guest scrolls. */
export function PhotoCover({ photo, plants, kicker, names, line }: {
  photo: string;
  /** Base name of a pair in `public/einladung/`, for example "rosen". */
  plants?: string;
  kicker: string; names: [string, string]; line: string;
}) {
  /* eslint-disable @next/next/no-img-element -- already sized and compressed */
  return (
    <>
      <div className={styles.photo}><img src={`/einladung/${photo}.webp`} alt="" fetchPriority="high" /></div>
      <div className={styles.title} data-part="title">
        <p className={styles.kicker}>{kicker}</p>
        <h1 className={styles.names}>{names[0]} <i>&amp;</i> {names[1]}</h1>
        <p className={styles.line}>{line}</p>
      </div>
      {plants ? (
        <>
          <div className={styles.left} data-part="left"><img src={`/einladung/${plants}-links.webp`} alt="" /></div>
          <div className={styles.right} data-part="right"><img src={`/einladung/${plants}-rechts.webp`} alt="" /></div>
        </>
      ) : null}
    </>
  );
}
