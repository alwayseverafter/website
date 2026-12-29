import type { Metadata } from "next";
import { Pinyon_Script, Playfair_Display } from "next/font/google";
import { ROSENBOGEN } from "./content";
import { RosenbogenInvite } from "./RosenbogenInvite";

const script = Pinyon_Script({
  subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script",
});
const serif = Playfair_Display({
  subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], display: "swap",
  variable: "--f-serif",
});

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Charlotte & Johannes · Einladung zur Hochzeit",
  description: "Wir heiraten am 12. Juni 2027 in Heidelberg und laden euch herzlich ein.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={`${script.variable} ${serif.variable}`} lang="de">
      <RosenbogenInvite content={ROSENBOGEN} />
    </div>
  );
}
