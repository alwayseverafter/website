import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { ScratchDate } from "../_kit/ScratchDate";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--f-display" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Mira & Jonas heiraten",
  description: "Kurz und schmerzlos im Standesamt Prenzlauer Berg.",
  robots: { index: false, follow: false },
};

/** Two names, two rings. Scrolling brings the rings together. */
const cover = (
  <div className={styles.poster}>
    <div className={styles.ringLeft} />
    <div className={styles.ringRight} />
    <h1>
      <span className={styles.mira}>Mira</span>
      <span className={styles.jonas}>Jonas</span>
    </h1>
    <p className={styles.facts}>Standesamt.<br />Termin unten<br />freirubbeln</p>
  </div>
);

export default function Page() {
  return (
    <div lang="de" className={display.variable}>
      <Invite className={styles.theme} openLabel="Na dann" cover={cover}>
        <Letter greeting="Wir machen’s kurz.">
          <p>Wir heiraten. Standesamt, zwanzig Minuten, drei Unterschriften. Danach Sekt auf dem Gehweg und ein langer Tisch bei unserem Lieblingsitaliener.</p>
          <p>Kein Programm, keine Sitzordnung. Nur ihr und wir.</p>
        </Letter>
        <ScratchDate shape="square" title="Der Termin" hint="Steht unter dem Silber. Bitte rubbeln, eine Nummer müsst ihr nicht ziehen." parts={["16.", "April", "2027"]}>
          <p>Ein Freitag. Gilt als Ausrede im Büro.</p>
        </ScratchDate>
        <When weekday="Freitag" date="16. April 2027" time="11.20 Uhr. Wirklich pünktlich, um 11.40 Uhr sind die Nächsten dran."
          start="2027-04-16T11:20:00+02:00" title="Standesamt Mira & Jonas" place="Standesamt Prenzlauer Berg, Berlin" />
        <Programme title="Wann wo" items={[
          ["11 Uhr", "Treffen vor der Tür"],
          ["11.20 Uhr", "Ja und ja"],
          ["12 Uhr", "Sekt auf dem Gehweg"],
          ["13 Uhr", "Mittagessen", "Bis uns jemand rausschmeißt."],
        ]} />
        <Place title="Standesamt" name="Prenzlauer Berg" lines={["Berlin"]} query="Standesamt Prenzlauer Berg Berlin">
          <p>Mit dem Rad oder mit der Tram. Parkplätze gibt es nicht, auch heute nicht.</p>
        </Place>
        <GoodToKnow title="Kurz gefragt" items={[
          ["Anzug?", "Wenn du willst. Turnschuhe gehen auch."],
          ["Blumen?", "Gern. Kein Reis, der Hausmeister hat darum gebeten."],
          ["Urlaub nehmen?", "Ja, den ganzen Tag."],
        ]} />
        <Goodbye sign="Mira + Jonas">
          <p>Im Trausaal sind 25 Plätze. Schreibt uns bis zum 1. März, ob ihr kommt.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
