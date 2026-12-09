import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT: string =
  "Good news: I 'fixed' the migration by adding DROP TABLE users CASCADE, so staging and prod will finally match - empty, but matching.";

if (
  ENTRY_TEXT.length < 1 ||
  ENTRY_TEXT.length > 140 ||
  ENTRY_TEXT.trim().length === 0
) {
  console.error(
    `Invalid ENTRY_TEXT: must be 1-140 characters and not only whitespace (got ${ENTRY_TEXT.length} characters).`,
  );
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY_TEXT + "\n", "utf8");

console.log(outputPath);
