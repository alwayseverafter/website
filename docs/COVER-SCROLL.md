# How the webgency invitations move, and how ours do

Studied on 2 January 2027: the eight previews linked from webgencyinvitations.com.
Read from the pages' own markup, which holds every position, layer and timing.
Their host blocked us before the pages could be watched playing, so how it
*feels* still needs a look on a phone.

## The short version

They build on Tilda, a website builder, with its standard animation settings.
An image "moves with the scroll" because its position is tied to how far you
have scrolled, not to a clock. Stop scrolling and it stops. Scroll back and it
runs backwards.

The strongest use is in **Dolce Vita**:

1. **The envelope.** The back and front of an envelope are pinned for 170px of
   scroll. The letter between them keeps moving, so it seems to slide out.
2. **The parting images.** Two pictures, each about three phones wide, lie over
   the schedule. As you scroll, one slides 700px right and the other 690px left.
   They start at slightly different moments (after 350px and 280px) and each
   takes 300px of scroll. The schedule is uncovered behind them.

## Their building blocks

| Part | What it does | Driven by | Where |
|---|---|---|---|
| Opening screen | Four paper flaps and a seal. Tap: the seal grows and fades, flaps slide off in 1.5 to 2s | Tap | Dolce Vita, Blossom & Oud, template3, template5 |
| Opening film | One video plays after the tap, then the invitation shows | Tap | The Sacred Garden |
| Music | Starts on the same tap, with a play/pause button | Tap | Most previews |
| Cover | A looping video or a still, with names over it. It does **not** follow the scroll | Time | All |
| Pinned layers | Hold still while other layers pass | Scroll | Dolce Vita envelope |
| Parting images | Two layers leave in opposite directions | Scroll | Dolce Vita schedule |
| Timeline traveller | A small flower, rose or ring moves down the schedule line, sometimes turning | Scroll | Blossom & Oud, The Sacred Garden, template5 |
| Path traveller | A plane follows a curve made of 11 short straight moves | Scroll | Destination Love |
| Entrances | Text and pictures fade, rise or zoom in once | Coming into view | All |
| Idle float | A small picture bobs 10px up and down | Time, looping | Dolce Vita |
| Scratch to reveal | Rub three tiles to see day, month and year | Finger | Dolce Vita |

The Jathu & Thanu, template2 and template3 previews have no scroll-tied layers.

### One scroll-tied layer needs five things

- **A start:** where on the screen the layer must be before it begins.
- **A delay:** scroll distance before it moves.
- **A distance:** how much scroll the move takes.
- **An end state:** position, size, rotation, opacity.
- **A layer order:** what it passes in front of or behind.

## Our version

We took the principle, not their artwork or code. They use it further down the
page. We put it on the **cover**, which every guest sees.

| Part | File |
|---|---|
| Cover, opening tap, music | `src/app/einladung/_kit/Invite.tsx` |
| All shared movement and layout | `src/app/einladung/_kit/kit.module.css` |
| Opening glide, and the fallback for older browsers | `src/app/einladung/_kit/useCover.ts` |
| Movement of one design | `theme.module.css` in its folder |

The cover sits in a taller wrapper (the *track*) and stays pinned. The page
slides over it and begins as a transparent fade, so there is never an edge.

Each layer has ordinary CSS keyframes. `animation-timeline` ties them to the
scroll position, so the browser moves them without running our code. Browsers
without it get the same keyframes, held in place by `--p` from `useCover.ts`.

### Why it is smooth now

The first version snapped from screen to screen, ran our code on every frame,
and moved layers with heavy masks and filters. All three are gone.

### Changing it

- **Longer or shorter:** the height of `.track[data-open="true"]`.
- **Stronger or calmer:** the keyframes, for example `partLeft`.
- **A new moving layer:** `composes: move` and give it an `animation-name`.
- **Never put `overflow: hidden` on the track.** It stops the pinning.
- Guests who ask their phone for less motion get a still cover.

## Openings

Checked in the browser on 2 January 2027. The agency uses five kinds. Ours follow
the idea, never the artwork.

| Kind | At webgency | Ours |
|---|---|---|
| Sealed envelope, four flaps slide off | Blossom & Oud, Dolce Vita, Vibrant Vows, Minimalist | `buetten` |
| Letter rises out of an envelope | Dolce Vita, further down | `altrosa` |
| Round welcome medallion over a dimmed page | Destination Love, Eternal Romance | `alm`, a slice of wood on cords |
| Monogram ring that draws itself | Royal Gold | `weingut`, a vine ring that becomes a window |
| Film after the tap | The Sacred Garden | `rosenbogen`, a garden gate, painted and live |

Without a model there: `nikah` (carved door), `seeufer` (mist), `ostsee` (linen
curtains), `bierdeckel` (beer mat turns), `standesamt` (rings meet), `zeitung`
(newspaper unfolds).

## Painted invitations

`rosenbogen`, `nikah`, `seeufer`, `ostsee`, `weingut` and `alm` share
`_kit/Painted.tsx` instead of the pinned cover:

1. The tap opens whatever is passed as `opening`, the view moves in and the names
   appear. This runs on time, not on scroll.
2. Everything after that is an ordinary page to scroll. The scene stays behind a
   little as it leaves, and flowers cover the place where it meets the paper.
3. Small things keep moving: petals, swaying bouquets, shimmering numbers, and a
   small picture that travels down the schedule.

All layers share one 9:16 stage, so an opening always fits its scene. The
travelling picture and the lag of the scene need scroll timelines; without them
both simply stay in place.

## In every invitation, and in some

- **Every one:** the map and the Google Maps route (`_kit/Route.tsx`). The map
  loads on a tap only, because loading it sends the guest's address to Google.
- **Some:** the date to scratch off (`_kit/ScratchDate.tsx`) in `altrosa`,
  `weingut`, `standesamt` and `bierdeckel`. Their covers keep the date secret.
- **Some:** a photograph of the couple (`_kit/Photo.tsx`) in `seeufer` and
  `rosenbogen`, and inside the letter of `altrosa`.
