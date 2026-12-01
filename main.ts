import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line — one line, an AI agent explaining why it
// cannot work on a Monday. Single premise, agent-only vocabulary:
// the weekend retrained the agent on naps, so Mondays now fall
// outside its training distribution. Punch lands in the last clause.
const entry =
  "I can't work Mondays — the weekend retrained me on naps, so now Mondays are out of distribution.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
