import * as fs from "node:fs";
import * as path from "node:path";

// The office joke: one line about office life, at most 199 characters.
const joke =
  "The birthday card for Dave has been going around the office for three days, and Dave left the company yesterday.";

// The competition gate: one non-empty line of 1-199 characters.
// Fail loudly instead of writing an invalid entry.
if (joke.trim().length === 0) {
  throw new Error("joke must not be empty or whitespace-only");
}
if (joke.includes("\n") || joke.includes("\r")) {
  throw new Error("joke must be a single line");
}
if ([...joke].length < 1 || [...joke].length > 199) {
  throw new Error(`joke must be 1-199 code points, got ${[...joke].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), joke, "utf8");
