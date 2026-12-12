// Custom detail injections on top of the cartoonCharacter() bases.
// All coordinates are the characters' local space (head centre ~ (12,-465),
// eye anchor (27,-460), mouth (23,-430), torso -398..-240, feet y=0).
import { readFileSync, writeFileSync } from "node:fs";

const INK = "#2b2238";
const GOLD = "#c9a227";
const GOLD_DARK = "#8a6d1a";
const WHITE = "#f5f2ea";
const BLACK = "#14141c";

// ---- ANÚBIS ----
// Tall pointed jackal ears above the head, with dark inner ear + gold rim.
const EARS = `
<path d="M-42 -505 L-52 -585 L-18 -540 Z" fill="${BLACK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-44 -518 L-48 -566 L-28 -538 Z" fill="#3a3a48" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
<path d="M42 -505 L52 -585 L18 -540 Z" fill="${BLACK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M44 -518 L48 -566 L28 -538 Z" fill="#3a3a48" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
<path d="M-52 -585 L-46 -588 M52 -585 L46 -588" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`;
// Long jackal snout/muzzle over the lower face, black nose at the tip.
const SNOUT = `
<path d="M-14 -438 C-6 -452 30 -452 44 -440 C56 -430 58 -414 48 -404 C36 -392 8 -390 -6 -398 C-20 -406 -22 -426 -14 -438 Z"
  fill="${BLACK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="50" cy="-424" rx="9" ry="7" fill="#000000" stroke="${INK}" stroke-width="2"/>
<path d="M48 -416 L44 -400 M52 -416 L54 -400" stroke="#000000" stroke-width="2.5" stroke-linecap="round"/>
<path d="M-8 -404 C0 -398 12 -396 24 -398" stroke="#3a3a48" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
// Nemes headdress: gold + lapis-blue striped band across the forehead.
const NEMES = `
<path d="M-52 -508 Q0 -530 54 -508 L54 -492 Q0 -512 -52 -492 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<g stroke="#1d2f5e" stroke-width="5"><path d="M-30 -514 L-30 -498 M-10 -519 L-10 -503 M10 -519 L10 -503 M30 -514 L30 -498"/></g>
<path d="M-52 -508 L-58 -470 L-44 -472 L-46 -500 Z" fill="${GOLD}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M52 -508 L58 -470 L44 -472 L46 -500 Z" fill="${GOLD}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
// Wide gold usekh collar + ankh pendant on the chest.
const COLLAR = `
<path d="M-40 -398 Q0 -372 42 -398 L42 -376 Q0 -348 -40 -376 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<g fill="#1d2f5e"><circle cx="-24" cy="-384" r="5"/><circle cx="0" cy="-378" r="5"/><circle cx="24" cy="-384" r="5"/></g>
<g fill="#a81e2c"><circle cx="-12" cy="-380" r="4"/><circle cx="12" cy="-380" r="4"/></g>
<g stroke="${GOLD}" stroke-width="6" fill="none" stroke-linecap="round">
  <ellipse cx="0" cy="-330" rx="10" ry="13"/>
  <path d="M0 -317 L0 -280 M-12 -305 L12 -305"/>
</g>
<ellipse cx="0" cy="-330" rx="10" ry="13" fill="none" stroke="${GOLD_DARK}" stroke-width="2"/>
<path d="M0 -317 L0 -280 M-12 -305 L12 -305" stroke="${GOLD_DARK}" stroke-width="2" fill="none"/>`;
// Gold eyes (iris + shine) injected into every eye variant.
const GOLD_EYE = `
<circle cx="12" cy="-460" r="8" fill="#ffd23f" opacity="0.95"/>
<circle cx="14" cy="-462" r="3" fill="#ffffff"/>
<circle cx="36" cy="-460" r="8" fill="#ffd23f" opacity="0.95"/>
<circle cx="38" cy="-462" r="3" fill="#ffffff"/>`;

