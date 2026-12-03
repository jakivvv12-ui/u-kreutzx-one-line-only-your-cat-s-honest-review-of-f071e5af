import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = "Four stars: my heated laptop-bed and door service are superb, but he keeps moving the bare ankle I hunt at 3 a.m.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text);
