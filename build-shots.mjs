// Builds all shot scenes for Anubis vs Medusa (animeStudio, 1080x1920, 30fps).
// Narration is muxed later with ffmpeg; scenes render silent.
// Total: 2.0 + 2.0 + 5.0 + 4.5+4.5+4.0+5.0+4.5+4.0+4.5+4.0+5.0+4.0+4.5+5.0 = 62.5 s.
// Winner (original mythology + reference short): ANÚBIS VENCE — Medusa's
// gaze only petrifies mortals; Anubis is a god, immune, and turns her to stone.
import { writeFileSync } from "node:fs";
import { arenaSVG, STAFF, ANKH, SCALES, MIRROR, SNAKE, GAZE, TORCH, FLAME, BOLT_WHITE, DUST, STONE_DUST, STONE_CRUST, STONE_CRACKS, STONE_FRAGMENT, VS_PROP, BANNER_PROP, bigText, meter, vsCardBG, vsCardFG, medusaCard, locationCard } from "./art.mjs";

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

// ---- LUTA: regra de movimento (correção Daniel 2026-12-12) ----
// NINGUÉM luta de costas: walkTo vira o personagem na direção do movimento,
// então recuo/retorno via walkTo mostrava as costas. Todo movimento de luta
// aqui é track "actors.<id>.x/y" (placement, sem flip): o personagem desliza
// ENCARANDO o oponente (face right = Anúbis, face left = Medusa), com clips
// stance/power/punch/knocked/jump/rise e afterimage nos dashes. walkTo só
// restou nos cartões (entrada em cena). Impactos mantidos nos segundos
// originais para não dessincronizar SFX/narração.
const faceR = (at) => ({ at, actor: "anubis", action: "face", direction: "right" });
const faceL = (at) => ({ at, actor: "medusa", action: "face", direction: "left" });
const freeze = (at, actor, duration) => ({ at, actor, action: "freeze", duration });
const afterimage = (at, actor, duration = 0.5) => ({ at, actor, action: "afterimage", duration, count: 5 });
// Medusa petrificada: atriz congelada (freeze) + crosta de pedra subindo
// dos pés (scale [1,y] com origem nos pés) + filter saturate estático por
// shot (schema do ator; sem depender de track de filter). A crosta opaca é
// o efeito principal e garantido.
const crustProp = (x, sy) => ({ id: "crust", art: STONE_CRUST, x, y: GROUND, scale: [1, sy], z: 6 });
const cracksProp = (x) => ({ id: "cracks", art: STONE_CRACKS, x, y: GROUND, scale: 1, z: 7 });
const fragProp = (x, y) => ({ id: "fragment", art: STONE_FRAGMENT, x, y, scale: 1, z: 7 });
const stoneDustProp = (x) => ({ id: "stoneDust", art: STONE_DUST, x, y: 1580, scale: 1.4, z: 7 });

// ---- S01 entrada (narration ~3.7s) — tochas, ankh, medidor PEDRA 12% ----
// Os dois deslizam para a arena ENCARANDO um ao outro e entram em guarda.
scene({
  id: "shot01", dur: 4.5,
  actors: [{ ...ANUBIS, x: 210 }, { ...MEDUSA, x: 870 }],
  props: [
    { id: "flameL", art: FLAME, x: 130, y: 700, scale: 1.0, z: 5 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 5 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 5 },
    { id: "torchL", art: TORCH, x: 130, y: 700, scale: 1.0, z: 4 },
    { id: "torchR", art: TORCH, x: 950, y: 700, scale: 1.0, z: 4 },
    { id: "ankh", art: ANKH, x: 200, y: 480, scale: 0.8, z: 5 },
  ],
  layers: [arena(), txt("names", bigText(["ANÚBIS", "VS", "MEDUSA"], { y: 620, size: 120, gap: 150 })), txt("meter", meter(12))],
  tracks: {
    "actors.anubis.x": [[0, 210], [1.2, 310, "easeOut"], [4.5, 310]],
    "actors.medusa.x": [[0, 870], [1.2, 770, "easeOut"], [4.5, 770]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "stance"),
    fx(0, "fire", { x: 130, y: 700, duration: 4.5, scale: 0.6 }),
    fx(0, "fire", { x: 950, y: 700, duration: 4.5, scale: 0.6 }),
    play(3.0, "anubis", "power"), play(3.0, "medusa", "power"),
    cam(0, { zoom: 1.0, duration: 4.5 }), cam(3.0, { zoom: 1.05, duration: 1.5 }),
  ],
});

