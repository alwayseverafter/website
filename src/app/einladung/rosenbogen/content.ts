/** Everything a guest reads on this layout. Change the words here, not in the component. */
export type InviteContent = {
  theme: "rosen" | "nikah";
  names: [string, string];
  coverLine: string;
  arabicOpening?: string;
  verse: string;
  verseSource: string;
  invitation: string;
  families: [{ name: string; parents: string }, { name: string; parents: string }];
  siblings: string[];
  /** ISO 8601 with offset. Drives the countdown. */
  startsAt: string;
  dateParts: [string, string, string];
  weekday: string;
  venue: {
    name: string;
    city: string;
    mapQuery: string;
    schedule: [time: string, what: string][];
    imageAlt: string;
  };
  arabicClosing?: string;
  closing: string;
  /** Files in `public/einladung/`. */
  images: { background: string; arch: string; venue: string };
  music: string;
};

export const ROSENBOGEN: InviteContent = {
  theme: "rosen",
  names: ["Charlotte", "Johannes"],
  coverLine: "Wir trauen uns und möchten diesen Tag mit euch feiern",
  verse: "Die Liebe hört niemals auf",
  verseSource: "1. Korinther 13,8",
  invitation:
    "Von Herzen laden wir euch ein, unsere Hochzeit mit uns zu feiern und uns an diesem besonderen Tag zu begleiten.",
  families: [
    { name: "Charlotte Marie Hoffmann", parents: "Tochter von Sabine & Thomas Hoffmann" },
    { name: "Johannes Friedrich Weber", parents: "Sohn von Monika & Andreas Weber" },
  ],
  siblings: ["Leonie Hoffmann", "Maximilian Weber", "Emma Weber"],
  startsAt: "2027-06-12T14:00:00+02:00",
  dateParts: ["12.", "Juni", "2027"],
  weekday: "Samstag, 14 Uhr",
  venue: {
    name: "Schloss Heidelberg",
    city: "Heidelberg",
    mapQuery: "Schloss Heidelberg",
    schedule: [
      ["14 Uhr", "Trauung in der Schlosskapelle"],
      ["15.30 Uhr", "Sektempfang auf dem Altan"],
      ["18 Uhr", "Abendessen & Tanz"],
    ],
    imageAlt: "Historische Ansicht von Schloss Heidelberg",
  },
  closing: "Wir freuen uns auf euch",
  images: {
    background: "/einladung/heidelberg.webp",
    arch: "/einladung/rosenbogen.webp",
    venue: "/einladung/schloss-heidelberg.webp",
  },
  music: "/einladung/traeumerei.mp3",
};
