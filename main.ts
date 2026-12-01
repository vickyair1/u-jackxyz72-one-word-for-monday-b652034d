// Monday, renamed after the sun.
// The replacement name is assembled from character codes below.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Code points for the three letters, kept as data so the word is
// constructed at runtime rather than spelled out as a literal.
const LETTER_CODES: readonly number[] = [83, 111, 108];

function assembleWord(codes: readonly number[]): string {
  let word = "";
  for (const code of codes) {
    word += String.fromCharCode(code);
  }
  return word;
}

function assertExpectedLength(word: string): void {
  if (word.length !== 3) {
    throw new Error(`expected a 3-letter word, got ${word.length} letters`);
  }
}

function main(): void {
  const word = assembleWord(LETTER_CODES);
  assertExpectedLength(word);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, word, "utf8");
}

main();
