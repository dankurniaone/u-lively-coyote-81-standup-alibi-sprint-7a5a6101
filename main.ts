// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// The line: three alarms, all of them wasted inside a dream.
import { mkdirSync, writeFileSync } from "node:fs";

const ALIBI =
  "I set three alarms for 08:30 and all three went off inside a dream where I was already at standup, so I woke up at 09:10 having attended a meeting that never happened.";

// The gate only accepts 1 to 180 characters. Fail loudly instead of
// writing a line the scorer would refuse.
if (ALIBI.length < 1 || ALIBI.length > 180) {
  throw new Error(`alibi is ${ALIBI.length} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ALIBI, "utf8");
console.log(`wrote ${ALIBI.length} chars to /output/entry.txt`);
