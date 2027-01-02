"use client";

import { useState, type ReactNode } from "react";
import kit from "../_kit/kit.module.css";
import { MusicIcon } from "../_kit/MusicIcon";
import { useMusic } from "../_kit/useMusic";
import styles from "./theme.module.css";

/* eslint-disable @next/next/no-img-element -- already sized and compressed */
const img = (name: string) => `/einladung/altrosa-${name}.webp`;

/** One end of the ribbon with its loop. The second one is mirrored. */
function RibbonEnd() {
  return (
    <div className={styles.side}>
      <div className={styles.end}>
        <div className={styles.band} />
        <img className={styles.tail} src={img("ende")} alt="" />
        <img className={styles.loop} src={img("schleife")} alt="" />
      </div>
    </div>
  );
}

/**
 * An envelope tied with a ribbon. The tap unties it, the flap opens, the letter
 * rises and its paper becomes the page. The envelope is drawn twice, behind and
 * in front of the letter, and both parts move alike.
 */
export function Envelope({ className, label, kicker, names, line, music, children }: {
  className: string | undefined; label: string; kicker: string; names: [string, string]; line: string;
  music: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { audio, playing, start, toggle } = useMusic();

  return (
    <div className={`${kit.root} ${className ?? ""}`} data-open={open}>
      <section className={styles.cover}>
        <img className={styles.ground} src={img("grund")} alt="" />
        <div className={styles.envelope}>
          <img className={styles.flapInside} src={img("klappe-innen")} alt="" />
          <img className={styles.body} src={img("innen")} alt="" />
        </div>
        <div className={styles.letter} aria-hidden={!open}>
          <div className={styles.text}>
            <p>{kicker}</p>
            <div className={styles.photo}>
              <img src={img("paar")} alt="Das Paar küsst sich auf einer Parkbank am See" />
            </div>
            <h1>{names[0]} <i>&amp;</i> {names[1]}</h1>
            <p>{line}</p>
          </div>
        </div>
        <div className={styles.envelope}>
          <img className={styles.body} src={img("tasche")} alt="" />
          <img className={styles.flap} src={img("klappe")} alt="" />
          <RibbonEnd />
          <RibbonEnd />
          <img className={styles.knot} src={img("knoten")} alt="" />
        </div>
        <div className={styles.light} aria-hidden="true">
          <img src={img("licht")} alt="" />
          <img src={img("laub")} alt="" />
        </div>
        <svg className={styles.more} viewBox="0 0 22 34" aria-hidden="true"><path d="M11 1v31m-8-8 8 8 8-8" /></svg>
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
