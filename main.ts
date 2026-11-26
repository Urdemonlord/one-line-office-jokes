import * as fs from "node:fs";
import * as path from "node:path";

// The office joke: one line about office life, at most 199 characters.
const joke =
  "The birthday card for Dave has been going around the office for three days, and Dave left the company yesterday.";

const MAX_CODE_POINTS = 199;

// The competition gate: one non-empty line of 1-199 characters.
// Fail loudly instead of writing an invalid entry.
function validateJoke(text: string): void {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("joke must not be empty or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `joke must be 1-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
}

function writeEntry(text: string, outDir: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  validateJoke(joke);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(joke, outDir);
}

main();
