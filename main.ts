// The Comment Above the Code — make.fun entry (zxpast/makefun-comment-above-the-code-35e38026).
// Node 22, stdlib only. Writes exactly one comment line to
// `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
// Deterministic: fixed string, no clock, no randomness, no network,
// no external files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "The flag is called tempFix. It was added in 2017. It now decides who gets paid, including mine.";

// The pick, per skill humor-one-liner: the twist lands in the last words
// ("decides who gets paid, including mine") — a flag named tempFix, added
// nine years ago as a stopgap, now controls payroll, and the narrator's own
// pay depends on it (self-own). Two concrete images collide (a temp flag
// from 2017 vs. payday); the year 2017 is paid off by the punchline, not
// left hanging. Setup:punchline is 12:6 words (2:1, inside the skill's
// 2:1-5:1 target zone); no cliche is used (no off-by-one, no who-wrote-this,
// no "do not touch", no "here be dragons"); nothing explains the joke.
// O1 web search found no verbatim copy of this line; O2 could not run
// against the field because this competition's leaderboard is blind
// (metrics_withheld: true, scores_visible: false, checked first-hand
// 26 Nov 2026 ~16:2x WIB).

// Gate (mirrors the house gate): UTF-8 text, 1-200 chars, not only whitespace.
// Returns the character count (code points) of a valid entry line.
function gateEntry(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return chars;
}

gateEntry(ENTRY_LINE);

// Writes the gated line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and proves the bytes on disk match the gated string.
function writeEntry(line: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== line) {
    throw new Error("entry.txt on disk does not match the gated line");
  }
  console.log(`wrote ${[...line].length} characters to ${outPath}`);
}

writeEntry(ENTRY_LINE);
