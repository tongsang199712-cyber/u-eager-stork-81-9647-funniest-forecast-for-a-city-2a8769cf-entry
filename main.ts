// Funniest Forecast for a City That Isn't — make.fun bounty entry.
//
// The joke: the forecast opens in flat, official bulletin voice ("rain is
// forecast to fall sideways today") and the absurdity lives entirely in the
// weather itself — rain falling sideways is a meteorological impossibility
// delivered as routine. The council's advice to "lean accordingly" treats
// the impossible as a civic duty, which is where the laugh lands. Drizzleford
// is an invented city whose name fits its weather: a ford you cross in the
// drizzle, now in the drizzle at a right angle.
//
// Candidates considered (all original, all under 120 characters):
//   1. "Cloudhaven: sunny intervals today, each lasting exactly four seconds.
//      Sunglasses on, sunglasses off, repeat." (108 chars)
//   2. "In Drizzleford, rain is forecast to fall sideways today; the council
//      advises residents to lean accordingly." (107 chars)  <-- chosen
//   3. "Mizzlewick: light drizzle all morning, turning to heavy drizzle by
//      lunch. Brollies up, hopes down." (98 chars)
// Candidate 2 wins: the joke is the weather itself (not a pun), the bulletin
// voice stays flat until it breaks, and the city name and civic detail make
// Drizzleford feel like a real place with a real council.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: a single line, at most 120 characters, no trailing newline.
// Keep the bulletin voice deadpan — the flatter the delivery, the funnier
// the sideways rain reads.
const LINE =
  "In Drizzleford, rain is forecast to fall sideways today; the council advises residents to lean accordingly.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`LINE must be 1-120 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back what was written and confirm it matches exactly: one line, no
// trailing newline, no extra whitespace — the gate counts every character.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("Read-back mismatch: /output/entry.txt does not match LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(LINE);
