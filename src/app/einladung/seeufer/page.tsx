import type { Metadata } from "next";
import { Cormorant_Garamond, Italianno } from "next/font/google";
import { SeeuferInvite } from "./SeeuferInvite";

const serif = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap",
  variable: "--f-serif",
});
const script = Italianno({
  subsets: ["latin"], weight: "400", display: "swap", variable: "--f-script",
});

/* A prototype with an invented couple, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Hannah & Lukas · Einladung zur Hochzeit",
  description: "Wir heiraten am 4. September 2027 im Rheingau und laden euch herzlich ein.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={`${script.variable} ${serif.variable}`} lang="de">
      <SeeuferInvite />
    </div>
  );
}
