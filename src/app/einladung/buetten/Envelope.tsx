"use client";

import { useState, type ReactNode } from "react";
import { MusicIcon } from "../_kit/MusicIcon";
import { useMusic } from "../_kit/useMusic";
import kit from "../_kit/kit.module.css";
import styles from "./envelope.module.css";

/* eslint-disable @next/next/no-img-element -- already sized and compressed */
const src = (name: string) => `/einladung/buetten-${name}.webp`;

/** A flap picture, drawn once for upright and once for wide screens. */
function Paper({ name, className }: { name: string; className: string | undefined }) {
  return (
    <picture>
      <source media="(min-aspect-ratio: 4 / 5)" srcSet={src(`quer-${name}`)} />
      <img className={className} src={src(`hoch-${name}`)} alt="" fetchPriority="high" />
    </picture>
  );
}

/** One flap, its shadow on the paper below and the shade it falls into when it tilts. */
function Flap({ name, place, move, shadow }: {
  name: string; place: string | undefined; move: string | undefined; shadow: string | undefined;
}) {
  return (
    <>
      <div className={`${styles.layer} ${styles.shadow} ${shadow}`}><Paper name={`${name}-schatten`} className={place} /></div>
      <div className={`${styles.layer} ${move}`}>
        <Paper name={name} className={place} />
        <div className={styles.shade}><Paper name={`${name}-schatten`} className={place} /></div>
      </div>
    </>
  );
}

/**
 * The back of a paper envelope fills the screen. The tap breaks the seal, the
 * flaps lift away and the card inside comes forward. That card is the cover of
 * an ordinary page, on the same paper.
 */
export function Envelope({ className, label, music, card, children }: {
  className: string | undefined; label: string; music: string; card: ReactNode; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const { audio, playing, start, toggle } = useMusic();

  return (
    <div className={`${kit.root} ${styles.theme} ${className ?? ""}`} data-open={open}>
      <section className={styles.cover} data-away={away}>
        <div className={styles.card} aria-hidden={!open}>
          <div className={styles.frame} />
          <div className={styles.title}>{card}</div>
        </div>
        {away ? null : (
          <div className={styles.stage} aria-hidden="true"
            onAnimationEnd={(e) => { if (e.target === e.currentTarget) setAway(true); }}>
            <Flap name="links" place={styles.left} move={styles.goLeft} shadow={styles.shadowLeft} />
            <Flap name="rechts" place={styles.right} move={styles.goRight} shadow={styles.shadowRight} />
            <Flap name="unten" place={styles.bottom} move={styles.goDown} shadow={styles.shadowDown} />
            <Flap name="oben" place={styles.top} move={styles.goUp} shadow={styles.shadowUp} />
            <div className={`${styles.layer} ${styles.goDown}`}><img className={`${styles.seal} ${styles.lower}`} src={src("siegel-unten")} alt="" /></div>
            <div className={`${styles.layer} ${styles.goUp}`}><img className={`${styles.seal} ${styles.upper}`} src={src("siegel-oben")} alt="" /></div>
            <img className={`${styles.seal} ${styles.whole}`} src={src("siegel")} alt="" fetchPriority="high" />
          </div>
        )}
        <button type="button" className={styles.enter} disabled={open} onClick={() => { setOpen(true); start(); }}>
          <span>{label}</span>
        </button>
      </section>
      {open ? <main className={styles.page}>{children}</main> : null}
      <audio ref={audio} src={music} loop preload="none" />
      {open ? (
        <button type="button" className={kit.music} onClick={toggle}
          aria-label={playing ? "Musik ausschalten" : "Musik einschalten"}>
          <MusicIcon playing={playing} />
        </button>
      ) : null}
    </div>
  );
}

/** A pressed twig between two parts of the page. */
export function Twig() {
  return <img className={styles.twig} src={src("zweig")} alt="" width={640} height={220} loading="lazy" />;
}
