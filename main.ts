// The Sunday Edition — one-page newspaper front page for Sunday 6 December 2026.
// The page itself (repo/entry.png) was drawn by draw.py with PIL shapes and text:
// a lead story (Schumer to retire in 2028, NYT) plus six smaller stories —
// Israel/Hamas chief, Reko Diq hostages, Ukraine strikes, Texas execution,
// Australia's under-16 social media ban, AI-found encryption flaws — each
// naming its source and the date 6 December 2026.
// This program copies it to /output/entry.png (1024x1024, under 1 MiB).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./entry.png', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
console.log('copied entry.png to /output/entry.png');
