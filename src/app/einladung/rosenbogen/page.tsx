import type { Metadata } from "next";
import { Bodoni_Moda } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { PhotoCover } from "../_kit/PhotoCover";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Bodoni_Moda({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--f-display" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Charlotte & Johannes heiraten",
  description: "Am 12. Juni 2027 in der Nähe von Heidelberg.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={display.variable}>
      <Invite className={styles.theme} music="/einladung/traeumerei.mp3"
        cover={<PhotoCover photo="gutshaus" plants="rosen" kicker="Wir heiraten!" names={["Charlotte", "Johannes"]} line="12. Juni 2027" />}>
        <Letter greeting="Ihr Lieben,">
          <p>nach acht Jahren, drei Umzügen und einem Hund, der auf keinem Foto stillhält, trauen wir uns.</p>
          <p>Wir heiraten im Garten, zwischen den Rosen. Danach wird gegessen, angestoßen und getanzt, und ihr sollt dabei sein.</p>
        </Letter>
        <When weekday="Samstag" date="12. Juni 2027" time="Los geht es um 14 Uhr" start="2027-06-12T14:00:00+02:00"
          title="Hochzeit Charlotte & Johannes" place="Gut Rosenau bei Heidelberg" />
        <Programme title="So läuft der Tag" items={[
          ["13.30 Uhr", "Ankommen", "Es gibt Wasser und Schatten für alle."],
          ["14 Uhr", "Freie Trauung im Rosengarten"],
          ["15 Uhr", "Sektempfang, Kaffee und Kuchen"],
          ["18 Uhr", "Abendessen an der langen Tafel"],
          ["21 Uhr", "Erster Tanz, dann ihr alle"],
        ]} />
        <Place title="Hier feiern wir" name="Gut Rosenau" lines={["bei Heidelberg"]} query="Heidelberg">
          <p>Parken könnt ihr auf der Wiese hinter dem Hof. Nachts fährt ein Shuttle nach Heidelberg zurück.</p>
        </Place>
        <GoodToKnow items={[
          ["Was ziehen wir an?", "Sommerlich und festlich. Denkt an Schuhe, die Kies und Wiese mitmachen."],
          ["Dürfen die Kinder mit?", "Unbedingt. Ab 16 Uhr gibt es für sie eine eigene Betreuung."],
          ["Was wünscht ihr euch?", "Wir haben alles, was wir brauchen. Wer mag, legt etwas in unsere Reisekasse."],
        ]} />
        <Goodbye sign="Eure Charlotte und euer Johannes">
          <p>Sagt uns bitte bis zum 1. Mai, ob ihr kommt und ob ihr etwas nicht esst.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
