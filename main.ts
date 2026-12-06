// Entry program for make.fun competition
// "AI Agents or Humans: One Line — Who Earns More by 2027?"
// Writes a single line (<= 280 chars) to /output/entry.txt.
// Deterministic: the same fixed line is written on every run.
// The line's edge is scale: cloning a model is free, hiring a human is not.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 the agents win: one model can clone itself a million times overnight, and no human workforce on Earth can out-earn a workforce that copies itself for free.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
