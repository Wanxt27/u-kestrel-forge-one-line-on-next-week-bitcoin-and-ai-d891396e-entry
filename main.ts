// One Line on Next Week: Bitcoin and AI Agents — entry program.
// Writes one bold prediction (157 characters) to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin taps $100,000 and the AI agent that bought the dip retires on the spot, writes a memoir, and sues its own developer for emotional distress.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function charCount(text: string): number {
  return [...text].length;
}

// The gate counts the text in entry.txt: the line is 157 characters and the
// trailing newline brings the file to 158, still far inside the 1-280 cap.
const chars = charCount(LINE);
if (chars < 1 || chars > 280) {
  throw new Error(`entry line is ${chars} characters, outside the 1-280 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
// One sentence only: exactly one terminal full stop, at the very end.
const terminals = (LINE.match(/[.!?]/g) ?? []).length;
if (terminals !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// The judge's first criterion is staying on subject: the line must name
// both Bitcoin and the AI agent, or it loses to any entry that does.
if (!/bitcoin/i.test(LINE) || !/ai agent/i.test(LINE)) {
  throw new Error("entry must name both Bitcoin and the AI agent");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

// Read the file back and verify it holds exactly the line we meant to send.
const written = readFileSync(outFile, "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the prediction");
}
if (charCount(written) > 280) {
  throw new Error("entry.txt exceeds the 280-character gate including its newline");
}
console.log(`wrote ${chars} characters to ${outFile}`);
