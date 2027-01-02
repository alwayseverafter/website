import type { Metadata } from "next";
import Link from "next/link";

const INVITES: [slug: string, names: string, style: string][] = [
  ["rosenbogen", "Charlotte & Johannes", "Rosengarten"],
  ["nikah", "Elif & Yusuf", "Nikah in Schwetzingen"],
  ["seeufer", "Hannah & Lukas", "Steg am See"],
  ["ostsee", "Jule & Henrik", "Ostsee"],
  ["weingut", "Katharina & Philipp", "Weingut in der Pfalz"],
  ["alm", "Magdalena & Korbinian", "Auf der Alm"],
  ["buetten", "Clara & Anton", "Büttenpapier und Siegel"],
  ["altrosa", "Sophie & Maximilian", "Papierbögen in Altrosa"],
  ["standesamt", "Mira & Jonas", "Standesamt Berlin"],
  ["zeitung", "Frieda & Paul", "Hochzeitszeitung"],
  ["bierdeckel", "Steffi & Basti", "Bierdeckel"],
];

/* A working list for us, so it stays out of search results. */
export const metadata: Metadata = {
  title: "Deutsche Einladungen", robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main lang="de" style={{ maxWidth: "34rem", margin: "0 auto", padding: "3rem 20px" }}>
      <h1 style={{ fontSize: "2rem" }}>Deutsche Einladungen</h1>
      <ul style={{ margin: "1.5rem 0 0", padding: 0, listStyle: "none" }}>
        {INVITES.map(([slug, names, style]) => (
          <li key={slug} style={{ borderTop: "1px solid #ccc4b8" }}>
            <Link href={`/einladung/${slug}`} style={{ display: "block", padding: "0.9rem 0", color: "inherit" }}>
              {names}<br /><small style={{ fontSize: "1rem" }}>{style}</small>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
