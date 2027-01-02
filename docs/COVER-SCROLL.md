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
| Scroll position to two numbers | `src/app/einladung/_shared/coverProgress.ts` (tested) |
| Writes those numbers on the page | `src/app/einladung/_shared/useCoverScroll.ts` |
| Rose arch and nikah movement | "cover" block in `rosenbogen/rosenbogen.module.css` |
| Lakeside movement | "cover" block in `seeufer/seeufer.module.css` |

The cover sits in a taller wrapper (the *track*) and is pinned to the screen.
The extra height is the scroll distance for the effect. `--p` goes from 0 to 1
while the cover is pinned, `--q` from 0 to 1 while it leaves.

| Layer | Rose arch and nikah | Lakeside |
|---|---|---|
| Front | Arch splits and parts left and right, 46% each way | Invitation line sinks out |
| Middle | Couple grows 42% | Names shrink 16% and rise |
| Back | Castle or mosque grows 16% | Photo pushes in 20% |
| While leaving | Background lags by 14% | Photo lags by 16% |
| Pinned for | 80% of a screen | 70% of a screen |

On the lakeside page the opening glide now plays this once by itself, in 4.2s
instead of 2.2s. Any touch stops it.

### Changing it

- **Longer or shorter:** `.track` height. `180cqh` means 80% of a screen pinned.
- **Stronger or calmer:** the number next to `var(--p)` on that layer.
- **Use `translate`, `scale` and `rotate`,** not `transform`. The opening
  animations already use `transform` and would win.
- **Never put `overflow: hidden` on the track.** It stops the pinning.
- Guests who ask their phone for less motion get the still cover.

### For a new invitation

Split the art into a front, middle and back layer. The depth comes from layers
moving by different amounts. The lakeside photo is a single picture, so it can
only zoom. Cutting the couple out from the lake would give it the same depth as
the rose arch.
