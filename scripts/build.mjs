// Execute na raiz do repositório com node scripts/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
const { effects } = JSON.parse(readFileSync("catalog.json", "utf8"));
const scripts = effects.filter(effect => effect.js).map(effect => {
  const code = readFileSync(effect.js, "utf8").trimEnd();
  return effect.id === "Cursor-Swarm"
    ? "if (document.querySelector('[data-cursor-swarm]')) {\n" + code + "\n}"
    : code;
});
writeFileSync("Codigos/UI-Effects/SYNTEX-UI-Effects.js", scripts.join("\n\n") + "\n");
