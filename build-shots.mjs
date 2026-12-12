// Builds all shot scenes for Anubis vs Medusa (animeStudio, 1080x1920, 30fps).
// Narration is muxed later with ffmpeg; scenes render silent.
// Total: 2.0 + 2.0 + 5.0 + 4.5+4.5+4.0+5.0+4.5+4.0+4.5+4.0+5.0+4.0+4.5+5.0 = 62.5 s.
// Winner (original mythology + reference short): ANÚBIS VENCE — Medusa's
// gaze only petrifies mortals; Anubis is a god, immune, and turns her to stone.
import { writeFileSync } from "node:fs";
import { arenaSVG, STAFF, ANKH, SCALES, MIRROR, SNAKE, GAZE, TORCH, FLAME, BOLT_WHITE, DUST, STONE_DUST, VS_PROP, BANNER_PROP, bigText, meter, vsCardBG, vsCardFG, medusaCard, locationCard } from "./art.mjs";

const W = 1080, H = 1920, FPS = 30;
const GROUND = 1640;
const ANUBIS = { id: "anubis", character: "anubis", x: 310, y: GROUND, scale: 1.35 };
const MEDUSA = { id: "medusa", character: "medusa", x: 770, y: GROUND, scale: 1.2, flip: true };
const CHARS = { anubis: "anubis.toon.json", medusa: "medusa.toon.json" };

function scene({ id, dur, actors, props = [], layers = [], script = [], camera = null, tracks = null }) {
  const s = {
    format: "toon-scene", version: 1, width: W, height: H, fps: FPS, duration: dur,
    background: "#241608", characters: CHARS, actors, props, layers, script,
  };
  if (camera) s.camera = camera;
  if (tracks) s.tracks = tracks;
  writeFileSync(`${id}.scene.json`, JSON.stringify(s, null, 2));
  return s;
}
const arena = (cracked = false) => ({ id: "arena", art: arenaSVG(cracked) });
const txt = (id, svg) => ({ id, art: svg });
const play = (at, actor, clip, extra = {}) => ({ at, actor, action: "play", clip, ...extra });
const fx = (at, type, extra = {}) => ({ at, action: "fx", type, ...extra });
const cam = (at, extra) => ({ at, action: "camera", ...extra });
const set = (at, actor, channel, value) => ({ at, actor, action: "set", channel, value });

