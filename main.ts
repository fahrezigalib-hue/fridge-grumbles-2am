import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What the Fridge Grumbles at 2 AM — one grumpy line, written verbatim.
const line =
  "Oh, sure, stare into me at 2 a.m. like the answers changed. It's still pickles, leftover rice, and your poor decisions.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
