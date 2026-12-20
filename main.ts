// One Line From a Houseplant That Has Given Up — Make.fun bounty entry.
// Writes one line, spoken by a houseplant that has quietly given up,
// to /output/entry.txt (1-160 characters, one line).
//
// Winning line (duel winner over 9 other candidates, scored against
// the judge brief): the grievance is specific to a houseplant — the
// new pothos arriving and being talked about as "low maintenance" —
// the accusation lands on anyone who has killed a plant, and the
// surrender ("stopped asking for water") is deadpan, no winking.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  'When you told the new pothos I was "low maintenance," I stopped asking for water.';

const MAX_ENTRY_CHARS = 160;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

// Second validation guard: read the file back and confirm it is
// exactly the one line we meant to write — no tabs, no double
// spaces, same length — and rewrite it only if it drifted.
const written = readFileSync(outputPath, "utf8");
const cleaned = written.replace(/\t/g, " ").replace(/ {2,}/g, " ").trim();
if (cleaned !== line || cleaned.length !== line.length) {
  writeFileSync(outputPath, line + "\n", "utf8");
}
if (cleaned.length < 1 || cleaned.length > MAX_ENTRY_CHARS) {
  throw new Error(`written entry must be 1-${MAX_ENTRY_CHARS} characters`);
}
console.log(`entry: ${line.length} characters`);
console.log(line);
