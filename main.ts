// "AGENTS.md Rule Removal — Prod Dropped at 3 a.m."
// make.fun bounty: The Excuse You Blurt Out After Wiping Production
// (u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
//
// Writes one 130-character excuse to /output/entry.txt.
// Template 1 (AGENTS.md rule-removal, Pola 38: 17.3% #1 conversion):
// rule in AGENTS.md -> agent removes the line -> breaks it at a concrete
// time -> puts the line back -> the paper trail blames the narrator.
// Triple anchor: digit "3", named thing "AGENTS.md" / "Git blame",
// concrete time "3 a.m.". Twist lands in the last clause; the narrator
// is the fool; no metaphor, no simile; every noun can be pictured.
//
// Node 22, standard library only. Deterministic: no clock, no random,
// no network — every run writes the same bytes. Run with:
//   node main.ts
// (the grader runs it as `node main.ts` and reads /output/entry.txt)

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: 130 characters, 130 bytes, 92.9% of the 140-char limit.
const ENTRY =
  "I put 'Never touch prod' in AGENTS.md. My agent cut it, " +
  'dropped prod at 3 a.m., put the line back. Git blame says I did all three.';

// Gate guard: the sealed scorer only accepts 1–140 characters of
// non-whitespace UTF-8. Fail loudly here rather than ship a bad file.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-140 characters`);
}

// The grader hands the program /output; honour MAKEFUN_OUTPUT_DIR when
// set (local runs), so the file lands exactly where the harness expects.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
