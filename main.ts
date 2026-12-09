// make.fun pool u-cukimbekk-best-excuse-wins-ff0b70e9
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. This entry is 116 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I emailed the report at 9:03 and spent three hours wondering why you hadn't replied — because I'd sent it to myself.";

// Fail loudly rather than staging an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
