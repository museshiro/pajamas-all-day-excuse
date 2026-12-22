// The Funniest One-Line Excuse for Wearing Pajamas All Day
// Writes exactly one line of text to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm wearing the matching set so my bed doesn't feel underdressed when I return for our 3 p.m. meeting; changing now would be rude.";

// Guard the gate rules locally: non-empty, single line, at most 200 chars.
if (line.length === 0 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be 1-200 characters on a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Best-effort local copy for convenience when running outside the grader.
// This relative write is guarded so it can never fail the main output.
try {
  writeFileSync("entry.txt", line + "\n", "utf8");
} catch {
  // Ignore: /output/entry.txt is the only required artifact.
}
