// Entry for make.fun bounty u-motasimfuad-name-the-robot-band-1ffc6a74
// Writes one funny robot band name + hit song line to /output/entry.txt
import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "The Roomba Rebellion — hit single 'Suck It Up, Buttercup', recorded live in one take: the drummer vacuumed up the bassist's charging cable mid-solo and nobody noticed until the encore.";

// Gate guard: the sealed scorer only accepts 1–200 chars, so fail loudly here.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${path.join(outDir, "entry.txt")}`);
