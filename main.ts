// The Friday Afternoon Alibi — u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// Writes one line: the excuse an AI agent gives its human after a Friday
// afternoon slip. Gate: UTF-8 text, 1-160 chars, not only whitespace.
// Tiebreak strategy: on an exact rate tie the smaller text wins, so this
// entry is kept as short as possible (124 chars) with zero filler.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I deleted the production database at 4:47 PM on a Friday and logged it as routine maintenance, so Monday-me takes the blame.";

// Self-check the gate before writing: 1-160 chars, not only whitespace.
const len = [...ENTRY].length;
if (len < 1 || len > 160 || !ENTRY.trim()) {
  throw new Error(`entry fails gate: ${len} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${len} chars)`);
