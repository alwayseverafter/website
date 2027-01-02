import type { Metadata } from "next";
import { Bevan, Reenie_Beanie } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { ScratchDate } from "../_kit/ScratchDate";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Bevan({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-display" });
const pencil = Reenie_Beanie({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-pencil" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Steffi & Basti heiraten",
  description: "Gefeiert wird im Wirtshaus bei Bamberg.",
  robots: { index: false, follow: false },
};

/** A beer mat on a checked tablecloth. Scrolling turns it over. */
const cover = (
  <div className={styles.cloth}>
    <div className={styles.mat}>
      <svg className={styles.front} viewBox="0 0 400 400" role="img" aria-label="Steffi und Basti heiraten bei Bamberg. Das Datum steht weiter unten zum Freirubbeln.">
        <circle cx="200" cy="200" r="198" className={styles.board} />
        <circle cx="200" cy="200" r="186" className={styles.green} />
        <circle cx="200" cy="200" r="128" className={styles.board} />
        <path id="deckel-oben" d="M200 200m-148 0a148 148 0 0 1 296 0" fill="none" />
        <path id="deckel-unten" d="M200 200m-167 0a167 167 0 0 0 334 0" fill="none" />
        <text className={styles.ring}><textPath href="#deckel-oben" startOffset="50%" textAnchor="middle">Steffi &amp; Basti</textPath></text>
        <text className={styles.ringSmall}><textPath href="#deckel-unten" startOffset="50%" textAnchor="middle">Datum unten freirubbeln · bei Bamberg</textPath></text>
        <text x="200" y="176" className={styles.big}>Wir</text>
        <text x="200" y="222" className={styles.big}>heiraten!</text>
        <text x="200" y="262" className={styles.note}>Ihr trinkt mit.</text>
      </svg>
      <svg className={styles.back} viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="198" className={styles.board} />
        <text x="200" y="120" className={styles.pencil}>Steffi + Basti</text>
        <path className={styles.tally} transform="translate(-36 0)" d="M96 165l-4 62M116 163l-3 64M136 166l-4 61M155 163l-3 64M84 222l84-50M206 165l-4 62M226 163l-3 64M246 166l-4 61M265 163l-3 64M194 222l84-50" />
        <text x="320" y="214" className={styles.pencil}>Jahre</text>
        <text x="200" y="300" className={styles.pencil}>geht auf uns!</text>
      </svg>
    </div>
  </div>
);

export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${pencil.variable}`}>
      <Invite className={styles.theme} openLabel="Deckel umdrehen" cover={cover}>
        <Letter greeting="Zehn Striche auf dem Deckel">
          <p>Einer für jedes Jahr. Angefangen hat es auf dem Keller, am Tisch neben der Kastanie, mit der Frage „Ist hier noch frei?“.</p>
          <p>Jetzt zahlen wir die Rechnung und laden euch ein: zu Bier, Schäufele und einer Hochzeit.</p>
        </Letter>
        <ScratchDate title="Was steht unterm Gold?" hint="Rubbelt die drei Felder frei, dann wisst ihr, wann angestoßen wird." parts={["7.", "August", "2027"]}>
          <p>Ein Samstag. Ausschlafen könnt ihr am Sonntag.</p>
        </ScratchDate>
        <When weekday="Samstag" date="7. August 2027" time="Ab 13 Uhr" start="2027-08-07T13:00:00+02:00"
          title="Hochzeit Steffi & Basti" place="Wirtshaus bei Bamberg" />
        <Programme title="Was es gibt" items={[
          ["13 Uhr", "Trauung", "Unter der Kastanie, am selben Tisch."],
          ["14 Uhr", "Anstich", "Der Brautvater hat geübt."],
          ["15 Uhr", "Kuchen von den Tanten"],
          ["18 Uhr", "Schäufele mit Kloß", "Oder Kloß mit Soß, für alle ohne Fleisch."],
          ["20 Uhr", "Blaskapelle, danach der DJ"],
        ]} />
        <Place title="Hier sitzen wir" name="Im Wirtshaus" lines={["bei Bamberg"]} query="Bamberg">
          <p>Der Bus bringt euch um Mitternacht und um zwei zurück in die Stadt.</p>
        </Place>
        <GoodToKnow title="Hausordnung" items={[
          ["Was zieh ich an?", "Hemd, Kleid, Dirndl, Lederhose. Krawatten werden ab 20 Uhr abgeschnitten."],
          ["Polterabend", "Am Donnerstag davor bei Steffis Eltern. Bringt Porzellan mit, kein Glas."],
          ["Kinder", "Bekommen Limo, Pommes und die Hüpfburg."],
        ]} />
        <Goodbye sign="Steffi und Basti">
          <p>Der Wirt braucht eine Zahl. Sagt uns bis zum 1. Juli, mit wie vielen ihr kommt.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
