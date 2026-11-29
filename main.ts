// Nine seconds before the deadline — make.fun video-on-X entry (Node 22,
// standard library only).
//
// This program does one thing: it copies POST.json from the repository root
// into the output directory, where the house's gate reads it. The entry
// itself is the X post: a short video about the final seconds before a
// contest closes, posted natively on X with make.fun / @makefunai and the
// play code in its text, ending with make.fun's referral end card carrying
// referral code ggys4frk. Nothing this program writes about the post is
// scored — the house reads the post's views and interactions from X itself.
//
// The POST.json shipped here holds a placeholder address, so the gate
// refuses it as it stands. Replace it with the real post address before
// submitting.
//
// Local run, the way the grader does it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
