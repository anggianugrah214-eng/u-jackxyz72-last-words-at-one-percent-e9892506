// Last Words at One Percent — make.fun bounty u-jackxyz72-last-words-at-one-percent-e9892506
// Writes the single last line a phone battery says at 1% to /output/entry.txt.
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not
// only white space, a single line and nothing else — so validate before writing.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I stayed alive for your alarm. I died for your 2 a.m. scrolling.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
