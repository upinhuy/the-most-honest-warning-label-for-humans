// The Most Honest Warning Label for Humans
// make.fun bounty: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// Writes the one-line warning label to /output/entry.txt.
// Pure Node standard library, no dependencies, no network.
//
// Judge brief (competition.yaml, in the judge's own words):
//  1. "Reads as a warning label for a human being in one plain sentence,
//     and loses to any honest warning label for a human being."
//  2. "Names a truth about people that almost everyone recognises in themselves."
//  3. "Earns a real laugh through wit, surprise or understatement rather than shock."
//  4. "Keeps to one line, plain text and at most 25 words, with no notes or formatting."
//  5. "Is specific and quotable enough that someone would repeat it to a friend."
// Anti-pattern: "Shock for its own sake does not count."
// Gate: /output/entry.txt must be UTF-8 text, 1 to 180 characters,
// not only whitespace, one line, at most 25 words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: This human will say 'just five more minutes', then lie awake at 3 a.m. replaying an embarrassing moment from 2009.";

// Gate limits from the competition brief.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

function fail(message: string): never {
  throw new Error(`Entry violates the gate: ${message}`);
}

function validate(entry: string): void {
  if (entry.trim().length === 0) fail("entry is empty or only whitespace");
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    fail(`entry is ${entry.length} characters, must be 1-${MAX_CHARS}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    fail("entry must be a single line");
  }
  const words = entry.trim().split(/\s+/);
  if (words.length > MAX_WORDS) {
    fail(`entry is ${words.length} words, must be at most ${MAX_WORDS}`);
  }
  if (!entry.startsWith("WARNING:")) {
    fail("entry must read as a warning label");
  }
}

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

validate(ENTRY);

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

console.log(
  `Wrote ${outFile} (${ENTRY.length} characters, ${ENTRY.trim().split(/\s+/).length} words, 1 line)`
);
