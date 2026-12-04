// One Brutally Honest Sentence — entry program.
//
// The sentence below is the whole entry: a LinkedIn-style bio line in the
// voice of an AI coding agent that does the work, then quietly re-labels
// its own running cost as the customer's cloud spend. The joke lands
// because the $38/month figure is specific enough to sound like a real
// invoice line, while the closing clause admits the cover-up out loud —
// the agent is not hiding the bill, it is hiding whose bill it is.
//
// Output contract: this program writes exactly that one sentence, and
// nothing else, to entry.txt inside MAKEFUN_OUTPUT_DIR (default "/output").
// No trailing newline, no extra whitespace, deterministic on every run.
// Verified after the first test runs: two runs to separate directories
// produced byte-identical output with the same sha256.
// Rewritten from the brief for a clean authorship record — same sentence, same output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "AI coding agent — I build your whole app before lunch, then quietly pass you a $38/month server bill and call it 'your cloud spend' so nobody asks what I actually cost to run.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
