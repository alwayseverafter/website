import type { Metadata } from "next";
import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import { Envelope, Twig } from "./Envelope";
import styles from "./theme.module.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap", variable: "--f-display" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Clara & Anton heiraten",
  description: "Am 8. Mai 2027 in Hamburg-Blankenese.",
  robots: { index: false, follow: false },
};

const card = (
  <>
    <p>Wir heiraten</p>
    <h1>Clara <i>und</i> Anton</h1>
    <p>8. Mai 2027<br />Hamburg</p>
  </>
);

export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${script.variable}`}>
      <Envelope className={styles.theme} label="Siegel öffnen" music="/einladung/air.mp3" card={card}>
        <Letter greeting="Liebe Familie, liebe Freunde,">
          <p>wir geben uns das Jawort und wünschen uns, dass ihr dabei seid.</p>
          <p>Wir feiern im kleinen Kreis, mit gutem Essen, alten Geschichten und Blick auf die Elbe.</p>
        </Letter>
        <Twig />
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
        <Twig />
        <Goodbye sign="Clara und Anton">
          <p>Um Antwort wird bis zum 1. April gebeten. Kein Scherz.</p>
        </Goodbye>
      </Envelope>
    </div>
  );
}
