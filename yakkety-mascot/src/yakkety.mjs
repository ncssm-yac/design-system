// Yakkety mascot: the single source of truth for every Yakkety drawing.
// All art is flat SVG built from circles, ellipses and simple curves on a 200 x 210 grid.
// Run scripts/build.mjs to regenerate the files in svg/ and icon/.

import { WORDMARK } from "./wordmark-data.mjs";

export const TOFFEE = {
  body: "#E8873A", // signature Toffee
  dark: "#B8611E", // fringe, ears, fur hem, freckles
  light: "#FBD3A6", // muzzle, belly, inner ear
  horn: "#A8876A", // bone horn tip
  hoof: "#4E2A12", // horn base, hooves, nostrils, mouth
  tile: "#FFE9D2", // icon background
};
export const INK = "#1E1B2E"; // pupils and closed eyes
export const TONGUE = "#F27B8E";
export const SWEAT = "#8FD3F5";
export const SOUND = "#D57E00"; // sound waves beside the listening ear

export const STATES = ["idle", "thinking", "done", "needs-you", "oops", "listening"];

function fringe(c) {
  // Arc over the head, then a row of rounded tufts hanging over the eyes
  let d = "M34,98 C34,56 64,32 100,32 C136,32 166,56 166,98";
  const n = 7, w = 132 / n;
  for (let i = 0; i < n; i++) {
    const x0 = 166 - i * w, x1 = x0 - w, mid = (x0 + x1) / 2;
    const base = i === 0 || i === n - 1 ? 92 : 84;
    const drop = i % 2 ? 100 : 96;
    d += ` Q${mid.toFixed(1)},${drop} ${x1.toFixed(1)},${base}`;
  }
  return `<path d="${d} Z" fill="${c.dark}"/>`;
}

function eyes(state) {
  if (state === "done") {
    return `<path d="M58,110 Q74,94 90,110" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
      `<path d="M110,110 Q126,94 142,110" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  const look = { idle: [0, 3], thinking: [-6, -4], "needs-you": [0, 1], oops: [7, 4], listening: [-9, 1] }[state] || [0, 3];
  const r = state === "needs-you" ? 10 : 13;
  const eye = (cx) => `<circle cx="${cx}" cy="106" r="24" fill="#FFFFFF"/>` +
    `<circle cx="${cx + look[0]}" cy="${106 + look[1]}" r="${r}" fill="${INK}"/>` +
    `<circle cx="${cx + look[0] - 4}" cy="${106 + look[1] - 5}" r="4.2" fill="#FFFFFF"/>`;
  return eye(74) + eye(126);
}

function mouth(c, state) {
  const s = `stroke="${c.hoof}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  switch (state) {
    case "done": return `<path d="M86,147 Q100,168 114,147 Z" fill="${c.hoof}"/><ellipse cx="100" cy="157" rx="6" ry="3.6" fill="${TONGUE}"/>`;
    case "thinking": return `<path d="M93,152 Q101,148 109,153" ${s}/>`;
    case "needs-you": return `<ellipse cx="100" cy="152" rx="5" ry="6.5" fill="${c.hoof}"/>`;
    case "oops": return `<path d="M87,153 q6.5,-5 13,0 q6.5,5 13,0" ${s}/>`;
    case "listening": return `<path d="M87,150 Q100,160 113,150" ${s}/>`;
    default: return `<path d="M87,147 Q100,161 113,147" ${s}/>`;
  }
}

function extra(c, state) {
  if (state === "thinking") return `<circle cx="176" cy="40" r="4" fill="${c.dark}"/><circle cx="186" cy="26" r="5.5" fill="${c.dark}"/><circle cx="196" cy="9" r="7" fill="${c.dark}"/>`;
  if (state === "needs-you") return `<g transform="translate(166,6)"><rect width="30" height="30" rx="10" fill="${INK}"/><path d="M8,30 L4,40 L16,30Z" fill="${INK}"/><rect x="13" y="6" width="4.4" height="12" rx="2.2" fill="#FFFFFF"/><circle cx="15.2" cy="23" r="2.4" fill="#FFFFFF"/></g>`;
  if (state === "oops") return `<path d="M44,62 C44,62 34,76 34,82 a10,10 0 0 0 20,0 C54,76 44,62 44,62Z" fill="${SWEAT}"/>`;
  if (state === "listening") {
    // Two sound waves, then an arm cupping a hoof to the ear
    const wave = (d) => `<path d="${d}" stroke="${SOUND}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    return wave("M-8.8,77 A34,34 0 0 1 3,65.6") + wave("M-16.5,70.4 A44,44 0 0 1 -3.3,57.7") +
      `<path d="M52,166 C32,166 16,152 8,126" stroke="${c.dark}" stroke-width="21" fill="none" stroke-linecap="round"/>` +
      `<path transform="translate(4,-6)" d="M-14,117 C-13,106 -4,108 2,112 C9,109 17,110 17,120 C18,134 10,141 1,141 C-9,140 -15,130 -14,117Z" fill="${c.hoof}"/>`;
  }
  return "";
}

