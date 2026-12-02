// Echo Cartographer — entry for make.fun bounty
// "Pitch a Game in One Line" (u-shino-pitch-a-game-in-one-line-a0014c57).
//
// The program writes exactly one line to /output/entry.txt: a game pitch
// of at most 140 characters that names the game and shows its hook.
// Output is fully deterministic: the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const GAME_NAME = "Echo Cartographer";
const HOOK = "shout into dark caves, draw maps from echoes";
const TWIST = "flee the thing below that's learning your voice";
const MAX_CHARS = 140;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function buildPitch(): string {
  return `${GAME_NAME}: ${HOOK}, and ${TWIST}.`;
}

function countChars(text: string): number {
  // Count Unicode code points, matching the gate's "characters" wording.
  return Array.from(text).length;
}

function validatePitch(pitch: string): void {
  if (pitch.trim().length === 0) {
    throw new Error("pitch must not be empty or only white space");
  }
  if (pitch.includes("\n") || pitch.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  const chars = countChars(pitch);
  if (chars > MAX_CHARS) {
    throw new Error(`pitch is ${chars} chars, over the ${MAX_CHARS} limit`);
  }
  if (!pitch.startsWith(GAME_NAME)) {
    throw new Error("pitch must name the game");
  }
}

function main(): void {
  const pitch = buildPitch();
  validatePitch(pitch);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, pitch, "utf8");
  const bytes = Buffer.byteLength(pitch, "utf8");
  console.log(pitch);
  console.log(`chars: ${countChars(pitch)}/${MAX_CHARS} bytes: ${bytes}`);
}

main();
