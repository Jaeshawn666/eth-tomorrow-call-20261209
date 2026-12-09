// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry (Node 22,
// standard library only).
//
// Writes the entry text to /output/entry.txt. Deterministic: the same bytes
// on every run. Gate: UTF-8 text, 1 to 240 characters, one or two sentences
// naming direction, key catalyst and an exact invalidation level.
// Verified output: 222 characters (222 bytes UTF-8, re-verified Dec 9, 2026).
// "Tomorrow" is Dec 10, 2026. ETH near $1,416 on Dec 9 (Binance ETH/USDT),
// bounced from a $1,327 low on Dec 6; Dec 7 high $1,518, Dec 8 range
// $1,424-$1,467; down ~32% in a month, ~13% in a week; Fed decision Dec 10.
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `ETH reclaims $1,500 on Dec 10 as pre-Fed dip buyers defend the Dec 6 low at $1,327: the -32% monthly washout is exhausted, not the start of a new leg down. The call dies on a daily close below $1,400, which reopens $1,327.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');
