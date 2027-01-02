import type { Metadata } from "next";
import { Vollkorn } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { PhotoCover } from "../_kit/PhotoCover";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Vollkorn({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap", variable: "--f-display" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Magdalena & Korbinian heiraten",
  description: "Am 26. Juni 2027 auf der Alm bei Garmisch-Partenkirchen.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={display.variable}>
      <Invite className={styles.theme} openLabel="Auf geht’s"
        cover={<PhotoCover photo="alm" kicker="Jetzt werd g’heirat" names={["Magdalena", "Korbinian"]} line="26. Juni 2027, auf der Alm" />}>
        <Letter greeting="Servus beinand!">
          <p>Lang genug habt’s gefragt, jetzt ist es so weit: Wir heiraten. Droben auf der Alm, mit Blick auf die Berge und einer g’scheiten Brotzeit.</p>
          <p>Kommt’s rauf und feiert’s mit uns.</p>
        </Letter>
        <Programme title="Der Tag" items={[
          ["9 Uhr", "Weißwurstfrühstück", "Beim Wirt im Dorf. Vor dem Zwölfuhrläuten sind sie weg."],
          ["11 Uhr", "Trauung in der Dorfkirche"],
          ["13 Uhr", "Rauf auf die Alm", "Zu Fuß 40 Minuten, mit dem Traktor zehn."],
          ["17 Uhr", "Schweinsbraten und Kaspressknödel"],
          ["19 Uhr", "Die Musi spielt auf", "Mit Brautstehlen. Bitte nicht zu weit weg."],
        ]} />
        <When weekday="Samstag" date="26. Juni 2027" time="Trauung um 11 Uhr" start="2027-06-26T11:00:00+02:00"
          title="Hochzeit Magdalena & Korbinian" place="Garmisch-Partenkirchen" />
        <GoodToKnow title="Damit’s passt" items={[
          ["Tracht oder Anzug?", "Beides recht. Wichtig sind feste Schuhe."],
          ["Und wenn’s regnet?", "Dann regnet’s. Die Hütte hat ein Dach und der Ofen brennt."],
          ["Schlafen", "Im Dorf sind Zimmer für euch reserviert. Wer mag, schläft oben im Heu."],
        ]} />
        <Place title="Da müsst’s hin" name="Auf die Alm" lines={["bei Garmisch-Partenkirchen"]} query="Garmisch-Partenkirchen">
          <p>Geparkt wird unten am Wirtshaus. Den Rest gehen wir miteinander.</p>
        </Place>
        <Goodbye sign="Eure Leni und euer Korbi">
          <p>Sagt’s uns bitte bis zum 15. Mai, ob ihr kommt. Wir freuen uns narrisch auf euch.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
