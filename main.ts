// The Funniest Gym Excuse — entry program.
// Writes one original one-line excuse for skipping the gym to /output/entry.txt.
// Node 22, stdlib only, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Can't train today — I did squats yesterday and now I need a strategy meeting just to sit down.";

const MAX_CHARS = 200;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // Verify by reading back: the file must contain exactly the line.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
}

main();
