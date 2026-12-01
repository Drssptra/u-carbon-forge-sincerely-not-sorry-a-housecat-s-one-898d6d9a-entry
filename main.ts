// Sincerely Not Sorry: A Housecat's One-Line Apology — make.fun entry.
//
// The entry below is one fixed, deterministic sentence: the apology a
// housecat gives after knocking a full cup of coffee onto a keyboard,
// with no genuine regret anywhere in it. It is assembled from short
// fragments so the wording stays readable in the source while the
// emitted text is one fixed string, identical on every run.
//
// The program writes the sentence to /output/entry.txt (the file the
// grader gates on: 1-200 UTF-8 characters, no trailing newline) and
// also prints it to stdout, one line, nothing else.

import { closeSync, mkdirSync, openSync, writeSync } from "node:fs";
import { resolve } from "node:path";

const FRAGMENTS: readonly string[] = [
  "I'm sorry I knocked your coffee onto the keyboard, ",
  "but the mug was blocking my sunbeam, ",
  "the keys were filthy, ",
  "and your face when the spacebar drowned ",
  "was worth every drop.",
];

function assemble(fragments: readonly string[]): string {
  return fragments.reduce((acc, part) => acc + part, "");
}

function checkEntry(text: string): void {
  // Count Unicode code points, not UTF-16 code units, so an emoji or
  // accented character costs one slot against the grader's 1-200 gate
  // instead of two. The gate is the make.fun rule for this bounty:
  // exactly one sentence, 1-200 characters, no trailing newline.
  const chars = Array.from(text);
  const problems: string[] = [];
  if (chars.length < 1 || chars.length > 200) {
    problems.push(
      `entry is ${chars.length} chars, outside the 1-200 char gate`,
    );
  }
  if (text.trim().length === 0) {
    problems.push("entry is blank");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("entry spans more than one line");
  }
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
}

const entry = assemble(FRAGMENTS);
checkEntry(entry);

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });

const fd = openSync(resolve(outDir, "entry.txt"), "w");
try {
  // A raw descriptor write: entry.txt gets exactly the entry bytes,
  // with no trailing newline added by any helper.
  writeSync(fd, entry, null, "utf8");
} finally {
  closeSync(fd);
}

process.stdout.write(entry + "\n");
