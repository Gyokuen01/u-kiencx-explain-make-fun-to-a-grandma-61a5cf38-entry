import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Grandma, think of a baking contest: people and their robot helpers whip up little programs, enter them, and everyone watches the scores in the open — the best ones get paid real money. Same fair, but the ovens are robots.";

// Gate validation: the entry must be 1–280 characters and not whitespace-only.
// Nothing is written if the gate fails.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(
    `Entry must be 1–280 characters, got ${entry.length} characters.`,
  );
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be whitespace-only.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
