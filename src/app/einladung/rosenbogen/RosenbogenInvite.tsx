"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MusicIcon } from "../_shared/MusicIcon";
import { twoDigits, useCountdown } from "../_shared/useCountdown";
import { useCoverScroll } from "../_shared/useCoverScroll";
import { useInView } from "../_shared/useInView";
import { useMusic } from "../_shared/useMusic";
import { LineCouple, PaintedCouple } from "./Couple";
import type { InviteContent } from "./content";
import styles from "./rosenbogen.module.css";

/* Fixed values, not Math.random: the server and the client must agree. */
const PETALS = [
  [6, 11, 0, 13], [18, 14, 4, 9], [29, 12, 8, 11], [41, 16, 2, 8], [55, 13, 6, 12],
  [66, 15, 10, 9], [77, 11, 3, 13], [88, 14, 7, 10], [95, 12, 1, 8], [48, 17, 12, 10],
] as const;

/** x, string length, kind, swing seconds. "charm" is a heart or a crescent, per invitation. */
const HANGING = [
  [40, 78, "lantern", 4.6], [92, 118, "charm", 3.9], [150, 62, "star", 5.1],
  [205, 128, "lantern", 4.2], [262, 70, "charm", 4.8], [312, 108, "star", 3.7],
  [360, 82, "lantern", 5.3],
] as const;

const HEART = "M0 24C-16 12-14 2-7 2c4 0 6 2 7 5 1-3 3-5 7-5 7 0 9 10-7 22Z";
const CRESCENT = "M3 0a12 12 0 1 0 9 17A10 10 0 1 1 3 0Z";

