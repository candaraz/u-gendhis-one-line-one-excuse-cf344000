import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse — u-gendhis-one-line-one-excuse-cf344000
// Winning line (tournament winner): the final boss unionized and is
// holding the fight hostage over a pension plan — specific, absurd,
// and in the voice of a studio statement quietly falling apart.
const ENTRY_TEXT =
  "We delayed the game again because the final boss unionized and won't let anyone fight him until we agree to a pension plan.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 200) {
  throw new Error(`entry length ${ENTRY_TEXT.length} outside 1-200`);
}

// Write exactly the line — no trailing newline, no extra text.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
