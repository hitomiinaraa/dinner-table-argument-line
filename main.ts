// One short line, said plainly, with nowhere for the argument to hide.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Meal prep is cooking once to be disappointed five times.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
// Gentle rain taps lightly against the windowpane.
