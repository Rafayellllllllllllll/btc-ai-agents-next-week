// Writes one prediction for Bitcoin and AI agents next week to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Next week Bitcoin fakes a reclaim of $46,000 for three sessions, just long enough for a swarm of AI agents to buy the breakout with grocery money, then wicks back through $43k while they are still drafting the I-caught-the-bottom memo.");
