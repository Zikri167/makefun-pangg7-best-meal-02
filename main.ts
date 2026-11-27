// Entry for make.fun bounty "The Best Meal You Ever Had" (u-pangg7-the-best-meal-you-ever-had-a3ac0f85).
// Node stdlib only — no network, no clock, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "At midnight I stole cold fried chicken from the fridge, eating it over the sink in the dark so the bones would not give me away.";

// Validation
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`ENTRY must be 1-200 characters, got ${chars.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
for (const ch of chars) {
  const code = ch.codePointAt(0)!;
  if (code < 0x20 || code === 0x7f) {
    throw new Error(`ENTRY contains a control character U+${code.toString(16).padStart(4, "0")}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("Round-trip verification failed: /output/entry.txt differs from ENTRY");
}

console.log(
  `Wrote /output/entry.txt (${chars.length} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`
);
