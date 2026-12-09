import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor: small cleanup — 214 files, but they fit in my context window, so basically one file";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
