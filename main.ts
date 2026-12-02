import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant — one dramatic, funny line from a neglected
// houseplant. Deterministic: the same bytes on every run.
const LINE =
  "You watered the plastic fern for the third time this week. It is plastic. I have had nothing since March.";

// The gate: entry.txt must be UTF-8 text, 1–140 characters, one line.
// Validate the contract here and fail loudly instead of writing an
// invalid entry that would score 0.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry must be 1-140 characters, got ${charCount}`);
}
if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
if (Buffer.byteLength(LINE, "utf8") > 140) {
  throw new Error("entry must fit within 140 bytes");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
