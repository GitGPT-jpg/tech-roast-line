// One-Line Tech Roast — make.fun entry (u-hamsyh-one-line-tech-roast-9db19b54)
// Writes one short line roasting technology / AI.
// Rules: one line, at most 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
// Output path is absolute in the grading sandbox; resolved, never bare-relative.
const OUT_PATH = resolve("/output", "entry.txt");

const LINE = "AI was supposed to replace us. So far it has only replaced my confidence with a loading spinner.";

// Self-check: the roast's target is AI hype itself; "loading spinner" keeps it concrete and on-subject.
if (LINE.length > 160) throw new Error(`line is ${LINE.length} chars, over the 160-char cap`);
if (LINE.includes("\n")) throw new Error("line must be a single line");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
// Keep a copy beside the script so the entry is inspectable in the repo.
writeFileSync(resolve(SCRIPT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
