import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant — one dramatic, funny line from a neglected
// houseplant. Deterministic: the same bytes on every run.
const LINE =
  "You watered the plastic fern for the third time this week. It is plastic. I have had nothing since March.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