// The character itself, without a viewBox wrapper.
function character(c, state, withExtras, id) {
  // Two-tone horn, like a real yak: dark base, bone tip
  const hornPath = "M58,62 C30,60 13,44 18.5,15 C20,6 30.5,5 32.5,13 C35.5,34 48,42 70,42 Z";
  const horn = `<path d="${hornPath}" fill="${c.hoof}"/><path d="${hornPath}" fill="${c.horn}" clip-path="url(#${id}-tip)"/>`;
  const ear = `<ellipse cx="30" cy="102" rx="15" ry="8.5" transform="rotate(-24 30 102)" fill="${c.dark}"/>` +
    `<ellipse cx="31.5" cy="101.5" rx="8" ry="4.2" transform="rotate(-24 31.5 101.5)" fill="${c.light}"/>`;
  // Listening: the ear on the hoof's side is bigger and perked up
  const nearEar = state === "listening"
    ? `<g transform="rotate(16 36 100)"><ellipse cx="18" cy="98" rx="24" ry="15" fill="${c.dark}"/><ellipse cx="20" cy="98" rx="15" ry="8.5" fill="${c.light}"/></g>`
    : ear;
  const mirror = (s) => `<g transform="translate(200,0) scale(-1,1)">${s}</g>`;
  const hem = [50, 66, 82, 100, 118, 134, 150].map((x) => `<circle cx="${x}" cy="187" r="10" fill="${c.dark}"/>`).join("");
  const freckles = [[49, 139, 3.4], [57, 143.5, 3.4], [48, 147.5, 3]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.dark}"/><circle cx="${200 - x}" cy="${y}" r="${r}" fill="${c.dark}"/>`).join("");
  const art = [
    `<defs><clipPath id="${id}-tip"><rect x="0" y="0" width="60" height="31"/></clipPath></defs>`,
    horn, mirror(horn), nearEar, mirror(ear),
    `<path d="M100,34 C142,34 164,60 166,102 C168,142 168,178 152,190 L48,190 C32,178 32,142 34,102 C36,60 58,34 100,34Z" fill="${c.body}"/>`,
    `<ellipse cx="100" cy="166" rx="42" ry="26" fill="${c.light}"/>`,
    `<rect x="64" y="184" width="24" height="20" rx="8" fill="${c.hoof}"/><rect x="112" y="184" width="24" height="20" rx="8" fill="${c.hoof}"/>`,
    hem,
    `<ellipse cx="100" cy="142" rx="33" ry="21" fill="${c.light}"/>`,
    `<ellipse cx="88" cy="136" rx="4.2" ry="3" fill="${c.hoof}"/><ellipse cx="112" cy="136" rx="4.2" ry="3" fill="${c.hoof}"/>`,
    freckles,
    eyes(state), fringe(c), mouth(c, state),
    withExtras ? extra(c, state) : "",
  ].join("\n  ");
  // The raised arm reaches past the left edge, so shift the drawing to keep it in frame
  return state === "listening" && withExtras ? `<g transform="translate(17,0)">${art}</g>` : art;
}

/** Full-body mascot on a transparent background. */
export function mascotSVG(state = "idle", c = TOFFEE) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -2 210 212" width="420" height="424" role="img" aria-label="Yakkety the yak (${state})">
  ${character(c, state, true, "yak")}
</svg>
`;
}

/**
 * App icon: the full-body yak centred on a tile with room on every side.
 * shape "rounded" has its own rounded corners; "square" is full-bleed for
 * platforms that apply their own mask (iOS, Android adaptive icons).
 */
export function iconSVG(shape = "rounded", c = TOFFEE) {
  const radius = shape === "rounded" ? 52 : 0; // 23% of the 228-unit tile
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -10 228 228" width="512" height="512" role="img" aria-label="Yakkety">
  <rect x="-14" y="-10" width="228" height="228" rx="${radius}" fill="${c.tile}"/>
  ${character(c, "idle", false, "icon")}
</svg>
`;
}

