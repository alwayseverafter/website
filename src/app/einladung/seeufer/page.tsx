import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { PhotoCover } from "../_kit/PhotoCover";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Newsreader({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], display: "swap", variable: "--f-display" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Hannah & Lukas heiraten",
  description: "Am 4. September 2027 am See in der Uckermark.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={display.variable}>
      <Invite className={styles.theme} music="/einladung/air.mp3"
        cover={<PhotoCover photo="steg" kicker="Wir sagen Ja, am See" names={["Hannah", "Lukas"]} line="4. September 2027" />}>
        <Letter greeting="Ihr kennt den Steg.">
          <p>Viele von euch sind schon von ihm ins Wasser gesprungen. Lukas hat dort vor zwei Jahren gefragt, morgens um sechs, in Gummistiefeln.</p>
          <p>Jetzt heiraten wir an derselben Stelle. Kommt und bleibt das ganze Wochenende.</p>
        </Letter>
        <Programme title="Das Wochenende" items={[
          ["Freitag", "Ankommen und grillen", "Ab 17 Uhr am Bootshaus. Ganz ohne Programm."],
          ["Samstag", "Trauung am Wasser", "Um 15 Uhr. Danach Kuchen, Abendessen, Tanz."],
          ["Sonntag", "Frühstück bis mittags", "Und baden, wenn ihr euch traut."],
        ]} />
        <When weekday="Samstag" date="4. September 2027" time="Trauung um 15 Uhr" start="2027-09-04T15:00:00+02:00"
          title="Hochzeit Hannah & Lukas" place="Bootshaus am See, Templin" />
        <Place title="Dort findet ihr uns" name="Das Bootshaus" lines={["bei Templin in der Uckermark"]} query="Templin Uckermark">
          <p>Von Berlin fahrt ihr gut anderthalb Stunden. Wer mit der Bahn kommt, wird am Bahnhof abgeholt.</p>
        </Place>
        <GoodToKnow items={[
          ["Schlafen", "Im Haus sind 30 Betten, auf der Wiese ist Platz für Zelte. Sagt uns, was euch lieber ist."],
          ["Anziehen", "Was ihr gern tragt. Abends wird es am Wasser kühl, also packt einen Pullover ein."],
          ["Mitbringen", "Badesachen und gute Laune. Mehr brauchen wir nicht."],
        ]} />
        <Goodbye sign="Hannah und Lukas">
          <p>Wegen der Betten müssten wir es bis zum 15. Juni wissen. Eine kurze Nachricht reicht.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
