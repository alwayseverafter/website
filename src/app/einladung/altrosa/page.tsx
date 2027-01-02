import type { Metadata } from "next";
import { Gilda_Display, Parisienne } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { Goodbye, GoodToKnow, Letter, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Gilda_Display({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-display" });
const script = Parisienne({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Sophie & Maximilian heiraten",
  description: "Am 29. Mai 2027 im Münsterland.",
  robots: { index: false, follow: false },
};

/** Arches of cut paper, one behind the other. Scrolling walks through them. */
const cover = (
  <div className={styles.wall}>
    <div className={`${styles.arch} ${styles.first}`} />
    <div className={`${styles.arch} ${styles.second}`} />
    <div className={`${styles.arch} ${styles.third}`} />
    <div className={styles.title}>
      <p>Wir trauen uns</p>
      <h1>Sophie<i>&amp;</i>Maximilian</h1>
      <p>29. Mai 2027</p>
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
    <div className={styles.flowers}><img src="/einladung/olive-rechts.webp" alt="" /></div>
  </div>
);

export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${script.variable}`}>
      <Invite className={styles.theme} music="/einladung/traeumerei.mp3" cover={cover}>
        <Letter greeting="Schön, dass es euch gibt.">
          <p>Ihr habt mit uns gelacht, uns beim Umziehen geholfen und uns gesagt, dass wir gut zusammenpassen, als wir es selbst noch nicht wussten.</p>
          <p>Darum möchten wir mit euch feiern, wenn wir heiraten.</p>
        </Letter>
        <When weekday="Samstag" date="29. Mai 2027" time="Freie Trauung um 15 Uhr" start="2027-05-29T15:00:00+02:00"
          title="Hochzeit Sophie & Maximilian" place="Alte Orangerie, Münsterland" />
        <Programme title="Was euch erwartet" items={[
          ["14.30 Uhr", "Ankommen und Platz nehmen"],
          ["15 Uhr", "Freie Trauung", "Marie traut uns. Sie kennt uns am längsten."],
          ["16 Uhr", "Kuchenbuffet und Gruppenfoto"],
          ["18.30 Uhr", "Abendessen"],
          ["21 Uhr", "Tanzen bis zum Mitternachtssnack"],
        ]} />
        <Place title="Der Ort" name="Alte Orangerie" lines={["bei Münster"]} query="Münster Westfalen">
          <p>Für die Nacht haben wir Zimmer im Gasthof nebenan reserviert. Stichwort: Sophie und Max.</p>
        </Place>
        <GoodToKnow title="Ihr fragt, wir antworten" items={[
          ["Gibt es einen Dresscode?", "Festlich, in warmen Tönen. Wer nichts Passendes hat, kommt so, wie er sich wohlfühlt."],
          ["Darf ich fotografieren?", "Später gern. Während der Trauung bleiben die Handys bitte in der Tasche."],
          ["Plant ihr Spiele?", "Nein. Und wir wären euch dankbar, wenn ihr auch keine plant."],
        ]} />
        <Goodbye sign="Eure Sophie, euer Max">
          <p>Bitte gebt uns bis zum 15. April Bescheid. Wir freuen uns auf jeden Einzelnen von euch.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
