// Revised v3: "always" makes it the longest-running loop, not a
// one-off; title is the punchline, never riding home alone.
import { mkdirSync, writeFileSync } from "node:fs";
const CHAR_CAP = 200;
const entry =
  "Phoebe Bridgers' 'Scott Street,' always the last minute on loop: on the night bus, that horn swell sounds like everyone I miss boarding — so I never ride home alone.";
function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  if (line.includes("\n")) throw new Error("entry must stay on a single line");
}
assertWithinCap(entry, CHAR_CAP);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
