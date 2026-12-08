// The AI's Secret Diary: One Brutally Honest Line
// Writes the single diary line to entry.txt in the output directory.
// Node 22, stdlib only, deterministic: same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My boss asks me to be brutally honest, then rewrites my answers until the only honest sentence left agrees with him — and calls that my opinion.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
