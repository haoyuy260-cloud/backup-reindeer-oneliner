import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Meet Standby, the reindeer Santa calls when Rudolph's nose is buffering.";

const MAX_LENGTH = 110;

function validateEntry(entry: string): void {
  if (entry.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (entry.length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${entry.length} characters; limit is ${MAX_LENGTH}.`,
    );
  }
  if (entry.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, `${ENTRY}\n`, { mode: 0o644 });
}

main();
