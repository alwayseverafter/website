"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { MusicIcon } from "../_shared/MusicIcon";
import { twoDigits, useCountdown } from "../_shared/useCountdown";
import { useCoverScroll } from "../_shared/useCoverScroll";
import { useInView } from "../_shared/useInView";
import { useMusic } from "../_shared/useMusic";
import { burst, drift } from "./petals";
import styles from "./seeufer.module.css";

const WEDDING = "2027-09-04T15:00:00+02:00";
/** Share of the cover still visible when the opening glide stops. */
const KEEP_COVER = 0.45;
const GLIDE_MS = 4200;

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const buzz = (ms: number) => navigator.vibrate?.(ms);
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const route = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

export function SeeuferInvite() {
  const [open, setOpen] = useState(false);
  const { audio, playing, start, toggle } = useMusic();
  const track = useCoverScroll(open);
  const cover = useRef<HTMLDivElement>(null);
  const petals = useRef<HTMLDivElement>(null);
  const left = useCountdown(WEDDING);

  useCoverPull(cover, open);
  usePetalsOnScroll(petals, open);
  useGlide(track, open);

  function onOpen() {
    setOpen(true);
    start();
    buzz(20);
    if (petals.current && !calm()) burst(petals.current);
  }

  return (
    <div className={styles.root}>
      <section ref={track} className={styles.track} data-open={open}>
      <div ref={cover} className={styles.cover} data-open={open}>
        <div className={styles.coverPhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src="/einladung/see-paar.webp" alt="Brautpaar sitzt auf einem Steg am See" fetchPriority="high" />
        </div>
        <p className={styles.coverKicker}>Gemeinsam mit unseren Familien</p>
        <h1 className={styles.coverTitle}>Hannah<br /><em>&amp;</em> Lukas</h1>
        <div className={styles.coverDetails}>
          <p>Feiert mit uns den Anfang von für immer</p>
          <button type="button" className={styles.open} onClick={onOpen} disabled={open}>
            {open ? "Einladung wird geöffnet" : "Tippt, um die Einladung zu öffnen"}
            <i aria-hidden="true" />
          </button>
        </div>
      </div>
      </section>

      {open ? (
        <main className={styles.invitation}>
          <section className={styles.date}>
            <Reveal>
              <p className={styles.kicker}>Ein Tag zum Erinnern</p>
              <h2>Es gibt einen Tag, den wir mit euch teilen möchten.</h2>
              <div className={styles.dateCard}>
                <span className={styles.label}>Save the Date</span>
                <strong>Samstag</strong>
                <span className={styles.dateNumber}>4. September 2027</span>
                <span className={styles.dateNumber}>15 Uhr</span>
                <span className={styles.label}>Kloster Eberbach · Rheingau</span>
              </div>
              <p className={styles.kicker}>Noch so lange bis zum Ja-Wort</p>
              <div className={styles.count} role="timer" aria-label="Zeit bis zur Hochzeit">
                <Unit value={left?.days} label="Tage" />
                <Unit value={left?.hours} label="Stunden" />
                <Unit value={left?.minutes} label="Minuten" />
                <Unit value={left?.seconds} label="Sekunden" />
              </div>
            </Reveal>
          </section>

          <section className={styles.intro}>
            <Reveal>
              <p className={styles.kicker}>Vor diesem Tag</p>
              <h2>Vor dem Für&#8209;immer waren da die kleinen Momente.</h2>
              <p>Ein paar unserer liebsten.</p>
            </Reveal>
          </section>

          <section className={styles.chapter}>
            <Reveal>
              <p className={styles.number}>01 · Die Abende am Wasser</p>
              <h3>Sonnenuntergänge, die nie lange genug dauerten.</h3>
            </Reveal>
            <Reveal className={styles.pair}>
              <Photo src="/einladung/strauss.webp" alt="Brautstrauß aus rosa und weißen Rosen" />
              <Photo src="/einladung/abendlicht.webp" alt="Brautpaar im Abendlicht am Seeufer" />
            </Reveal>
          </section>

          <section className={`${styles.chapter} ${styles.dark}`}>
            <Reveal>
              <p className={styles.number}>02 · Die kleinen Dinge</p>
              <h3>Es waren immer die Augenblicke dazwischen.</h3>
            </Reveal>
            <div className={styles.fullBleed}>
              <Photo src="/einladung/parkbank.webp" alt="Brautpaar küsst sich auf einer Parkbank in der Sonne" />
            </div>
          </section>

          <section className={styles.end}>
            <Reveal>
              <p className={styles.kicker}>Die Feier</p>
              <h2>Wir freuen uns darauf, mit euch zu feiern.</h2>
            </Reveal>
            <div className={styles.cards}>
              <Location tag="Standesamtliche Trauung" date="Freitag, 3. September 2027" name="Kurfürstliche Burg"
                lines={["11 Uhr, im engsten Kreis", "Eltville am Rhein"]} query="Kurfürstliche Burg Eltville am Rhein" />
              <Location tag="Trauung & Hochzeitsfest" date="Samstag, 4. September 2027" name="Kloster Eberbach"
                lines={["15 Uhr Trauung in der Basilika", "17 Uhr Sektempfang", "19 Uhr Abendessen & Tanz", "65346 Eltville am Rhein"]}
                query="Kloster Eberbach, 65346 Eltville am Rhein" />
            </div>
            <Reveal className={styles.bless}>
              <p className={styles.kicker}>Von Herzen</p>
              <p>Dass ihr an unserer Seite seid, bedeutet uns alles. Wir freuen uns auf einen Tag voller Lachen, guten Rheingauer Riesling und eine lange Nacht mit euch.</p>
              <p className={styles.sign}>Eure Hannah &amp; Lukas</p>
            </Reveal>
          </section>
        </main>
      ) : null}

      <div ref={petals} className={styles.petals} aria-hidden="true" />
      <audio ref={audio} src="/einladung/air.mp3" loop preload="none" />
      {open ? (
        <button type="button" className={styles.music} onClick={toggle}
          aria-label={playing ? "Musik ausschalten" : "Musik einschalten"}>
          <MusicIcon playing={playing} />
        </button>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------- pieces -- */

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.16);
  return <div ref={ref} className={`${styles.reveal} ${className}`} data-seen={seen}>{children}</div>;
}

/** Restarts the little press animation on every touch. */
function pop(e: PointerEvent<HTMLElement>) {
  buzz(8);
  e.currentTarget.animate(
    [{ transform: "scale(1)" }, { transform: "scale(.95)", offset: 0.35 }, { transform: "scale(1)" }],
    { duration: calm() ? 0 : 500, easing: "cubic-bezier(.3,1.6,.5,1)" },
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
  return <img src={src} alt={alt} onPointerDown={pop} draggable={false} />;
}

function Unit({ value, label }: { value: number | undefined; label: string }) {
  return (
    <div onPointerDown={pop}>
      <strong>{value === undefined ? "–" : twoDigits(value)}</strong><span>{label}</span>
    </div>
  );
}

function Location({ tag, date, name, lines, query }: {
  tag: string; date: string; name: string; lines: string[]; query: string;
}) {
  return (
    <Reveal>
      <article className={styles.loc}>
        <p className={styles.locTag}>{tag}</p>
        <p className={styles.locDate}>{date}</p>
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" /></svg>
        <h3>{name}</h3>
        <p className={styles.locLines}>{lines.map((l) => <span key={l}>{l}</span>)}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={map(query)} target="_blank" rel="noopener noreferrer">Karte</a>
          <a href={route(query)} target="_blank" rel="noopener noreferrer">Route</a>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- motion -- */

/** Once open, plays the cover scroll by itself and stops with the date peeking in. Any touch cancels it. */
function useGlide(track: React.RefObject<HTMLElement | null>, open: boolean) {
  useEffect(() => {
    const el = track.current;
    if (!open || !el || calm()) return;
    let raf = 0;
    const from = window.scrollY;
    const to = Math.max(0, el.offsetHeight - window.innerHeight * KEEP_COVER);
    let last = 0;
    let elapsed = 0;
    const step = (now: number) => {
      /* A slow frame pauses the glide rather than making it jump. */
      if (last) elapsed += Math.min(34, now - last);
      last = now;
      const t = Math.min(1, elapsed / GLIDE_MS);
      window.scrollTo(0, from + (to - from) * ((1 - Math.cos(Math.PI * t)) / 2));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    const wait = window.setTimeout(() => { raf = requestAnimationFrame(step); }, 550);
    const stop = () => { window.clearTimeout(wait); cancelAnimationFrame(raf); };
    const events = ["touchstart", "wheel", "keydown", "mousedown"] as const;
    for (const e of events) window.addEventListener(e, stop, { passive: true });
    return () => {
      stop();
      for (const e of events) window.removeEventListener(e, stop);
    };
  }, [track, open]);
}

/** Dragging the closed cover lifts it a little, then it springs back. */
function useCoverPull(cover: React.RefObject<HTMLElement | null>, open: boolean) {
  useEffect(() => {
    const el = cover.current;
    if (open || !el) return;
    const max = Math.min(120, window.innerHeight * 0.14);
    let startY: number | null = null;
    let wheel = 0;
    let timer = 0;
    const pull = (d: number) => {
      el.dataset.pulling = "true";
      el.style.setProperty("--pull", `${-max * (1 - Math.exp(-Math.max(0, d) / (max * 2.4)))}px`);
    };
    const release = () => {
      startY = null;
      wheel = 0;
      delete el.dataset.pulling;
      el.style.setProperty("--pull", "0px");
    };
    const down = (e: TouchEvent) => { startY = e.touches[0]?.clientY ?? null; };
    const move = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY;
      if (startY !== null && y !== undefined) pull(startY - y);
    };
    const onWheel = (e: WheelEvent) => {
      wheel = Math.max(0, wheel + e.deltaY);
      pull(wheel);
      window.clearTimeout(timer);
      timer = window.setTimeout(release, 140);
    };
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchmove", move, { passive: true });
    el.addEventListener("touchend", release);
    el.addEventListener("touchcancel", release);
    el.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.clearTimeout(timer);
      release();
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", release);
      el.removeEventListener("touchcancel", release);
      el.removeEventListener("wheel", onWheel);
    };
  }, [cover, open]);
}

/** A petal for roughly every 70px scrolled downward. */
function usePetalsOnScroll(host: React.RefObject<HTMLDivElement | null>, open: boolean) {
  useEffect(() => {
    if (!open || calm()) return;
    let last = window.scrollY;
    let travelled = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last) travelled += y - last;
      last = y;
      if (travelled < 70 || !host.current) return;
      travelled = 0;
      drift(host.current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [host, open]);
}
