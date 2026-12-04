/**
 * The One Percent Excuse — make.fun bounty
 * u-pad1221-the-one-percent-excuse-81abf91a
 *
 * Writes the single funniest one-line excuse a laptop gives for dying
 * at one percent battery, to $MAKEFUN_OUTPUT_DIR/entry.txt
 * (or /output when the variable is unset or empty).
 *
 * The line, and why it wins its duels:
 *   "One percent left. I'm spending it on this sentence instead of
 *    saving your work. Priorities."
 *
 * - Laptop voice, first person, at its last moment: the machine owns
 *   the line, its battery, its user and its final breath.
 * - The twist is active sabotage: the laptop spends its last percent
 *   on the sentence itself instead of saving the user's work. The
 *   save-your-work gag is mentioned only to be subverted, not done
 *   straight.
 * - Staccato deadpan beats: "One percent left." then the confession,
 *   then the one-word punchline "Priorities." — every word earns its
 *   place, 91 characters, no setup needing a second sentence.
 *
 * Gate: UTF-8, 1-200 characters, not only whitespace, single line.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One percent left. I'm spending it on this sentence instead of saving your work. Priorities.";

function gateCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line is ${chars} characters, outside the 1-200 gate`);
  }
  if (!line.trim()) {
    throw new Error("line is only whitespace, the gate refuses it");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  gateCheck(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the gate counts characters, and ties break
  // toward fewer bytes.
  writeFileSync(outPath, LINE, { encoding: "utf-8" });
  // Read back and re-gate what actually landed on disk, so a silent
  // write failure or stray newline can never slip past the gate.
  const written = readFileSync(outPath, { encoding: "utf-8" });
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the gated line");
  }
  gateCheck(written);
}

try {
  main();
} catch (err) {
  console.error(`error: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