/**
 * Avatar for chat apps and profile pictures: the full-body yak on a cream
 * background, sized so a circular crop never clips the horns or hooves.
 * Square PNG/SVG; the platform (Google Chat, etc.) applies the circle.
 * shape "circle" draws its own circle for places that show the image as is.
 */
export function avatarSVG(shape = "square", state = "idle", c = TOFFEE) {
  // Centre (100,106); the farthest point (horn tip) is ~124 units away
  const bg = shape === "circle"
    ? `<circle cx="100" cy="106" r="130" fill="${c.tile}"/>`
    : `<rect x="-30" y="-24" width="260" height="260" fill="${c.tile}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -24 260 260" width="512" height="512" role="img" aria-label="Yakkety">
  ${bg}
  ${character(c, state, false, "avatar")}
</svg>
`;
}

/**
 * Custom chat emoji (Google Chat and similar): the full-body mascot with its
 * expression extras, in a square box with a thin margin and no background, so
 * it fills the small emoji slot.
 */
export function emojiSVG(state = "idle", c = TOFFEE) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -5 216 216" width="128" height="128" role="img" aria-label="Yakkety (${state})">
  ${character(c, state, true, "emoji")}
</svg>
`;
}

// ---------------------------------------------------------------------------
// Wordmark and lockups


export const WORDMARK_COLORS = { toffee: TOFFEE.body, chocolate: TOFFEE.hoof, white: "#FFFFFF" };

const [WX, WY, WW, WH] = WORDMARK.viewBox;
const fmt = (n) => +n.toFixed(2);
const wordmarkPath = (color) => `<path d="${WORDMARK.d}" fill="${color}"/>`;

/** The "yakkety" wordmark on its own, tightly cropped. color: toffee | chocolate | white */
export function wordmarkSVG(color = "toffee") {
  const h = 120, w = fmt((WW / WH) * h);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK.viewBox.join(" ")}" width="${w}" height="${h}" role="img" aria-label="yakkety">
  ${wordmarkPath(WORDMARK_COLORS[color])}
</svg>
`;
}

// The mascot's visible extent (no expression extras), in mascot units
const MASCOT_BOX = [13, 4, 174, 201];
// The avatar circle's extent, for the dark-background lockup
const BADGE_BOX = [-30, -24, 260, 260];

/**
 * Mascot + wordmark.
 * layout: "horizontal" (headers, signatures, slide footers) or "stacked" (title slides, posters, square spaces)
 * background: "light" (mascot as drawn, toffee wordmark) or "dark" (mascot on its cream circle, white wordmark)
 */
export function lockupSVG(layout = "horizontal", background = "light") {
  const dark = background === "dark";
  const [bx, by, bw, bh] = dark ? BADGE_BOX : MASCOT_BOX;
  const art = dark
    ? `<circle cx="100" cy="106" r="130" fill="${TOFFEE.tile}"/>${character(TOFFEE, "idle", false, `lockup-${layout}`)}`
    : character(TOFFEE, "idle", false, `lockup-${layout}`);
  const word = WORDMARK_COLORS[dark ? "white" : "toffee"];
  let width, height, mascotT, wordT;
  if (layout === "stacked") {
    const s = (bw * 1.92) / WW;                 // wordmark ~1.9x as wide as the mascot
    const gap = bh * 0.07;
    width = WW * s; height = bh + gap + WH * s;
    mascotT = `translate(${fmt((width - bw) / 2 - bx)} ${fmt(-by)})`;
    wordT = `translate(${fmt(-WX * s)} ${fmt(bh + gap - WY * s)}) scale(${fmt(s * 1e4) / 1e4})`;
  } else {
    const s = (MASCOT_BOX[3] * 0.68) / WH;      // wordmark ~2/3 the mascot's height
    const gap = MASCOT_BOX[2] * 0.17;
    // Centre the letters' x-height-to-ascender band (not the descenders) on the mascot
    const baseline = bh / 2 + (-WY * s) / 2;
    width = bw + gap + WW * s; height = bh;
    mascotT = `translate(${fmt(-bx)} ${fmt(-by)})`;
    wordT = `translate(${fmt(bw + gap - WX * s)} ${fmt(baseline)}) scale(${fmt(s * 1e4) / 1e4})`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(width)} ${fmt(height)}" width="${fmt(width * 2)}" height="${fmt(height * 2)}" role="img" aria-label="Yakkety">
  <g transform="${mascotT}">${art}</g>
  <g transform="${wordT}">${wordmarkPath(word)}</g>
</svg>
`;
}
