import type { InviteContent } from "../rosenbogen/content";

export const NIKAH: InviteContent = {
  theme: "nikah",
  names: ["Elif", "Yusuf"],
  coverLine: "Voller Freude laden wir euch zu unserer Hochzeit ein",
  arabicOpening: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  verse: "„Und Er hat Zuneigung und Barmherzigkeit zwischen euch gesetzt.“",
  verseSource: "Koran 30:21",
  invitation:
    "Mit dem Segen unserer Eltern laden wir euch und eure Familien herzlich ein, unsere Nikah mit uns zu feiern.",
  families: [
    { name: "Elif Demir", parents: "Tochter von Ayşe & Mehmet Demir" },
    { name: "Yusuf Kaya", parents: "Sohn von Fatma & Ibrahim Kaya" },
  ],
  siblings: ["Zeynep Demir", "Emre Kaya", "Merve Kaya"],
  startsAt: "2027-07-10T14:00:00+02:00",
  dateParts: ["10.", "Juli", "2027"],
  weekday: "Samstag, 14 Uhr",
  venue: {
    name: "Schloss Schwetzingen",
    city: "Schwetzingen",
    mapQuery: "Schloss Schwetzingen",
    schedule: [
      ["14 Uhr", "Nikah"],
      ["15.30 Uhr", "Empfang mit Tee & Baklava"],
      ["18 Uhr", "Abendessen & Feier"],
    ],
    imageAlt: "Zeichnung der Gartenmoschee im Schlossgarten Schwetzingen",
  },
  arabicClosing: "إِنْ شَاءَ ٱللَّهُ",
  closing: "Wir freuen uns auf euch",
  images: {
    background: "/einladung/schwetzingen.webp",
    arch: "/einladung/nikah-bogen.webp",
    venue: "/einladung/schwetzingen-skizze.webp",
  },
  music: "/einladung/oud.mp3",
};