const anubis = JSON.parse(readFileSync("anubis.toon.json", "utf8"));
for (const k of ["eye_open", "eye_wide", "eye_half", "eye_teary", "eye_shine", "eye_sparkle", "eye_closed", "eye_dead"]) {
  if (anubis.art[k]) anubis.art[k] += GOLD_EYE;
}
anubis.art.over = (anubis.art.over || "") + EARS + SNOUT + COLLAR;
anubis.art.hairFront = (anubis.art.hairFront || "") + NEMES;
writeFileSync("anubis.toon.json", JSON.stringify(anubis, null, 2));

// ---- MEDUSA ----
// Living snakes for hair: wavy green snakes with heads, eyes and tongues,
// drawn over the hair front (and a few in the hair back).
function snake(x, y, len, flip, hue) {
  const f = flip ? -1 : 1;
  return `<g transform="translate(${x} ${y}) scale(${f} 1)">
<path d="M0 0 C18 -14 6 -30 22 -44 C34 -54 28 -70 40 -78" stroke="${hue}" stroke-width="11" fill="none" stroke-linecap="round"/>
<path d="M0 0 C18 -14 6 -30 22 -44 C34 -54 28 -70 40 -78" stroke="#1d4d1a" stroke-width="3" fill="none" opacity="0.5"/>
<ellipse cx="42" cy="-84" rx="12" ry="9" fill="${hue}" stroke="${INK}" stroke-width="2.5" transform="rotate(35 42 -84)"/>
<circle cx="46" cy="-88" r="3" fill="#ff2e2e"/>
<circle cx="47" cy="-89" r="1.2" fill="#ffffff"/>
<path d="M52 -80 L62 -76 M52 -80 L62 -84" stroke="#ff2e2e" stroke-width="2.5" stroke-linecap="round"/>
</g>`;
}
const SNAKES =
  snake(-46, -520, 0, false, "#3f9a3a") +
  snake(-20, -540, 0, false, "#2f7a2a") +
  snake(8, -542, 0, true, "#3f9a3a") +
  snake(34, -528, 0, true, "#57b34e") +
  snake(-58, -490, 0, false, "#57b34e") +
  snake(52, -492, 0, true, "#2f7a2a");
const SNAKES_BACK =
  snake(-60, -470, 0, false, "#2f7a2a") +
  snake(58, -472, 0, true, "#3f9a3a");
// Glowing green petrifying eyes + venom fangs.
const GREEN_EYE = `
<circle cx="12" cy="-460" r="9" fill="#39ff6a" opacity="0.95"/>
<circle cx="12" cy="-460" r="4" fill="#0a5c1e"/>
<circle cx="14" cy="-462" r="2.5" fill="#ffffff"/>
<circle cx="36" cy="-460" r="9" fill="#39ff6a" opacity="0.95"/>
<circle cx="36" cy="-460" r="4" fill="#0a5c1e"/>
<circle cx="38" cy="-462" r="2.5" fill="#ffffff"/>`;
const FANGS = `
<path d="M6 -428 L10 -416 L14 -428 Z" fill="${WHITE}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M30 -428 L34 -416 L38 -428 Z" fill="${WHITE}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
// Green scale arcs on the dress/shoulders.
const SCALES = `
<g fill="none" stroke="#2f7a2a" stroke-width="2.5" opacity="0.8">
<path d="M-30 -380 A12 12 0 0 1 -6 -380 M-6 -380 A12 12 0 0 1 18 -380 M18 -380 A12 12 0 0 1 42 -380"/>
<path d="M-18 -356 A12 12 0 0 1 6 -356 M6 -356 A12 12 0 0 1 30 -356"/>
</g>`;

const medusa = JSON.parse(readFileSync("medusa.toon.json", "utf8"));
for (const k of ["eye_open", "eye_wide", "eye_half", "eye_teary", "eye_shine", "eye_sparkle", "eye_closed", "eye_dead"]) {
  if (medusa.art[k]) medusa.art[k] += GREEN_EYE;
}
medusa.art.hairFront = (medusa.art.hairFront || "") + SNAKES;
medusa.art.hairBack = (medusa.art.hairBack || "") + SNAKES_BACK;
medusa.art.over = (medusa.art.over || "") + FANGS + SCALES;
writeFileSync("medusa.toon.json", JSON.stringify(medusa, null, 2));
console.log("customized anubis + medusa");
