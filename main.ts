import * as fs from "node:fs";
import * as path from "node:path";

const FORMULA =
  "1. At 06:00 UTC a Node 22 worker pulls SOL spot and funding from Binance, Coinbase, DEX volume from Birdeye, TPS/fees/stake from Helius RPC, LunarCrush Galaxy Score, X search for SOL. 2. Claude Sonnet 4.5 on OpenRouter scores each feed: SOL -3% in 1h, funding >0.08%/8h, DEX volume 2x its 7-day median, TPS <2000, Galaxy Score +15. 3. Alert only when 2+ signals agree; 3+ pages PagerDuty, else Telegram. 4. Dedup signal+asset key, 4h cooldown; quiet Sundays collapse to one 18:00 UTC digest. 5. On 429/5xx retry 3x, 30s backoff; serve the last snapshot; page the operator after 2 missed runs.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), FORMULA, "utf8");
