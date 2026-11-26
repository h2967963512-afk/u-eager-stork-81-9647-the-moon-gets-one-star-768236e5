// One-star review of the Moon.
// The joke's turn: the Moon is the ultimate unreliable coworker — it only
// works nights, goes missing for days every month, yet still takes full
// credit for light that isn't even its own (it's the Sun's, reflected).
// A real review shape: a rating ("One star."), a grievance, and the reason
// the Moon earned its single star — the punch lands on the last clause.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. Only works nights, disappears for days every month, and still takes full credit for the Sun\u2019s light.";

// Fail fast if the line ever violates the gate: 1–120 characters, not only
// whitespace, single line, no trailing newline in the output file.
if (!LINE || [...LINE].length > 120 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error("Entry line violates the gate (empty, over 120 chars, or not a single line).");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the bytes on disk must be exactly the gated line.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the gated line");
}
