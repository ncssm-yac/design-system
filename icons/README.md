# Topic icons

Eighteen small pictures for ideas that come up in YAC slides: growth, a handoff, a calendar, advice, the YAC’s four big events. Flat shapes on a soft tinted circle, drawn for the December 2026 Leadership Retreat deck.

Status: **v1** (December 2026).

| | Name | Use it for |
| --- | --- | --- |
| <img src="png/pair.png" width="56" alt=""> | `pair` | Two people sharing a job |
| <img src="png/star.png" width="56" alt=""> | `star` | Something to celebrate or keep |
| <img src="png/sprout.png" width="56" alt=""> | `sprout` | Growth, something new |
| <img src="png/levels.png" width="56" alt=""> | `levels` | Several levels working together |
| <img src="png/steps.png" width="56" alt=""> | `steps` | Progress one step at a time |
| <img src="png/door.png" width="56" alt=""> | `door` | An opening, a way in |
| <img src="png/handoff.png" width="56" alt=""> | `handoff` | One person passing a job to another |
| <img src="png/chair.png" width="56" alt=""> | `chair` | A person at a table: a role or a committee |
| <img src="png/stagger.png" width="56" alt=""> | `stagger` | Overlapping or staggered terms |
| <img src="png/calendar.png" width="56" alt=""> | `calendar` | Dates and schedules |
| <img src="png/plus.png" width="56" alt=""> | `plus` | Adding a person |
| <img src="png/advice.png" width="56" alt=""> | `advice` | Advice, mentoring, support |
| <img src="png/away.png" width="56" alt=""> | `away` | Time away, studying abroad |
| <img src="png/select.png" width="56" alt=""> | `select` | Choosing, applying, approving |
| <img src="png/leaf.png" width="56" alt=""> | `leaf` | Fall, and the Fall Retreat |
| <img src="png/pumpkin.png" width="56" alt=""> | `pumpkin` | Yaksgiving, a November dinner |
| <img src="png/snowflake.png" width="56" alt=""> | `snowflake` | Winter, and the Winter Retreat |
| <img src="png/cloche.png" width="56" alt=""> | `cloche` | A dinner or banquet |

## Which file

- `svg/<name>.svg`: slides, docs and web pages.
- `png/<name>.png`: 512px, transparent outside the circle, for tools that can't take SVG (Google Slides, for one).

## Rules

**Do**
- Put an icon beside a heading it explains. 140px in an event card, 120px in a big card, 96px in a feedback card, 68px in a small one.
- Use them on Paper or White.
- Give every card in a set an icon, or none of them.

**Don't**
- Use an icon as decoration, a bullet or a section marker. The Orange dot still does that job.
- Put more than about six on one slide.
- Recolour them or remove the circle.
- Use them in place of an NCSSM mark, a YAC logo or Yakkety.

## Drawing a new one

1. Add an entry to `src/icons.mjs`: a 100 × 100 canvas, art inside the middle 64 or so, a tint for the circle.
2. Use flat fills, rounded corners and no outlines, gradients or shadows. Main shapes are NCSSM Blue `#346094`, Orange `#D57E00` and Gold `#F4C300`, with small details in Midnight `#1C2633` and White. Plants may use green.
3. Tints: blue `#DCEAF6`, orange `#FAE3C2`, gold `#FFF1BF`, green `#DDEBD3`.
4. A person is a circle over a rounded half-circle. Don't draw faces or real people.
5. Rebuild, then add a row to the table above:

```bash
cd icons
node scripts/build.mjs --png     # drop --png for SVGs only, which needs no dependencies
```

## Decisions

- **Drawn, not a stock set.** Stock icons are single-colour lines and looked out of place next to Yakkety's flat, rounded art.
- **Icons sit beside headings only.** YAC decks used almost no icons before this. They were added to make a text-heavy deck friendlier, not to replace the Orange dot.
- **One icon per event.** `leaf`, `pumpkin`, `snowflake` and `cloche` (January 2027) stand for the Fall Retreat, Yaksgiving, Winter Retreat and Spring Banquet. Keep the same icon for the same event across decks.
