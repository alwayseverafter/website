# Run the wedding invitations locally

For my cofounder. Let Claude Code do the setup, or run the commands yourself.

## 1. Start

**With Claude Code** (https://claude.com/claude-code): open it in an empty folder and paste this.

```text
I am a cofounder of this project and somewhat technical. Please set it up on my machine.

1. Check that git and Node.js (version 20.9 or newer) are installed. If one is missing, help me install it.
2. Clone https://github.com/alwayseverafter/website.git and switch to the branch "german-invites".
3. Run "npm ci". No .env file or passwords are needed for the invitations.
4. Create a local branch called "playground" for my changes.
5. Start the site with "npm run dev" in the background. If port 3000 is busy, use another port.
6. Open these three pages in my browser:
   /einladung/rosenbogen
   /einladung/seeufer
   /einladung/nikah
7. Read docs/COFOUNDER-SETUP.md so you know which files to change.

Ask me before you push or deploy anything.
```

**By hand:**

```bash
git clone -b german-invites https://github.com/alwayseverafter/website.git
cd website
npm ci
git switch -c playground
npm run dev
```

Then open http://localhost:3000/einladung/rosenbogen, `/einladung/seeufer` and `/einladung/nikah`.

## 2. The three invitations

| Page | Style |
|---|---|
| `/einladung/rosenbogen` | Red roses, Heidelberg Castle, doors that open |
| `/einladung/seeufer` | Photo story by a lake, falling petals |
| `/einladung/nikah` | Muslim wedding, emerald and gold, Arabic calligraphy |

Click to open each one. Music starts on that click. For the phone view in Chrome on a Mac, press `Cmd+Option+I`, then `Cmd+Shift+M`.

## 3. Ask for changes

The page updates by itself after each change. Try:

- "On the nikah page, make the green darker and the gold warmer."
- "Change the names to Aylin and Can."
- "Make the names on the rose page bigger and the petals slower."
- "Replace the lake photo with the picture on my Desktop called couple.jpg."
- "Show me three font options for the names."
- "Undo the last change."

To continue another day, open Claude in the project folder and say: "Start the site and open the three invitations."

When you like the result, say: "Commit this and push my branch." You need write access to the repo for the push.

## 4. Where things are

| To change | File |
|---|---|
| Words, names, dates, music (rose arch) | `src/app/einladung/rosenbogen/content.ts` |
| Words, names, dates, music (nikah) | `src/app/einladung/nikah/content.ts` |
| Words, photos and sections (lakeside) | `src/app/einladung/seeufer/SeeuferInvite.tsx` |
| Colours, sizes, animation (rose arch and nikah) | `src/app/einladung/rosenbogen/rosenbogen.module.css` |
| Colours, sizes, animation (lakeside) | `src/app/einladung/seeufer/seeufer.module.css` |
| How the cover moves while scrolling | The "cover" block in both `.module.css` files. See `docs/COVER-SCROLL.md` |
| Fonts | `page.tsx` in each invitation folder |
| The drawn couple | `src/app/einladung/rosenbogen/Couple.tsx` |
| Pictures and music files | `public/einladung/` |

- The rose arch and nikah pages share one layout. Nikah colours are under `.stage[data-theme="nikah"]`. Check both pages after a layout change.
- Check every change at 320 px and 390 px wide.
- List the source and licence of any new picture or music in `src/app/einladung/CREDITS.md`.
