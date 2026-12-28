// Entry program for make.fun bounty boost-x-daily-20261227-2000.
// Node 22.18+, standard library only, no network, no wall clock.
// Validates POSTS.json (0-4 X post URLs; empty while posts are pending,
// 1-4 required before submission) and copies it to the output directory:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);
const posts: unknown = Array.isArray(data)
  ? data
  : (data as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list 1-4 X post URLs");
}
for (const post of posts) {
  if (
    typeof post !== "string" ||
    !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post)
  ) {
    throw new Error(`not a well-formed X post URL: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json contains duplicate URLs");
}
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
console.log(`OK ${posts.length} posts`);
