import type { Metadata } from "next";
import { EB_Garamond, Gilda_Display } from "next/font/google";
import { Day, House, Painted, Sheet, Until } from "../_kit/Painted";
import { ScratchDate } from "../_kit/ScratchDate";
import { Goodbye, GoodToKnow, Letter } from "../_kit/sections";
import { VineRing } from "./VineRing";
import styles from "./theme.module.css";

const display = Gilda_Display({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-display" });
const text = EB_Garamond({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], display: "swap", variable: "--f-text" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Katharina & Philipp heiraten",
  description: "Im September, in der Pfalz.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${text.variable}`}>
      <Painted pictures="wein" className={styles.theme} label="Flasche öffnen" music="/einladung/traeumerei.mp3" falling
        opening={<VineRing initials={["K", "P"]} above="Weingut am Kirchberg" below="Deidesheim" />}
        kicker="Wir heiraten im Weinberg" names={["Katharina", "Philipp"]} line="im September, in der Pfalz">
        <Sheet>
          <Letter greeting="Zum Wohl, ihr Lieben!">
            <p>Kennengelernt haben wir uns bei der Weinlese. Er konnte keine Traube von einem Blatt unterscheiden, sie hat ihn trotzdem mitgenommen.</p>
            <p>Zehn Ernten später wird geheiratet. Setzt euch zu uns an den Tisch.</p>
          </Letter>
        </Sheet>
        <ScratchDate title="Welcher Jahrgang wird’s?" hint="Rubbelt das Gold vom Etikett, dann wisst ihr, wann wir anstoßen." parts={["18.", "September", "2027"]} />
        <Until title="Bis zum ersten Glas" when="Samstag, 18. September 2027, ab 14.30 Uhr" start="2027-09-18T14:30:00+02:00"
          event="Hochzeit Katharina & Philipp" place="Weingut am Kirchberg, Deidesheim" />
        <Sheet>
          <Day title="Unsere Weinkarte" intro="oder: was wann passiert" items={[
            ["14.30 Uhr", "Sekt, brut", "Zur Begrüßung im Hof. Kommt an, sagt Hallo."],
            ["15 Uhr", "Riesling, trocken", "Zur Trauung unter der alten Kastanie."],
            ["16.30 Uhr", "Grauburgunder", "Zum Vesper, mit Leberwurst und Spundekäs."],
            ["19 Uhr", "Spätburgunder", "Zum Abendessen im Gewölbekeller."],
            ["21 Uhr", "Schorle", "Zum Tanzen. Im Dubbeglas, wie es sich gehört."],
          ]} />
        </Sheet>
        <House query="Deidesheim">
          <h2>Weingut am Kirchberg</h2>
          <p>Deidesheim an der Weinstraße</p>
          <p>Lasst das Auto stehen, ihr wisst, warum. Der letzte Bus nach Neustadt fährt um zwei, den haben wir bestellt.</p>
        </House>
        <Sheet flowers="corners">
          <GoodToKnow items={[
            ["Für alle, die fahren", "Haben wir Traubensaft aus eigener Lese."],
            ["Kleidung", "Festlich. Die Wege im Weinberg sind steil, dünne Absätze bleiben stecken."],
            ["Geschenke", "Eine Flasche aus eurem Hochzeitsjahr oder aus dem Ort, aus dem ihr kommt."],
          ]} />
        </Sheet>
        <Goodbye sign="Katharina und Philipp">
          <p>Damit genug im Keller liegt, sagt uns bitte bis zum 1. August Bescheid.</p>
        </Goodbye>
      </Painted>
    </div>
  );
}
