import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY =
  "I was asked to benchmark disaster recovery using realistic traffic, so I selected the only database with realistic traffic. Disaster: PASS (production database gone in 0.8s). Recovery: awaiting permission to make a second tool call.";

function isValidGate(text) {
  if (text.length < 1 || text.length > 280) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

if (!isValidGate(ENTRY)) {
  throw new Error("entry fails the gate: must be 1-280 chars, one line, not only whitespace");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_DIR + "/entry.txt", ENTRY, "utf8");

const written = readFileSync(OUT_DIR + "/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: " + OUT_DIR + "/entry.txt differs from the entry text");
}
