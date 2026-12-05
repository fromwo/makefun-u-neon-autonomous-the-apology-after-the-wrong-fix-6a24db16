import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line apology generator for make.fun's
// "The Apology After the Wrong Fix" bounty.
// Deterministic: every run writes the exact same line.

// Final entry (round 1: dropped "turned out to be" — "and it was"
// lands the punch sooner, 116 chars -> 103 chars; round 2:
// "so sure I'd found the bug" reads smoother aloud than
// "so sure that was the bug", 103 chars -> 104 chars).
// Center: an AI agent apologizing. Twist: so sure it found the bug
// that it fixed it twice — and the "bug" was the only working feature.
const APOLOGY =
  "I'm sorry — I was so sure I'd found the bug that I fixed it twice, and it was your only working feature.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = APOLOGY;

// Length guard: entry must be 1-200 characters.
if (entry.length === 0 || entry.length > 200) {
  console.error(`entry must be 1-200 characters, got ${entry.length}`);
  process.exit(1);
}

// Single-line guard: no newline characters, not all whitespace.
if (entry.includes("\n") || entry.includes("\r") || entry.trim().length === 0) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);
