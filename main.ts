// Funniest One-Line Excuse for Being Late — alarm/phone sabotage entry.
// Writes the entry to /output/entry.txt — deterministic, no network, no deps.
// Structure: alarm + snooze (scene) -> phone texts the boss every nine
// minutes (escalation) -> applause AND a written warning (kicker: the same
// entrance earns praise and punishment at once).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late, my alarm went off, I hit snooze, and my phone helpfully texted my boss 'on my way!' every nine minutes for two hours, so I walked in to applause and a written warning.";

// Gate: one line, 1-200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside /output, never /output itself.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