// ---- Beat cards ----
// shot00a (5.0s): VS card ANIMADO, copiado dos frames de referência
// (ref-frames/anubis-cartao-vs-01.jpg, medido em ref-frames/LAYOUT-CARTAO-VS.md).
// ANÚBIS em cima, em VERDE (protetor); MEDUSA embaixo, em VERMELHO (caçadora).
// Diagonal rasgada subindo da esquerda para a direita (~25°), sunburst nas
// duas metades, nome dourado enorme em cima (ANÚBIS) e embaixo (MEDUSA), VS
// prateado gigante no centro cruzando a diagonal, faixa amarela "NÃO OLHE!",
// chamas nas laterais e ⚡ branco ao lado do VS. Sem rótulos de
// atacante/defensor: pílula de cima "BATALHA", pílula de baixo
// "ANÚBIS VS MEDUSA" — é BATALHA.
// Animação em 4 batidas: 0.0-0.7 Anúbis desliza da esquerda; 0.7-1.4 Medusa
// desliza da direita; 1.4-2.0 VS entra com slam (escala 0.2→1.15→1.0,
// tremor + explosão); 2.0-2.5 faixa desliza + chamas acendem; 2.5-5.0
// VS pulsa e a câmera dá zoom, os dois em pose de poder.
scene({
  id: "shot00a", dur: 5.0,
  actors: [
    { id: "anubis", character: "anubis", x: 80, y: 1040, scale: 1.6 },
    { id: "medusa", character: "medusa", x: 980, y: 1980, scale: 1.4, flip: true },
  ],
  props: [
    { id: "vs", art: VS_PROP, x: 540, y: 900, scale: 0.2, z: 11 },
    { id: "banner", art: BANNER_PROP, x: 1200, y: 1185, scale: 1.0, z: 12 },
    { id: "flameL", art: FLAME, x: 130, y: 700, scale: 1.0, z: 13 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 13 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 13 },
  ],
  layers: [
    { id: "card-bg", art: vsCardBG(), z: -10 },
    { id: "card-fg", art: vsCardFG(), z: 10 },
  ],
  tracks: {
    "props.vs.scale": [[0, 0.2], [1.4, 0.2], [1.7, 1.15], [2.0, 1.0], [3.0, 1.0], [3.5, 1.08], [4.0, 1.0], [4.5, 1.08], [5.0, 1.0]],
    "props.vs.opacity": [[0, 0], [1.4, 0], [1.5, 1], [5.0, 1]],
    "props.banner.x": [[0, 1200], [2.0, 1200], [2.5, 540], [5.0, 540]],
    "props.banner.opacity": [[0, 0], [2.0, 0], [2.1, 1], [5.0, 1]],
    "props.flameL.opacity": [[0, 0], [2.0, 0], [2.2, 1], [5.0, 1]],
    "props.flameR.opacity": [[0, 0], [2.0, 0], [2.2, 1], [5.0, 1]],
    "props.boltW.opacity": [[0, 0], [1.4, 0], [1.6, 1], [5.0, 1]],
  },
  script: [
    { at: 0, actor: "anubis", action: "walkTo", x: 330, y: 1040, duration: 0.7, clip: "walk" },
    { at: 0.7, actor: "medusa", action: "walkTo", x: 700, y: 1980, duration: 0.7, clip: "walk" },
    play(0, "anubis", "stance"), play(0, "medusa", "stance"),
    fx(1.4, "lightning", { x: 540, y: 900, duration: 0.6, scale: 1.6 }),
    fx(1.5, "burst", { x: 540, y: 900, duration: 0.6, scale: 1.8 }),
    { at: 1.4, action: "shake", duration: 0.4, amount: 14 },
    fx(2.0, "fire", { x: 130, y: 700, duration: 3.0, scale: 0.6 }),
    fx(2.0, "fire", { x: 950, y: 700, duration: 3.0, scale: 0.6 }),
    play(2.6, "anubis", "power"), play(2.6, "medusa", "power"),
    cam(0, { zoom: 1.0, duration: 1.4 }),
    cam(1.4, { zoom: 1.12, duration: 0.5 }),
    cam(2.0, { zoom: 1.0, duration: 0.8 }),
    cam(2.8, { zoom: 1.06, duration: 2.2 }),
  ],
});
// shot00c: individual card for Medusa (like the reference frame), before the VS card.
scene({
  id: "shot00c", dur: 2.0,
  actors: [{ id: "medusa", character: "medusa", x: 260, y: 700, scale: 0.95 }],
  layers: [txt("card", medusaCard())],
  script: [play(0, "medusa", "stance")],
});
scene({ id: "shot00b", dur: 2.0, actors: [], layers: [arena(), txt("card", locationCard())] });

// ---- S01 entrada (narration ~3.7s) — tochas, ankh, medidor PEDRA 12% ----
scene({
  id: "shot01", dur: 4.5, actors: [ANUBIS, MEDUSA],
  props: [
    { id: "flameL", art: FLAME, x: 130, y: 700, scale: 1.0, z: 5 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 5 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 5 },
    { id: "torchL", art: TORCH, x: 130, y: 700, scale: 1.0, z: 4 },
    { id: "torchR", art: TORCH, x: 950, y: 700, scale: 1.0, z: 4 },
    { id: "ankh", art: ANKH, x: 200, y: 480, scale: 0.8, z: 5 },
  ],
  layers: [arena(), txt("names", bigText(["ANÚBIS", "VS", "MEDUSA"], { y: 620, size: 120, gap: 150 })), txt("meter", meter(12))],
  script: [
    play(0, "anubis", "stance"), play(0, "medusa", "stance"),
    fx(0, "fire", { x: 130, y: 700, duration: 4.5, scale: 0.6 }),
    fx(0, "fire", { x: 950, y: 700, duration: 4.5, scale: 0.6 }),
    play(3.0, "anubis", "power"), play(3.0, "medusa", "power"),
    cam(0, { zoom: 1.0, duration: 4.5 }), cam(3.0, { zoom: 1.05, duration: 1.5 }),
  ],
});

