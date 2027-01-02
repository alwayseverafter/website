"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import kit from "./kit.module.css";
import { MusicIcon } from "./MusicIcon";
import { calendarEntry, Part } from "./sections";
import { Route } from "./Route";
import { useCountdown } from "./useCountdown";
import { useMusic } from "./useMusic";
import styles from "./painted.module.css";

/* eslint-disable @next/next/no-img-element -- already sized and compressed */
/** Prefix of an invitation's pictures in `public/einladung/`. */
const Pictures = createContext("");
function usePicture() {
  const set = useContext(Pictures);
  return (name: string) => `/einladung/${set}-${name}.webp`;
}
const FALLING = [0, 1, 2, 3, 4, 5, 6, 7, 8];

/**
 * A painted scene behind something closed: a gate, a door, shutters, curtains
 * or mist. The tap opens it, the view moves in and the names appear. That part
 * runs on time, not on scroll. Afterwards the page is an ordinary one.
 */
export function Painted({ pictures, className, opening, label, kicker, names, and = "und", line, music, falling, children }: {
  pictures: string; className: string | undefined;
  /** What covers the scene. It sits on the same 9:16 stage. */
  opening: ReactNode;
  label: string; kicker: string; names: [string, string]; and?: string; line: string; music?: string;
  /** Petals or leaves, from the sprite `<pictures>-blaetter`. */
  falling?: boolean; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { audio, playing, start, toggle } = useMusic();
  const cover = useRef<HTMLElement>(null);
  const [away, setAway] = useState(false);
  const img = (name: string) => `/einladung/${pictures}-${name}.webp`;

  /* Everything that floats rests while the cover is out of sight. */
  useEffect(() => {
    const el = cover.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAway(!e?.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Pictures value={pictures}>
      <div className={`${kit.root} ${styles.theme} ${className ?? ""}`} data-open={open}>
        <section ref={cover} className={styles.cover} data-away={away}>
          <div className={styles.stage}>
            <div className={styles.drift}><img className={styles.scene} src={img("szene")} alt="" fetchPriority="high" /></div>
            {opening}
          </div>
          <div className={styles.title} aria-hidden={!open}>
            <p>{kicker}</p>
            <h1>{names[0]} <i>{and}</i> {names[1]}</h1>
            <p>{line}</p>
          </div>
          {open && falling ? (
            <div className={styles.falling} style={{ "--sprite": `url(${img("blaetter")})` } as CSSProperties} aria-hidden="true">
              {FALLING.map((n) => <span key={n}><i /></span>)}
            </div>
          ) : null}
          <button type="button" className={styles.enter} disabled={open} onClick={() => { setOpen(true); start(); }}>
            <span>{label}</span>
          </button>
        </section>
        {open ? (
          <main className={styles.page}>
            <div className={styles.spill} aria-hidden="true">
              <img src={img("strauss")} alt="" /><img src={img("strauss")} alt="" />
            </div>
            {children}
          </main>
        ) : null}
        {music ? <audio ref={audio} src={music} loop preload="none" /> : null}
        {music && open ? (
          <button type="button" className={kit.music} onClick={toggle}
            aria-label={playing ? "Musik ausschalten" : "Musik einschalten"}>
            <MusicIcon playing={playing} />
          </button>
        ) : null}
      </div>
    </Pictures>
  );
}

/** Two leaves in a frame: garden gate, doors or shutters. Placed by `--lx --ly --lw --lh --hinge`. */
export function Gate() {
  const img = usePicture();
  return (
    <div className={styles.wall}>
      <img className={styles.leaf} src={img("fluegel")} alt="" />
      <img className={`${styles.leaf} ${styles.mirrored}`} src={img("fluegel")} alt="" />
      <img className={styles.frame} src={img("rahmen")} alt="" fetchPriority="high" />
    </div>
  );
}

/** A sheet of handmade paper with torn edges. */
export function Sheet({ children, flowers }: {
  children: ReactNode;
  /** "corners" suits flowers that may hang, "foot" those that grow upwards. */
  flowers?: "corners" | "foot";
}) {
  const img = usePicture();
  return (
    <div className={styles.sheet}>
      {children}
      {flowers ? (
        <>
          <img className={flowers === "foot" ? styles.footRight : styles.cornerTop} src={img("strauss")} alt="" loading="lazy" />
          <img className={styles.cornerEnd} src={img("strauss")} alt="" loading="lazy" />
        </>
      ) : null}
    </div>
  );
}

export function Branch() {
  const img = usePicture();
  return <img className={styles.branch} src={img("zweig")} alt="" loading="lazy" />;
}

/** `start` is ISO 8601 with offset. */
export function Until({ title, when, start, event, place }: { title: string; when: string; start: string; event: string; place: string }) {
  const left = useCountdown(start);
  const units: [number | undefined, string][] = [
    [left?.days, "Tage"], [left?.hours, "Stunden"], [left?.minutes, "Minuten"], [left?.seconds, "Sekunden"],
  ];
  return (
    <Part name="until">
      <h2>{title}</h2>
      <p>{when}</p>
      <div className={styles.units} role="timer">
        {units.map(([n, name]) => <p key={name}><b>{n ?? "–"}</b>{name}</p>)}
      </div>
      <a className={kit.link} href={calendarEntry(start, event, place)} download="hochzeit.ics">In den Kalender eintragen</a>
    </Part>
  );
}

/** The day along a line. A small picture travels down it with the scroll. */
export function Day({ title, intro, items }: { title: string; intro?: string; items: [time: string, what: string, more?: string][] }) {
  const img = usePicture();
  return (
    <Part name="day">
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
      <div className={styles.day}>
        <div className={styles.stem} aria-hidden="true"><div><img src={img("zeichen")} alt="" /></div></div>
        <dl>
          {items.map(([time, what, more]) => (
            <div key={time}><dt>{time}</dt><dd>{what}{more ? <small>{more}</small> : null}</dd></div>
          ))}
        </dl>
      </div>
    </Part>
  );
}

export function House({ children, query }: { children: ReactNode; query: string }) {
  const img = usePicture();
  return (
    <Part name="house">
      {children}
      <img className={styles.house} src={img("haus")} alt="" loading="lazy" />
      <Route query={query} />
    </Part>
  );
}
