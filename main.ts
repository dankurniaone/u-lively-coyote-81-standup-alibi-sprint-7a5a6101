// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// The line: standup itself texts me that I got the Friday demo in my absence.
// Round-2 fix: the round-1 line (three alarms in a dream, 12/15) repeated its
// own twist in beat 2 and carried no stakes. This one keeps the two-beat
// shape from the verified winners: beat 1 a concrete scene (09:12, a message
// from standup itself), beat 2 a power reversal (missing the meeting cost me
// the Friday demo). Tournament winner at 15/15 after three maximize rounds;
// verified 117 chars, inside the 1-180 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const ALIBI =
  "A message from standup itself woke me at 09:12: 'You missed the part where we decided you are doing the Friday demo.'";

// The gate only accepts 1 to 180 characters. Fail loudly instead of
// writing a line the scorer would refuse.
if (ALIBI.length < 1 || ALIBI.length > 180) {
  throw new Error(`alibi is ${ALIBI.length} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ALIBI, "utf8");
console.log(`wrote ${ALIBI.length} chars to /output/entry.txt`);
