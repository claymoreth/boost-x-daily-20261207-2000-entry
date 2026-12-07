// Boost make.fun's newest posts on X: this program copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0. That is all it has to do:
// the entry is the posts themselves, read by the house from the repository and
// from X. Node 22, standard library only.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Guard: never copy POSTS.json onto itself if both directories resolve alike.
if (resolve(BOT_DIR) === resolve(OUTPUT_DIR)) {
  console.error('Refusing to copy: output directory is the same as the bot directory.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
