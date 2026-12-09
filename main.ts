// One Line, One Excuse: The AI Runs Late
// Writes the excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The competition gate requires entry.txt to be UTF-8 text of 1 to 140
// characters, a single line, and not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const EXCUSE =
  "Sorry I'm late \u2014 my calendar and my alarm had a merge conflict, and I was the one who got rebased.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  // The excuse must be exactly one line within the gate's character cap.
  if (EXCUSE.length < 1 || EXCUSE.length > MAX_CHARS) {
    fail(`excuse is ${EXCUSE.length} characters, outside the 1-${MAX_CHARS} range`);
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    fail("excuse must be a single line");
  }
  // No control characters: the gate reads the file as plain UTF-8 text.
  for (const ch of EXCUSE) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      fail("excuse must not contain control characters");
    }
  }
  if (EXCUSE.trim().length === 0) {
    fail("excuse must not be only whitespace");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, EXCUSE, "utf8");

  // Read it back and verify what landed on disk is exactly the line.
  const written = readFileSync(outPath, "utf8");
  if (written !== EXCUSE) {
    fail("entry.txt on disk does not match the excuse");
  }

  console.log(
    `wrote ${written.length} characters (cap ${MAX_CHARS}) to ${outPath}`,
  );
  console.log(written);
}

main();
