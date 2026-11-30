// One Word for Monday — entry: "Launchday"
// A single word to replace Monday: it reads like a real day name on a
// calendar, is easy to say and remember, and carries the brisk feel of the
// first working day of the week — the day the week launches.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Launchday";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 20
// characters, not only white space, and a single word with no spaces.
function validateWord(word: string): void {
  if (word.length < 1 || word.length > 20) {
    throw new Error(`entry must be 1-20 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word with no spaces");
  }
}

validateWord(WORD);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