// ---- S02 OLHAR DE PEDRA: Medusa abre os olhos (power, avanço encarando),
// o feixe sai dos olhos em 1.5s, viaja e bate em Anúbis em 2.2s; ele segura
// o impacto em guarda (imune), recua deslizando de frente e volta encarando.
scene({
  id: "shot02", dur: 4.5, actors: [ANUBIS, MEDUSA],
  props: [{ id: "gaze", art: GAZE, x: 662, y: 1386, scale: 1.2, z: 5 }],
  layers: [arena(), txt("crash", bigText(["CRASH!"], { y: 1000, size: 170 })), txt("meter", meter(25))],
  tracks: {
    "actors.medusa.x": [[0, 770], [1.2, 770], [1.5, 738, "easeOut"], [4.5, 738]],
    "actors.anubis.x": [[0, 310], [2.2, 310], [2.45, 282, "easeOut"], [2.8, 282], [3.3, 310, "easeInOut"], [4.5, 310]],
    "props.gaze.x": [[1.5, 632], [2.2, 380]],
    "props.gaze.y": [[1.5, 1386], [2.2, 1300]],
    "props.gaze.scale": [[1.5, 0.7], [2.2, 1.35]],
    "props.gaze.opacity": [[0, 0], [1.4, 0], [1.5, 1], [2.2, 1], [2.4, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "medusa", "power"), play(0, "anubis", "stance"),
    fx(1.5, "lightning", { actor: "medusa", anchor: "head", duration: 0.7, scale: 1.6 }),
    fx(2.2, "impact", { x: 380, y: 1300, duration: 0.6, scale: 1.4 }),
    fx(2.2, "burst", { x: 380, y: 1300, duration: 0.6, scale: 1.5 }),
    play(2.2, "anubis", "knocked"),
    play(2.7, "anubis", "power"),
    cam(1.2, { x: 700, y: 1250, zoom: 1.15, duration: 0.6 }),
    cam(2.6, { x: 540, y: 960, zoom: 1.0, duration: 0.8 }),
  ],
});

// ---- S03 O olhar bate e NÃO petrifica Anúbis: ele é um deus, imune ----
// Impacto em 0.5s: Anúbis absorve em guarda, avança encarando em power;
// Medusa recua DE FRENTE (track x, face left) assustada e recompõe a guarda.
scene({
  id: "shot03", dur: 4, actors: [ANUBIS, MEDUSA],
  props: [{ id: "dust", art: DUST, x: 310, y: 1600, scale: 1.2, z: 4 }],
  layers: [arena(), txt("txt", bigText(["CADA OLHADA", "= + PEDRA"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(30))],
  tracks: {
    "actors.anubis.x": [[0, 310], [0.5, 310], [0.7, 292, "easeOut"], [1.2, 292], [2.0, 345, "easeInOut"], [4, 345]],
    "actors.medusa.x": [[0, 738], [1.2, 738], [1.7, 802, "easeOut"], [4, 802]],
    "props.dust.opacity": [[0, 0], [0.9, 0], [1.0, 1], [3.0, 0.6], [3.8, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    fx(0.5, "impact", { x: 345, y: 1300, duration: 0.6, scale: 1.4 }),
    fx(0.5, "stars", { x: 345, y: 1300, duration: 0.7, scale: 1.3 }),
    fx(1.0, "dust", { x: 310, y: 1600, duration: 1.2, scale: 1.5 }),
    play(1.2, "medusa", "scared"),
    play(1.2, "anubis", "power"),
    play(2.8, "medusa", "stance"),
  ],
});

// ---- S04 COBRAS x CAJADO: as cobras avançam (1.8s/2.0s chegam), Anúbis gira
// o cajado (rotation completa) e rebate CADA cobra no contato (fx no frame);
// depois avança encarando e o golpe final do cajado acerta Medusa em 3.3s
// (impacto original), que é jogada para trás encarando e se levanta em guarda.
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
    "actors.anubis.x": [[0, 310], [2.6, 310], [3.1, 385, "easeOut"], [3.8, 385], [4.5, 330, "easeInOut"], [5, 330]],
    "actors.medusa.x": [[0, 770], [3.3, 770], [3.6, 828, "easeOut"], [5, 828]],
    "props.staff.x": [[0, 380], [1.6, 380], [1.8, 465], [2.0, 480], [2.4, 410], [3.1, 500], [3.3, 630], [3.9, 500], [5, 430]],
    "props.staff.y": [[0, 1396], [1.6, 1396], [1.8, 1290], [2.0, 1400], [2.4, 1360], [3.3, 1300], [5, 1360]],
    "props.staff.rotation": [[0, -50], [1.6, -50], [2.2, 310], [2.6, 310], [3.3, 235], [5, 270]],
    "props.snake1.x": [[0, 700], [1.0, 700], [1.8, 480], [2.1, 640, "easeOut"], [5, 640]],
    "props.snake1.y": [[0, 1250], [1.8, 1250], [2.1, 1170], [5, 1170]],
    "props.snake1.rotation": [[0, 0], [1.8, 0], [2.2, -140], [5, -140]],
    "props.snake1.opacity": [[0, 0], [0.8, 0], [1.0, 1], [2.4, 1], [2.8, 0]],
    "props.snake2.x": [[0, 740], [1.2, 740], [2.0, 500], [2.3, 665, "easeOut"], [5, 665]],
    "props.snake2.y": [[0, 1400], [2.0, 1400], [2.3, 1320], [5, 1320]],
    "props.snake2.rotation": [[0, 0], [2.0, 0], [2.4, 150], [5, 150]],
    "props.snake2.opacity": [[0, 0], [1.0, 0], [1.2, 1], [2.6, 1], [3.0, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    play(1.6, "anubis", "punch"),
    fx(1.8, "impact", { x: 540, y: 1200, duration: 0.5, scale: 1.2 }),
    fx(1.8, "stars", { x: 540, y: 1200, duration: 0.5, scale: 1.1 }),
    play(1.95, "anubis", "punch"),
    fx(2.0, "impact", { x: 560, y: 1340, duration: 0.5, scale: 1.2 }),
    fx(2.0, "stars", { x: 560, y: 1340, duration: 0.5, scale: 1.1 }),
    play(2.4, "anubis", "stance"),
    play(2.6, "anubis", "power"),
    play(3.1, "anubis", "punch"),
    fx(3.3, "impact", { x: 700, y: 1300, duration: 0.7, scale: 1.6 }),
    play(3.3, "medusa", "knocked"),
    play(4.2, "medusa", "rise"),
    play(4.6, "medusa", "stance"),
    play(4.0, "anubis", "stance"),
  ],
});

// ---- S05 BALANÇA DO JULGAMENTO: Anúbis avança encarando e ergue a balança
// (sobe + cresce até 2.5s), os pratos oscilam (rotation) coração x pena;
// Medusa recua DE FRENTE em guarda conforme a balança pesa.
scene({
  id: "shot05", dur: 4.5, actors: [ANUBIS, MEDUSA],
  props: [{ id: "scales", art: SCALES, x: 520, y: 1400, scale: 0.2, z: 5 }],
  layers: [arena(), txt("txt", bigText(["A BALANÇA PESA", "CORAÇÃO X PENA"], { y: 560, size: 90, gap: 112 })), txt("meter", meter(55))],
  tracks: {
    "actors.anubis.x": [[0, 310], [2.5, 355, "easeInOut"], [4.5, 355]],
    "actors.medusa.x": [[0, 770], [2.5, 770], [3.3, 838, "easeOut"], [4.5, 838]],
    "props.scales.scale": [[0, 0.2], [2.5, 1.1], [4.0, 1.3]],
    "props.scales.x": [[0, 460], [2.5, 545], [4.5, 545]],
    "props.scales.y": [[0, 1400], [2.5, 1180], [4.0, 1160]],
    "props.scales.rotation": [[0, 0], [2.5, -7], [3.0, 5], [3.5, -3], [4.0, 1], [4.5, 0]],
    "props.scales.opacity": [[0, 0], [0.4, 0], [0.7, 1], [4.5, 1]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "power"), play(0, "medusa", "stance"),
    { at: 0, action: "particles", preset: "sparks", x: 545, y: 1180, duration: 4.5, rate: 40, color: "#ffd23f" },
    fx(2.5, "lightning", { x: 545, y: 1180, duration: 0.8, scale: 1.5 }),
    play(2.5, "medusa", "scared"),
    fx(3.5, "lightning", { x: 545, y: 1180, duration: 0.6, scale: 1.2 }),
    fx(4.0, "burst", { x: 545, y: 1160, duration: 0.5, scale: 1.2 }),
    play(4.0, "medusa", "stance"),
  ],
});

// ---- S06 ESPELHO: Anúbis ergue o espelho ANTES do olhar chegar (0-0.7s),
// o olhar sai da Medusa, bate no espelho em 0.8s (impacto original) e VOLTA,
// atingindo onde ela estava em 1.6s — ela desvia pulando e recua DE FRENTE
// (track x encarando, sem o walkTo de recuo para 860); Anúbis avança
// encarando com o espelho erguido (track x, sem walkTo).
scene({
  id: "shot06", dur: 4, actors: [ANUBIS, MEDUSA],
  props: [
    { id: "mirror", art: MIRROR, x: 430, y: 1520, scale: 0.6, z: 5 },
    { id: "gaze", art: GAZE, x: 700, y: 1386, scale: 1.1, z: 6 },
  ],
  layers: [arena(), txt("txt", bigText(["VOCÊ SOBREVIVEU"], { y: 560, size: 100 })), txt("meter", meter(60))],
  tracks: {
    "actors.anubis.x": [[0, 310], [1.2, 310], [3.2, 520, "easeInOut"], [4, 520]],
    "actors.medusa.x": [[0, 770], [1.3, 770], [1.7, 845, "easeOut"], [2.2, 860, "easeOut"], [4, 860]],
    "actors.medusa.y": [[0, GROUND], [1.3, GROUND], [1.55, GROUND - 130, "easeOut"], [1.9, GROUND, "easeIn"], [4, GROUND]],
    "props.mirror.x": [[0, 430], [1.2, 430], [3.2, 640, "easeInOut"], [4, 640]],
    "props.mirror.y": [[0, 1520], [0.7, 1350, "easeOut"], [4, 1350]],
    "props.mirror.scale": [[0, 0.6], [0.7, 1.0, "backOut"], [4, 1.0]],
    "props.gaze.x": [[0.2, 700], [0.8, 470], [1.6, 745]],
    "props.gaze.y": [[0.2, 1386], [0.8, 1350], [1.6, 1330]],
    "props.gaze.rotation": [[0.2, 180], [0.8, 180], [0.9, 0], [1.6, 0]],
    "props.gaze.opacity": [[0, 0], [0.15, 0], [0.2, 1], [1.6, 1], [1.8, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    fx(0.2, "lightning", { actor: "medusa", anchor: "head", duration: 0.6, scale: 1.4 }),
    fx(0.8, "lightning", { x: 430, y: 1350, duration: 0.7, scale: 1.4 }),
    fx(0.8, "impact", { x: 430, y: 1350, duration: 0.5, scale: 1.2 }),
    fx(0.8, "stars", { x: 430, y: 1350, duration: 0.7, scale: 1.3 }),
    fx(0.8, "burst", { x: 430, y: 1350, duration: 0.5, scale: 1.0 }),
    play(1.3, "medusa", "jump"),
    fx(1.6, "burst", { x: 745, y: 1330, duration: 0.5, scale: 1.1 }),
    play(2.0, "medusa", "stance"),
    play(3.2, "anubis", "power"),
  ],
});

// ---- S07 CAJADO ACERTA: dash encarando (track x + afterimage), golpe de
// cajado (punch + STAFF girando) com impacto em 1.6s no contato; Medusa
// knocked para trás ENCARANDO, levanta em guarda; Anúbis NÃO volta de costas
// (sem o walkTo de retorno para 480) — fica em guarda, recuo curto de frente.
scene({
  id: "shot07", dur: 4.5, actors: [{ ...ANUBIS, x: 480 }, { ...MEDUSA, x: 700 }],
  props: [{ id: "staff", art: STAFF, x: 555, y: 1360, scale: 1.0, rotation: -25, z: 5 }],
  layers: [arena(), txt("txt", bigText(["CRASH!"], { y: 560, size: 150 })), txt("meter", meter(70))],
  tracks: {
    "actors.anubis.x": [[0, 480], [1.0, 480], [1.45, 600, "easeOut"], [2.6, 600], [3.4, 565, "easeInOut"], [4.5, 565]],
    "actors.medusa.x": [[0, 700], [1.6, 700], [2.0, 792, "easeOut"], [2.8, 792], [3.6, 745, "easeInOut"], [4.5, 745]],
    "props.staff.x": [[0, 555], [1.0, 555], [1.45, 665], [1.6, 700], [2.2, 665], [4.5, 640]],
    "props.staff.y": [[0, 1360], [1.45, 1320], [1.6, 1300], [4.5, 1340]],
    "props.staff.rotation": [[0, -25], [1.3, -25], [1.6, -88], [2.2, -55], [4.5, -40]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "stance"),
    afterimage(1.0, "anubis", 0.5),
    play(1.5, "anubis", "punch"),
    fx(1.6, "lightning", { x: 685, y: 1330, duration: 0.6, scale: 1.5 }),
    fx(1.6, "impact", { x: 685, y: 1330, duration: 0.6, scale: 1.4 }),
    fx(1.6, "burst", { x: 685, y: 1330, duration: 0.6, scale: 1.5 }),
    fx(1.6, "stars", { x: 685, y: 1330, duration: 0.6, scale: 1.3 }),
    fx(2.0, "lightning", { x: 685, y: 1330, duration: 0.5, scale: 1.2 }),
    play(1.7, "medusa", "knocked"),
    { at: 1.6, action: "shake", duration: 0.4, amount: 14 },
    play(2.2, "anubis", "stance"),
    play(2.8, "medusa", "rise"),
    play(3.3, "medusa", "stance"),
  ],
});

// ---- S08 Anúbis em pose de poder: pedra é coisa de vivo ----
// Os dois avançam um passo encarando e seguram power; ninguém de costas.
scene({
  id: "shot08", dur: 4, actors: [ANUBIS, MEDUSA],
  layers: [arena(), txt("txt", bigText(["PEDRA É COISA", "DE VIVO"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(75))],
  tracks: {
    "actors.anubis.x": [[0, 310], [1.0, 345, "easeInOut"], [4, 345]],
    "actors.medusa.x": [[0, 770], [1.0, 738, "easeInOut"], [4, 738]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "power"), play(0, "medusa", "power"),
    fx(1.0, "lightning", { actor: "anubis", anchor: "hand", duration: 0.8, scale: 1.3 }),
    fx(1.2, "lightning", { actor: "medusa", anchor: "head", duration: 0.8, scale: 1.3 }),
    set(0, "medusa", "controls.emotion", "determined"),
    set(0, "anubis", "controls.emotion", "determined"),
    cam(0, { x: 540, y: 1100, zoom: 0.92, duration: 4 }),
  ],
});

// ---- S09 CHOQUE olhar x espelho/cajado -> ELA VIRA PEDRA (começo) ----
// Cajado e olhar colidem em 540 e explodem em 2.0s (impacto original); o
// olhar REFLETIDO volta e atinge a Medusa em 2.4s: ela CONGELA na pose
// (freeze até o fim do shot) e a crosta de pedra SOBE dos pés (scale
// [1,0.05]->[1,0.72]) com poeira de pedra — petrificação progressiva.
// Anúbis é jogado para trás encarando, levanta (rise) e volta em guarda.
scene({
  id: "shot09", dur: 5, actors: [{ ...ANUBIS, x: 420 }, { ...MEDUSA, x: 660 }],
  props: [
    { id: "staff", art: STAFF, x: 480, y: 1300, scale: 1.0, rotation: -70, z: 5 },
    { id: "gaze", art: GAZE, x: 600, y: 1300, scale: 1.2, rotation: 60, z: 5 },
    { id: "gazeBack", art: GAZE, x: 540, y: 1300, scale: 1.2, z: 6 },
    crustProp(660, 0.05),
    stoneDustProp(660),
  ],
  layers: [arena(true), txt("txt", bigText(["ELA VIRA PEDRA"], { y: 560, size: 95 })), txt("meter", meter(85))],
  tracks: {
    "actors.anubis.x": [[0, 420], [2.0, 420], [2.4, 358, "easeOut"], [3.4, 358], [4.4, 405, "easeInOut"], [5, 405]],
    "props.staff.x": [[0, 480], [1.8, 540]],
    "props.gaze.x": [[0, 600], [1.8, 540]],
    "props.staff.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
    "props.gaze.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
    "props.gazeBack.x": [[2.0, 540], [2.4, 638]],
    "props.gazeBack.y": [[2.0, 1300], [2.4, 1320]],
    "props.gazeBack.opacity": [[0, 0], [1.95, 0], [2.0, 1], [2.4, 1], [2.55, 0]],
    "props.crust.scale": [[0, [1, 0.05]], [2.4, [1, 0.05]], [3.4, [1, 0.45]], [5.0, [1, 0.72]]],
    "props.crust.opacity": [[0, 0], [2.35, 0], [2.45, 0.97], [5, 0.97]],
    "props.stoneDust.opacity": [[0, 0], [2.4, 0], [2.6, 0.9], [3.6, 0.55], [4.8, 0.25]],
    "props.stoneDust.y": [[2.4, 1600], [5.0, 1420]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "anubis", "power"), play(0, "medusa", "power"),
    fx(2.0, "explosion", { x: 540, y: 1300, duration: 1.2, scale: 3.0 }),
    fx(2.0, "shockwave", { x: 540, y: 1300, duration: 1.0, scale: 2.5 }),
    fx(2.2, "burst", { x: 540, y: 1300, duration: 0.8, scale: 2.0 }),
    { at: 2.0, action: "shake", duration: 0.6, amount: 22 },
    { at: 2.0, action: "particles", preset: "debris", x: 540, y: 1300, duration: 1.5, burst: 40, color: "#8a7a5a" },
    play(2.0, "anubis", "knocked"),
    fx(2.4, "impact", { x: 640, y: 1320, duration: 0.6, scale: 1.4 }),
    fx(2.4, "burst", { x: 640, y: 1320, duration: 0.6, scale: 1.3 }),
    freeze(2.4, "medusa", 2.6),
    fx(2.6, "dust", { x: 660, y: 1600, duration: 1.4, scale: 1.4 }),
    fx(3.6, "dust", { x: 660, y: 1480, duration: 1.2, scale: 1.2 }),
    play(2.9, "anubis", "rise"),
    play(3.4, "anubis", "stance"),
  ],
});

// ---- S10 Poeira baixa: Anúbis de pé em guarda; Medusa JÁ É PEDRA até o
// peito/pescoço, congelada de pé, rachando (crosta 0.72->0.88, rachaduras
// aparecem, fragmento cai, poeira). Ela NÃO se recupera nem volta a lutar.
scene({
  id: "shot10", dur: 4,
  actors: [ANUBIS, { ...MEDUSA, filter: { saturate: 0.4, brightness: 0.95 } }],
  props: [
    { id: "dust", art: STONE_DUST, x: 540, y: 1500, scale: 2.2, z: 4 },
    crustProp(770, 0.72),
    cracksProp(770),
    fragProp(838, 1290),
    stoneDustProp(770),
  ],
  layers: [arena(true), txt("txt", bigText(["OS DOIS", "DE PÉ!"], { y: 560, size: 110, gap: 130 })), txt("meter", meter(88))],
  tracks: {
    "actors.anubis.x": [[0, 310], [1.4, 310], [2.6, 368, "easeInOut"], [4, 368]],
    "props.dust.opacity": [[0, 1], [2.5, 0.7], [3.8, 0.15]],
    "props.crust.scale": [[0, [1, 0.72]], [3.5, [1, 0.88]], [4, [1, 0.88]]],
    "props.crust.opacity": [[0, 0.97], [4, 0.97]],
    "props.cracks.opacity": [[0, 0.25], [2.0, 0.7], [4, 0.95]],
    "props.cracks.scale": [[0, [1, 0.72]], [3.5, [1, 0.88]], [4, [1, 0.88]]],
    "props.fragment.y": [[0, 1290], [2.8, 1290], [3.6, 1610, "easeIn"], [4, 1610]],
    "props.fragment.x": [[0, 838], [2.8, 838], [3.6, 872], [4, 872]],
    "props.fragment.rotation": [[0, 0], [2.8, 0], [3.6, 130], [4, 130]],
    "props.fragment.opacity": [[0, 0], [2.7, 0], [2.85, 1], [4, 1]],
    "props.stoneDust.opacity": [[0, 0.5], [3.6, 0.35], [4, 0.5]],
  },
  script: [
    faceR(0), faceL(0),
    freeze(0, "medusa", 4.0),
    play(0, "anubis", "rise"),
    set(0, "anubis", "controls.emotion", "dizzy"),
    fx(0.2, "smoke", { x: 540, y: 1500, duration: 2.5, scale: 2.5 }),
    play(1.4, "anubis", "stance"),
    set(3.0, "anubis", "controls.emotion", "determined"),
    fx(3.6, "dust", { x: 872, y: 1620, duration: 0.8, scale: 1.0 }),
    play(3.0, "anubis", "power"),
  ],
});

// ---- S11 GOLPE FINAL — a balança pesa o coração e ela vira pedra POR
// COMPLETO: balança sobe, beam em 1.2s (impacto original), a crosta fecha
// sobre a cabeça (0.88->1.0 até 2.6s), a estátua racha/treme, um fragmento
// cai com poeira. Medusa congelada o shot inteiro — nada de fall/down.
scene({
  id: "shot11", dur: 4.5,
  actors: [ANUBIS, { ...MEDUSA, filter: { saturate: 0.15, brightness: 0.93 } }],
  props: [
    { id: "scales", art: SCALES, x: 470, y: 1420, scale: 0.25, z: 5 },
    crustProp(770, 0.88),
    cracksProp(770),
    fragProp(706, 1180),
    stoneDustProp(770),
  ],
  layers: [arena(true), txt("txt", bigText(["NÃO SOBREVIVEU"], { y: 560, size: 110 })), txt("meter", meter(92))],
  tracks: {
    "actors.anubis.x": [[0, 368], [1.2, 400, "easeOut"], [4.5, 400]],
    "props.scales.x": [[0, 470], [1.2, 540], [4.5, 540]],
    "props.scales.y": [[0, 1420], [1.2, 1170, "easeOut"], [4.5, 1150]],
    "props.scales.scale": [[0, 0.25], [1.2, 1.15, "backOut"], [4.5, 1.25]],
    "props.scales.rotation": [[0, 0], [1.2, -8], [1.8, 6], [2.4, -4], [3.0, 2], [4.5, 0]],
    "props.scales.opacity": [[0, 0], [0.3, 0], [0.6, 1], [4.5, 1]],
    "props.crust.scale": [[0, [1, 0.88]], [1.2, [1, 0.88]], [2.6, [1, 1.0]], [4.5, [1, 1.0]]],
    "props.crust.opacity": [[0, 0.97], [2.6, 1], [4.5, 1]],
    "props.crust.rotation": [[0, 0], [2.7, 0], [2.85, -1.4], [3.0, 1.4], [3.15, -0.8], [3.3, 0], [4.5, 0]],
    "props.cracks.opacity": [[0, 0.7], [2.6, 1], [4.5, 1]],
    "props.cracks.scale": [[0, [1, 0.88]], [1.2, [1, 0.88]], [2.6, [1, 1.0]], [4.5, [1, 1.0]]],
    "props.cracks.rotation": [[0, 0], [2.7, 0], [2.85, -1.4], [3.0, 1.4], [3.15, -0.8], [3.3, 0], [4.5, 0]],
    "props.fragment.y": [[0, 1180], [2.9, 1180], [3.7, 1610, "easeIn"], [4.5, 1610]],
    "props.fragment.x": [[0, 706], [2.9, 706], [3.7, 668], [4.5, 668]],
    "props.fragment.rotation": [[0, 0], [2.9, 0], [3.7, -150], [4.5, -150]],
    "props.fragment.opacity": [[0, 0], [2.8, 0], [2.95, 1], [4.5, 1]],
    "props.stoneDust.opacity": [[0, 0.35], [2.6, 0.8], [3.7, 0.6], [4.5, 0.3]],
    "props.stoneDust.y": [[0, 1500], [4.5, 1580]],
  },
  script: [
    faceR(0), faceL(0),
    freeze(0, "medusa", 4.5),
    play(0, "anubis", "power"),
    set(0, "anubis", "controls.emotion", "angry"),
    fx(1.2, "beam", { actor: "anubis", anchor: "hand", x: 400, y: 1300, duration: 0.9, scale: 1.6 }),
    fx(1.2, "lightning", { x: 540, y: 1170, duration: 0.8, scale: 1.8 }),
    { at: 1.3, action: "shake", duration: 0.4, amount: 16 },
    fx(2.6, "dust", { x: 770, y: 1250, duration: 1.2, scale: 1.5 }),
    fx(2.7, "impact", { x: 770, y: 1300, duration: 0.5, scale: 1.1 }),
    fx(3.7, "dust", { x: 668, y: 1620, duration: 0.8, scale: 1.0 }),
    play(3.0, "anubis", "pointUp"),
  ],
});

// ---- S12 ANÚBIS VENCE + CTA: a estátua de pedra da Medusa fica de pé ao
// lado, rachando (fragmento cai, poeira), SEM se mexer e SEM cair de costas
// como personagem vivo. Anúbis comemora encarando a câmera/oponente.
scene({
  id: "shot12", dur: 5.0,
  actors: [ANUBIS, { ...MEDUSA, filter: { saturate: 0, brightness: 0.92 } }],
  props: [
    { id: "ankh", art: ANKH, x: 455, y: 1020, scale: 1.3, rotation: -15, z: 5 },
    { id: "staff", art: STAFF, x: 505, y: 1280, scale: 1.0, rotation: 18, z: 5 },
    crustProp(770, 1.0),
    cracksProp(770),
    fragProp(845, 1240),
    stoneDustProp(770),
  ],
  layers: [
    arena(true),
    txt("win", bigText(["ANÚBIS VENCE!"], { y: 420, size: 120 })),
    txt("cta", bigText(["COMENTA A DUPLA!"], { y: 640, size: 58, gap: 76, fill: "#ffffff" })),
    txt("meter", meter(92)),
  ],
  tracks: {
    "actors.anubis.x": [[0, 310], [1.5, 385, "easeInOut"], [5, 385]],
    "props.crust.opacity": [[0, 1], [5, 1]],
    "props.cracks.opacity": [[0, 1], [5, 1]],
    "props.fragment.y": [[0, 1240], [2.2, 1240], [3.0, 1610, "easeIn"], [5, 1610]],
    "props.fragment.x": [[0, 845], [2.2, 845], [3.0, 885], [5, 885]],
    "props.fragment.rotation": [[0, 0], [2.2, 0], [3.0, 160], [5, 160]],
    "props.fragment.opacity": [[0, 0], [2.1, 0], [2.25, 1], [5, 1]],
    "props.stoneDust.opacity": [[0, 0.3], [3.0, 0.55], [5, 0.2]],
    "props.ankh.y": [[0, 1060], [2.5, 990], [5, 1060]],
    "props.ankh.rotation": [[0, -15], [2.5, 10], [5, -15]],
  },
  script: [
    faceR(0), faceL(0),
    freeze(0, "medusa", 5.0),
    play(0, "anubis", "cheer"),
    play(1.5, "anubis", "pointUp"),
    fx(0.5, "stars", { actor: "anubis", anchor: "head", duration: 1.5, scale: 1.2 }),
    fx(3.0, "dust", { x: 885, y: 1620, duration: 0.9, scale: 1.1 }),
  ],
});

console.log("wrote 14 scenes");
