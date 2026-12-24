# Slides

How YAC decks look, taken from the decks we've built with Claude Design: *YAC Biweekly — Sept 23*, *YAC Biweekly — Oct 7* and the *Yakety AI Coding Workshop*. It covers the 1920 × 1080 layout, the patterns every deck repeats, and copy-paste templates in Claude Design's slide format.

Status: **v1** (October 2026). Layout values: [`tokens.json`](tokens.json). Templates: [`templates/`](templates/). Open [`preview.html`](preview.html) in a browser to see them all.

## Quick start

| I need… | Use |
| --- | --- |
| A new biweekly deck | Use the `yac-biweekly` skill in [`ncssm-yac/skills`](https://github.com/ncssm-yac/skills); it builds from these templates |
| One slide of a known kind | Copy the matching file from `templates/` into `project/slides/<id>.html` and change the id |
| Exact colours or sizes | [`../color/`](../color/), [`../typography/`](../typography/), [`tokens.json`](tokens.json) |

## Templates

| File | Pattern | Background |
| --- | --- | --- |
| `cover.html` | Eyebrow, big date, time, then a ruled block for the opener | Blue |
| `agenda.html` | Numbered columns with 6px top rules; the current section in Orange | Paper |
| `divider.html` | Eyebrow and a 144px section name, vertically centred, with the presenter's name underneath when a member presents | Blue |
| `divider-photo.html` | The same over a full-bleed photo, text at the bottom | Blue + photo |
| `announcements.html` | Three items, each a label and a line beside an Orange left rule | Paper |
| `statement.html` | Eyebrow, a headline sentence, numbered cards, one Blue key-date card | Paper |
| `two-column.html` | Two ruled columns (dates in Orange) and a Blue "Discuss" panel | Paper |
| `stat-chart.html` | One huge number beside a simple bar chart | Paper |
| `photo-grid.html` | Six photo tiles and a dot-and-date caption | Midnight |
| `catalyst-tease.html` | "The Catalyst": a glowing Orange dot, no name yet | Midnight |
| `catalyst-reveal.html` | The dot grows into the member's photo; name and tagline build in | Midnight |
| `closing.html` | "Before we go": up to five Orange-ruled cards (one is a "Happy birthday" list: picture or initials, name, date), one Blue card for the next meeting | Paper |
| `event.html` | One event: name, when and where, QR code for the RSVP | Paper |
| `social-update.html` | Social media update: headline, a frame for the latest post, a Blue "The ask" panel | Paper |
| `breakout.html` | Breakout rooms: room cards, Plan and Nominate, a minutes panel | Paper |
| `teammate-tribute.html` | Teammate Tribute: the teammate's name, a line about them, quote cards | Paper |
| `discussion.html` | Two or three open questions in big cream boxes, with an optional strip of ideas on top and Yakkety asking | Paper |
| `icon-cards.html` | Four ideas, each with a topic icon, a heading and one sentence | Paper |
| `timeline.html` | Rows of bars over seven periods, with phases, a Today line and a key | Paper |
| `divider-yakkety.html` | A divider with Yakkety on a cream circle, for a deck without presenters or photos | Blue |
| `feedback.html` | "What we heard": four points in white cards, with Yakkety listening | Paper |
| `proposed-change.html` | One change: what happens in large bullets, benefits, then each risk with an arrow to its mitigation | Paper |
| `event-cards.html` | Two events side by side: icon, month, one line, what happens with leadership, what else happens | Paper |
| `paths.html` | Example paths through YAC roles, one column each, by semester | Paper |
| `progression.html` | Who holds a role and what comes next, with breaks as narrow columns | Paper |
| `cover-celebration.html` | The cover with confetti and a laughing Yakkety, for retreats and socials | Blue |

The last six before `cover-celebration.html` came from the January 2027 leadership plan deck.

Text in `[brackets]` is a placeholder. The `<aside>` in each is the speaker notes.

## Layout

- **Canvas** 1920 × 1080, **padding** 128px on every side (1664 × 824 inside). With a footer, the bottom padding is 160px.
- **Title** top-left at the top margin, every time, so it never jumps between slides. Titles are never centred, except on the Catalyst tease.
- **Footer (presenter tag)**: a small round profile picture, 56px, then the presenter's first name (`Lily`, `Iesha & Nandhini`) in a 24px Slate line, pinned `right:128px; bottom:48px`, right-aligned. Use the member's headshot from the [YAC headshots folder](../member-images/) (`<img>` with `object-fit:cover; border-radius:50%`) when there is one; otherwise a Blue circle with their initials in Paper (Night with Haze on Midnight slides). Two presenters get two pictures side by side. No slide numbers, so slides can be added or moved at the last minute. Covers, dividers and the Catalyst tease have no footer; a divider names a member presenter on a line under its title instead.
- **Spacing**: 20px inside blocks, 32px between cards, 64px between columns, 48–96px from title to content. Use `justify-content: space-between` to fill the height rather than leaving the bottom third empty.
- **Corners**: 16px on cards and panels; ruled cards are square on top and round below (`0 0 16px 16px`); 12px on photo tiles.

## The recurring pieces

| Piece | Recipe |
| --- | --- |
| Eyebrow | 20px Orange dot (24px on Blue), 20px gap, 26px bold uppercase label with 4px tracking, Blue on Paper or Paper on Blue |
| Accent rule | `border-top: 6px solid` on a card or column, or `border-left: 6px solid` with 36px left padding on a one-line item. Orange for the featured one, Blue for the rest |
| Ruled card | White, 6px top rule, `0 0 16px 16px` corners, 36px padding, label then body |
| Outlined card | White, `2px solid #E2E6EC`, 16px corners, 36px padding, a big Blue number then body |
| Callout panel | Blue, 16px corners, `36px 40px` padding, a Paper label at 80% opacity, then 40px semibold Paper text. For "Discuss", "Last call", "Next biweekly" |
| Column header | 26px bold uppercase Blue label with `border-bottom: 2px solid #C9D3E0` and 20px bottom padding |
| Placeholder | `3px dashed #C9D3E0`, Fog fill, bracketed copy in Slate: `[Rooftop photo — Akhil to source]` |
| Question box | Cream `#FFE9D2`, 16px corners, 36px padding, a 72px Orange deep number, then a 42px semibold Midnight question. Only for questions to the room |
| Topic icon | From [`../icons/`](../icons/): 120px in a big card, 68px in a small one, always beside a heading |
| Speech bubble | Yakkety, a cream tail and a cream bubble with one short line; see [Speech bubble](../yakkety-mascot/README.md#speech-bubble) |
| Group tab | A Blue tab hanging from the top edge at the left margin: 26px bold White, `16px 28px` padding, `0 0 14px 14px` corners. Names the group of slides ("Proposed Changes", "Appendix"). Use it in place of an eyebrow, with the title at 88px from the top |
| Risk and mitigation | A light red box, a 64px Blue arrow, then a light green box, both the same size, 29px medium Midnight text. One row per risk |
| Tinted panel | Benefits or "what happens" in light blue, a start or a fix in light green, a risk in light red. 16px corners, Midnight text. Values in [`../color/`](../color/#tints) |
| Large bullets | 44px medium, 32px apart, in an 820px column, four at most. Regular sentences that end with a period |
| QR code | 200–232px square, `object-fit: contain`, on a white card with a small uppercase caption ("RSVP", "Scan to open"). The full URL goes in the notes |

## A deck's rhythm

1. **Cover** (Blue), which doubles as the opener while people join.
2. **Agenda** (Paper): sections numbered 01–05, no times on the slide; the run of show lives in the notes.
3. **Content** (Paper), with a **divider** (Blue) before each section.
4. **The Catalyst** (Midnight): a tease, then a reveal with a magic transition.
5. **Before we go** (Paper), the last slide; nothing after it.

Every slide uses `data-transition="fade"`, except the Catalyst tease, which uses `magic` so the dot carries over to the reveal.

## Writing slides

- One idea per slide. A sentence headline beats a bulleted list; turn lists into cards, columns or a number. When a proposal does need bullets, use `proposed-change.html`: few words, large type.
- Sentence-case titles. Uppercase only through the label style.
- Never invent a number, a quote or a name. Unknowns go in brackets with an owner: `[Lily — one-line update]`.
- Discussion questions are open-ended and under about 15 words. If the room can answer yes or no, rewrite it.
- Speaker notes say who presents, for how long, and where the facts came from. Links go in the notes, not on the slide.
- Don't put member nominee names or private data on slides.
- Yakkety can appear on Paper slides (see [`../yakkety-mascot/`](../yakkety-mascot/)), never straight on Blue, Orange or Midnight. On a Blue cover it sits on a cream circle, as in `cover-celebration.html` and `divider-yakkety.html`.
- NCSSM marks come from [`../ncssm-marks/`](../ncssm-marks/). Don't put an unofficial YAC logo on a slide until it's settled.

## Decisions

From the January 2027 leadership plan deck:

- **State the change; don't compare.** Before-and-after slides and comparison tables were tried and dropped. A title that says the change, with short bullets, was easier to follow.
- **A mitigation gets its own box and an arrow.** Written under the risk, it read as a detail of the risk.
- **Large type, few words.** 30px bullets were too small to read in the room, so they went to 44px and the wording was cut to fit.
- **Tints, not more Orange.** Light blue, green and red carry the meaning. Orange stays for the dot and the Today marker.
- **Feedback comes before the plan.** Show the challenges people raised, never who raised them.

## Editing the templates

The templates are plain files. After changing one, rebuild the preview:

```bash
node scripts/build.mjs     # from the repo root; also rebuilds tokens.css
```

Claude Design's slide format allows only inline styles (no classes, `var()` or `margin`), so the templates use hex values. Keep them in step with [`../color/tokens.json`](../color/tokens.json).
