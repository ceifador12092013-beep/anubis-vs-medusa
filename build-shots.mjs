// Builds all shot scenes for Anubis vs Medusa (animeStudio, 1080x1920, 30fps).
// Narration is muxed later with ffmpeg; scenes render silent.
// Total: 2.0 + 2.0 + 5.0 + 4.5+4.5+4.0+5.0+4.5+4.0+4.5+4.0+5.0+4.0+4.5+5.0 = 62.5 s.
// Winner (original mythology + reference short): ANÚBIS VENCE — Medusa's
// gaze only petrifies mortals; Anubis is a god, immune, and turns her to stone.
import { writeFileSync } from "node:fs";
import { arenaSVG, STAFF, ANKH, SCALES, MIRROR, SNAKE, GAZE, TORCH, FLAME, BOLT_WHITE, DUST, STONE_DUST, STONE_CRUST, STONE_CRACKS, STONE_FRAGMENT, GOLD_ARC, SOUL_WISP, SAND_SWIRL, EYE_RINGS, VENOM, SNAKE_TRAIL, MIRROR_FLASH, SCALES_BEAM, ANKH_SHIELD, STONE_WAVE, PETRI_FRONT, VS_PROP, BANNER_PROP, bigText, meter, vsCardBG, vsCardFG, medusaCard, locationCard } from "./art.mjs";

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
// CAJADO NA MÃO (correção Daniel 2026-12-12): nada de arma flutuando.
// O cajado é um prop SEGURADO de verdade via ação `grab` do motor: o ponto
// de empunhadura do cabo (0,-62, no meio da faixa preta do cabo) fica preso
// na âncora hand (mão da frente, armF) e o topo (ankh) aponta na direção `angle`
// com direção travada na vertical do corpo (fixed) — o cabo acompanha a mão em stance/power/punch/
// knocked/cheer, e a mão é desenhada POR CIMA do cabo pelo motor.
// Presente em TODOS os shots com Anúbis (00a, 01–12).
const staffProp = (scale = 1.12) => ({ id: "staff", art: STAFF, x: 380, y: 1350, scale, z: 5 });
const grabStaff = (angle = -78) => ({ at: 0, actor: "anubis", action: "grab", prop: "staff", anchor: "hand", fit: [{ point: [0, -62], anchor: "hand" }, { point: [0, -300], angle, fixed: true }] });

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
    staffProp(1.3),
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
    grabStaff(-72),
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
const fragPropN = (id, x, y, scale = 0.8) => ({ id, art: STONE_FRAGMENT, x, y, scale, z: 8 });
const petriFrontProp = (x) => ({ id: "petriFront", art: PETRI_FRONT, x, y: GROUND, scale: 1.05, z: 8 });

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
    staffProp(),
    { id: "soul1", art: SOUL_WISP, x: 150, y: 1450, scale: 0.8, z: 6 },
    { id: "soul2", art: SOUL_WISP, x: 455, y: 1500, scale: 0.6, z: 6 },
    { id: "sand", art: SAND_SWIRL, x: 310, y: 1625, scale: 1.0, z: 6 },
  ],
  layers: [arena(), txt("names", bigText(["ANÚBIS", "VS", "MEDUSA"], { y: 620, size: 120, gap: 150 })), txt("meter", meter(12))],
  tracks: {
    "actors.anubis.x": [[0, 210], [1.2, 310, "easeOut"], [4.5, 310]],
    "actors.medusa.x": [[0, 870], [1.2, 770, "easeOut"], [4.5, 770]],
    "props.soul1.y": [[0, 1450], [4.5, 1180]],
    "props.soul1.opacity": [[0, 0], [0.6, 0.9], [3.8, 0.9], [4.5, 0.3]],
    "props.soul2.y": [[0, 1500], [4.5, 1260]],
    "props.soul2.opacity": [[0, 0], [1.0, 0.8], [4.5, 0.25]],
    "props.sand.x": [[0, 210], [1.2, 310], [4.5, 310]],
    "props.sand.opacity": [[0, 0.9], [2.2, 0.55], [4.5, 0.3]],
    "props.ankh.scale": [[0, 0.8], [2.2, 0.95], [4.5, 0.8]],
  },
  script: [
    grabStaff(-78),
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "stance"),
    fx(0.4, "sparkle", { x: 200, y: 480, duration: 2.2, scale: 1.3, color: "#c9a227", fill: "#ffd23f" }),
    fx(3.0, "aura", { actor: "anubis", duration: 1.5, scale: 1.2, color: "#c9a227", fill: "#ffd23f" }),
    fx(3.0, "aura", { actor: "medusa", duration: 1.5, scale: 1.2, color: "#2f7a2a", fill: "#39ff6a" }),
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
  props: [
    staffProp(),
    { id: "gaze", art: GAZE, x: 662, y: 1386, scale: 1.2, z: 5 },
    { id: "eyeRings", art: EYE_RINGS, x: 700, y: 1245, scale: 0.4, z: 6 },
    { id: "shield", art: ANKH_SHIELD, x: 385, y: 1300, scale: 0.5, z: 6 },
  ],
  layers: [arena(), txt("crash", bigText(["CRASH!"], { y: 1000, size: 170 })), txt("meter", meter(25))],
  tracks: {
    "actors.medusa.x": [[0, 770], [1.2, 770], [1.5, 738, "easeOut"], [4.5, 738]],
    "actors.anubis.x": [[0, 310], [2.2, 310], [2.45, 282, "easeOut"], [2.8, 282], [3.3, 310, "easeInOut"], [4.5, 310]],
    "props.gaze.x": [[1.5, 632], [2.2, 380]],
    "props.gaze.y": [[1.5, 1386], [2.2, 1300]],
    "props.gaze.scale": [[1.5, 0.7], [2.2, 1.35]],
    "props.gaze.opacity": [[0, 0], [1.4, 0], [1.5, 1], [2.2, 1], [2.4, 0]],
    "props.eyeRings.scale": [[0.7, 0.35], [1.5, 1.25], [2.2, 1.6]],
    "props.eyeRings.opacity": [[0, 0], [0.65, 0], [0.8, 1], [1.9, 0.9], [2.3, 0]],
    "props.shield.scale": [[2.0, 0.5], [2.25, 1.15, "backOut"], [3.4, 1.0], [4.5, 0.9]],
    "props.shield.opacity": [[0, 0], [2.05, 0], [2.2, 1], [3.8, 0.85], [4.5, 0.35]],
  },
  script: [
    grabStaff(-78),
    faceR(0), faceL(0),
    play(0, "medusa", "power"), play(0, "anubis", "stance"),
    fx(1.5, "lightning", { actor: "medusa", anchor: "head", to: [385, 1300], duration: 0.7, scale: 1.6, color: "#39ff6a", fill: "#d2ffd9" }),
    fx(2.2, "impact", { x: 385, y: 1300, duration: 0.6, scale: 1.4, color: "#c9a227", fill: "#ffd23f" }),
    fx(2.2, "sparkle", { x: 385, y: 1300, duration: 0.8, scale: 1.5, color: "#c9a227", fill: "#ffd23f" }),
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
  props: [
    staffProp(),
    { id: "dust", art: DUST, x: 310, y: 1600, scale: 1.2, z: 4 },
    { id: "shield", art: ANKH_SHIELD, x: 385, y: 1300, scale: 1.0, z: 6 },
    { id: "sand", art: SAND_SWIRL, x: 330, y: 1625, scale: 1.1, z: 6 },
    { id: "soul", art: SOUL_WISP, x: 205, y: 1380, scale: 0.7, z: 6 },
  ],
  layers: [arena(), txt("txt", bigText(["CADA OLHADA", "= + PEDRA"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(30))],
  tracks: {
    "actors.anubis.x": [[0, 310], [0.5, 310], [0.7, 292, "easeOut"], [1.2, 292], [2.0, 345, "easeInOut"], [4, 345]],
    "actors.medusa.x": [[0, 738], [1.2, 738], [1.7, 802, "easeOut"], [4, 802]],
    "props.dust.opacity": [[0, 0], [0.9, 0], [1.0, 1], [3.0, 0.6], [3.8, 0]],
    "props.shield.opacity": [[0, 0.95], [1.6, 0.9], [3.2, 0.45], [4, 0.2]],
    "props.shield.scale": [[0, 1.05], [0.6, 1.2], [2.0, 1.0], [4, 0.95]],
    "props.sand.opacity": [[0, 0.35], [1.2, 0.9], [4, 0.4]],
    "props.soul.y": [[0, 1380], [4, 1120]],
    "props.soul.opacity": [[0, 0], [0.8, 0.9], [4, 0.3]],
  },
  script: [
    grabStaff(-78),
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    fx(0.5, "impact", { x: 385, y: 1300, duration: 0.6, scale: 1.4, color: "#c9a227", fill: "#ffd23f" }),
    fx(0.5, "smoke", { x: 430, y: 1280, duration: 1.1, scale: 1.2, color: "#2f7a2a", fill: "#39ff6a" }),
    fx(1.0, "dust", { x: 330, y: 1600, duration: 1.2, scale: 1.5, color: "#c9a227", fill: "#d9b96a" }),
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
    staffProp(),
    { id: "snake1", art: SNAKE, x: 700, y: 1250, scale: 0.9, z: 5 },
    { id: "snake2", art: SNAKE, x: 740, y: 1400, scale: 0.8, z: 5 },
    { id: "trail1", art: SNAKE_TRAIL, x: 610, y: 1240, scale: 1.0, z: 6 },
    { id: "trail2", art: SNAKE_TRAIL, x: 640, y: 1390, scale: 0.9, z: 6 },
    { id: "venom", art: VENOM, x: 700, y: 1180, scale: 0.8, z: 6 },
    { id: "arc1", art: GOLD_ARC, x: 470, y: 1240, scale: 0.9, rotation: -30, z: 6 },
    { id: "arc2", art: GOLD_ARC, x: 500, y: 1360, scale: 0.9, rotation: 40, z: 6 },
    { id: "arc3", art: GOLD_ARC, x: 590, y: 1300, scale: 1.25, rotation: -10, z: 6 },
  ],
  layers: [arena(), txt("txt", bigText(["NÃO OLHE!"], { y: 560, size: 110 })), txt("meter", meter(45))],
  tracks: {
    "actors.anubis.x": [[0, 310], [2.6, 310], [3.1, 385, "easeOut"], [3.8, 385], [4.5, 330, "easeInOut"], [5, 330]],
    "actors.medusa.x": [[0, 770], [3.3, 770], [3.6, 828, "easeOut"], [5, 828]],
    "props.snake1.x": [[0, 700], [1.0, 700], [1.8, 480], [2.1, 640, "easeOut"], [5, 640]],
    "props.snake1.y": [[0, 1250], [1.8, 1250], [2.1, 1170], [5, 1170]],
    "props.snake1.rotation": [[0, 0], [1.8, 0], [2.2, -140], [5, -140]],
    "props.snake1.opacity": [[0, 0], [0.8, 0], [1.0, 1], [2.4, 1], [2.8, 0]],
    "props.snake2.x": [[0, 740], [1.2, 740], [2.0, 500], [2.3, 665, "easeOut"], [5, 665]],
    "props.snake2.y": [[0, 1400], [2.0, 1400], [2.3, 1320], [5, 1320]],
    "props.snake2.rotation": [[0, 0], [2.0, 0], [2.4, 150], [5, 150]],
    "props.snake2.opacity": [[0, 0], [1.0, 0], [1.2, 1], [2.6, 1], [3.0, 0]],
    "props.trail1.opacity": [[0, 0], [1.0, 0], [1.3, 0.9], [1.9, 0.9], [2.3, 0]],
    "props.trail2.opacity": [[0, 0], [1.2, 0], [1.5, 0.9], [2.1, 0.9], [2.5, 0]],
    "props.venom.opacity": [[0, 0], [0.9, 0], [1.2, 0.9], [2.6, 0.7], [3.4, 0]],
    "props.arc1.opacity": [[0, 0], [1.65, 0], [1.8, 1], [2.05, 0]],
    "props.arc1.rotation": [[1.65, -70], [1.95, 25]],
    "props.arc2.opacity": [[0, 0], [1.9, 0], [2.0, 1], [2.3, 0]],
    "props.arc2.rotation": [[1.9, 80], [2.2, -15]],
    "props.arc3.opacity": [[0, 0], [3.1, 0], [3.3, 1], [3.7, 0]],
    "props.arc3.rotation": [[3.1, -65], [3.5, 30]],
  },
  script: [
    grabStaff(-70),
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    play(1.6, "anubis", "punch"),
    fx(1.8, "impact", { x: 500, y: 1220, duration: 0.5, scale: 1.2, color: "#c9a227", fill: "#ffd23f" }),
    fx(1.8, "sparkle", { x: 500, y: 1220, duration: 0.5, scale: 1.1, color: "#c9a227", fill: "#ffd23f" }),
    play(1.95, "anubis", "punch"),
    fx(2.0, "impact", { x: 520, y: 1360, duration: 0.5, scale: 1.2, color: "#c9a227", fill: "#ffd23f" }),
    fx(2.0, "smoke", { x: 560, y: 1340, duration: 0.7, scale: 0.9, color: "#2f7a2a", fill: "#39ff6a" }),
    play(2.4, "anubis", "stance"),
    play(2.6, "anubis", "power"),
    play(3.1, "anubis", "punch"),
    fx(3.3, "impact", { x: 690, y: 1300, duration: 0.7, scale: 1.6, color: "#c9a227", fill: "#ffd23f" }),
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
  props: [
    staffProp(),
    { id: "scales", art: SCALES, x: 520, y: 1400, scale: 0.2, z: 5 },
    { id: "beam", art: SCALES_BEAM, x: 545, y: 1240, scale: 0.7, z: 6 },
    { id: "soul1", art: SOUL_WISP, x: 420, y: 1480, scale: 0.7, z: 6 },
    { id: "soul2", art: SOUL_WISP, x: 665, y: 1520, scale: 0.55, z: 6 },
  ],
  layers: [arena(), txt("txt", bigText(["A BALANÇA PESA", "CORAÇÃO X PENA"], { y: 560, size: 90, gap: 112 })), txt("meter", meter(55))],
  tracks: {
    "actors.anubis.x": [[0, 310], [2.5, 355, "easeInOut"], [4.5, 355]],
    "actors.medusa.x": [[0, 770], [2.5, 770], [3.3, 838, "easeOut"], [4.5, 838]],
    "props.scales.scale": [[0, 0.2], [2.5, 1.1], [4.0, 1.3]],
    "props.scales.x": [[0, 460], [2.5, 545], [4.5, 545]],
    "props.scales.y": [[0, 1400], [2.5, 1180], [4.0, 1160]],
    "props.scales.rotation": [[0, 0], [2.5, -7], [3.0, 5], [3.5, -3], [4.0, 1], [4.5, 0]],
    "props.scales.opacity": [[0, 0], [0.4, 0], [0.7, 1], [4.5, 1]],
    "props.beam.opacity": [[0, 0], [1.8, 0], [2.5, 0.95], [4.5, 0.8]],
    "props.beam.scale": [[1.8, [0.45, 0.7]], [2.5, [0.8, 0.95]], [4.5, [0.85, 1.0]]],
    "props.soul1.y": [[0, 1480], [4.5, 1160]],
    "props.soul1.opacity": [[0, 0], [1.2, 0.9], [4.5, 0.35]],
    "props.soul2.y": [[0, 1520], [4.5, 1220]],
    "props.soul2.opacity": [[0, 0], [1.8, 0.85], [4.5, 0.3]],
  },
  script: [
    grabStaff(-84),
    faceR(0), faceL(0),
    play(0, "anubis", "power"), play(0, "medusa", "stance"),
    { at: 0, action: "particles", preset: "sparks", x: 545, y: 1180, duration: 4.5, rate: 40, color: "#ffd23f" },
    fx(0.8, "magicCircle", { x: 545, y: 1580, duration: 3.7, scale: 1.6, color: "#c9a227", fill: "#ffd23f" }),
    fx(2.5, "beam", { x: 545, y: 900, to: [545, 1560], duration: 0.9, scale: 1.5, color: "#c9a227", fill: "#ffd23f" }),
    play(2.5, "medusa", "scared"),
    fx(3.5, "sparkle", { x: 660, y: 1080, duration: 0.7, scale: 1.2, color: "#ffffff", fill: "#ffd23f" }),
    fx(4.0, "burst", { x: 545, y: 1160, duration: 0.5, scale: 1.2, color: "#c9a227", fill: "#ffd23f" }),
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
    staffProp(),
    { id: "mirror", art: MIRROR, x: 430, y: 1520, scale: 0.6, z: 5 },
    { id: "gaze", art: GAZE, x: 700, y: 1386, scale: 1.1, z: 6 },
    { id: "eyeRings", art: EYE_RINGS, x: 702, y: 1245, scale: 0.4, z: 6 },
    { id: "flash", art: MIRROR_FLASH, x: 430, y: 1350, scale: 0.4, z: 7 },
    { id: "venom", art: VENOM, x: 770, y: 1460, scale: 0.9, z: 6 },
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
    "props.eyeRings.scale": [[0, 0.35], [0.5, 1.2], [1.0, 1.5]],
    "props.eyeRings.opacity": [[0, 0.9], [0.7, 0.9], [1.1, 0]],
    "props.flash.scale": [[0.7, 0.35], [0.85, 1.25, "backOut"], [1.5, 0.9]],
    "props.flash.opacity": [[0, 0], [0.72, 0], [0.82, 1], [1.35, 0.9], [1.7, 0]],
    "props.flash.rotation": [[0.7, 0], [1.7, 55]],
    "props.venom.opacity": [[0, 0], [1.55, 0], [1.75, 0.9], [4, 0.35]],
  },
  script: [
    grabStaff(-78),
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "power"),
    fx(0.2, "lightning", { actor: "medusa", anchor: "head", to: [430, 1350], duration: 0.6, scale: 1.4, color: "#39ff6a", fill: "#d2ffd9" }),
    fx(0.8, "lightning", { x: 430, y: 1350, to: [745, 1330], duration: 0.7, scale: 1.4, color: "#39ff6a", fill: "#ffffff" }),
    fx(0.8, "sparkle", { x: 430, y: 1350, duration: 0.7, scale: 1.5, color: "#ffffff", fill: "#ffd23f" }),
    play(1.3, "medusa", "jump"),
    fx(1.6, "smoke", { x: 760, y: 1420, duration: 0.9, scale: 1.2, color: "#2f7a2a", fill: "#39ff6a" }),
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
  props: [
    staffProp(),
    { id: "arc", art: GOLD_ARC, x: 620, y: 1280, scale: 1.35, rotation: -40, z: 6 },
    { id: "sand", art: SAND_SWIRL, x: 560, y: 1625, scale: 1.15, z: 6 },
  ],
  layers: [arena(), txt("txt", bigText(["CRASH!"], { y: 560, size: 150 })), txt("meter", meter(70))],
  tracks: {
    "actors.anubis.x": [[0, 480], [1.0, 480], [1.45, 600, "easeOut"], [2.6, 600], [3.4, 565, "easeInOut"], [4.5, 565]],
    "actors.medusa.x": [[0, 700], [1.6, 700], [2.0, 792, "easeOut"], [2.8, 792], [3.6, 745, "easeInOut"], [4.5, 745]],
    "props.arc.opacity": [[0, 0], [1.35, 0], [1.6, 1], [2.05, 0]],
    "props.arc.rotation": [[1.35, -80], [1.85, 35]],
    "props.sand.x": [[0, 480], [1.45, 600], [4.5, 565]],
    "props.sand.opacity": [[0, 0.3], [1.45, 0.95], [3.0, 0.5], [4.5, 0.25]],
  },
  script: [
    grabStaff(-68),
    faceR(0), faceL(0),
    play(0, "anubis", "stance"), play(0, "medusa", "stance"),
    afterimage(1.0, "anubis", 0.5),
    play(1.5, "anubis", "punch"),
    fx(1.6, "impact", { x: 685, y: 1330, duration: 0.6, scale: 1.5, color: "#c9a227", fill: "#ffd23f" }),
    fx(1.6, "burst", { x: 685, y: 1330, duration: 0.6, scale: 1.4, color: "#c9a227", fill: "#ffd23f" }),
    fx(1.6, "shockwave", { x: 640, y: 1580, duration: 0.8, scale: 1.6, color: "#c9a227", fill: "#d9b96a" }),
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
  props: [
    staffProp(),
    { id: "soul1", art: SOUL_WISP, x: 190, y: 1420, scale: 0.75, z: 6 },
    { id: "soul2", art: SOUL_WISP, x: 465, y: 1460, scale: 0.55, z: 6 },
    { id: "sand", art: SAND_SWIRL, x: 345, y: 1625, scale: 1.1, z: 6 },
    { id: "venom", art: VENOM, x: 760, y: 1500, scale: 1.0, z: 6 },
    { id: "eyeRings", art: EYE_RINGS, x: 672, y: 1245, scale: 0.5, z: 6 },
  ],
  layers: [arena(), txt("txt", bigText(["PEDRA É COISA", "DE VIVO"], { y: 560, size: 100, gap: 125 })), txt("meter", meter(75))],
  tracks: {
    "actors.anubis.x": [[0, 310], [1.0, 345, "easeInOut"], [4, 345]],
    "actors.medusa.x": [[0, 770], [1.0, 738, "easeInOut"], [4, 738]],
    "props.soul1.y": [[0, 1420], [4, 1140]],
    "props.soul2.y": [[0, 1460], [4, 1200]],
    "props.soul1.opacity": [[0, 0.9], [4, 0.4]],
    "props.soul2.opacity": [[0, 0.8], [4, 0.35]],
    "props.venom.opacity": [[0, 0.35], [2.0, 0.9], [4, 0.6]],
    "props.eyeRings.scale": [[0.8, 0.4], [1.8, 1.15], [3.2, 1.4]],
    "props.eyeRings.opacity": [[0, 0], [0.9, 0], [1.2, 0.95], [3.4, 0.8], [4, 0.4]],
  },
  script: [
    grabStaff(-84),
    faceR(0), faceL(0),
    play(0, "anubis", "power"), play(0, "medusa", "power"),
    fx(0.6, "aura", { actor: "anubis", duration: 3.2, scale: 1.35, color: "#14141c", fill: "#ffd23f" }),
    fx(0.8, "aura", { actor: "medusa", duration: 3.2, scale: 1.3, color: "#2f7a2a", fill: "#39ff6a" }),
    fx(1.0, "sparkle", { actor: "anubis", anchor: "hand", duration: 1.2, scale: 1.3, color: "#c9a227", fill: "#ffd23f" }),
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
    staffProp(),
    { id: "arc", art: GOLD_ARC, x: 520, y: 1270, scale: 1.3, rotation: -30, z: 6 },
    { id: "gaze", art: GAZE, x: 600, y: 1300, scale: 1.2, rotation: 60, z: 5 },
    { id: "eyeRings", art: EYE_RINGS, x: 592, y: 1245, scale: 0.5, z: 6 },
    { id: "gazeBack", art: GAZE, x: 540, y: 1300, scale: 1.2, z: 6 },
    crustProp(660, 0.05),
    cracksProp(660),
    petriFrontProp(660),
    { id: "stoneWave", art: STONE_WAVE, x: 660, y: 1360, scale: 0.4, z: 7 },
    fragPropN("frag1", 600, 1450, 0.7),
    fragPropN("frag2", 728, 1380, 0.55),
    stoneDustProp(660),
  ],
  layers: [arena(true), txt("txt", bigText(["ELA VIRA PEDRA"], { y: 560, size: 95 })), txt("meter", meter(85))],
  tracks: {
    "actors.anubis.x": [[0, 420], [2.0, 420], [2.4, 358, "easeOut"], [3.4, 358], [4.4, 405, "easeInOut"], [5, 405]],
    "props.arc.opacity": [[0, 0], [1.5, 0], [1.85, 1], [2.25, 0]],
    "props.arc.rotation": [[1.5, -75], [2.1, 30]],
    "props.eyeRings.scale": [[0, 0.45], [1.2, 1.15], [1.9, 1.4]],
    "props.eyeRings.opacity": [[0, 0.95], [1.9, 0.9], [2.15, 0]],
    "props.gaze.x": [[0, 600], [1.8, 540]],
    "props.gaze.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
    "props.gazeBack.x": [[2.0, 540], [2.4, 638]],
    "props.gazeBack.y": [[2.0, 1300], [2.4, 1320]],
    "props.gazeBack.opacity": [[0, 0], [1.95, 0], [2.0, 1], [2.4, 1], [2.55, 0]],
    "props.crust.scale": [[0, [1, 0.05]], [2.4, [1, 0.05]], [3.0, [1, 0.34]], [3.8, [1, 0.55]], [5.0, [1, 0.72]]],
    "props.crust.opacity": [[0, 0], [2.35, 0], [2.45, 0.97], [5, 0.97]],
    "props.cracks.scale": [[0, [1, 0.05]], [2.4, [1, 0.05]], [3.8, [1, 0.55]], [5.0, [1, 0.72]]],
    "props.cracks.opacity": [[0, 0], [2.9, 0], [3.4, 0.65], [5, 0.9]],
    "props.petriFront.y": [[0, GROUND], [2.4, GROUND], [3.0, 1456], [3.8, 1343], [5.0, 1251]],
    "props.petriFront.opacity": [[0, 0], [2.35, 0], [2.5, 1], [5, 1]],
    "props.stoneWave.scale": [[2.4, 0.35], [3.1, 1.5], [4.2, 2.0]],
    "props.stoneWave.opacity": [[0, 0], [2.38, 0], [2.5, 0.95], [3.6, 0.55], [4.6, 0]],
    "props.frag1.y": [[0, 1450], [3.5, 1450], [4.2, 1615, "easeIn"], [5, 1615]],
    "props.frag1.x": [[0, 600], [3.5, 600], [4.2, 566], [5, 566]],
    "props.frag1.rotation": [[0, 0], [3.5, 0], [4.2, -140], [5, -140]],
    "props.frag1.opacity": [[0, 0], [3.4, 0], [3.55, 1], [5, 1]],
    "props.frag2.y": [[0, 1380], [4.1, 1380], [4.8, 1615, "easeIn"], [5, 1615]],
    "props.frag2.x": [[0, 728], [4.1, 728], [4.8, 762], [5, 762]],
    "props.frag2.rotation": [[0, 0], [4.1, 0], [4.8, 160], [5, 160]],
    "props.frag2.opacity": [[0, 0], [4.0, 0], [4.15, 1], [5, 1]],
    "props.stoneDust.opacity": [[0, 0], [2.4, 0], [2.6, 0.95], [3.6, 0.7], [4.8, 0.4]],
    "props.stoneDust.y": [[2.4, 1600], [3.4, 1460], [5.0, 1300]],
  },
  script: [
    grabStaff(-62),
    faceR(0), faceL(0),
    play(0, "anubis", "power"), play(0, "medusa", "power"),
    fx(1.8, "lightning", { x: 600, y: 1280, to: [540, 1300], duration: 0.4, scale: 1.3, color: "#39ff6a", fill: "#d2ffd9" }),
    fx(2.0, "explosion", { x: 540, y: 1300, duration: 1.2, scale: 3.0, color: "#c9a227", fill: "#39ff6a" }),
    fx(2.0, "shockwave", { x: 540, y: 1300, duration: 1.0, scale: 2.5, color: "#ffd23f", fill: "#39ff6a" }),
    fx(2.2, "burst", { x: 540, y: 1300, duration: 0.8, scale: 2.0, color: "#c9a227", fill: "#ffd23f" }),
    { at: 2.0, action: "shake", duration: 0.6, amount: 22 },
    { at: 2.0, action: "particles", preset: "debris", x: 540, y: 1300, duration: 1.5, burst: 40, color: "#8a7a5a" },
    play(2.0, "anubis", "knocked"),
    fx(2.4, "impact", { x: 640, y: 1320, duration: 0.6, scale: 1.4, color: "#39ff6a", fill: "#9a97a3" }),
    fx(2.4, "shockwave", { x: 660, y: 1500, duration: 1.0, scale: 1.8, color: "#9a97a3", fill: "#6f6c75" }),
    freeze(2.4, "medusa", 2.6),
    fx(2.6, "dust", { x: 660, y: 1600, duration: 1.4, scale: 1.4, color: "#6f6c75", fill: "#9a97a3" }),
    fx(3.4, "dust", { x: 660, y: 1420, duration: 1.2, scale: 1.25, color: "#6f6c75", fill: "#9a97a3" }),
    fx(4.2, "dust", { x: 566, y: 1620, duration: 0.7, scale: 0.9, color: "#6f6c75", fill: "#9a97a3" }),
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
    staffProp(),
    { id: "dust", art: STONE_DUST, x: 540, y: 1500, scale: 2.2, z: 4 },
    crustProp(770, 0.72),
    cracksProp(770),
    petriFrontProp(770),
    fragProp(838, 1290),
    fragPropN("frag2", 702, 1360, 0.6),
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
    "props.stoneDust.opacity": [[0, 0.6], [3.6, 0.5], [4, 0.65]],
    "props.petriFront.y": [[0, 1251], [3.5, 1165], [4, 1165]],
    "props.petriFront.opacity": [[0, 1], [4, 1]],
    "props.frag2.y": [[0, 1360], [1.9, 1360], [2.6, 1615, "easeIn"], [4, 1615]],
    "props.frag2.x": [[0, 702], [1.9, 702], [2.6, 668], [4, 668]],
    "props.frag2.rotation": [[0, 0], [1.9, 0], [2.6, -150], [4, -150]],
    "props.frag2.opacity": [[0, 0], [1.8, 0], [1.95, 1], [4, 1]],
  },
  script: [
    grabStaff(-78),
    faceR(0), faceL(0),
    freeze(0, "medusa", 4.0),
    play(0, "anubis", "rise"),
    set(0, "anubis", "controls.emotion", "dizzy"),
    fx(0.2, "smoke", { x: 540, y: 1500, duration: 2.5, scale: 2.5 }),
    play(1.4, "anubis", "stance"),
    set(3.0, "anubis", "controls.emotion", "determined"),
    fx(2.6, "dust", { x: 668, y: 1620, duration: 0.8, scale: 0.9, color: "#6f6c75", fill: "#9a97a3" }),
    fx(3.6, "dust", { x: 872, y: 1620, duration: 0.8, scale: 1.0, color: "#6f6c75", fill: "#9a97a3" }),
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
    staffProp(),
    { id: "scales", art: SCALES, x: 470, y: 1420, scale: 0.25, z: 5 },
    { id: "beam", art: SCALES_BEAM, x: 770, y: 1220, scale: 0.8, z: 6 },
    crustProp(770, 0.88),
    cracksProp(770),
    petriFrontProp(770),
    { id: "stoneWave", art: STONE_WAVE, x: 770, y: 1320, scale: 0.5, z: 7 },
    fragProp(706, 1180),
    fragPropN("frag2", 842, 1260, 0.65),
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
    "props.stoneDust.opacity": [[0, 0.45], [2.6, 0.95], [3.7, 0.75], [4.5, 0.4]],
    "props.stoneDust.y": [[0, 1400], [2.6, 1180], [4.5, 1500]],
    "props.beam.opacity": [[0, 0], [1.1, 0], [1.3, 0.95], [2.8, 0.9], [3.6, 0.35], [4.5, 0.15]],
    "props.beam.scale": [[1.1, [0.5, 0.8]], [1.6, [0.9, 1.0]], [4.5, [0.9, 1.0]]],
    "props.petriFront.y": [[0, 1165], [1.2, 1165], [2.6, 1100], [4.5, 1100]],
    "props.petriFront.opacity": [[0, 1], [2.6, 1], [3.1, 0.55], [4.5, 0.25]],
    "props.stoneWave.scale": [[2.5, 0.45], [3.2, 1.6], [4.5, 2.1]],
    "props.stoneWave.opacity": [[0, 0], [2.48, 0], [2.62, 0.95], [3.8, 0.5], [4.5, 0.15]],
    "props.frag2.y": [[0, 1260], [3.3, 1260], [4.05, 1615, "easeIn"], [4.5, 1615]],
    "props.frag2.x": [[0, 842], [3.3, 842], [4.05, 880], [4.5, 880]],
    "props.frag2.rotation": [[0, 0], [3.3, 0], [4.05, 150], [4.5, 150]],
    "props.frag2.opacity": [[0, 0], [3.2, 0], [3.35, 1], [4.5, 1]],
  },
  script: [
    grabStaff(-84),
    faceR(0), faceL(0),
    freeze(0, "medusa", 4.5),
    play(0, "anubis", "power"),
    set(0, "anubis", "controls.emotion", "angry"),
    fx(1.2, "beam", { x: 540, y: 1170, to: [770, 1220], duration: 1.1, scale: 1.7, color: "#c9a227", fill: "#ffd23f" }),
    fx(1.2, "magicCircle", { x: 770, y: 1580, duration: 2.2, scale: 1.7, color: "#c9a227", fill: "#ffd23f" }),
    { at: 1.3, action: "shake", duration: 0.4, amount: 16 },
    fx(2.6, "dust", { x: 770, y: 1180, duration: 1.2, scale: 1.6, color: "#6f6c75", fill: "#9a97a3" }),
    fx(2.7, "impact", { x: 770, y: 1300, duration: 0.5, scale: 1.1, color: "#6f6c75", fill: "#9a97a3" }),
    fx(2.7, "shockwave", { x: 770, y: 1500, duration: 0.9, scale: 1.7, color: "#9a97a3", fill: "#6f6c75" }),
    fx(3.7, "dust", { x: 668, y: 1620, duration: 0.8, scale: 1.0, color: "#6f6c75", fill: "#9a97a3" }),
    fx(4.05, "dust", { x: 880, y: 1620, duration: 0.7, scale: 0.9, color: "#6f6c75", fill: "#9a97a3" }),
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
    staffProp(1.18),
    { id: "soul1", art: SOUL_WISP, x: 180, y: 1400, scale: 0.8, z: 6 },
    { id: "soul2", art: SOUL_WISP, x: 540, y: 1460, scale: 0.6, z: 6 },
    { id: "sand", art: SAND_SWIRL, x: 385, y: 1625, scale: 1.15, z: 6 },
    crustProp(770, 1.0),
    cracksProp(770),
    fragProp(845, 1240),
    fragPropN("frag2", 700, 1330, 0.6),
    stoneDustProp(770),
  ],
  layers: [
    arena(true),
    txt("win", bigText(["ANÚBIS VENCE!"], { y: 420, size: 120 })),
    txt("cta", bigText(["COMENTA A PRÓXIMA BATALHA!"], { y: 640, size: 46, gap: 76, fill: "#ffffff", sw: 8 })),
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
    "props.soul1.y": [[0, 1400], [5, 1080]],
    "props.soul1.opacity": [[0, 0.9], [5, 0.35]],
    "props.soul2.y": [[0, 1460], [5, 1160]],
    "props.soul2.opacity": [[0, 0.8], [5, 0.3]],
    "props.frag2.y": [[0, 1330], [3.4, 1330], [4.15, 1615, "easeIn"], [5, 1615]],
    "props.frag2.x": [[0, 700], [3.4, 700], [4.15, 664], [5, 664]],
    "props.frag2.rotation": [[0, 0], [3.4, 0], [4.15, -150], [5, -150]],
    "props.frag2.opacity": [[0, 0], [3.3, 0], [3.45, 1], [5, 1]],
  },
  script: [
    grabStaff(-80),
    faceR(0), faceL(0),
    freeze(0, "medusa", 5.0),
    play(0, "anubis", "cheer"),
    play(1.5, "anubis", "pointUp"),
    fx(0.5, "sparkle", { actor: "anubis", anchor: "hand", duration: 2.0, scale: 1.4, color: "#c9a227", fill: "#ffd23f" }),
    fx(0.8, "aura", { actor: "anubis", duration: 3.5, scale: 1.3, color: "#14141c", fill: "#ffd23f" }),
    fx(3.0, "dust", { x: 885, y: 1620, duration: 0.9, scale: 1.1, color: "#6f6c75", fill: "#9a97a3" }),
    fx(4.15, "dust", { x: 664, y: 1620, duration: 0.7, scale: 0.9, color: "#6f6c75", fill: "#9a97a3" }),
  ],
});

console.log("wrote 14 scenes");
