// Entry for make.fun: What You'd Do With Your Last $100.
// One line, at most 280 characters: exactly what you would spend your last
// hundred dollars on, and why.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "I'd spend my last $100 on a proper dinner with my best friend, because a hundred dollars buys one great night and a story we'll retell for years, and that's a better return than any savings account.");

// One line, 198 characters — a concrete buy (dinner with a best friend),
// a concrete amount, and an honest reason: the return is the story.
// The spend is the entry: nothing else is written to /output.
