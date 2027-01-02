"use client";

import type { ReactNode } from "react";
import { useCountdown } from "./useCountdown";
import { useInView } from "./useInView";
import styles from "./kit.module.css";

/** Fades its children up, one after the other, the first time they are seen. */
export function Part({ name, children }: { name: string; children: ReactNode }) {
  const { ref, seen } = useInView<HTMLElement>(0.12);
  return <section ref={ref} className={styles.part} data-part={name} data-seen={seen}>{children}</section>;
}

export function Letter({ greeting, children, sign }: { greeting: string; children: ReactNode; sign?: string }) {
  return (
    <Part name="letter">
      <h2>{greeting}</h2>
      {children}
      {sign ? <p className={styles.sign}>{sign}</p> : null}
    </Part>
  );
}

/** `start` is ISO 8601 with offset. It drives the countdown and the calendar entry. */
export function When({ weekday, date, time, start, title, place }: {
  weekday: string; date: string; time: string; start: string; title: string; place: string;
}) {
  return (
    <Part name="when">
      <p className={styles.small}>{weekday}</p>
      <h2>{date}</h2>
      <p>{time}</p>
      <Countdown start={start} />
      <a className={styles.link} href={calendarEntry(start, title, place)} download="hochzeit.ics">In den Kalender eintragen</a>
    </Part>
  );
}

function Countdown({ start }: { start: string }) {
  const left = useCountdown(start);
  return (
    <p className={styles.count} role="timer">
      Noch <b>{left ? left.days : "–"}</b> {left?.days === 1 ? "Tag" : "Tage"}
      <small>{left ? `${left.hours} Std. ${left.minutes} Min. ${left.seconds} Sek.` : "\u00a0"}</small>
    </p>
  );
}

function calendarEntry(start: string, title: string, place: string): string {
  const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, "");
  const text = (s: string) => s.replace(/([,;\\])/g, "\\$1");
  const from = Date.parse(start);
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Always Ever After//DE", "BEGIN:VEVENT",
    `UID:${from}@alwayseverafter`, `DTSTAMP:${stamp(from)}`, `DTSTART:${stamp(from)}`,
    `DTEND:${stamp(from + 10 * 3600_000)}`, `SUMMARY:${text(title)}`, `LOCATION:${text(place)}`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

export function Programme({ title, items }: { title: string; items: [time: string, what: string, more?: string][] }) {
  return (
    <Part name="programme">
      <h2>{title}</h2>
      <dl className={styles.programme}>
        {items.map(([time, what, more]) => (
          <div key={time}><dt>{time}</dt><dd>{what}{more ? <small>{more}</small> : null}</dd></div>
        ))}
      </dl>
    </Part>
  );
}

export function Place({ title, name, lines, query, children }: {
  title: string; name: string; lines: string[]; query: string; children?: ReactNode;
}) {
  return (
    <Part name="place">
      <p className={styles.small}>{title}</p>
      <h2>{name}</h2>
      <p>{lines.map((l) => <span key={l} className={styles.row}>{l}</span>)}</p>
      {children}
      <a className={styles.link} target="_blank" rel="noopener noreferrer"
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}>Auf der Karte ansehen</a>
    </Part>
  );
}

export function GoodToKnow({ title = "Gut zu wissen", items }: { title?: string; items: [what: string, answer: string][] }) {
  return (
    <Part name="info">
      <h2>{title}</h2>
      <dl className={styles.info}>
        {items.map(([what, answer]) => <div key={what}><dt>{what}</dt><dd>{answer}</dd></div>)}
      </dl>
    </Part>
  );
}

export function Goodbye({ children, sign }: { children: ReactNode; sign: string }) {
  return (
    <Part name="goodbye">
      {children}
      <p className={styles.sign}>{sign}</p>
    </Part>
  );
}
