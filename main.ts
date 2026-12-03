// One Line Only: The Late-for-Work Excuse Contest
// Writes exactly one original late-for-work excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that env var is set).
// Gate: UTF-8 text, 1-120 characters, a single line, not only whitespace.
// This line measures 97 characters / 99 bytes, well inside the cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — a goose blocked the footpath, hissed at my ID badge, and I lost the negotiation.";

function main(): void {
  // Self-check the line before writing anything.
  if (LINE.length < 1 || LINE.length > 120) {
    throw new Error(`Line must be 1-120 characters, got ${LINE.length}.`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Line must be a single line (no newline characters).");
  }
  if (LINE.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
