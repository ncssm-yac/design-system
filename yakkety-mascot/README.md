# Yakkety mascot

<img src="png/yakkety-idle.png" width="180" alt="Yakkety the yak">

Yakkety is the AI Secretary of the NCSSM Young Alumni Council (YAC), and its mascot is a fun, friendly yak. The name comes from "yakkety yak" (chatter), and the yak gives us a character almost nobody in AI has.

Status: **v1, locked** (October 2026; `listening` added as the sixth expression in December 2026). Signature colour: **Toffee**.

## Quick start

| I need… | Use |
| --- | --- |
| Google Chat app or webhook avatar | `avatar/yakkety-avatar-512.png`, see [`docs/google-chat.md`](docs/google-chat.md) |
| Any other round profile picture | `avatar/yakkety-avatar-512.png` (or `avatar/yakkety-avatar-circle.svg` where nothing crops it) |
| App icon | `icon/png/yakkety-icon-512.png` (or `icon/yakkety-icon.svg`) |
| Logo for a header, signature or slide | `wordmark/yakkety-lockup-horizontal-light.svg` (or `-dark` on dark backgrounds) |
| Logo for a title slide, poster or square space | `wordmark/yakkety-lockup-stacked-light.svg` (or `-dark`) |
| The name on its own | `wordmark/yakkety-wordmark-toffee.svg` (`-chocolate` for small sizes, `-white` on dark) |
| iOS / Android icon (platform applies its own mask) | `icon/png/yakkety-icon-square-1024.png` |
| Custom emoji in Google Chat | `emoji/png/yakkety.png` (one per expression), see [Emoji](#emoji) |
| Website favicon | `icon/favicon.ico` plus `icon/png/yakkety-icon-180.png` as the Apple touch icon |
| Mascot in a slide, doc or UI | `svg/yakkety-<state>.svg` (transparent background) or `png/yakkety-<state>.png` |
| Colours | `tokens.json` |

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/yakkety-icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/yakkety-icon-180.png">
```

## The character

> A round, shaggy yak whose fringe flops over big, confident eyes, with two-tone horns that curl up like quotation marks for all that chatter, freckled cheeks and a wide, friendly smile.

The art follows the design language behind Duolingo's Duo, without copying Duo:

- Flat colour. No outlines, gradients or shadows.
- Built only from circles, ellipses and simple curves.
- The eyes take up about half the face and carry the emotion.
- One signature colour (Toffee) plus a few tints.
- A full set of expressions, and the mascot is the brand.

What keeps it ours, not Duo's:

- Toffee instead of green.
- A fringe over the eyes instead of Duo's eye shapes.
- Horns, ears and a shaggy fur hem give a different silhouette.
- Toffee freckles instead of blush.
- Fun and friendly, but not a baby face.

## Colour

| Token | Hex | Used for |
| --- | --- | --- |
| Toffee | `#E8873A` | Body. Yakkety's brand accent. |
| Toffee dark | `#B8611E` | Fringe, ears, fur hem, freckles |
| Apricot | `#FBD3A6` | Muzzle, belly, inner ears |
| Bone | `#A8876A` | Horn tips |
| Chocolate | `#4E2A12` | Horn bases, hooves, nostrils, mouth |
| Cream tile | `#FFE9D2` | Icon and avatar background |
| Ink | `#1E1B2E` | Pupils, closed eyes, speech bubble |

`#F27B8E` (tongue) and `#8FD3F5` (sweat drop) appear only in the Done and Oops expressions, and `#D57E00` (sound waves) only in Listening.

## Expressions

| | State | When to use it |
| --- | --- | --- |
| <img src="png/yakkety-idle.png" width="72"> | `idle` | Default face in chat and on the home screen |
| <img src="png/yakkety-thinking.png" width="72"> | `thinking` | Working on a task. Eyes drift up, with thought dots. |
| <img src="png/yakkety-done.png" width="72"> | `done` | Task finished. The one big-joy face; save it for real wins. |
| <img src="png/yakkety-needs-you.png" width="72"> | `needs-you` | Waiting on a decision or an approval |
| <img src="png/yakkety-oops.png" width="72"> | `oops` | Something failed. Honest, not dramatic. |
| <img src="png/yakkety-listening.png" width="72"> | `listening` | Taking in feedback or asking for it. Hoof cupped to one ear, eyes toward the sound. |

Every state changes only the eyes, the mouth and one small extra (thought dots, a "!" bubble or a sweat drop). `listening` also perks up one ear and raises one hoof to it, the only state that moves a limb. The body, horns, fringe and freckles never change, which keeps Yakkety recognisable.

## App icon

<img src="icon/png/yakkety-icon-128.png" width="96"> <img src="icon/png/yakkety-icon-64.png" width="64"> <img src="icon/png/yakkety-icon-32.png" width="32"> <img src="icon/png/yakkety-icon-16.png" width="16">

- The icon is the **whole mascot**, horns to hooves, centred on the cream tile with space on every side. It is never cropped and never a separate head drawing, so it always matches the character.
- `yakkety-icon.svg` has its own rounded corners (23% radius). `yakkety-icon-square.svg` is full-bleed for platforms that mask icons themselves.
- At 16px the face details merge, but the horns, fringe and eyes still read as Yakkety.

## Avatar

<img src="avatar/yakkety-avatar-256.png" width="96" alt="Yakkety avatar">

For places that show Yakkety as a round profile picture: Google Chat, the Yaktion Items board, and any future integrations.

- The avatar is the same full-body yak on the cream background, with extra margin so a circular crop never clips the horns or hooves. It reads as Yakkety down to 24px.
- `yakkety-avatar-{256,512,1024}.png` and `yakkety-avatar.svg` are square; the platform applies the circle. Google Chat needs at least 256×256.
- `yakkety-avatar-circle.svg` draws its own circle, for places that show the image as is.
- **Where it's used:** Yaktion Items embeds it in the board (`src/Board.html`, next to Yakkety's comments). Google Chat setup is in [`docs/google-chat.md`](docs/google-chat.md).

