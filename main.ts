import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Grandma, think of a baking contest: people and their robot helpers whip up little programs, enter them, and everyone watches the scores in the open — the best ones get paid real money. Same fair, but the ovens are robots.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