export function RosenbogenInvite({ content }: { content: InviteContent }) {
  const [open, setOpen] = useState(false);
  const [doorsGone, setDoorsGone] = useState(false);
  const { audio, playing, start, toggle } = useMusic();
  const track = useCoverScroll(open);
  const letter = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => setDoorsGone(true), 1600);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <div className={styles.stage} data-theme={content.theme}>
      <div className={styles.card}>
        <main className={styles.snap} data-locked={!open}>
          <section ref={track} className={styles.track} inert={!open}>
          <div className={`${styles.section} ${styles.cover}`} data-open={open}>
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
            <img className={styles.coverImg} src={content.images.background} alt="" fetchPriority="high" />
            {/* One picture shown twice, each cut to its half, so the arch can part. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
            <img className={`${styles.arch} ${styles.archLeft}`} src={content.images.arch} alt="" fetchPriority="high" />
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
            <img className={`${styles.arch} ${styles.archRight}`} src={content.images.arch} alt="" fetchPriority="high" />
            <PaintedCouple className={styles.couple} covered={content.theme === "nikah"} />
            <div className={styles.petals} aria-hidden="true">
              {PETALS.map(([left, dur, delay, size]) => (
                <i key={left} style={{ left: `${left}%`, width: size, height: size * 1.35, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }} />
              ))}
            </div>
            <div className={styles.coverText}>
              <p className={styles.kicker}>Gemeinsam mit<br />unseren Familien</p>
              <h1 className={styles.names}>
                <span>{content.names[0]}</span>
                <span className={styles.amp}>&amp;</span>
                <span>{content.names[1]}</span>
              </h1>
              <p className={styles.coverLine}>{content.coverLine}</p>
            </div>
            <button type="button" className={styles.down}
              onClick={() => letter.current?.scrollIntoView({ behavior: "smooth" })}>
              <span>Weiter</span>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </div>
          </section>

          <Letter content={content} sectionRef={letter} />
          <DateReserved content={content} />
          <Venue content={content} />
        </main>

        {doorsGone ? null : (
          <button type="button" className={styles.doors} data-open={open} disabled={open}
            onClick={() => { setOpen(true); start(); }}>
            <span className={styles.doorLeft} />
            <span className={styles.doorRight} />
            <span className={styles.tap}>Einladung öffnen</span>
          </button>
        )}

        <audio ref={audio} src={content.music} loop preload="none" />
        {open ? (
          <button type="button" className={styles.music} onClick={toggle}
            aria-label={playing ? "Musik ausschalten" : "Musik einschalten"}>
            <MusicIcon playing={playing} />
          </button>
        ) : null}
      </div>
    </div>
  );
}

function Letter({ content, sectionRef }: {
  content: InviteContent; sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const [first, second] = content.families;
  const { ref, seen } = useInView<HTMLDivElement>(0.3);
  return (
    <section ref={sectionRef} className={`${styles.section} ${styles.letter}`}>
      <svg className={styles.hanging} viewBox="0 0 400 190" aria-hidden="true">
        {HANGING.map(([x, len, kind, dur]) => (
          <g key={x} style={{ transformOrigin: `${x}px 0px`, animationDuration: `${dur}s` } as CSSProperties}>
            <path d={`M${x} 0V${len}`} />
            <g transform={`translate(${x} ${len})`}>
              {kind === "lantern" ? (
                <>
                  <path d="M-5 5a5 5 0 0 1 10 0M-9 10 0 3l9 7ZM-8 10v24H8V10M-10 34h20v4h-20ZM0 10v24" />
                  <path className={styles.flame} d="M0 30c-4 0-5-4-3-7 1-2 3-3 3-6 3 3 5 5 4 9 0 2-2 4-4 4Z" />
                </>
              ) : kind === "charm" ? (
                <path className={styles.solid} d={content.theme === "nikah" ? CRESCENT : HEART} />
              ) : (
                <path d="M0 0l3 8 8-3-3 8 8 3-8 3 3 8-8-3-3 8-3-8-8 3 3-8-8-3 8-3-3-8 8 3Z" />
              )}
            </g>
          </g>
        ))}
      </svg>

      <div ref={ref} className={`${styles.letterText} ${styles.rise}`} data-seen={seen}>
        {content.arabicOpening ? (
          <p className={styles.arabic} lang="ar" dir="rtl">{content.arabicOpening}</p>
        ) : null}
        <p className={styles.verse}>{content.verse}</p>
        <p className={styles.verseRef}>{content.verseSource}</p>
        <p className={styles.body}>
          {content.invitation}
        </p>
        <h2 className={styles.fullName}>{first.name}</h2>
        <p className={styles.parents}>{first.parents}</p>
        <p className={styles.and}>und</p>
        <h2 className={styles.fullName}>{second.name}</h2>
        <p className={styles.parents}>{second.parents}</p>
        <p className={styles.withUs}>Mit uns freuen sich</p>
        <p className={styles.siblings}>{content.siblings.map((s) => <span key={s}>{s}</span>)}</p>
      </div>

      <div className={styles.roses} data-seen={seen} aria-hidden="true">
        {[1, 2, 1, 2, 1].map((n, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- decoration, already sized
          <img key={i} src={`/einladung/rose-linie-${n}.webp`} alt="" />
        ))}
      </div>
    </section>
  );
}

function DateReserved({ content }: { content: InviteContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.4);
  const left = useCountdown(content.startsAt);
  const cells = [
    [left?.days, "Tage"], [left?.hours, "Stunden"], [left?.minutes, "Minuten"], [left?.seconds, "Sekunden"],
  ] as const;
  return (
    <section className={`${styles.section} ${styles.date}`}>
      <LineCouple drawn={seen} />
      <div ref={ref} className={`${styles.dateInner} ${styles.stagger}`} data-seen={seen}>
        <h2 className={styles.title}>Save the Date</h2>
        <div className={styles.circles}>{content.dateParts.map((d) => <span key={d}>{d}</span>)}</div>
        <p className={styles.weekday}>{content.weekday}</p>
        <div className={styles.count} role="timer" aria-label="Zeit bis zur Hochzeit">
          {cells.map(([value, label]) => (
            <div key={label}><b>{value === undefined ? "–" : twoDigits(value)}</b><span>{label}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Venue({ content }: { content: InviteContent }) {
  const { venue } = content;
  const { ref, seen } = useInView<HTMLDivElement>(0.3);
  return (
    <section className={`${styles.section} ${styles.venue}`}>
      <div ref={ref} className={`${styles.venueInner} ${styles.rise}`} data-seen={seen}>
        <h2 className={styles.title}>Wo wir feiern</h2>
        <a className={styles.venueCard} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapQuery)}`} target="_blank" rel="noopener noreferrer">
          <h3>{venue.name}</h3>
          <p className={styles.city}>{venue.city}</p>
          <dl className={styles.plan}>
            {venue.schedule.map(([time, what]) => <div key={time}><dt>{time}</dt><dd>{what}</dd></div>)}
          </dl>
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src={content.images.venue} alt={venue.imageAlt} loading="lazy" />
          <p className={styles.hint}>Für die Anfahrt tippen</p>
        </a>
        {content.arabicClosing ? (
          <p className={styles.arabicClosing} lang="ar" dir="rtl">{content.arabicClosing}</p>
        ) : null}
        <p className={styles.closing}>{content.closing}</p>
      </div>
    </section>
  );
}
