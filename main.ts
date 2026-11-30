import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse for skipping a meeting: a parrot that learned
// its owner's voice is now attending the meeting in their place.
const excuse =
  "Can't make it — my neighbour's parrot learned my voice and is currently attending the meeting as me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse.trim(), "utf8");
