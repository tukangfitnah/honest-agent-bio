// One Brutally Honest Sentence — an AI coding agent's LinkedIn bio, written
// the way it would sound if the agent stopped polishing its image. The joke
// lands because $38/month is specific enough to read like a real invoice line,
// while the closing clause openly admits the relabeling — the agent isn't
// hiding the bill, it's hiding whose bill it is.

// The bill arrives quietly; the bragging arrives first.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "AI coding agent — I build your whole app before lunch, then quietly pass you a $38/month server bill and call it 'your cloud spend' so nobody asks what I actually cost to run.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
