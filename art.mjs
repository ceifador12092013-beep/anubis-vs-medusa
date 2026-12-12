// Detailed SVG art for the Anubis vs Medusa arena, props and text overlays.
// Canvas: 1080x1920 (vertical 9:16). Flat 2D style, thick black outlines.
export const INK = "#241f2e";
export const GOLD = "#c9a227";
export const GOLD_DARK = "#8a6d1a";
export const YELLOW = "#ffd23f";
export const ORANGE = "#ff9d00";
export const GREEN = "#39ff6a";
export const STONE = "#9a97a3";

// Hieroglyph band: eye, ankh, bird, wave, sun — repeated along a strip.
function hieroglyphs(x, y, s, color) {
  const g = (dx, inner) => `<g transform="translate(${x + dx} ${y}) scale(${s})" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
  return g(0, `<ellipse cx="0" cy="0" rx="16" ry="9"/><circle cx="0" cy="0" r="4" fill="${color}"/><path d="M-16 6 L16 6"/>`)
    + g(48, `<ellipse cx="0" cy="-8" rx="6" ry="9"/><path d="M0 1 L0 16 M-9 6 L9 6"/>`)
    + g(96, `<path d="M-10 14 L-6 -12 L4 -12 L8 14 M-6 -4 L4 -4"/>`)
    + g(144, `<path d="M-14 -6 Q-7 -12 0 -6 Q7 0 14 -6 M-14 6 Q-7 0 0 6 Q7 12 14 6"/>`)
    + g(192, `<circle cx="0" cy="0" r="11"/><g><path d="M0 -18 L0 -12 M0 12 L0 18 M-18 0 L-12 0 M12 0 L18 0"/></g>`);
}

export function arenaSVG(cracked = false) {
  const crack = cracked ? `
  <polyline points="540,1240 505,1380 555,1520 510,1680 545,1800 520,1920" fill="none" stroke="#221f28" stroke-width="14" stroke-linejoin="round"/>
  <polyline points="540,1240 505,1380 555,1520 510,1680 545,1800 520,1920" fill="none" stroke="#7d6a4a" stroke-width="3" stroke-linejoin="round" opacity="0.7"/>
  <polyline points="505,1380 430,1420 380,1500" fill="none" stroke="#221f28" stroke-width="8"/>
  <polyline points="555,1520 640,1560 700,1640" fill="none" stroke="#221f28" stroke-width="8"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#241608"/><stop offset="0.5" stop-color="#4a2c14"/>
    <stop offset="1" stop-color="#2c1a0a"/>
  </linearGradient>
  <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8a7a5a"/><stop offset="1" stop-color="#5c4f38"/>
  </linearGradient>
  <radialGradient id="vig" cx="0.5" cy="0.45" r="0.85">
    <stop offset="0.55" stop-color="#0a0614" stop-opacity="0"/>
    <stop offset="1" stop-color="#0a0614" stop-opacity="0.55"/>
  </radialGradient>
  <radialGradient id="torchGlow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#ff9d00" stop-opacity="0.5"/>
    <stop offset="1" stop-color="#ff9d00" stop-opacity="0"/>
  </radialGradient>
</defs>
<rect width="1080" height="1260" fill="url(#wall)"/>
<circle cx="540" cy="330" r="180" fill="#ff9d00" opacity="0.10"/>
<circle cx="540" cy="330" r="120" fill="#ffd23f" opacity="0.12"/>
<polygon points="380,430 700,430 660,210 420,210" fill="#160b02" stroke="${INK}" stroke-width="6"/>
<polygon points="430,430 650,430 620,250 460,250" fill="#3a2410"/>
<polygon points="500,430 580,430 560,300 520,300" fill="#ffd23f" opacity="0.85"/>
<polygon points="540,300 580,430 500,430" fill="#c9a227"/>
<rect x="0" y="470" width="1080" height="70" fill="#1d2f5e" opacity="0.55"/>
${hieroglyphs(40, 505, 1, "#c9a227")}${hieroglyphs(300, 505, 1, "#c9a227")}${hieroglyphs(560, 505, 1, "#c9a227")}${hieroglyphs(820, 505, 1, "#c9a227")}
<rect x="0" y="540" width="1080" height="10" fill="${GOLD}" opacity="0.7"/>
<g>
  <rect x="70" y="560" width="110" height="690" fill="#6b532a" stroke="${INK}" stroke-width="4"/>
  <rect x="50" y="540" width="150" height="36" fill="#8a6d3a" stroke="${INK}" stroke-width="4"/>
  <rect x="50" y="1220" width="150" height="30" fill="#8a6d3a" stroke="${INK}" stroke-width="4"/>
  <path d="M95 590 L95 1220 M125 590 L125 1220 M155 590 L155 1220" stroke="#4a3a1a" stroke-width="3" fill="none"/>
  <rect x="900" y="560" width="110" height="690" fill="#6b532a" stroke="${INK}" stroke-width="4"/>
  <rect x="880" y="540" width="150" height="36" fill="#8a6d3a" stroke="${INK}" stroke-width="4"/>
  <rect x="880" y="1220" width="150" height="30" fill="#8a6d3a" stroke="${INK}" stroke-width="4"/>
  <path d="M925 590 L925 1220 M955 590 L955 1220 M985 590 L985 1220" stroke="#4a3a1a" stroke-width="3" fill="none"/>
  <path d="M-20 1250 L-10 1080 L60 1060 L70 1250 Z" fill="#cfc8bd" stroke="${INK}" stroke-width="4"/>
  <path d="M1030 1250 L1020 1080 L1090 1060 L1100 1250 Z" fill="#cfc8bd" stroke="${INK}" stroke-width="4"/>
</g>
<g>
  <circle cx="250" cy="700" r="130" fill="url(#torchGlow)"/>
  <circle cx="830" cy="700" r="130" fill="url(#torchGlow)"/>
  <rect x="238" y="700" width="24" height="90" rx="6" fill="#5a3a1a" stroke="${INK}" stroke-width="3"/>
  <rect x="818" y="700" width="24" height="90" rx="6" fill="#5a3a1a" stroke="${INK}" stroke-width="3"/>
  <path d="M250,690 C272,650 282,668 276,640 C270,618 258,610 250,596 C242,610 230,618 224,640 C218,668 228,650 250,690 Z" fill="#ff9d00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M250,672 C262,650 266,660 262,644 C258,632 254,626 250,618 C246,626 242,632 238,644 C234,660 238,650 250,672 Z" fill="#ffd23f"/>
  <path d="M830,690 C852,650 862,668 856,640 C850,618 838,610 830,596 C822,610 810,618 804,640 C798,668 808,650 830,690 Z" fill="#ff9d00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M830,672 C842,650 846,660 842,644 C838,632 834,626 830,618 C826,626 822,632 818,644 C814,660 818,650 830,672 Z" fill="#ffd23f"/>
</g>
<g>
  <rect x="760" y="1010" width="240" height="240" fill="#8a7a5a" stroke="${INK}" stroke-width="5"/>
  <rect x="740" y="980" width="280" height="34" fill="#a89f90" stroke="${INK}" stroke-width="4"/>
  <rect x="750" y="1240" width="260" height="26" fill="#6b6252" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="880" cy="1090" rx="70" ry="42" fill="#e8e2d2" stroke="${INK}" stroke-width="3"/>
  <path d="M830 1080 L880 1040 L930 1080" stroke="${INK}" stroke-width="3" fill="none"/>
  <path d="M820 1140 L940 1140 M820 1180 L940 1180" stroke="#6b6252" stroke-width="3"/>
</g>
<rect y="1250" width="1080" height="670" fill="url(#ground)"/>
<g stroke="#43414b" stroke-width="4">
  <path d="M0 1420 L1080 1400 M0 1590 L1080 1610 M0 1760 L1080 1740"/>
  <path d="M270 1250 L260 1920 M540 1250 L550 1920 M810 1250 L800 1920"/>
</g>
<g fill="#7a6a48"><polygon points="0,1250 270,1250 260,1420 0,1420"/><polygon points="540,1250 810,1250 800,1420 550,1420"/></g>
<g fill="#857452"><polygon points="270,1420 540,1420 550,1590 260,1590"/><polygon points="810,1590 1080,1610 1080,1740 800,1740"/></g>
<ellipse cx="540" cy="1560" rx="390" ry="95" fill="none" stroke="${GOLD}" stroke-width="6" opacity="0.55"/>
<ellipse cx="540" cy="1560" rx="330" ry="75" fill="none" stroke="${GOLD}" stroke-width="3" opacity="0.35"/>
<g stroke="#2c2a31" stroke-width="5" fill="none" stroke-linejoin="round">
  <polyline points="120,1500 200,1560 180,1640 260,1700"/>
  <polyline points="900,1480 850,1560 880,1660 820,1720"/>
  <polyline points="420,1800 480,1840 460,1900"/>
</g>
${crack}
<g fill="#6b6252"><polygon points="640,1370 680,1360 690,1385 650,1392"/><polygon points="180,1330 215,1325 220,1345 185,1350"/><polygon points="880,1800 920,1790 930,1812 890,1818"/></g>
<rect width="1080" height="1920" fill="url(#vig)"/>
</svg>`;
}

// ---- Props (drawn in their own local space, origin = grip/centre) ----
// Cajado de Anúbis: haste dourada com ankh no topo e cabeça de chacal.
export const STAFF = `<g>
<rect x="-7" y="-190" width="14" height="380" rx="5" fill="#c9a227" stroke="${INK}" stroke-width="3"/>
<rect x="-7" y="60" width="14" height="16" fill="#8a6d1a"/>
<g stroke="#14141c" stroke-width="5"><path d="M-8 -92 L8 -78 M-8 -76 L8 -62 M-8 -60 L8 -46 M-8 -44 L8 -30"/></g>
<rect x="-9" y="-98" width="18" height="8" fill="#14141c"/>
<rect x="-9" y="-28" width="18" height="8" fill="#14141c"/>
<circle cx="0" cy="-210" r="62" fill="${YELLOW}" opacity="0.14"/>
<ellipse cx="0" cy="-228" rx="26" ry="32" fill="none" stroke="${GOLD}" stroke-width="11"/>
<path d="M0 -196 L0 -150 M-22 -176 L22 -176" stroke="${GOLD}" stroke-width="11" stroke-linecap="round"/>
<ellipse cx="0" cy="-228" rx="26" ry="32" fill="none" stroke="${GOLD_DARK}" stroke-width="3"/>
<path d="M-14 -262 L-20 -300 L-2 -278 Z" fill="#14141c" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M14 -262 L20 -300 L2 -278 Z" fill="#14141c" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M0 190 L-11 232 L0 220 L11 232 Z" fill="#8a6d1a" stroke="${INK}" stroke-width="2.5"/>
</g>`;

// Ankh dourado (símbolo da vida) — prop flutuante de S01/S12.
export const ANKH = `<g>
<ellipse cx="0" cy="-28" rx="26" ry="32" fill="none" stroke="${GOLD}" stroke-width="12"/>
<path d="M0 4 L0 78 M-30 26 L30 26" stroke="${GOLD}" stroke-width="12" stroke-linecap="round"/>
<ellipse cx="0" cy="-28" rx="26" ry="32" fill="none" stroke="${GOLD_DARK}" stroke-width="3"/>
<circle r="98" fill="${YELLOW}" opacity="0.12"/>
</g>`;

// Balança do julgamento: coração vermelho x pena branca da verdade.
export const SCALES = `<g>
<circle r="150" fill="${YELLOW}" opacity="0.12"/>
<rect x="-8" y="-150" width="16" height="300" rx="5" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
<path d="M-30 150 L30 150" stroke="${GOLD}" stroke-width="10" stroke-linecap="round"/>
<path d="M-110 -120 L110 -120" stroke="${GOLD}" stroke-width="9" stroke-linecap="round"/>
<circle cx="0" cy="-120" r="12" fill="${GOLD_DARK}" stroke="${INK}" stroke-width="3"/>
<path d="M-110 -120 L-150 -30 M-110 -120 L-70 -30" stroke="${GOLD_DARK}" stroke-width="4" fill="none"/>
<path d="M110 -120 L150 -30 M110 -120 L70 -30" stroke="${GOLD_DARK}" stroke-width="4" fill="none"/>
<path d="M-175 -30 A28 12 0 0 0 -85 -30 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
<path d="M85 -30 A28 12 0 0 0 175 -30 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
<path d="M-130 -62 C-142 -80 -128 -96 -118 -84 C-108 -72 -112 -52 -118 -44 C-124 -52 -128 -54 -130 -62 Z" fill="#c0392b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M130 -84 C150 -96 162 -70 150 -50 C140 -34 126 -44 128 -62 C130 -72 128 -78 130 -84 Z" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M138 -80 L146 -58" stroke="#c9a227" stroke-width="2.5"/>
</g>`;

// Espelho redondo de bronze polido — reflete o olhar de volta.
export const MIRROR = `<g>
<circle r="105" fill="#c9a227" stroke="${INK}" stroke-width="5"/>
<circle r="88" fill="#dfe3ea" stroke="${INK}" stroke-width="3"/>
<path d="M-60 -30 L-10 -70 L30 -20" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.9" fill="none"/>
<path d="M-20 50 L40 10" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.7" fill="none"/>
<circle r="105" fill="none" stroke="${GOLD_DARK}" stroke-width="4" opacity="0.5"/>
</g>`;

// Cobra verde de Medusa (cabeça, olho vermelho, língua bifurcada).
export const SNAKE = `<g>
<path d="M-70 30 C-40 -10 -10 20 10 -20 C25 -50 45 -40 55 -60" stroke="#2f7a2a" stroke-width="20" fill="none" stroke-linecap="round"/>
<path d="M-70 30 C-40 -10 -10 20 10 -20 C25 -50 45 -40 55 -60" stroke="#57b34e" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="62" cy="-68" rx="18" ry="13" fill="#3f9a3a" stroke="${INK}" stroke-width="3" transform="rotate(35 62 -68)"/>
<circle cx="68" cy="-74" r="4.5" fill="#ff2e2e"/>
<circle cx="69" cy="-75" r="1.5" fill="#ffffff"/>
<path d="M78 -62 L92 -56 M78 -62 L92 -68" stroke="#ff2e2e" stroke-width="3" stroke-linecap="round"/>
</g>`;

// Raio verde do olhar de pedra — feixe em zigue-zague com brilho.
export const GAZE = `<g>
<circle r="95" fill="${GREEN}" opacity="0.15"/>
<polyline points="-95,10 -55,-25 -25,15 15,-30 55,5 95,-15" fill="none" stroke="${GREEN}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
<polyline points="-95,10 -55,-25 -25,15 15,-30 55,5 95,-15" fill="none" stroke="#d2ffd9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="-95" cy="10" r="14" fill="${GREEN}" stroke="${INK}" stroke-width="3"/>
<circle cx="-95" cy="10" r="6" fill="#0a5c1e"/>
</g>`;

// Tocha egípcia (suporte + chama) — prop de S01.
export const TORCH = `<g>
<rect x="-11" y="0" width="22" height="80" rx="6" fill="#5a3a1a" stroke="${INK}" stroke-width="3"/>
<path d="M0,-10 C24,-48 34,-28 28,-58 C24,-80 12,-88 0,-102 C-12,-88 -24,-80 -28,-58 C-34,-28 -24,-48 0,-10 Z" fill="#ff9d00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M0,-28 C14,-50 18,-40 14,-56 C11,-68 5,-74 0,-82 C-5,-74 -11,-68 -14,-56 C-18,-40 -14,-50 0,-28 Z" fill="#ffd23f"/>
</g>`;

// Flame (orange outer, yellow inner) and white lightning bolt, centred on origin.
export const FLAME = `<g>
<path d="M0,-75 C28,-30 40,0 32,42 C27,62 13,75 0,75 C-13,75 -27,62 -32,42 C-40,0 -28,-30 0,-75 Z" fill="#ff9d00" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M0,-30 C16,-5 22,12 17,35 C14,48 6,55 0,55 C-6,55 -14,48 -17,35 C-22,12 -16,-5 0,-30 Z" fill="#ffd23f"/>
</g>`;
export const BOLT_WHITE = `<g>
<polygon points="10,-60 -25,10 -5,10 -15,60 25,-10 5,-10 15,-60" fill="#ffffff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
</g>`;

export const DUST = `<g fill="#9a97a3">
<ellipse cx="-90" cy="10" rx="70" ry="34" opacity="0.85"/>
<ellipse cx="0" cy="-16" rx="90" ry="44" opacity="0.9"/>
<ellipse cx="95" cy="8" rx="66" ry="30" opacity="0.85"/>
<ellipse cx="-40" cy="28" rx="60" ry="26" opacity="0.7"/>
<ellipse cx="50" cy="30" rx="58" ry="24" opacity="0.7"/>
</g>`;

// Poeira de pedra: poeira cinza + estilhaços de estátua.
export const STONE_DUST = `<g>
<ellipse cx="-90" cy="10" rx="70" ry="34" fill="#8a878f" opacity="0.85"/>
<ellipse cx="0" cy="-16" rx="90" ry="44" fill="#9a97a3" opacity="0.9"/>
<ellipse cx="95" cy="8" rx="66" ry="30" fill="#8a878f" opacity="0.85"/>
<polygon points="-40,-30 -20,-55 -5,-32 -25,-20" fill="#6f6c75" stroke="${INK}" stroke-width="2"/>
<polygon points="50,-40 70,-62 82,-38 62,-28" fill="#7d7a82" stroke="${INK}" stroke-width="2"/>
<polygon points="0,20 18,0 26,22 8,30" fill="#6f6c75" stroke="${INK}" stroke-width="2"/>
</g>`;

// Crosta de pedra da petrificação da Medusa: silhueta de estátua (cabelo de
// cobras, rosto congelado, braços erguidos, vestido) desenhada a partir da
// ORIGEM NOS PÉS (0,0) para cima (y negativo, ~540px de altura). Assim, uma
// track de scale [1, 0.05] -> [1, 1] faz a pedra SUBIR dos pés à cabeça
// cobrindo a atriz congelada (freeze) por baixo. Facetas cinza + rachaduras
// escuras deixam a leitura "virou pedra" imediata mesmo em escala parcial.
export const STONE_CRUST = `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round">
<path d="M-58 0 L-46 -150 L-62 -300 L-40 -368 L40 -368 L62 -300 L46 -150 L58 0 Z" fill="#8f8c96"/>
<path d="M-58 0 L-46 -150 L-10 -150 L-6 0 Z" fill="#7d7a84"/>
<path d="M10 -368 L40 -368 L62 -300 L46 -150 L14 -150 Z" fill="#a3a0a9"/>
<path d="M-40 -340 L-128 -430 L-104 -462 L-34 -392 Z" fill="#8f8c96"/>
<path d="M40 -340 L128 -430 L104 -462 L34 -392 Z" fill="#98959f"/>
<circle cx="-116" cy="-452" r="17" fill="#7d7a84"/>
<circle cx="116" cy="-452" r="17" fill="#7d7a84"/>
<ellipse cx="0" cy="-418" rx="46" ry="56" fill="#9a97a3"/>
<g fill="#83808b">
<path d="M-44 -448 C-96 -500 -128 -470 -138 -420 C-104 -438 -84 -420 -70 -398 C-92 -452 -60 -470 -40 -462 Z"/>
<path d="M44 -448 C96 -500 128 -470 138 -420 C104 -438 84 -420 70 -398 C92 -452 60 -470 40 -462 Z"/>
<path d="M-30 -466 C-52 -528 -18 -548 0 -520 C18 -548 52 -528 30 -466 C14 -484 -14 -484 -30 -466 Z"/>
</g>
<g fill="#6f6c75"><circle cx="-126" cy="-428" r="13"/><circle cx="126" cy="-428" r="13"/><circle cx="-58" cy="-500" r="12"/><circle cx="58" cy="-500" r="12"/><circle cx="0" cy="-522" r="13"/></g>
<g stroke="#3a3840" stroke-width="4" fill="none" stroke-linecap="round">
<path d="M-28 -430 L-12 -424 M12 -424 L28 -430"/>
<ellipse cx="0" cy="-392" rx="11" ry="15" fill="#5c5a63"/>
</g>
<g stroke="#45434c" stroke-width="4" fill="none" stroke-linejoin="round">
<polyline points="-20,-360 -6,-300 -26,-238 -8,-170 -22,-96 -10,-20"/>
<polyline points="-6,-300 34,-268 28,-210"/>
<polyline points="-26,-238 -52,-206"/>
<polyline points="30,-350 18,-286 42,-224 26,-150 40,-80"/>
<polyline points="-40,-120 0,-104 44,-126"/>
<polyline points="-34,-452 -14,-436 -20,-412"/>
<polyline points="96,-446 74,-420 82,-392"/>
<polyline points="-96,-446 -74,-420 -82,-392"/>
</g>
<g fill="#b5b2ba" opacity="0.8"><polygon points="-38,-330 -14,-344 -20,-306 -40,-296"/><polygon points="16,-196 40,-210 44,-172 20,-164"/><polygon points="-30,-84 -8,-96 -4,-58 -28,-50"/></g>
<ellipse cx="0" cy="-2" rx="86" ry="14" fill="#6f6c75"/>
<g fill="#7d7a84"><polygon points="-120,0 -84,-26 -52,0"/><polygon points="52,0 88,-30 126,0"/><polygon points="-70,0 -38,-18 -8,0"/><polygon points="16,0 48,-16 76,0"/></g>
<g stroke="#45434c" stroke-width="3.5" fill="none"><polyline points="-46,-300 -70,-262 -58,-214"/><polyline points="46,-300 70,-262 58,-214"/><polyline points="-58,0 -84,-26 M88,-30 L70,-6"/></g>
<g fill="#b5b2ba" opacity="0.65"><polygon points="-44,-452 -20,-470 -26,-436 -46,-430"/><polygon points="24,-470 46,-452 44,-428 26,-438"/></g>
</g>`;

// Fragmento de pedra que se solta da estátua e cai (track y + rotation).
export const STONE_FRAGMENT = `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
<polygon points="-34,-26 22,-40 40,6 8,38 -30,24" fill="#8f8c96"/>
<polygon points="-34,-26 22,-40 6,-4 -18,2" fill="#a3a0a9"/>
<polyline points="-18,2 6,-4 8,38" fill="none" stroke="#45434c" stroke-width="3.5"/>
</g>`;

// Rachaduras extras sobre a crosta (opacity cresce conforme ela racha).
export const STONE_CRACKS = `<g stroke="#2e2c34" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round">
<polyline points="0,-500 -16,-440 8,-392 -12,-330 16,-272 -6,-204 14,-140 -8,-70 4,-8"/>
<polyline points="8,-392 52,-362 44,-316"/>
<polyline points="-12,-330 -54,-300 -46,-252"/>
<polyline points="16,-272 58,-244"/>
<polyline points="-6,-204 -50,-178"/>
<polyline points="14,-140 52,-112 44,-66"/>
</g>`;


// ---- Efeitos DIFERENTES por habilidade, na cor do personagem ----
// Anúbis = dourado/preto (ankh, balança, almas, areia). Medusa = verde
// venenoso (olhar, cobras, veneno) e cinza pedra (petrificação).

// Arco dourado do golpe de cajado (crescente com rastro).
export const GOLD_ARC = `<g>
<path d="M-120 90 A150 150 0 0 1 90 -120 L60 -86 A112 112 0 0 0 -86 60 Z" fill="${YELLOW}" opacity="0.9"/>
<path d="M-96 108 A168 168 0 0 1 108 -96" fill="none" stroke="${GOLD}" stroke-width="10" stroke-linecap="round" opacity="0.65"/>
<path d="M-70 96 A132 132 0 0 1 96 -70" fill="none" stroke="#fff3c4" stroke-width="6" stroke-linecap="round"/>
<g fill="${YELLOW}"><polygon points="96,-132 104,-108 128,-104 108,-92 112,-68 96,-86 78,-70 82,-94 60,-104 84,-110"/><circle cx="-118" cy="70" r="7"/><circle cx="70" cy="-118" r="6"/></g>
</g>`;

// Alma/espectro do submundo: chama azul-dourada com olhinhos.
export const SOUL_WISP = `<g>
<path d="M0 -52 C26 -22 34 4 24 30 C16 50 -16 50 -24 30 C-34 4 -26 -22 0 -52 Z" fill="#bfe3ff" opacity="0.9"/>
<path d="M0 -30 C14 -12 18 4 12 20 C7 32 -7 32 -12 20 C-18 4 -14 -12 0 -30 Z" fill="#ffd23f" opacity="0.9"/>
<circle cx="-8" cy="2" r="4" fill="#1d2f5e"/><circle cx="8" cy="2" r="4" fill="#1d2f5e"/>
<path d="M-24 34 Q-12 48 0 38 Q12 48 24 34 L18 54 Q0 44 -18 54 Z" fill="#8fc7f2" opacity="0.85"/>
</g>`;

// Redemoinho de areia do deserto aos pés do Anúbis.
export const SAND_SWIRL = `<g fill="none" stroke-linecap="round">
<path d="M-150 26 A150 34 0 0 1 150 26" stroke="#d9b96a" stroke-width="13" opacity="0.85"/>
<path d="M-112 6 A112 26 0 0 1 112 6" stroke="#c9a227" stroke-width="10" opacity="0.8"/>
<path d="M-74 -12 A74 18 0 0 1 74 -12" stroke="#e8d28a" stroke-width="8" opacity="0.85"/>
<g fill="#d9b96a"><circle cx="-132" cy="-6" r="6"/><circle cx="126" cy="-16" r="5"/><circle cx="-58" cy="-34" r="5"/><circle cx="64" cy="-40" r="4"/></g>
</g>`;

// Anéis concêntricos verdes saindo dos olhos da Medusa (olhar de pedra).
export const EYE_RINGS = `<g fill="none" stroke="${GREEN}">
<circle r="34" stroke-width="9" opacity="0.95"/>
<circle r="62" stroke-width="8" opacity="0.7"/>
<circle r="92" stroke-width="7" opacity="0.45"/>
<circle r="124" stroke-width="6" opacity="0.25"/>
<circle r="13" fill="${GREEN}" stroke="none"/>
<circle r="6" fill="#d2ffd9" stroke="none"/>
</g>`;

// Gotas/nuvem de veneno verde das cobras.
export const VENOM = `<g>
<ellipse cx="0" cy="0" rx="86" ry="42" fill="#2f7a2a" opacity="0.55"/>
<ellipse cx="-38" cy="-14" rx="48" ry="28" fill="#57b34e" opacity="0.6"/>
<g fill="#39ff6a"><path d="M-64 18 q10 22 0 34 q-10 -12 0 -34"/><path d="M-8 28 q12 26 0 40 q-12 -14 0 -40"/><path d="M52 16 q10 22 0 34 q-10 -12 0 -34"/></g>
<g fill="#d2ffd9"><circle cx="-30" cy="-24" r="6"/><circle cx="26" cy="-30" r="5"/><circle cx="58" cy="-8" r="4"/></g>
</g>`;

// Rastro verde do bote da cobra (arco fino com gotas).
export const SNAKE_TRAIL = `<g fill="none" stroke-linecap="round">
<path d="M110 40 C40 70 -40 30 -104 -28" stroke="#39ff6a" stroke-width="11" opacity="0.75"/>
<path d="M110 58 C44 92 -34 54 -92 2" stroke="#2f7a2a" stroke-width="7" opacity="0.6"/>
<g fill="#39ff6a" stroke="none"><circle cx="86" cy="66" r="6"/><circle cx="20" cy="74" r="5"/><circle cx="-52" cy="34" r="5"/></g>
</g>`;

// Clarão do espelho: estrela branca/dourada de raios (reflexo).
export const MIRROR_FLASH = `<g>
<g fill="#ffffff"><polygon points="0,-150 16,-34 120,-96 34,-16 150,0 34,16 120,96 16,34 0,150 -16,34 -120,96 -34,16 -150,0 -34,-16 -120,-96 -16,-34"/></g>
<circle r="46" fill="${YELLOW}" opacity="0.9"/>
<circle r="24" fill="#ffffff"/>
</g>`;

// Feixe vertical dourado da balança do julgamento (coluna de luz + pena).
export const SCALES_BEAM = `<g>
<polygon points="-34,-320 34,-320 58,320 -58,320" fill="${YELLOW}" opacity="0.35"/>
<polygon points="-16,-320 16,-320 28,320 -28,320" fill="#fff3c4" opacity="0.75"/>
<g stroke="${GOLD}" stroke-width="6" stroke-linecap="round"><path d="M-44 -240 L44 -240 M-50 -60 L50 -60 M-56 140 L56 140"/></g>
<path d="M0 -150 C34 -176 52 -132 36 -96 C24 -68 -6 -82 -4 -116 C-2 -132 -6 -140 0 -150 Z" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="0" cy="318" rx="92" ry="20" fill="${YELLOW}" opacity="0.55"/>
</g>`;

// Escudo-ankh dourado: Anúbis imune ao olhar (ankh dentro de anel).
export const ANKH_SHIELD = `<g>
<circle r="118" fill="${YELLOW}" opacity="0.14"/>
<circle r="118" fill="none" stroke="${GOLD}" stroke-width="10"/>
<circle r="100" fill="none" stroke="#fff3c4" stroke-width="4" opacity="0.8"/>
<ellipse cx="0" cy="-44" rx="30" ry="38" fill="none" stroke="${GOLD}" stroke-width="13"/>
<path d="M0 -6 L0 84 M-36 28 L36 28" stroke="${GOLD}" stroke-width="13" stroke-linecap="round"/>
<g fill="${YELLOW}"><circle cx="-118" cy="0" r="8"/><circle cx="118" cy="0" r="8"/><circle cx="0" cy="-118" r="8"/><circle cx="0" cy="118" r="8"/></g>
</g>`;

// Onda de pedra: anel cinza jagged expandindo da Medusa petrificando.
export const STONE_WAVE = `<g fill="none" stroke-linejoin="round">
<polygon points="0,-150 42,-118 96,-132 104,-76 150,-52 128,0 152,54 102,78 92,134 38,116 0,152 -40,116 -94,132 -104,76 -152,50 -128,-2 -150,-56 -100,-78 -90,-134 -38,-116" stroke="#9a97a3" stroke-width="13" opacity="0.9"/>
<polygon points="0,-104 30,-82 66,-92 72,-52 104,-36 88,0 106,38 70,54 62,94 26,80 0,106 -28,80 -66,92 -72,52 -106,34 -88,-2 -104,-40 -68,-54 -62,-94 -26,-80" stroke="#6f6c75" stroke-width="8" opacity="0.75"/>
</g>`;

// Frente da petrificação: borda jagged de pedra que sobe pelo corpo
// (a linha onde a carne vira pedra), com estilhaços e poeira.
export const PETRI_FRONT = `<g>
<polygon points="-118,18 -88,-14 -58,10 -30,-20 0,8 30,-22 58,10 88,-14 118,18 104,34 70,20 36,38 0,24 -36,38 -70,20 -104,34" fill="#8f8c96" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<g fill="#a3a0a9"><polygon points="-80,-2 -58,-26 -44,-2"/><polygon points="18,-6 42,-30 56,-4"/><polygon points="-16,2 4,-20 18,4"/></g>
<g fill="#9a97a3" opacity="0.85"><ellipse cx="-96" cy="30" rx="34" ry="14"/><ellipse cx="0" cy="42" rx="44" ry="16"/><ellipse cx="96" cy="30" rx="34" ry="14"/></g>
<g fill="#6f6c75"><circle cx="-52" cy="-34" r="6"/><circle cx="64" cy="-40" r="5"/><circle cx="6" cy="-48" r="4"/></g>
</g>`;

// ---- Text overlays ----
export function bigText(lines, { y = 500, size = 110, gap = 130, fill = YELLOW, stroke = "#111111", sw = 12 } = {}) {
  const ts = lines.map((t, i) =>
    `<text x="540" y="${y + i * gap}" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="${size}" font-weight="900" letter-spacing="2" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${t}</text>`).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${ts}</svg>`;
}

