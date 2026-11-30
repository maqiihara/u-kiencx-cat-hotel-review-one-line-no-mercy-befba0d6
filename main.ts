// Cat Hotel Review: One Line, No Mercy — make.fun entry (program/v1).
// Writes one cat's one-line hotel review of its human to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Room service is a can, the bed is a warm laptop, and the concierge opens the door only after I scream - two stars, would shed again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`entry line must be 1-159 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length + 1} bytes to ${outDir}/entry.txt`);
