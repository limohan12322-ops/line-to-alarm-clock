import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Every morning you wake me like we're enemies, and every night I set you again like we're in love.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