// ---- S02 Medusa abre os olhos: o olhar de pedra voa — "CRASH!" ----
scene({
  id: "shot02", dur: 4.5, actors: [ANUBIS, MEDUSA],
  props: [{ id: "gaze", art: GAZE, x: 662, y: 1386, scale: 1.2, z: 5 }],
  layers: [arena(), txt("crash", bigText(["CRASH!"], { y: 1000, size: 170 })), txt("meter", meter(25))],
  tracks: {
    "props.gaze.x": [[1.5, 662], [2.2, 380]],
    "props.gaze.y": [[1.5, 1386], [2.2, 1300]],
    "props.gaze.opacity": [[0, 0], [1.4, 0], [1.5, 1], [2.2, 1], [2.4, 0]],
  },
  script: [
    play(0, "medusa", "power"), play(0, "anubis", "idle"),
    fx(1.5, "lightning", { actor: "medusa", anchor: "head", duration: 0.7, scale: 1.6 }),
    play(2.0, "anubis", "scared"),
    fx(2.2, "impact", { x: 380, y: 1300, duration: 0.6, scale: 1.4 }),
    fx(2.2, "burst", { x: 380, y: 1300, duration: 0.6, scale: 1.5 }),
    cam(1.2, { x: 700, y: 1250, zoom: 1.15, duration: 0.6 }),
    cam(2.6, { x: 540, y: 960, zoom: 1.0, duration: 0.8 }),
  ],
});

