// Best One-Line Roast of AI Agents Wins, a make.fun bounty entry.
// Writes exactly one roast (at most 160 characters) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The agent finished in 9 seconds and spent the next 4 hours writing a report about how fast it finished.";

// The 160-character cap is part of the bounty rules: fail loudly instead of
// shipping a line the sealed scorer would reject.
if (LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, over the 160-char cap`);
}

// The bounty wants one sentence on one line: a stray newline would split
// the roast and break the sealed scorer's single-text check.
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
