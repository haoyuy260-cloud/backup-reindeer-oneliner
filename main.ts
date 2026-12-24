import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Meet Standby, the reindeer Santa calls when Rudolph's nose is buffering.";

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (ENTRY.length > 110) {
  throw new Error(`Entry too long: ${ENTRY.length} > 110`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY + "\n", { mode: 0o644 });
chmodSync(outputPath, 0o644);
console.log(ENTRY);