// ---- S03 O olhar bate e NÃO petrifica Anúbis: ele é um deus, imune ----
scene({
  id: "shot03", dur: 4, actors: [ANUBIS, MEDUSA],
  props: [{ id: "dust", art: DUST, x: 310, y: 1600, scale: 1.2, z: 4 }],
  layers: [arena(), txt("txt", bigText(["CADA OLHADA", "= + PEDRA"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(30))],
  tracks: { "props.dust.opacity": [[0, 0], [0.9, 0], [1.0, 1], [3.0, 0.6], [3.8, 0]] },
  script: [
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    fx(0.5, "impact", { x: 310, y: 1300, duration: 0.6, scale: 1.4 }),
    fx(0.5, "stars", { x: 310, y: 1300, duration: 0.7, scale: 1.3 }),
    fx(1.0, "dust", { x: 310, y: 1600, duration: 1.2, scale: 1.5 }),
    play(1.2, "medusa", "scared"),
    play(1.2, "anubis", "power"),
    play(2.8, "medusa", "idle"),
  ],
});

// ---- S04 As cobras atacam; Anúbis rebate com o cajado ----
scene({
  id: "shot04", dur: 5,
  actors: [ANUBIS, MEDUSA],
  props: [
    { id: "staff", art: STAFF, x: 380, y: 1396, scale: 1.0, rotation: -50, z: 5 },
    { id: "snake1", art: SNAKE, x: 700, y: 1250, scale: 0.9, z: 5 },
    { id: "snake2", art: SNAKE, x: 740, y: 1400, scale: 0.8, z: 5 },
  ],
  layers: [arena(), txt("txt", bigText(["NÃO OLHE!"], { y: 560, size: 110 })), txt("meter", meter(45))],
  tracks: {
    "props.staff.x": [[0, 380], [2.6, 380], [3.3, 700]],
    "props.staff.y": [[0, 1396], [2.6, 1396], [3.3, 1250]],
    "props.staff.rotation": [[0, -50], [2.6, -50], [3.3, -75]],
    "props.snake1.x": [[0, 700], [1.0, 700], [1.8, 480]],
    "props.snake1.opacity": [[0, 0], [0.8, 0], [1.0, 1], [2.6, 1], [3.0, 0]],
    "props.snake2.x": [[0, 740], [1.2, 740], [2.0, 500]],
    "props.snake2.opacity": [[0, 0], [1.0, 0], [1.2, 1], [2.8, 1], [3.2, 0]],
  },
  script: [
    play(0, "anubis", "point"), play(0, "medusa", "power"),
    play(1.0, "medusa", "scared"),
    play(2.6, "anubis", "power"),
    fx(3.3, "impact", { x: 700, y: 1250, duration: 0.7, scale: 1.6 }),
    play(3.3, "medusa", "knocked"),
    play(4.4, "medusa", "idle"),
  ],
});

// ---- S05 A balança do julgamento: coração contra a pena ----
scene({
  id: "shot05", dur: 4.5, actors: [ANUBIS, MEDUSA],
  props: [{ id: "scales", art: SCALES, x: 662, y: 1180, scale: 0.2, z: 5 }],
  layers: [arena(), txt("txt", bigText(["A BALANÇA PESA", "CORAÇÃO X PENA"], { y: 560, size: 90, gap: 112 })), txt("meter", meter(55))],
  tracks: {
    "props.scales.scale": [[0, 0.2], [2.5, 1.1], [4.0, 1.3]],
    "props.scales.y": [[0, 1250], [2.5, 1180], [4.0, 1160]],
  },
  script: [
    play(0, "anubis", "power"), play(0, "medusa", "idle"),
    { at: 0, action: "particles", preset: "sparks", x: 662, y: 1180, duration: 4.5, rate: 40, color: "#ffd23f" },
    fx(2.5, "lightning", { x: 662, y: 1180, duration: 0.8, scale: 1.5 }),
    fx(3.5, "lightning", { x: 662, y: 1180, duration: 0.6, scale: 1.2 }),
    fx(4.0, "burst", { x: 662, y: 1160, duration: 0.5, scale: 1.2 }),
    play(4.0, "medusa", "scared"),
  ],
});

// ---- S06 Medusa tenta de novo; Anúbis ergue o espelho e o olhar volta ----
scene({
  id: "shot06", dur: 4, actors: [ANUBIS, MEDUSA],
  props: [{ id: "mirror", art: MIRROR, x: 430, y: 1350, scale: 1.0, z: 5 }],
  layers: [arena(), txt("txt", bigText(["VOCÊ SOBREVIVEU"], { y: 560, size: 100 })), txt("meter", meter(60))],
  script: [
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    fx(0.8, "lightning", { x: 430, y: 1350, duration: 0.7, scale: 1.4 }),
    fx(0.8, "impact", { x: 430, y: 1350, duration: 0.5, scale: 1.2 }),
    fx(0.8, "stars", { x: 430, y: 1350, duration: 0.7, scale: 1.3 }),
    fx(0.8, "burst", { x: 430, y: 1350, duration: 0.5, scale: 1.0 }),
    { at: 1.2, actor: "anubis", action: "walkTo", x: 520, y: GROUND, duration: 2.0, clip: "walk" },
    { at: 1.2, actor: "medusa", action: "walkTo", x: 860, y: GROUND, duration: 2.0, clip: "walk" },
    play(3.2, "anubis", "power"),
  ],
});

// ---- S07 Cajado acerta em cheio — "CRASH!" ----
scene({
  id: "shot07", dur: 4.5, actors: [{ ...ANUBIS, x: 480 }, { ...MEDUSA, x: 700 }],
  layers: [arena(), txt("txt", bigText(["CRASH!"], { y: 560, size: 150 })), txt("meter", meter(70))],
  script: [
    play(0, "anubis", "idle"), play(0, "medusa", "idle"),
    { at: 0.8, actor: "anubis", action: "walkTo", x: 600, y: GROUND, duration: 0.7, clip: "run" },
    play(1.5, "anubis", "punch"),
    fx(1.6, "lightning", { x: 520, y: 1400, duration: 0.6, scale: 1.5 }),
    fx(1.6, "impact", { x: 520, y: 1400, duration: 0.6, scale: 1.4 }),
    fx(1.6, "burst", { x: 520, y: 1400, duration: 0.6, scale: 1.5 }),
    fx(1.6, "stars", { x: 520, y: 1400, duration: 0.6, scale: 1.3 }),
    fx(2.0, "lightning", { x: 520, y: 1400, duration: 0.5, scale: 1.2 }),
    play(1.7, "medusa", "knocked"),
    { at: 1.6, action: "shake", duration: 0.4, amount: 14 },
    play(2.8, "medusa", "idle"),
    { at: 3.0, actor: "anubis", action: "walkTo", x: 480, y: GROUND, duration: 0.8, clip: "walk" },
  ],
});

// ---- S08 Anúbis em pose de poder: pedra é coisa de vivo ----
scene({
  id: "shot08", dur: 4, actors: [ANUBIS, MEDUSA],
  layers: [arena(), txt("txt", bigText(["PEDRA É COISA", "DE VIVO"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(75))],
  script: [
    play(0, "anubis", "power"), play(0, "medusa", "power"),
    fx(1.0, "lightning", { actor: "anubis", anchor: "hand", duration: 0.8, scale: 1.3 }),
    fx(1.2, "lightning", { actor: "medusa", anchor: "head", duration: 0.8, scale: 1.3 }),
    set(0, "medusa", "controls.emotion", "determined"),
    set(0, "anubis", "controls.emotion", "determined"),
    cam(0, { x: 540, y: 1100, zoom: 0.92, duration: 4 }),
  ],
});

// ---- S09 Choque: olhar x espelho, explosão, Medusa começa a virar pedra ----
scene({
  id: "shot09", dur: 5, actors: [{ ...ANUBIS, x: 420 }, { ...MEDUSA, x: 660 }],
  props: [
    { id: "staff", art: STAFF, x: 480, y: 1300, scale: 1.0, rotation: -70, z: 5 },
    { id: "gaze", art: GAZE, x: 600, y: 1300, scale: 1.2, rotation: 60, z: 5 },
  ],
  layers: [arena(true), txt("txt", bigText(["ELA VIRA PEDRA"], { y: 560, size: 95 })), txt("meter", meter(85))],
  tracks: {
    "props.staff.x": [[0, 480], [1.8, 540]],
    "props.gaze.x": [[0, 600], [1.8, 540]],
    "props.staff.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
    "props.gaze.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
  },
  script: [
    play(0, "anubis", "power"), play(0, "medusa", "power"),
    fx(2.0, "explosion", { x: 540, y: 1300, duration: 1.2, scale: 3.0 }),
    fx(2.0, "shockwave", { x: 540, y: 1300, duration: 1.0, scale: 2.5 }),
    fx(2.2, "burst", { x: 540, y: 1300, duration: 0.8, scale: 2.0 }),
    { at: 2.0, action: "shake", duration: 0.6, amount: 22 },
    { at: 2.0, action: "particles", preset: "debris", x: 540, y: 1300, duration: 1.5, burst: 40, color: "#8a7a5a" },
    play(3.2, "anubis", "knocked"), play(3.2, "medusa", "knocked"),
  ],
});

// ---- S10 Poeira de pedra baixa: os dois de pé, Medusa rachando ----
scene({
  id: "shot10", dur: 4, actors: [ANUBIS, MEDUSA],
  props: [{ id: "dust", art: STONE_DUST, x: 540, y: 1500, scale: 2.2, z: 4 }],
  layers: [arena(true), txt("txt", bigText(["OS DOIS", "DE PÉ!"], { y: 560, size: 110, gap: 130 })), txt("meter", meter(88))],
  tracks: { "props.dust.opacity": [[0, 1], [2.5, 0.7], [3.8, 0.15]] },
  script: [
    play(0, "anubis", "idle"), play(0, "medusa", "idle"),
    set(0, "anubis", "controls.emotion", "dizzy"),
    set(0, "medusa", "controls.emotion", "dizzy"),
    fx(0.2, "smoke", { x: 540, y: 1500, duration: 2.5, scale: 2.5 }),
    set(3.0, "anubis", "controls.emotion", "determined"),
    set(3.0, "medusa", "controls.emotion", "determined"),
    play(3.0, "anubis", "stance"), play(3.0, "medusa", "stance"),
  ],
});

// ---- S11 Golpe final: Anúbis pesa o coração de Medusa ----
scene({
  id: "shot11", dur: 4.5, actors: [ANUBIS, MEDUSA],
  layers: [arena(true), txt("txt", bigText(["NÃO SOBREVIVEU"], { y: 560, size: 110 })), txt("meter", meter(92))],
  script: [
    play(0, "anubis", "power"), play(0, "medusa", "idle"),
    set(0, "anubis", "controls.emotion", "angry"),
    fx(1.2, "beam", { actor: "anubis", anchor: "hand", x: 380, y: 1300, duration: 0.9, scale: 1.6 }),
    fx(1.2, "lightning", { x: 380, y: 1300, duration: 0.8, scale: 1.8 }),
    play(1.4, "medusa", "knocked"),
    { at: 1.6, actor: "medusa", action: "fall", side: "back", duration: 1.0 },
    play(1.6, "medusa", "down", { duration: 2.7 }),
    { at: 1.3, action: "shake", duration: 0.4, amount: 16 },
    play(3.0, "anubis", "pointUp"),
  ],
});

// ---- S12 Anúbis vence + CTA ----
scene({
  id: "shot12", dur: 5.0, actors: [ANUBIS, MEDUSA],
  props: [
    { id: "ankh", art: ANKH, x: 620, y: 1000, scale: 1.4, rotation: -30, z: 5 },
    { id: "staff", art: STAFF, x: 760, y: 1200, scale: 1.0, rotation: 20, z: 5 },
  ],
  layers: [
    arena(true),
    txt("win", bigText(["ANÚBIS VENCE!"], { y: 420, size: 120 })),
    txt("cta", bigText(["COMENTA A DUPLA!"], { y: 640, size: 58, gap: 76, fill: "#ffffff" })),
    txt("meter", meter(92)),
  ],
  script: [
    play(0, "anubis", "cheer"),
    play(1.5, "anubis", "pointUp"),
    { at: 0.2, actor: "medusa", action: "fall", side: "back", duration: 1.0 },
    play(1.2, "medusa", "down", { duration: 3.8 }),
    fx(0.5, "stars", { actor: "anubis", anchor: "head", duration: 1.5, scale: 1.2 }),
  ],
});

console.log("wrote 14 scenes");