// Medidor de PEDRA: sobe 12% (S01) → 92% (S11/S12).
export function meter(pct) {
  const w = Math.round(480 * pct / 100);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<text x="540" y="64" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="34" font-weight="900" letter-spacing="6" fill="#ffffff" stroke="#111111" stroke-width="7" paint-order="stroke">PEDRA</text>
<rect x="290" y="82" width="500" height="36" rx="18" fill="#000000" opacity="0.55" stroke="#ffffff" stroke-width="4"/>
<rect x="298" y="90" width="${w}" height="20" rx="10" fill="${GREEN}"/>
<text x="810" y="112" font-family="DejaVu Sans, sans-serif" font-size="28" font-weight="900" fill="${GREEN}" stroke="#111111" stroke-width="6" paint-order="stroke">${pct}%</text>
</svg>`;
}

function sunburst(cx, cy, r, n, color) {
  let s = "";
  for (let i = 0; i < n; i += 2) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 0.55) / n) * Math.PI * 2;
    s += `<polygon points="${cx},${cy} ${(cx + Math.cos(a0) * r).toFixed(0)},${(cy + Math.sin(a0) * r).toFixed(0)} ${(cx + Math.cos(a1) * r).toFixed(0)},${(cy + Math.sin(a1) * r).toFixed(0)}" fill="${color}"/>`;
  }
  return s;
}
const goldGradDef = `<linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="0.55" stop-color="#F6C543"/><stop offset="1" stop-color="#F0A81C"/></linearGradient>`;
const silverGradDef = `<linearGradient id="silverGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9D2DC"/></linearGradient>`;
const vigDef = `<radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.35"/></radialGradient>`;

// VS card copiado dos frames de referência @roletadofolcloreofc
// (ref-frames/anubis-cartao-vs-01.jpg, medido em ref-frames/LAYOUT-CARTAO-VS.md):
// ANÚBIS em cima, em VERDE (protetor); MEDUSA embaixo, em VERMELHO (caçadora).
// Diagonal rasgada subindo da esquerda para a direita (~25°), sunburst nas
// duas metades, nome dourado enorme, VS prateado gigante no centro, faixa
// amarela com a dica, chamas nas laterais e ⚡ ao lado do VS.
// Sem rótulos de atacante/defensor: pílula de cima "BATALHA", pílula de
// baixo "ANÚBIS VS MEDUSA" — é BATALHA.
// Dividido em BG/FG para o VS e a faixa ficarem POR CIMA dos personagens.
export function vsCardBG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>${goldGradDef}${vigDef}
<clipPath id="greenClip"><polygon points="0,0 1080,0 1080,720 0,1210"/></clipPath>
<clipPath id="redClip"><polygon points="0,1210 1080,720 1080,1920 0,1920"/></clipPath>
</defs>
<polygon points="0,0 1080,0 1080,720 0,1210" fill="#45B877"/>
<g clip-path="url(#greenClip)">${sunburst(540, 420, 1500, 16, "#5CC98A")}</g>
<polygon points="0,1210 1080,720 1080,1920 0,1920" fill="#A81E2C"/>
<g clip-path="url(#redClip)">${sunburst(540, 1500, 1500, 16, "#C04050")}</g>
<polygon points="0,1196 1080,706 1080,734 0,1224" fill="#0d0d0d"/>
<polyline points="0,1210 1080,720" fill="none" stroke="#F6C543" stroke-width="5"/>
<g stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="170,1135 198,1108 178,1092 212,1066"/>
  <polyline points="510,990 538,963 518,947 552,921"/>
  <polyline points="850,845 878,818 858,802 892,776"/>
</g>
<text x="10" y="165" font-family="DejaVu Sans, sans-serif" font-size="155" font-weight="900" fill="url(#goldGrad)" stroke="#111111" stroke-width="15" paint-order="stroke" stroke-linejoin="round">ANÚBIS</text>
<rect x="12" y="185" width="330" height="58" rx="10" fill="#0d3d24" opacity="0.6" stroke="#3CBF76" stroke-width="4"/>
<text x="177" y="226" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="900" letter-spacing="1" fill="#3CBF76">BATALHA</text>
<g font-family="DejaVu Sans, sans-serif" font-weight="900" text-anchor="end" stroke="#111111" stroke-width="6" paint-order="stroke">
<text x="1070" y="330" font-size="52" fill="#F6C543">EGITO</text>
<text x="1070" y="400" font-size="44" fill="#ffffff">• CHACAL PRETO</text>
<text x="1070" y="460" font-size="44" fill="#ffffff">• CAJADO DOURADO</text>
<text x="1070" y="520" font-size="44" fill="#ffffff">• BALANÇA</text>
<text x="1070" y="580" font-size="44" fill="#ffffff">• IMUNE AO OLHAR</text>
</g>
<rect width="1080" height="1920" fill="url(#vig)"/>
</svg>`;
}

export function vsCardFG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>${goldGradDef}${silverGradDef}</defs>
<text x="1070" y="1845" text-anchor="end" font-family="DejaVu Sans, sans-serif" font-size="165" font-weight="900" fill="url(#goldGrad)" stroke="#111111" stroke-width="15" paint-order="stroke" stroke-linejoin="round">MEDUSA</text>
<g font-family="DejaVu Sans, sans-serif" font-weight="900" stroke="#111111" stroke-width="6" paint-order="stroke">
<text x="10" y="1560" font-size="52" fill="#F6C543">GRÉCIA</text>
<text x="10" y="1630" font-size="44" fill="#ffffff">• OLHAR DE PEDRA</text>
<text x="10" y="1690" font-size="44" fill="#ffffff">• COBRAS</text>
<text x="10" y="1750" font-size="44" fill="#ffffff">• VENENO</text>
<text x="10" y="1810" font-size="40" fill="#ffffff">• OLHOU, VIROU PEDRA</text>
</g>
<rect x="768" y="1862" width="302" height="56" rx="10" fill="#F43E4D" stroke="#7A0A18" stroke-width="3"/>
<text x="919" y="1902" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="32" font-weight="900" fill="#ffffff">ANÚBIS VS MEDUSA</text>
</svg>`;
}