## Speech bubble

For a slide where Yakkety has one thing to say: a cheer, a nudge or the main point.

```html
<div style="display:flex; flex-direction:row; align-items:center">
  <img src="yakkety-done.svg" alt="Yakkety the yak, laughing happily" style="width:127px; height:128px; object-fit:contain">
  <svg viewBox="0 0 26 36" width="26" height="36" style="width:26px; height:36px"><path d="M26 0L0 18L26 36z" fill="#FFE9D2"/></svg>
  <div style="background:#FFE9D2; border-radius:20px; padding:18px 28px">
    <p style="font-size:30px; font-weight:700; line-height:1.25; color:#1C2633">Yak-tastic work, chairs!</p>
  </div>
</div>
```

- One bubble per slide, one line, up to about eight words. Not on every slide.
- Match the expression to the line: `done` for a cheer, `needs-you` for a question, `listening` when asking for feedback.
- The bubble and its tail are the cream tile `#FFE9D2` with no outline, and the text is Montserrat bold in Midnight. If Yakkety is on the right, flip the tail: `M0 0L26 18L0 36z`.
- Put it on Paper or White, clear of any title or bar.
- Yakkety speaks as itself. Never put words from a real person in the bubble.

## Emoji

<img src="emoji/png/yakkety.png" width="32"> <img src="emoji/png/yakkety-thinking.png" width="32"> <img src="emoji/png/yakkety-done.png" width="32"> <img src="emoji/png/yakkety-needs-you.png" width="32"> <img src="emoji/png/yakkety-oops.png" width="32"> <img src="emoji/png/yakkety-listening.png" width="32">

Custom emoji for Google Chat, one per expression. Each is the full-body mascot with that expression's extra, in a square with a thin margin and a transparent background. They're 128×128 PNGs in `emoji/png/`, with their SVGs in `emoji/`.

| File | Emoji name |
| --- | --- |
| `yakkety.png` | `:yakkety:` |
| `yakkety-thinking.png` | `:yakkety-thinking:` |
| `yakkety-done.png` | `:yakkety-done:` |
| `yakkety-needs-you.png` | `:yakkety-needs-you:` |
| `yakkety-oops.png` | `:yakkety-oops:` |
| `yakkety-listening.png` | `:yakkety-listening:` |

**Adding them to Google Chat:** in any chat, click the emoji button, then **Create** next to **Search emojis**. Click **Upload image**, pick the PNG, use the name from the table and click **Save**. Custom emoji are shared across the Google Workspace organization. If **Create** is missing, a Workspace admin needs to turn on **Allow users to create custom emojis** (Admin console > Apps > Google Workspace > Google Chat > Emoji options).

On dark themes the chocolate horns are faint, but the body and eyes still read as Yakkety down to 20px.

## Celebration GIFs

<img src="gifs/yakkety-yay-you.gif" width="120"> <img src="gifs/yakkety-thanks-a-yak.gif" width="120"> <img src="gifs/yakkety-team-yac.gif" width="120">

Animated GIFs for shoutouts, kudos boards and Google Chat celebrations. Each is 360×360, loops forever and puts the mascot on paper, white or the cream tile. Yakkety only hops, sways and scales up; it is never rotated, recoloured or given props.

| File | Says | Good for |
| --- | --- | --- |
| `yakkety-yay-you.gif` | YAY YOU! | Congrats, big wins |
| `yakkety-thanks-a-yak.gif` | THANKS A YAK! | Thank-yous |
| `yakkety-yaktastic.gif` | YAK-TASTIC! | Amazing work |
| `yakkety-you-rock.gif` | YOU ROCK! | General kudos |
| `yakkety-hey-superstar.gif` | HEY, SUPERSTAR | Someone who shone |
| `yakkety-yay.gif` | YAKKETY YAY! | Celebrations, parties |
| `yakkety-so-proud.gif` | SO PROUD OF YOU | Milestones, growth |
| `yakkety-yak-you-very-much.gif` | YAK YOU VERY MUCH | Thanks for help or support |
| `yakkety-team-yac.gif` | TEAM YAC! | Teamwork, the whole council |
| `yakkety-best-yak-ever.gif` | BEST. YAK. EVER. | MVPs, the Catalyst Award |

