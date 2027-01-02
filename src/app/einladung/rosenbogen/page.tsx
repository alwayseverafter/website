import type { Metadata } from "next";
import { EB_Garamond, Pinyon_Script } from "next/font/google";
import { Goodbye, GoodToKnow, Letter } from "../_kit/sections";
import { Branch, Day, Gate, House, Painted, Sheet, Until } from "../_kit/Painted";
import { Photo } from "../_kit/Photo";
import styles from "./theme.module.css";

const script = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script" });
const text = EB_Garamond({ subsets: ["latin"], display: "swap", variable: "--f-text" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Charlotte & Johannes heiraten",
  description: "Am 12. Juni 2027 in der Nähe von Heidelberg.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={`${script.variable} ${text.variable}`}>
      <Painted pictures="rg" className={styles.theme} opening={<Gate />} label="Tor öffnen" music="/einladung/traeumerei.mp3" falling
        kicker="Wir heiraten!" names={["Charlotte", "Johannes"]} line="12. Juni 2027">
        <Sheet>
          <Letter greeting="Ihr Lieben,">
            <p>nach acht Jahren, drei Umzügen und einem Hund, der auf keinem Foto stillhält, trauen wir uns.</p>
            <p>Wir heiraten im Garten, zwischen den Rosen. Danach wird gegessen, angestoßen und getanzt, und ihr sollt dabei sein.</p>
          </Letter>
        </Sheet>
        <Until title="Nicht mehr lange" when="Samstag, 12. Juni 2027, um 14 Uhr" start="2027-06-12T14:00:00+02:00"
          event="Hochzeit Charlotte & Johannes" place="Gut Rosenau bei Heidelberg" />
        <Sheet>
          <Day title="So läuft der Tag" items={[
            ["13.30 Uhr", "Ankommen", "Es gibt Wasser und Schatten für alle."],
            ["14 Uhr", "Freie Trauung im Rosengarten"],
            ["15 Uhr", "Sektempfang, Kaffee und Kuchen"],
            ["18 Uhr", "Abendessen an der langen Tafel"],
            ["21 Uhr", "Erster Tanz, dann ihr alle"],
          ]} />
        </Sheet>
        <Photo src="/einladung/abendlicht.webp" alt="Charlotte und Johannes sitzen am Abend am Wasser" ratio="1 / 1" focus="72% 50%" caption="Der Hund wollte nicht mit aufs Bild." />
        <House query="Heidelberg">
          <h2>Gut Rosenau</h2>
          <p>bei Heidelberg</p>
          <p>Parken könnt ihr auf der Wiese hinter dem Hof. Nachts fährt ein Shuttle nach Heidelberg zurück.</p>
        </House>
        <Sheet flowers="corners">
          <GoodToKnow items={[
            ["Was ziehen wir an?", "Sommerlich und festlich. Denkt an Schuhe, die Kies und Wiese mitmachen."],
            ["Dürfen die Kinder mit?", "Unbedingt. Ab 16 Uhr gibt es für sie eine eigene Betreuung."],
            ["Was wünscht ihr euch?", "Wir haben alles, was wir brauchen. Wer mag, legt etwas in unsere Reisekasse."],
          ]} />
        </Sheet>
        <Branch />
        <Goodbye sign="Charlotte & Johannes">
          <p>Sagt uns bitte bis zum 1. Mai, ob ihr kommt und ob ihr etwas nicht esst.</p>
        </Goodbye>
      </Painted>
    </div>
  );
}
