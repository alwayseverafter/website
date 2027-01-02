import type { Metadata } from "next";
import { EB_Garamond, Libre_Caslon_Display } from "next/font/google";
import { Day, House, Painted, Sheet, Until } from "../_kit/Painted";
import { Goodbye, GoodToKnow, Letter } from "../_kit/sections";
import { Gulls } from "./Gulls";
import styles from "./theme.module.css";

const display = Libre_Caslon_Display({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-display" });
const text = EB_Garamond({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], display: "swap", variable: "--f-text" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Jule & Henrik heiraten",
  description: "Am 20. August 2027 an der Ostsee.",
  robots: { index: false, follow: false },
};

/* eslint-disable @next/next/no-img-element -- already sized and compressed */
export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${text.variable}`}>
      <Painted pictures="ost" className={styles.theme} label="Ab ans Meer" music="/einladung/air.mp3"
        kicker="Barfuß ins Glück" names={["Jule", "Henrik"]} line="20. August 2027, Ahrenshoop"
        opening={
          <>
            <Gulls />
            <div className={styles.curtains}><img src="/einladung/ost-vorhang.webp" alt="" /><img src="/einladung/ost-vorhang.webp" alt="" /></div>
          </>
        }>
        <Sheet>
          <Letter greeting="Moin, ihr Lieben!">
            <p>Wir heiraten da, wo wir jeden Sommer sind: am Strand, mit Sand in den Schuhen und Wind im Haar.</p>
            <p>Packt eure Sachen und kommt mit ans Meer. Den Strandkorb teilen wir gern.</p>
          </Letter>
        </Sheet>
        <Until title="Bald geht’s los" when="Freitag, 20. August 2027, um 16 Uhr" start="2027-08-20T16:00:00+02:00"
          event="Hochzeit Jule & Henrik" place="Ahrenshoop" />
        <Sheet>
          <Day title="Von Flut bis Ebbe" items={[
            ["16 Uhr", "Trauung am Strand", "Übergang 11, Schuhe aus."],
            ["17 Uhr", "Sekt und Fischbrötchen", "Für alle ohne Fisch gibt es Käse."],
            ["19 Uhr", "Abendessen im Strandhaus"],
            ["22 Uhr", "Feuerschale, Musik, Sternschnuppen"],
          ]} />
        </Sheet>
        <House query="Ahrenshoop">
          <h2>Ahrenshoop</h2>
          <p>auf dem Darß</p>
          <p>Im August ist viel los. Bucht euer Zimmer am besten gleich, wir haben im Ort ein paar für euch reserviert.</p>
        </House>
        <Sheet flowers="foot">
          <GoodToKnow title="In den Koffer" items={[
            ["Eine Jacke", "Auch im August. Ihr seid an der Ostsee."],
            ["Flache Schuhe", "Oder gar keine."],
            ["Badesachen", "Am Samstagmorgen gehen wir alle zusammen rein. Wirklich alle."],
          ]} />
        </Sheet>
        <Goodbye sign="Eure Jule, euer Henrik">
          <p>Seid ihr dabei? Gebt uns bis zum 1. Juni Bescheid.</p>
        </Goodbye>
      </Painted>
    </div>
  );
}
