import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import { Day, House, Painted, Sheet, Until } from "../_kit/Painted";
import { Goodbye, GoodToKnow, Letter } from "../_kit/sections";
import { Photo } from "../_kit/Photo";
import styles from "./theme.module.css";

const text = Newsreader({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], display: "swap", variable: "--f-text" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Hannah & Lukas heiraten",
  description: "Am 4. September 2027 am See in der Uckermark.",
  robots: { index: false, follow: false },
};

/* eslint-disable @next/next/no-img-element -- already sized and compressed */
export default function Page() {
  return (
    <div lang="de" className={`${text.variable}`}>
      <Painted pictures="see" className={styles.theme} label="Ans Wasser" music="/einladung/air.mp3"
        kicker="Wir sagen Ja, am See" names={["Hannah", "Lukas"]} line="4. September 2027"
        opening={
          <>
            <div className={styles.boat}><img src="/einladung/see-boot.webp" alt="" /></div>
            <div className={styles.mist}><i /><i /><i /></div>
          </>
        }>
        <Sheet>
          <Letter greeting="Ihr kennt den Steg.">
            <p>Viele von euch sind schon von ihm ins Wasser gesprungen. Lukas hat dort vor zwei Jahren gefragt, morgens um sechs, in Gummistiefeln.</p>
            <p>Jetzt heiraten wir an derselben Stelle. Kommt und bleibt das ganze Wochenende.</p>
          </Letter>
        </Sheet>
        <Until title="Nicht mehr lange" when="Trauung am Samstag, 4. September 2027, um 15 Uhr" start="2027-09-04T15:00:00+02:00"
          event="Hochzeit Hannah & Lukas" place="Bootshaus am See, Templin" />
        <Sheet>
          <Day title="Das Wochenende" items={[
            ["Freitag", "Ankommen und grillen", "Ab 17 Uhr am Bootshaus. Ganz ohne Programm."],
            ["Samstag", "Trauung am Wasser", "Um 15 Uhr. Danach Kuchen, Abendessen, Tanz."],
            ["Sonntag", "Frühstück bis mittags", "Und baden, wenn ihr euch traut."],
          ]} />
        </Sheet>
        <Photo src="/einladung/see-paar.webp" alt="Hannah und Lukas am See" ratio="4 / 5" caption="Auf dem Steg. Trocken, ausnahmsweise." />
        <House query="Templin Uckermark">
          <h2>Das Bootshaus</h2>
          <p>bei Templin in der Uckermark</p>
          <p>Von Berlin fahrt ihr gut anderthalb Stunden. Wer mit der Bahn kommt, wird am Bahnhof abgeholt.</p>
        </House>
        <Sheet flowers="foot">
          <GoodToKnow items={[
            ["Schlafen", "Im Haus sind 30 Betten, auf der Wiese ist Platz für Zelte. Sagt uns, was euch lieber ist."],
            ["Anziehen", "Was ihr gern tragt. Abends wird es am Wasser kühl, also packt einen Pullover ein."],
            ["Mitbringen", "Badesachen und gute Laune. Mehr brauchen wir nicht."],
          ]} />
        </Sheet>
        <Goodbye sign="Hannah und Lukas">
          <p>Wegen der Betten müssten wir es bis zum 15. Juni wissen. Eine kurze Nachricht reicht.</p>
        </Goodbye>
      </Painted>
    </div>
  );
}
