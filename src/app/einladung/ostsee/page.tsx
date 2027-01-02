import type { Metadata } from "next";
import { Libre_Caslon_Display } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { PhotoCover } from "../_kit/PhotoCover";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Libre_Caslon_Display({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-display" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Jule & Henrik heiraten",
  description: "Am 20. August 2027 an der Ostsee.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={display.variable}>
      <Invite className={styles.theme} music="/einladung/air.mp3" openLabel="Ab ans Meer"
        cover={<PhotoCover photo="ostsee" plants="gras" kicker="Barfuß ins Glück" names={["Jule", "Henrik"]} line="20. August 2027, Ahrenshoop" />}>
        <Letter greeting="Moin, ihr Lieben!">
          <p>Wir heiraten da, wo wir jeden Sommer sind: am Strand, mit Sand in den Schuhen und Wind im Haar.</p>
          <p>Packt eure Sachen und kommt mit ans Meer. Den Strandkorb teilen wir gern.</p>
        </Letter>
        <When weekday="Freitag" date="20. August 2027" time="Um 16 Uhr am Strand" start="2027-08-20T16:00:00+02:00"
          title="Hochzeit Jule & Henrik" place="Ahrenshoop" />
        <Programme title="Von Flut bis Ebbe" items={[
          ["16 Uhr", "Trauung am Strand", "Übergang 11, Schuhe aus."],
          ["17 Uhr", "Sekt und Fischbrötchen", "Für alle ohne Fisch gibt es Käse."],
          ["19 Uhr", "Abendessen im Strandhaus"],
          ["22 Uhr", "Feuerschale, Musik, Sternschnuppen"],
        ]} />
        <GoodToKnow title="In den Koffer" items={[
          ["Eine Jacke", "Auch im August. Ihr seid an der Ostsee."],
          ["Flache Schuhe", "Oder gar keine."],
          ["Badesachen", "Am Samstagmorgen gehen wir alle zusammen rein. Wirklich alle."],
        ]} />
        <Place title="Dort wird gefeiert" name="Ahrenshoop" lines={["auf dem Darß"]} query="Ahrenshoop">
          <p>Im August ist viel los. Bucht euer Zimmer am besten gleich, wir haben im Ort ein paar für euch reserviert.</p>
        </Place>
        <Goodbye sign="Eure Jule, euer Henrik">
          <p>Seid ihr dabei? Gebt uns bis zum 1. Juni Bescheid.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
