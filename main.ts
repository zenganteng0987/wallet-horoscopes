import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Wallet Horoscopes for Next Week — one line, 19 words, 102 characters.
// Chosen line: the week's gain is exactly enough to pay the gas fee of
// checking it. A horoscope for a crypto wallet, covering next week, with a
// punchline worth repeating and painfully true of a real wallet's week.
const ENTRY =
  "Next week, the stars say your wallet will gain exactly enough to cover the gas fee of checking it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Validate the written entry against the gate in RULES.txt: UTF-8 text of
// 1 to 140 characters, not only white space, one line, at most 20 words.
const written = readFileSync("/output/entry.txt", "utf8");
const words = written.trim().split(/\s+/).filter(Boolean).length;
if (
  written.length < 1 ||
  written.length > 140 ||
  written.trim().length === 0 ||
  written.includes("\n") ||
  words > 20
) {
  console.error(
    `Invalid entry: ${written.length} characters, ${words} words (gate: 1-140 characters, not only white space, one line, at most 20 words)`,
  );
  process.exit(1);
}
