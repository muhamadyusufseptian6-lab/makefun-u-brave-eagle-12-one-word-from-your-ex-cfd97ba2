// TDD-lite test for the One Word From Your Ex entry.
// Checks the kit requirements before/after main.ts exists:
//  - entry.txt is UTF-8 text, exactly one word, 1-24 characters
//  - output is deterministic (two runs, identical bytes)
//  - main.ts imports only Node stdlib modules
// Run: node test.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = join(fileURLToPath(import.meta.url), "..");
const expectedWord = "warmup";

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
}

function runMain(outDir) {
  execFileSync(process.execPath, ["main.ts"], {
    cwd: repoDir,
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  return readFileSync(join(outDir, "entry.txt"));
}

// 1. Gate: exactly one word, 1-24 chars, UTF-8, not only whitespace.
const outA = mkdtempSync(join(tmpdir(), "ex-word-a-"));
const bytesA = runMain(outA);
const text = bytesA.toString("utf8");
check("entry.txt is valid UTF-8", Buffer.from(text, "utf8").equals(bytesA));
check("entry.txt is exactly one word", /^\S+$/.test(text), JSON.stringify(text));
check("entry.txt is 1-24 characters", text.length >= 1 && text.length <= 24, `${text.length} chars`);
check("entry.txt is not only whitespace", text.trim().length > 0);
check("entry.txt holds the final word", text === expectedWord, JSON.stringify(text));

// 2. Determinism: a second run produces byte-identical output.
const outB = mkdtempSync(join(tmpdir(), "ex-word-b-"));
const bytesB = runMain(outB);
check("deterministic output", bytesA.equals(bytesB));

rmSync(outA, { recursive: true, force: true });
rmSync(outB, { recursive: true, force: true });

// 3. Stdlib-only: every import in main.ts starts with "node:".
const mainSrc = readFileSync(join(repoDir, "main.ts"), "utf8");
const imports = [...mainSrc.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
const nonStd = imports.filter((i) => !i.startsWith("node:"));
check("main.ts imports stdlib only", nonStd.length === 0, nonStd.join(", ") || imports.join(", "));

if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("All checks passed.");
