import type { Metadata } from "next";
import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap", variable: "--f-display" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Clara & Anton heiraten",
  description: "Am 8. Mai 2027 in Hamburg-Blankenese.",
  robots: { index: false, follow: false },
};

/** A card of handmade paper in two folds, closed with a wax seal. Scrolling opens it. */
const cover = (
  <div className={styles.table}>
    <div className={styles.card}>
      <div className={styles.inside}>
        <p>Wir heiraten</p>
        <h1>Clara<i>und</i>Anton</h1>
        <p>8. Mai 2027<br />Hamburg</p>
      </div>
      <div className={styles.foldLeft} />
      <div className={styles.foldRight} />
      <svg className={styles.seal} viewBox="0 0 120 120" aria-hidden="true">
        <path className={styles.wax} d="M60 5c13-1 20 5 30 11s20 13 22 27-1 20-3 31-7 24-20 31-20 9-33 8-24-3-33-13S8 79 7 64s1-24 9-35S44 6 60 5Z" />
        <circle cx="60" cy="60" r="39" />
        <text x="60" y="73" textAnchor="middle">C·A</text>
      </svg>
    </div>
  </div>
);

export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${script.variable}`}>
      <Invite className={styles.theme} music="/einladung/air.mp3" openLabel="Siegel öffnen" cover={cover}>
        <Letter greeting="Liebe Familie, liebe Freunde,">
          <p>wir geben uns das Jawort und wünschen uns, dass ihr dabei seid.</p>
          <p>Wir feiern im kleinen Kreis, mit gutem Essen, alten Geschichten und Blick auf die Elbe.</p>
        </Letter>
        <When weekday="Samstag" date="8. Mai 2027" time="um 13 Uhr" start="2027-05-08T13:00:00+02:00"
          title="Hochzeit Clara & Anton" place="Landhaus an der Elbe, Hamburg-Blankenese" />
        <Programme title="Der Tag" items={[
          ["13 Uhr", "Kirchliche Trauung"],
          ["14.30 Uhr", "Empfang auf der Terrasse"],
          ["17 Uhr", "Kaffee, Torte, Spaziergang", "Wer mag, geht mit uns hinunter zum Strand."],
          ["19 Uhr", "Abendessen"],
        ]} />
        <Place title="Ort" name="Landhaus an der Elbe" lines={["Hamburg-Blankenese"]} query="Hamburg Blankenese">
          <p>Kirche und Landhaus liegen fünf Minuten auseinander. Die S-Bahn hält gleich um die Ecke.</p>
        </Place>
        <GoodToKnow title="Noch drei Dinge" items={[
          ["Kleidung", "Festlich, gern in ruhigen Farben."],
          ["Reden", "Wer etwas sagen möchte, meldet sich bitte bei Antons Schwester Louise."],
          ["Geschenke", "Über einen Beitrag zu unserer Hochzeitsreise freuen wir uns sehr."],
        ]} />
        <Goodbye sign="Clara und Anton">
          <p>Um Antwort wird bis zum 1. April gebeten. Kein Scherz.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
