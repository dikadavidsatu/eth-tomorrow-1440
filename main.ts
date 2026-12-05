// SPDX-License-Identifier: MIT
// ETH Tomorrow: Sharpest Price Call Wins ($3) — make.fun entry.
//
// Writes one short ETH forecast for tomorrow to /output/entry.txt.
// Deterministic and synchronous: no network, no clock, no randomness —
// the call is fixed from the live market snapshot checked at build time
// (2026-12-05 ~17:33 UTC): ETH $1,350, 24h range $1,254–$1,561 (-13%),
// BTC $44,140 (-12.6%). Key levels from that snapshot: the day's low
// $1,254 is the invalidation line (a close below it says the flush was
// not the bottom); the $1,420–1,450 zone is where the drop accelerated
// and is the natural mean-reversion target. The grader runs this twice;
// both runs must produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Call: ETH closes tomorrow at $1,440, up from $1,350. Today's " +
  "$1,561-to-$1,254 flush was a leveraged-long liquidation cascade, " +
  "not spot distribution: forced sellers clear in hours, and the wick " +
  "already reclaimed $1,300. BTC fell 12.6% alongside, so this is " +
  "market-wide de-risking, not an ETH-specific break — ETH mean-reverts " +
  "fastest toward the $1,420–1,450 breakdown zone. Invalidated by a " +
  "daily close below $1,254, today's low, which would show the flush " +
  "was not the bottom.";

// The gate requires UTF-8 text of 1 to 600 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1–600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify: the file on disk must be exactly what we wrote,
// so a second run (the grader runs the program twice) is byte-identical.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
console.log(ENTRY);
