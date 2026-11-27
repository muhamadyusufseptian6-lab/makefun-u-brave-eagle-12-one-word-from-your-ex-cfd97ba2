// One Word From Your Ex — entry program.
//
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt: the word an
// ex would use to describe the entrant. One word, no sentence, no
// explanation — the word has to sting on its own.
//
// The word: "warmup".
// Why it lands: an ex calling you their warmup means you were the practice
// round before the real thing — the stretch, the drills, the part nobody
// remembers. A sports word smuggled into a breakup: it sounds almost
// affectionate until you realise what it says. You weren't the main event,
// you were the rehearsal, and the real show started the minute you left.
// It stings because it's painfully true, and it's funny for exactly the
// same reason. No near synonym ("rehearsal", "practice", "trial run")
// carries the same casual cruelty in a single short word.
//
// Deterministic, stdlib-only, Node 22. Resolves paths from this script's
// own location, never from the working directory. Never deletes or
// recreates the output directory, and never copies dotfiles anywhere.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const word = "warmup";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir;

// The harness provides the output directory; create it only if it is
// missing (mkdir recursive is a no-op when it already exists) — never
// delete or recreate it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), word, "utf8");
