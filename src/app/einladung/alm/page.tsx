import type { Metadata } from "next";
import { Vollkorn } from "next/font/google";
import { Day, House, Painted, Sheet, Until } from "../_kit/Painted";
import { Goodbye, GoodToKnow, Letter } from "../_kit/sections";
import { Scheibe } from "./Scheibe";
import styles from "./theme.module.css";

const text = Vollkorn({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap", variable: "--f-text" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Magdalena & Korbinian heiraten",
  description: "Am 26. Juni 2027 auf der Alm bei Garmisch-Partenkirchen.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={`${text.variable}`}>
      <Painted pictures="alm" className={styles.theme} opening={<Scheibe />} label="Auf geht’s" falling
        kicker="Jetzt werd g’heirat" names={["Magdalena", "Korbinian"]} line="26. Juni 2027, auf der Alm">
        <Sheet>
          <Letter greeting="Servus beinand!">
            <p>Lang genug habt’s gefragt, jetzt ist es so weit: Wir heiraten. Droben auf der Alm, mit Blick auf die Berge und einer g’scheiten Brotzeit.</p>
            <p>Kommt’s rauf und feiert’s mit uns.</p>
          </Letter>
        </Sheet>
        <Until title="Bald is so weit" when="Samstag, 26. Juni 2027, Trauung um 11 Uhr" start="2027-06-26T11:00:00+02:00"
          event="Hochzeit Magdalena & Korbinian" place="Garmisch-Partenkirchen" />
        <Sheet>
          <Day title="Der Tag" items={[
            ["9 Uhr", "Weißwurstfrühstück", "Beim Wirt im Dorf. Vor dem Zwölfuhrläuten sind sie weg."],
            ["11 Uhr", "Trauung in der Dorfkirche"],
            ["13 Uhr", "Rauf auf die Alm", "Zu Fuß 40 Minuten, mit dem Traktor zehn."],
            ["17 Uhr", "Schweinsbraten und Kaspressknödel"],
            ["19 Uhr", "Die Musi spielt auf", "Mit Brautstehlen. Bitte nicht zu weit weg."],
          ]} />
        </Sheet>
        <House query="Garmisch-Partenkirchen">
          <h2>Da müsst’s hin</h2>
          <p>Auf die Alm bei Garmisch-Partenkirchen</p>
          <p>Geparkt wird unten am Wirtshaus. Den Rest gehen wir miteinander.</p>
        </House>
        <Sheet flowers="foot">
          <GoodToKnow title="Damit’s passt" items={[
            ["Tracht oder Anzug?", "Beides recht. Wichtig sind feste Schuhe."],
            ["Und wenn’s regnet?", "Dann regnet’s. Die Hütte hat ein Dach und der Ofen brennt."],
            ["Schlafen", "Im Dorf sind Zimmer für euch reserviert. Wer mag, schläft oben im Heu."],
          ]} />
        </Sheet>
        <Goodbye sign="Eure Leni und euer Korbi">
          <p>Sagt’s uns bitte bis zum 15.&nbsp;Mai, ob ihr kommt. Wir freuen uns narrisch auf euch.</p>
        </Goodbye>
      </Painted>
    </div>
  );
}
