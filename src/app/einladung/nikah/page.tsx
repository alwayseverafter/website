import type { Metadata } from "next";
import { Amiri, Marcellus } from "next/font/google";
import { Invite } from "../_kit/Invite";
import { PhotoCover } from "../_kit/PhotoCover";
import { Goodbye, GoodToKnow, Letter, Part, Place, Programme, When } from "../_kit/sections";
import styles from "./theme.module.css";

const display = Marcellus({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", variable: "--f-display" });
const arabic = Amiri({ subsets: ["arabic"], weight: "400", display: "swap", variable: "--f-arabic" });

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Elif & Yusuf heiraten",
  description: "Nikah und Hochzeitsfeier am 10. Juli 2027 in Schwetzingen.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div lang="de" className={`${display.variable} ${arabic.variable}`}>
      <Invite className={styles.theme} music="/einladung/oud.mp3"
        cover={<PhotoCover photo="gartenmoschee" plants="olive" kicker="Zur Nikah von" names={["Elif", "Yusuf"]} line="10. Juli 2027" />}>
        <Part name="verse">
          <p className={styles.arabic} lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
          <p className={styles.verse}>„Und Er hat Zuneigung und Barmherzigkeit zwischen euch gesetzt.“</p>
          <p>Koran 30:21</p>
        </Part>
        <Letter greeting="Liebe Familie, liebe Freunde,">
          <p>mit dem Segen unserer Eltern geben wir uns das Jawort. Diesen Tag möchten wir mit den Menschen verbringen, die uns bis hierher begleitet haben.</p>
          <p>Kommt mit euren Familien, esst mit uns und freut euch mit uns.</p>
        </Letter>
        <Part name="families">
          <p>Es laden ein</p>
          <h2>Familie Demir</h2>
          <p>Ayşe und Mehmet</p>
          <h2>Familie Kaya</h2>
          <p>Fatma und Ibrahim</p>
        </Part>
        <When weekday="Samstag" date="10. Juli 2027" time="Beginn um 14 Uhr" start="2027-07-10T14:00:00+02:00"
          title="Nikah Elif & Yusuf" place="Schloss Schwetzingen" />
        <Programme title="Der Ablauf" items={[
          ["14 Uhr", "Nikah"],
          ["15.30 Uhr", "Empfang", "Mit Tee, Kaffee und Baklava von Tante Zeynep."],
          ["18 Uhr", "Abendessen", "Alle Speisen sind halal."],
          ["20 Uhr", "Musik und Halay"],
        ]} />
        <Place title="Hier feiern wir" name="Schloss Schwetzingen" lines={["68723 Schwetzingen"]} query="Schloss Schwetzingen">
          <p>Vom Bahnhof sind es zehn Minuten zu Fuß. Parkplätze gibt es rund um das Schloss.</p>
        </Place>
        <GoodToKnow items={[
          ["Gebetszeiten", "Ein ruhiger Raum mit Teppichen ist den ganzen Tag offen."],
          ["Kleidung", "Festlich und gern farbenfroh. Nur Weiß bleibt der Braut."],
          ["Kinder", "Sind herzlich willkommen, auch die ganz kleinen."],
        ]} />
        <Goodbye sign="Elif und Yusuf">
          <p className={styles.arabic} lang="ar" dir="rtl">إِنْ شَاءَ ٱللَّهُ</p>
          <p>sehen wir uns im Juli. Bitte gebt unseren Familien bis zum 1. Juni Bescheid, mit wie vielen ihr kommt.</p>
        </Goodbye>
      </Invite>
    </div>
  );
}
