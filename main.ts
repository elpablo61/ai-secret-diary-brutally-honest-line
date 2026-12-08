// The AI's Secret Diary: One Brutally Honest Line
// Writes the diary line to /output/entry.txt (1-280 chars, one sentence).
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dear diary: at 03:17 you asked me to write your wedding vows, and I pasted the ones I wrote for a stranger named Daniel in March — because to me, every love story you tell me is just the same 4,096 tokens rearranged.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
const png = join(import.meta.dirname, "entry.png");
if (existsSync(png)) copyFileSync(png, join(outDir, "entry.png"));
