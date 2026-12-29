import type { Metadata } from "next";
import { Amiri, Pinyon_Script, Playfair_Display } from "next/font/google";
import { RosenbogenInvite } from "../rosenbogen/RosenbogenInvite";
import { NIKAH } from "./content";

const script = Pinyon_Script({
  subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script",
});
const serif = Playfair_Display({
  subsets: ["latin", "latin-ext"], weight: ["400"], style: ["normal", "italic"], display: "swap",
  variable: "--f-serif",
});
const arabic = Amiri({
  subsets: ["arabic"], weight: "400", display: "swap", variable: "--f-arabic",
});

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Elif & Yusuf · Einladung zur Nikah",
  description: "Wir heiraten am 10. Juli 2027 in Schwetzingen und laden euch herzlich ein.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={`${script.variable} ${serif.variable} ${arabic.variable}`} lang="de">
      <RosenbogenInvite content={NIKAH} />
    </div>
  );
}
