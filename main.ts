// One Word for Monday — entry program.
//
// Writes the single replacement word for Monday to /output/entry.txt.
//
// The word: "Sol".
//   - A proper name (the sun), so it reads as a name on a calendar, not a
//     description, a mood, or a joke: "Sol, Tuesday, Wednesday..."
//   - One syllable, three letters: easy to say out loud and to remember
//     after hearing it only once.
//   - Brisk, not gloomy: first light of the working week, the sun coming up
//     on the first day.
//   - Slides into ordinary sentences wherever "Monday" would go:
//     "See you on Sol", "Sol morning", "I hate Sol", "Happy Sol!"
//   - Short (3 bytes), which also wins the size tie-break.
//
// Deterministic: the same word on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Sol";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");
