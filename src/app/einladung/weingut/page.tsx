import type { Metadata } from "next";
import { Gilda_Display } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { PhotoCover } from "../_kit/PhotoCover";
import { Goodbye, GoodToKnow, Letter, Part, Place, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Gilda_Display({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-display" });

const CARD: [name: string, note: string, time: string][] = [
  ["Sekt, brut", "Zur Begrüßung im Hof. Kommt an, sagt Hallo.", "14.30 Uhr"],
  ["Riesling, trocken", "Zur Trauung unter der alten Kastanie.", "15 Uhr"],
  ["Grauburgunder", "Zum Vesper, mit Leberwurst und Spundekäs.", "16.30 Uhr"],
  ["Spätburgunder", "Zum Abendessen im Gewölbekeller.", "19 Uhr"],
  ["Schorle", "Zum Tanzen. Im Dubbeglas, wie es sich gehört.", "ab 21 Uhr"],
];

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Katharina & Philipp heiraten",
  description: "Am 18. September 2027 in der Pfalz.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={display.variable}>
      <Invite className={styles.theme} music="/einladung/traeumerei.mp3"
        cover={<PhotoCover photo="weinberg" plants="wein" kicker="Wir heiraten im Weinberg" names={["Katharina", "Philipp"]} line="18. September 2027" />}>
        <Letter greeting="Zum Wohl, ihr Lieben!">
          <p>Kennengelernt haben wir uns bei der Weinlese. Er konnte keine Traube von einem Blatt unterscheiden, sie hat ihn trotzdem mitgenommen.</p>
          <p>Zehn Ernten später wird geheiratet. Setzt euch zu uns an den Tisch.</p>
        </Letter>
        <Part name="card">
          <h2>Unsere Weinkarte</h2>
          <p>oder: was wann passiert</p>
          <ol className={styles.wines}>
            {CARD.map(([name, note, time]) => <li key={name}><b>{name}</b><span>{time}</span><small>{note}</small></li>)}
          </ol>
        </Part>
        <When weekday="Samstag" date="18. September 2027" time="Ab 14.30 Uhr im Hof" start="2027-09-18T14:30:00+02:00"
          title="Hochzeit Katharina & Philipp" place="Weingut am Kirchberg, Deidesheim" />
        <Place title="Hier feiern wir" name="Weingut am Kirchberg" lines={["Deidesheim an der Weinstraße"]} query="Deidesheim">
          <p>Lasst das Auto stehen, ihr wisst, warum. Der letzte Bus nach Neustadt fährt um zwei, den haben wir bestellt.</p>
        </Place>
        <GoodToKnow items={[
          ["Für alle, die fahren", "Haben wir Traubensaft aus eigener Lese."],
          ["Kleidung", "Festlich. Die Wege im Weinberg sind steil, dünne Absätze bleiben stecken."],
          ["Geschenke", "Eine Flasche aus eurem Hochzeitsjahr oder aus dem Ort, aus dem ihr kommt."],
        ]} />
        <Goodbye sign="Katharina und Philipp">
          <p>Damit genug im Keller liegt, sagt uns bitte bis zum 1. August Bescheid.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
