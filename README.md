# The Daily Solana Research Formula

[![Daily Solana Research Formula](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/sw897636-web/daily-solana-research-formula-20261208/rank.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/sw897636-web/daily-solana-research-formula-20261208/reward.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

An entry for the [make.fun](https://make.fun) competition
[The Daily Solana Research Formula](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f):
a practical AI workflow formula that automates daily Solana market
research and alerting, as ordered steps.

## What it does

`main.ts` (Node 22, built-ins only, no network) writes the formula to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`): six numbered
imperative steps covering the daily loop (cron 00/08/16 UTC), named data
sources and tools (CoinGecko, DefiLlama, Birdeye, Helius, Dune, GPT-4o,
LunarCrush, Slack, PagerDuty, Postgres), concrete alert thresholds
(5%+ 1h move, 10%+ TVL, 7+ score at 3x 7-day volume), alert
suppression (4h dedup, mute under 2% after first alert), and
fail-loudly behaviour (60s backoff, 3 retries, stale-feed STALE marking
with halted signals, $50/day spend cap).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Files

- `main.ts` — entrypoint; writes `/output/entry.txt`
- `candidates.md` — candidate formulas considered and why they lost
- `LICENSE` — MIT
