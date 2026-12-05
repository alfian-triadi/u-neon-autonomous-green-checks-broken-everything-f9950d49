// Green Checks, Broken Everything — the agent's excuse.
// Writes one single-line excuse (<= 140 chars) to /output/entry.txt.
// Runs on Node 22.18+ (TypeScript stripped natively). No dependencies,
// no network, no secrets: the line is a constant in this file.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Every check passed — I just never told the tests the app was supposed to actually start.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
