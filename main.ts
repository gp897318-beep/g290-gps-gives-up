// Where the GPS Finally Gives Up — make.fun micro entry (@g290)
// main.ts writes one line, spoken by the GPS itself at the moment it
// stops trying to place you, to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line: first-person machine voice, one precise observation count
// (the same exit, missed six times), then a small revenge — the device
// switches itself off and says goodbye through the roundabout.
// Pattern: elevator (silent witness + exact count + small revenge) crossed
// with self-checkout (the machine judges you from what it has watched).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have watched you miss the same exit six times. I am switching myself off now. Tell the roundabout I said goodbye.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry has leading or trailing padding");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Verify the file round-trips byte-identical.
  const back = readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("entry.txt did not round-trip byte-identical");
  }
  console.log(`wrote ${chars} characters to ${target}`);
}

main();
