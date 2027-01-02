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
6. Open /einladung in my browser. It links to all eleven invitations.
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

Then open http://localhost:3000/einladung. It links to all of them.

## 2. The eleven invitations

| Page | Style |
|---|---|
| `/einladung/rosenbogen` | Garden roses and a country house |
| `/einladung/nikah` | Muslim wedding, carved door, Arabic calligraphy |
| `/einladung/seeufer` | Jetty on a misty lake |
| `/einladung/ostsee` | Baltic beach, northern German tone |
| `/einladung/weingut` | Vineyard in the Palatinate, schedule as a wine list |
| `/einladung/alm` | Alpine hut, Bavarian dialect |
| `/einladung/buetten` | Handmade paper with a wax seal |
| `/einladung/altrosa` | A letter in a dusty pink envelope, date to scratch off |
| `/einladung/standesamt` | Berlin registry office, poster type |
| `/einladung/zeitung` | A wedding newspaper |
| `/einladung/bierdeckel` | A beer mat that turns over |

Click to open each one. Most start music on that click. For the phone view in Chrome on a Mac, press `Cmd+Option+I`, then `Cmd+Shift+M`.

## 3. Ask for changes

The page updates by itself after each change. Try:

- "On the nikah page, make the green darker and the gold warmer."
- "Change the names to Aylin and Can."
- "Make the names on the rose page bigger."
- "Replace the lake photo with the picture on my Desktop called couple.jpg."
- "Show me three font options for the names."
- "Undo the last change."

To continue another day, open Claude in the project folder and say: "Start the site and open the invitations."

When you like the result, say: "Commit this and push my branch." You need write access to the repo for the push.

## 4. Where things are

| To change | File |
|---|---|
| Words, names, dates, music, fonts | `page.tsx` in the invitation's folder under `src/app/einladung/` |
| Colours, sizes, movement of one invitation | `theme.module.css` in the same folder |
| Anything all of them share | `src/app/einladung/_kit/`. Check every page afterwards |
| How the cover moves while scrolling | See `docs/COVER-SCROLL.md` |
| Why they look and read this way | See `docs/GERMAN-WEDDING-LOOK.md` |
| Pictures and music files | `public/einladung/` |

- Check every change at 320 px and 390 px wide.
- List the source and licence of any new picture or music in `src/app/einladung/CREDITS.md`.
