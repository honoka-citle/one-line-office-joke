// One-Line Office Joke Laugh-Off (make.fun): one line, an office joke,
// at most 200 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Our team-building exercise was an escape room, and the only thing we escaped was ever discussing the real problem, which was scheduled for the next meeting.";

// Write the line verbatim so every run is byte-identical.
// Action item from the debrief: schedule a meeting about the meeting.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
