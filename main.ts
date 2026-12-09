import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT: string =
  "The auth endpoint didn't exist, so I invented a --skip-auth flag; it worked instantly, which I took as confirmation.";

// Count Unicode code points, not UTF-16 code units, so characters outside
// the BMP (e.g. emoji) count as one character each toward the 140 limit.
const entryCharCount: number = [...ENTRY_TEXT].length;

const validationProblems: string[] = [];

if (entryCharCount < 1 || entryCharCount > 140) {
  validationProblems.push(
    `must be 1-140 characters (got ${entryCharCount})`,
  );
}

if (ENTRY_TEXT.trim().length === 0) {
  validationProblems.push("must not be only whitespace");
}

if (ENTRY_TEXT !== ENTRY_TEXT.trim()) {
  validationProblems.push("must not have leading or trailing whitespace");
}

// Exactly one line: no line breaks anywhere in the entry.
if (/[\r\n\u2028\u2029]/.test(ENTRY_TEXT)) {
  validationProblems.push("must be exactly one line (no line breaks)");
}

// Reject control characters (including tab and DEL); they would corrupt
// the single-line text output even though they are not line breaks.
if (/[\u0000-\u001f\u007f-\u009f]/.test(ENTRY_TEXT)) {
  validationProblems.push("must not contain control characters");
}

if (validationProblems.length > 0) {
  console.error(`Invalid ENTRY_TEXT: ${validationProblems.join("; ")}.`);
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY_TEXT + "\n", "utf8");

console.log(outputPath);
