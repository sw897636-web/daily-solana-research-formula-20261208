import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula — a practical AI workflow for
// automating daily Solana market research and alerting, as ordered steps.
const ENTRY =
  "1. Cron 00/08/16 UTC: pull SOL price/volume, TVL, DEX volume from CoinGecko, DefiLlama, Birdeye.\n" +
  "2. Helius streams new pairs, $1M+ transfers; Dune ranks top 10 by 24h volume change.\n" +
  "3. GPT-4o scores movers 0-10: momentum, liquidity, LunarCrush sentiment; flag 7+ at 3x 7d volume.\n" +
  "4. Slack #solana-desk: brief 16:00; alert 1h move 5%+, TVL 10%+; PagerDuty: outage, stale oracle 10 min.\n" +
  "5. Suppress: same token once per 4h; mute under 2% after first alert.\n" +
  "6. Rate limit: back off 60s, retry 3x; log Postgres, page on-call; stale 15 min: brief STALE, halt signals; cap $50/day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, {
  encoding: "utf8",
  mode: 0o644,
});
// The gate requires mode 0644; set it explicitly so the process umask
// cannot narrow it.
chmodSync(outPath, 0o644);
