import type { Metadata } from "next";
import { Old_Standard_TT, UnifrakturCook } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { Goodbye, Letter, Part, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], display: "swap", variable: "--f-display" });
const masthead = UnifrakturCook({ subsets: ["latin"], weight: "700", display: "swap", variable: "--f-masthead" });

const ADS: [title: string, text: string][] = [
  ["Gesucht", "Trauzeuge sucht seine Rede. Zuletzt gesehen auf einem Bierdeckel. Hinweise bitte an Moritz."],
  ["Zu verschenken", "Zweiter Toaster, zweites Bügelbrett, zweite Salatschleuder. Wegen Zusammenzug doppelt."],
  ["Mitfahrgelegenheit", "Aus Dresden sind noch drei Plätze frei. Bedingung: mitsingen."],
  ["Zimmer", "Im Hotel am Park sind bis Mai Zimmer für unsere Gäste reserviert."],
];

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Frieda & Paul heiraten",
  description: "Die Hochzeitszeitung zum 24. Juli 2027 in Leipzig.",
  robots: { index: false, follow: false },
};

/** The Hochzeitszeitung as an invitation: a folded front page that opens while scrolling. */
const cover = (
  <div className={styles.desk}>
    <div className={styles.issue}>
      <div className={styles.upper}>
        <p className={styles.masthead}>Der Hochzeitsbote</p>
        <p className={styles.dateline}><span>Nr. 1</span><span>Leipzig, 24. Juli 2027</span><span>Preis: ein Ja</span></p>
        <h1>Frieda und Paul: Jetzt ist es amtlich</h1>
        <p className={styles.lead}>Nach elf Jahren wilder Ehe geben beide auf. Freunde sprechen von „höchster Zeit“.</p>
      </div>
      <div className={styles.lower}>
        {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
        <figure><img src="/einladung/rose-linie-1.webp" alt="" /><figcaption>Eine Rose. Die Braut wollte kein Foto.</figcaption></figure>
        <p>Was viele ahnten, steht nun fest: Am 24. Juli wird in Leipzig geheiratet. Gefragt hat sie, an einem Dienstag, beim Abwasch. Er sagte erst „Was?“ und dann „Ja“.</p>
      </div>
    </div>
  </div>
);

export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${masthead.variable}`}>
      <Invite className={styles.theme} openLabel="Zeitung aufschlagen" cover={cover}>
        <Letter greeting="Ihr seid eingeladen">
          <p><b>Leipzig.</b> Wie aus gut unterrichteten Kreisen verlautet, wollen Frieda und Paul diesen Tag nicht allein verbringen. Erwartet werden Familie, Freunde und alle, die das hier gerade lesen.</p>
          <p>Gefeiert wird im Garten hinter dem Haus. Mit Musik ist zu rechnen.</p>
        </Letter>
        <When weekday="Sonnabend" date="24. Juli 2027" time="Trauung um 14 Uhr" start="2027-07-24T14:00:00+02:00"
          title="Hochzeit Frieda & Paul" place="Gartenlokal am Auwald, Leipzig" />
        <Programme title="Das Programm von heute" items={[
          ["14 Uhr", "Trauung", "Live, ohne Wiederholung."],
          ["15 Uhr", "Kaffee und Leipziger Lerchen"],
          ["17 Uhr", "Sport", "Federball, Boule, Liegestuhl."],
          ["19 Uhr", "Abendessen"],
          ["21 Uhr", "Tanz im Garten"],
        ]} />
        <Part name="weather">
          <h2>Das Wetter</h2>
          <p>Am Hochzeitstag heiter. Sollte es regnen, sind das Freudentränen. Ein Zelt steht bereit.</p>
        </Part>
        <Place title="Lokales" name="Gartenlokal am Auwald" lines={["Leipzig"]} query="Leipziger Auwald">
          <p>Mit der Straßenbahn bis zum Wald, dann der Musik nach.</p>
        </Place>
        <Part name="ads">
          <h2>Kleinanzeigen</h2>
          <div className={styles.ads}>{ADS.map(([title, text]) => <p key={title}><b>{title}</b>{text}</p>)}</div>
        </Part>
        <Goodbye sign="Frieda und Paul">
          <p>Leserbriefe, Zusagen und Musikwünsche nimmt die Redaktion bis zum 1. Juni entgegen.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
