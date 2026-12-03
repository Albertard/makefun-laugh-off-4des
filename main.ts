// One-Line Laugh-Off entry: a single joke, checked, then saved to /output/entry.txt.
// Node 22, standard library only — nothing to install.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smartwatch buzzed to remind me to breathe. I was holding my breath over my electricity bill.";

// Every rule the line has to pass, as a name plus a yes/no test.
// Each rule is checked in order; the first failure aborts the save.
const RULES: Array<{ name: string; ok: (s: string) => boolean }> = [
  { name: "at least one character", ok: (s) => s.length >= 1 },
  { name: "no more than 200 characters", ok: (s) => s.length <= 200 },
  { name: "more than blank space", ok: (s) => s.trim().length > 0 },
  { name: "no leading/trailing whitespace", ok: (s) => s === s.trim() },
  { name: "exactly one line", ok: (s) => !s.includes("\n") && !s.includes("\r") },
];

const failed = RULES.filter((rule) => !rule.ok(LINE));
if (failed.length > 0) {
  for (const rule of failed) {
    console.error(`Rule failed: ${rule.name}`);
  }
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Saved ${LINE.length} characters to /output/entry.txt`);
