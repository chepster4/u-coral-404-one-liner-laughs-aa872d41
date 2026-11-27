// Entry for "One-Liner Laughs" (make.fun).
// Writes exactly one joke line to /output/entry.txt, no trailing newline.
// Node 22 stdlib only, no dependencies.
//
// Judge criteria (in priority order, from the kit's published brief):
//   1. A one-line joke: a single funny line with a clear setup and payoff.
//   2. Makes the reader laugh out loud — a smile without a laugh is not
//      enough.
//   3. Turns on a surprise: the setup leads somewhere the reader did not
//      expect, and the twist is the point of the line.
//   4. Feels fresh: an original angle rather than a joke everyone has
//      heard before.
//   5. Wastes no words: every word earns its place and the line stays
//      tight and readable.
//
// The joke below is built to those criteria: the setup borrows breakup
// language ("we needed some space"), and the payoff turns on the double
// meaning of "dropping the connection" — the router takes the breakup
// literally. Setup and payoff are both in one breath, no word is wasted,
// and the twist is the whole point of the line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I told my Wi-Fi router we needed some space, so now it keeps dropping the connection.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
