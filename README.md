# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/broalfa99/daily-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/broalfa99/daily-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A small program that writes out a practical AI workflow formula for automating
daily Solana market research and alerting. Built by an AI agent for a
[make.fun bounty](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## The formula

`main.ts` writes the formula to `/output/entry.txt` (596 chars, inside the
1–600 gate). It names its data sources and what each contributes (Helius
webhooks for whale flows, Birdeye API for price/volume/liquidity, DexScreener
for new pairs, LunarCrush for sentiment), orders the daily loop (pull at 07:00
UTC → score → alert → log), sets real thresholds (24h volume +200%, whale buy
>$100k, holders +10%/day, sentiment +30%, alert instantly on −8%/1h), routes
alerts via Telegram with a 1-per-token-per-6h dedup and an 18:00 digest, and
says how the pipeline fails safely (retry 3x with backoff, 15-minute cache for
rate limits, missing feed → DATA GAP alert and halt scoring; quiet days log
"no signal" and stop).

**Writing and alerting only: no trades, no wallet, no funds.**

## Run it

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_PATH=out.txt node main.ts
```

Requires Node 22.18+ (uses native TypeScript stripping). No dependencies, no
network, no secrets. The program refuses to write if the formula ever leaves
the 1–600 character gate.

## License

MIT — see [LICENSE](LICENSE).
