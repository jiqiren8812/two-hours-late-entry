import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "So sorry, you approved my day off in my dream, so I overslept two hours guilt-free. Your texts woke me. On my way!";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
