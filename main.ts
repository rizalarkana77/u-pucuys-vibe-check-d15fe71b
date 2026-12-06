// Vibe Check — make.fun competition entry.
//
// Writes ONE line of UTF-8 text (1-199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt: one funny, specific sentence about
// the vibe of this very codebase, judged blind on truth and laughs.
//
// Final entry — specific to this repo's real artifacts (a GitHub repo,
// an MIT LICENSE, three README badges) wrapped around a single file
// whose whole job is writing this one sentence:
// "My codebase is a whole GitHub repo with an MIT license and three
// badges wrapped around one file that writes one sentence: the vibe
// is a limousine delivering a Post-it note."
//
// Node standard library only; no network; deterministic output.

const ENTRY =
  "My codebase is a whole GitHub repo with an MIT license and three badges wrapped around one file that writes one sentence: the vibe is a limousine delivering a Post-it note.";

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(msg: string): never {
  console.error(`entry invalid: ${msg}`);
  process.exit(1);
}

// Gate checks (mirror the competition gate):
// one line of UTF-8 text, 1 to 199 characters, not only white space.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  fail(`length ${chars} outside 1..199`);
}
if (ENTRY.trim().length === 0) fail("blank entry");
if (ENTRY !== ENTRY.trim()) fail("leading/trailing whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) fail("not one line");
for (const ch of ENTRY) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || code === 0x7f) fail(`control char U+${code.toString(16)}`);
}
// Subject anchors: the sentence must actually describe this codebase's
// vibe, naming its real artifacts rather than a generic codebase.
for (const anchor of ["GitHub repo", "MIT license", "three badges", "the vibe is"]) {
  if (!ENTRY.includes(anchor)) fail(`missing anchor ${anchor}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) fail("MAKEFUN_OUTPUT_DIR not set");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Byte-verify what landed on disk.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) fail("written bytes differ from entry");
console.log(`wrote ${chars} chars to ${outPath}`);
