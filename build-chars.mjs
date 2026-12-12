import { writeFileSync } from "node:fs";
import { cartoonCharacter } from "@anime-studio/kit";

// ANÚBIS — deus egípcio, cabeça de chacal preto, guardião das tumbas.
// Base humana de pele preta; orelhas, focinho, nemes, colar de ouro e ankh
// são injetados por código em customize.mjs (o kit não tem cabeça animal).
const anubis = cartoonCharacter({
  name: "Anubis", build: "man", limbs: "normal", skin: "#14141c",
  hair: "bald", hairColor: "#14141c",
  jaw: "pointy", nose: "long",
  top: "jacket", topColor: "#14141c", top2: "#c9a227",
  bottom: "longSkirt", bottomColor: "#1a1a24",
  shoes: "sandals", shoeColor: "#c9a227",
  necklace: { kind: "chain", color: "#c9a227" },
  eyeColor: "#ffd23f",
});

// MEDUSA — górgona grega, pele verde, cobras no lugar do cabelo.
// Base feminina verde; as cobras, os olhos brilhantes e as escamas são
// injetados por código em customize.mjs.
const medusa = cartoonCharacter({
  name: "Medusa", build: "woman", female: true, limbs: "normal", skin: "#69b455",
  hair: "animeLong", hairColor: "#2f7a2a",
  jaw: "round", nose: "button",
  top: "dress", topColor: "#f5f2ea",
  bottom: "longSkirt", bottomColor: "#f5f2ea",
  shoes: "sandals", shoeColor: "#c9a227",
  earrings: true,
  eyeColor: "#39ff6a",
});

writeFileSync("anubis.toon.json", JSON.stringify(anubis, null, 2));
writeFileSync("medusa.toon.json", JSON.stringify(medusa, null, 2));
console.log("anubis clips:", Object.keys(anubis.clips).length, "medusa clips:", Object.keys(medusa.clips).length);