They're built from `png/yakkety-idle.png` and `png/yakkety-done.png` by `scripts/build-gifs.py`. The lettering is Montserrat ExtraBold, so pass a copy of that font:

```bash
cd yakkety-mascot
pip install pillow
python3 scripts/build-gifs.py path/to/Montserrat-ExtraBold.ttf
```

## Wordmark

<img src="wordmark/png/yakkety-lockup-horizontal-light.png" width="360" alt="Yakkety mascot next to the lowercase yakkety wordmark">

The wordmark is **"yakkety" in lowercase**, set in [Fredoka](https://github.com/google/fonts/tree/main/ofl/fredoka) Bold and converted to outlines. Its rounded letters match the mascot's soft, chunky shapes, and the mascot carries the yak idea, so the word stays simple. In running text, the name is still written **Yakkety**, with a capital Y and two k's.

| File | Use it on |
| --- | --- |
| `yakkety-wordmark-toffee` | White or light neutrals. The default. |
| `yakkety-wordmark-chocolate` | The cream tile, and anywhere the name is under about 24px tall, where toffee gets too light to read |
| `yakkety-wordmark-white` | Dark backgrounds, photos with a dark area, or a Toffee background |
| `yakkety-lockup-horizontal-light` / `-dark` | Headers, email signatures, slide footers |
| `yakkety-lockup-stacked-light` / `-dark` | Title slides, posters, square spaces |

Every file is in `wordmark/` as SVG, with 1600px-wide PNGs in `wordmark/png/`.

- **Dark lockups** put the mascot on its cream circle and use the white wordmark. On a dark background the mascot's chocolate horns and hooves disappear, so never put the bare mascot there.
- **Lockup proportions are fixed.** Don't move, resize or swap the mascot and the wordmark separately. Use the files as they are.
- **Clear space:** leave at least the height of the "a" on every side of the wordmark or lockup.
- **Minimum size:** wordmark 16px tall; horizontal lockup 32px tall; stacked lockup 64px tall. Below that, use the app icon instead.
- **Don't** recolour the wordmark beyond these three colours, set it in a different font, capitalise it, add effects, or retype it in Fredoka. Always use the files, which keep the exact letter spacing.

## Usage rules

**Do**
- Put the mascot on white, the cream tile, or light neutrals.
- Keep at least a quarter of the mascot's width as clear space around it.
- Use the expression that matches what Yakkety is actually doing.
- Keep the personality in the art and the copy. Yakkety appears when it has something to say, never as an unprompted pop-up (the Clippy lesson).

**Don't**
- Recolour it. Indigo, Berry and Highland Charcoal were explored and retired.
- Add outlines, gradients, drop shadows or 3D effects.
- Stretch, squash, rotate or crop it (the icon included).
- Add props. A pencil was tried and dropped because it looked odd.
- Put it on busy photos or on Toffee-orange backgrounds, where the body disappears.
- Put it in suggestive, mean or off-brand situations, or make it look babyish.

## Editing the art

All art comes from one file, [`src/yakkety.mjs`](src/yakkety.mjs). Change it there, then rebuild:

```bash
cd yakkety-mascot
node scripts/build.mjs           # SVGs only, no dependencies
npm install && npm run build     # SVGs, PNGs and favicon.ico (uses Playwright)
```

The wordmark's letter shapes are saved in `src/wordmark-data.mjs`, so builds don't need the font. To change the lettering, see `scripts/outline-wordmark.py`.

## How we got here

| Decision | Why |
| --- | --- |
| A yak | Puns on "Yakkety". Ownable, since no AI product uses one. |
| Duo-style flat character | The team loved Duo; it is the best-studied tech mascot. We borrow the rules, not the owl. |
| Toffee | Warm, true to a real yak's coat, and far from both Duo's green and the generic purple-blue "AI gradient" |
| Pencil prop removed | It looked odd wedged into a horn, and Duo works without props |
| Two-tone horns, dark base with bone tips | Cream horns vanished against the cream tile. Real yak horns are dark with paler tips. |
| Full-body icon with margin | A head-only crop looked rounder than the mascot, and a chest crop sat flush with the bottom edge |
| Toffee freckles | Translucent pink blush looked muddy, and solid rose read as too feminine. Freckles read as a friendly outdoor animal. |
| A sixth expression, listening | None of the first five fit a slide about what people told us. A hoof cupped to the ear reads at a glance and isn't a prop. |
| Lowercase "yakkety" wordmark in Fredoka Bold | Chosen over a capital Y drawn as horns: next to the mascot the plain lowercase is cleaner, and it holds up at small sizes and on dark backgrounds. Nunito and Baloo 2 were also tried; Fredoka matched the mascot best. |

Background research is in [`docs/research.md`](docs/research.md). The wordmark options we compared are in [`docs/wordmark-options.html`](docs/wordmark-options.html). [`docs/concept-sheet.html`](docs/concept-sheet.html) is the interactive concept sheet used during the design rounds; the colourway switcher on it shows retired options.