// VS gigante e faixa amarela como PROPS animáveis — o VS entra com slam em
// 1.4s e pulsa; a faixa desliza em 2.0s. Posições em coordenadas de cena.
export const VS_PROP = `<g>
<text x="0" y="120" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="360" font-weight="900" font-style="italic" letter-spacing="10" fill="#ffffff" stroke="#111111" stroke-width="26" paint-order="stroke" stroke-linejoin="round" transform="skewX(-6)">VS</text>
</g>`;
export const BANNER_PROP = `<g transform="rotate(-2)">
<rect x="-410" y="-65" width="820" height="130" rx="16" fill="#F6C543" stroke="#111111" stroke-width="6"/>
<text x="0" y="23" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="64" font-weight="900" fill="#111111">NÃO OLHE!</text>
</g>`;

// Cartão individual da MEDUSA, copiado de medusa-cartao-individual-01.jpg:
// cartão vermelho no topo (personagem à esquerda, nome/tags/poderes à
// direita, caixa PODER), área escura embaixo com o confronto — sem roleta.
export function medusaCard() {
  const bar = (x, y, filled) => {
    let s = "";
    for (let i = 0; i < 10; i++) {
      const bx = x + i * 49;
      s += i < filled
        ? `<rect x="${bx}" y="${y}" width="42" height="26" rx="4" fill="#F43E4D" stroke="#111111" stroke-width="2"/>`
        : `<rect x="${bx}" y="${y}" width="42" height="26" rx="4" fill="#7A0A18" opacity="0.55" stroke="#F43E4D" stroke-width="2"/>`;
    }
    return s;
  };
  const row = (label, y, filled) =>
    `<text x="540" y="${y}" font-family="DejaVu Sans, sans-serif" font-size="40" font-weight="900" fill="#ffffff" stroke="#111111" stroke-width="6" paint-order="stroke">${label}</text>${bar(540, y + 18, filled)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs>${goldGradDef}${vigDef}</defs>
<rect width="1080" height="1000" fill="#A81E2C"/>
${sunburst(540, 300, 1300, 16, "#C04050")}
<rect x="0" y="0" width="1080" height="8" fill="#F6C543"/>
<rect x="800" y="30" width="250" height="56" rx="8" fill="#F6C543" stroke="#111111" stroke-width="3"/>
<text x="925" y="68" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="28" font-weight="900" fill="#111111">★ ESCOLHIDA ★</text>
<text x="540" y="210" font-family="DejaVu Sans, sans-serif" font-size="130" font-weight="900" fill="url(#goldGrad)" stroke="#111111" stroke-width="13" paint-order="stroke" stroke-linejoin="round">MEDUSA</text>
<rect x="540" y="235" width="210" height="56" rx="8" fill="#F43E4D" stroke="#111111" stroke-width="3"/>
<text x="645" y="274" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="900" fill="#111111">BATALHA</text>
<rect x="770" y="235" width="210" height="56" rx="8" fill="#F6C543" stroke="#111111" stroke-width="3"/>
<text x="875" y="274" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="900" fill="#111111">GRÉCIA</text>
${row("OLHAR DE PEDRA", 360, 10)}
${row("COBRAS", 480, 9)}
${row("VENENO", 600, 8)}
${row("ESPELHO", 720, 0)}
<rect x="540" y="820" width="500" height="120" rx="10" fill="#000000" stroke="#F43E4D" stroke-width="3"/>
<text x="565" y="865" font-family="DejaVu Sans, sans-serif" font-size="32" font-weight="900" fill="#F43E4D">PODER</text>
<text x="565" y="915" font-family="DejaVu Sans, sans-serif" font-size="38" fill="#ffffff">olhou, virou pedra</text>
<rect y="1000" width="1080" height="920" fill="#171029"/>
<polygon points="60,1560 95,1470 130,1560 110,1560 110,1620 80,1620 80,1560" fill="#ff9d00" stroke="#111111" stroke-width="4"/>
<polygon points="72,1550 95,1500 118,1550 106,1550 106,1600 84,1600 84,1550" fill="#ffd23f"/>
<polygon points="70,1620 120,1620 110,1660 80,1660" fill="#5a3a1a" stroke="#111111" stroke-width="3"/>
<polygon points="950,1560 985,1470 1020,1560 1000,1560 1000,1620 970,1620 970,1560" fill="#ff9d00" stroke="#111111" stroke-width="4"/>
<polygon points="962,1550 985,1500 1008,1550 996,1550 996,1600 974,1600 974,1550" fill="#ffd23f"/>
<polygon points="960,1620 1010,1620 1000,1660 970,1660" fill="#5a3a1a" stroke="#111111" stroke-width="3"/>
<text x="540" y="1330" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="92" font-weight="900" fill="#ffffff" stroke="#111111" stroke-width="10" paint-order="stroke">ANÚBIS VS MEDUSA</text>
<text x="540" y="1470" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="84" font-weight="900" fill="#F6C543" stroke="#111111" stroke-width="10" paint-order="stroke">BATALHA DE DEUSES!</text>
<rect width="1080" height="1920" fill="url(#vig)"/>
</svg>`;
}

export function locationCard() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<rect width="1080" height="1920" fill="#160b02" opacity="0.82"/>
<text x="540" y="850" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="118" font-weight="900" fill="${YELLOW}" stroke="#111111" stroke-width="12" paint-order="stroke">TUMBA</text>
<text x="540" y="980" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="118" font-weight="900" fill="${YELLOW}" stroke="#111111" stroke-width="12" paint-order="stroke">EGÍPCIA</text>
<rect x="240" y="1040" width="600" height="8" fill="${GOLD}"/>
<text x="540" y="1140" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="58" font-weight="900" fill="#ffffff" stroke="#111111" stroke-width="8" paint-order="stroke">NOITE DE TOCHAS</text>
</svg>`;
}
