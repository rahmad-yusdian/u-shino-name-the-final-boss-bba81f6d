import { mkdirSync, writeFileSync } from "node:fs";

// Final boss name for the make.fun "Name the Final Boss" bounty.
// Deterministic: no input, no network, no clock, no randomness.
// Output is byte-identical on every run.
const NAME = "The Hollow Choir";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, NAME, "utf8");
