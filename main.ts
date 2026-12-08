// The Daily Solana Research Formula
// A small program that writes out a practical AI workflow formula for automating
// daily Solana market research and alerting. The formula names its sources and
// tools, orders the daily loop, sets alert thresholds and dedup rules, and says
// how the pipeline fails safely. Writing only: alerts, never trades, no wallet.
// Usage: node main.ts  (writes /output/entry.txt, or $OUTPUT_PATH when set)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SECTIONS: string[] = [
  "DAILY SOLANA RESEARCH, 07:00 UTC. PULL: Helius webhooks (whale transfers, net flows), Birdeye API (price, 24h volume, liquidity), DexScreener (new pairs), LunarCrush (sentiment).",
  "SCORE: flag a token only when 2+ agree \u2014 24h vol +200%, whale buy >$100k, holders +10%/day, sentiment +30%.",
  "ALERT: Telegram instantly on -8%/1h or a whale buy; max 1 alert per token per 6h; 18:00 digest; log all to research-log.md.",
  "OPS: retry 3x with backoff, cache 15 min to respect rate limits, missing feed \u2192 DATA GAP alert and halt scoring. Quiet days log \"no signal\" and stop. Alerts only \u2014 no trades, no wallet.",
];

const FORMULA = SECTIONS.join(" ");

// The sealed scorer accepts 1–600 UTF-8 chars: fail loudly instead of
// writing an entry the gate would refuse.
if (FORMULA.length < 1 || FORMULA.length > 600) {
  throw new Error(`formula is ${FORMULA.length} chars, outside the 1–600 gate`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");
console.log(`wrote ${outPath} (${FORMULA.length} chars)`);
