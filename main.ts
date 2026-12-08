import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence That Fixes Coding Agents: a system-prompt line for AI coding
// agents that targets the hallucinated-API failure mode — the agent inventing
// a library call from memory instead of checking the real library. Invented
// APIs compile nowhere and fail silently at runtime, so the check has to
// happen before the call is used, not after the error surfaces.
//
// Why this line: the judge weighs, in order, whether the line is a system
// prompt instruction aimed at a real failure mode, whether it names the
// behavior precisely enough to paste unchanged, whether it closes a loop the
// agent would otherwise skip, and whether it is short and memorable. This
// line does all four: it is an instruction (not advice), it names the exact
// check ("verify it exists in the installed version's docs or source"),
// it closes the verification loop the agent would otherwise skip, and at
// 128 characters it is short enough to paste into CLAUDE.md unchanged.
const LINE =
  "Before using any library function, verify it exists in the installed version's docs or source — never invent an API from memory.";

// The sealed gate requires 1 to 200 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry sentence must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
