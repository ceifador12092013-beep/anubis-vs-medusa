import { readFileSync, readdirSync } from "node:fs";
import { parseScene, compileScene, parseToon } from "@anime-studio/core";
const assets = { characters: {
  anubis: parseToon(JSON.parse(readFileSync("anubis.toon.json", "utf8"))),
  medusa: parseToon(JSON.parse(readFileSync("medusa.toon.json", "utf8"))),
}};
let ok = 0;
for (const f of readdirSync(".").filter(x => x.endsWith(".scene.json")).sort()) {
  const doc = parseScene(JSON.parse(readFileSync(f, "utf8")), assets);
  const compiled = compileScene(doc, assets);
  console.log(f, "OK", compiled.warnings?.length ? `warnings=${JSON.stringify(compiled.warnings)}` : "");
  ok++;
}
console.log(`compiled ${ok} scenes OK`);
