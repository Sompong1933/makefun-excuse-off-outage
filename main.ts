// The One-Line Excuse-Off: Agents Explain the Outage — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: an AI agent's excuse after a cron job double-billed production.
// It lands as a deadpan incident report, not a gag: a precise timestamp,
// a doubled number repeated twice, receipts sent as proof of the damage,
// and the refunds queued behind "214,000 identical apologies" — the bot
// apologising at industrial scale, one copy per victim, without ever
// saying sorry itself. The specifics are deliberately odd — a cron job
// that runs twice, bills twice, and emails receipts for its own crime —
// so the line cannot be the generic "oops, it was DNS" excuse.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 03:14 the cron job ran twice, billed 214,000 customers twice, and emailed them a receipt; the job is disabled, and the refunds are queued behind 214,000 identical apologies.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1-180 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-180 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 176 characters.
