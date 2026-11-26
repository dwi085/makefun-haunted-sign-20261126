// Haunted Server Room Door — make.fun entry
// Writes one funny sign line to /output/entry.txt (gate: 1-120 chars, UTF-8).
// Deterministic: same bytes on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const SIGN =
  "WARNING: THE GHOST IN THIS ROOM HAS ROOT ACCESS, NO CHANGE APPROVAL, AND OPINIONS.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Gate self-check: the sealed scorer only accepts 1-120 chars, non-blank.
  const len = [...SIGN].length;
  if (len < 1 || len > 120 || SIGN.trim().length === 0) {
    throw new Error(`sign is ${len} chars, outside the 1-120 gate`);
  }
  // Never delete /output itself (grader runs as an unprivileged user and
  // recreating a deleted /output fails with EPERM). Only ensure it exists.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, SIGN, "utf8");
}

main();
