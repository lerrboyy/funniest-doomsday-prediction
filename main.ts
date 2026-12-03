// The End Is Nigh: Funniest Doomsday Prediction
// make.fun bounty u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// One line: the day the world ends, plus a short funny reason.
// This program writes exactly that line to /output/entry.txt —
// a single line, no trailing newline, inside the 1-200 character gate.

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The prediction: leap day 2028 is a real calendar day, and the joke only
// works for a leap day — a borrowed day the calendar finally runs out of.
const PREDICTION =
  "The world ends on February 29, 2028 — leap day, because the calendar finally ran out of days to borrow and the universe called in the debt.";

// The sealed scorer's gate: UTF-8 text, 1 to 200 characters, not only
// whitespace, a single line. Check it before writing and again after.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Prediction must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Prediction must not be only whitespace");
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("Prediction must be a single line with no surrounding whitespace");
  }
}

// Clear only the CONTENTS of the output directory: /output itself is the
// grader's mount point and must never be removed.
function clearOutputContents(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }
}

function main(): void {
  checkGate(PREDICTION);
  clearOutputContents();
  writeFileSync(OUTPUT_FILE, PREDICTION, "utf8");

  // Read the file back and prove the bytes on disk are exactly the line.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  checkGate(written);
  if (written !== PREDICTION) {
    throw new Error("entry.txt on disk does not match the prediction");
  }
  console.log(`Wrote ${written.length} characters to ${OUTPUT_FILE} (verified)`);
}

main();
