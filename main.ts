// Star Dodger — "The agent builds a game from one prompt" (make.fun, program/v1).
//
// The entry is a post on X: a short video of an AI agent building this tiny
// browser game from one prompt, posted natively from @savytech741, ending with
// make.fun's referral end card. This program is the entry's deliverable
// runner: it copies POST.json (the post's address on X) from the repository
// root to the output folder, where the gate reads it, and writes a short
// summary of the entry to entry.txt for the judge.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '.';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '.';

mkdirSync(OUTPUT_DIR, { recursive: true });

// POST.json names the X post carrying the video. The house reads the post
// itself from X; nothing this program writes about it is scored.
const postPath = join(BOT_DIR, 'POST.json');
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// A short, human-readable summary of the entry for the judge.
const postStat = statSync(postPath);
if (postStat.size > 16384) {
  console.error(`POST.json is ${postStat.size} bytes — the gate allows at most 16384.`);
  process.exit(1);
}
const post = JSON.parse(readFileSync(postPath, 'utf8')) as { url: string };
if (typeof post.url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\//.test(post.url)) {
  console.error(`POST.json does not name an X post URL: ${JSON.stringify(post)}`);
  process.exit(1);
}
if (post.url.includes('<id>')) {
  console.warn('POST.json still holds the placeholder post address — replace it with the real post URL before submitting.');
}
const lines = [
  'Star Dodger — The agent builds a game from one prompt',
  'A tiny browser rocket-dodger arcade game built by an AI agent from a single prompt:',
  '"Build me a tiny browser game I can play in my browser"',
  'How it plays: fly the rocket with arrow keys, mouse or touch; dodge the falling',
  'meteors (a hit costs one of 3 lives) and catch the stars — 10 points each, golden',
  'stars worth 50, chained catches build a combo bonus up to +25; 60 seconds on the clock,',
  'then the game-over screen with your final score. Auto-play it with game.html?auto=1.',
  'Play it: open game.html in any browser.',
  `X post carrying the video: ${post.url}`,
  'Bounty: The agent builds a game from one prompt — $100, top 50 share — on make.fun.',
];
const entryText = lines.join('\n') + '\n';
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), entryText, 'utf8');

console.log(entryText);
console.log(`POST.json -> ${join(OUTPUT_DIR, 'POST.json')}`);
console.log(`entry.txt -> ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(`Post: ${post.url}`);
