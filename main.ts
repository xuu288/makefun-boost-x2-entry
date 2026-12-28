import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath: string = join(botDir, "POSTS.json");
const destPath: string = join(outputDir, "POSTS.json");

// A post URL looks like https://x.com/<handle>/status/<digits>,
// with twitter.com accepted as an equivalent host.
const POST_URL: RegExp =
  /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail(`${sourcePath} is not valid JSON`);
}

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail(`${sourcePath} must be a JSON object with a "posts" array`);
}

const posts: unknown = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail(`"posts" in ${sourcePath} must be an array`);
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must contain 1-4 entries, found ${posts.length}`);
}

const seen = new Set<string>();
let handle: string | null = null;

for (const [index, post] of posts.entries()) {
  if (typeof post !== "string") {
    fail(`posts[${index}] must be a string URL, found ${typeof post}`);
  }
  const match = POST_URL.exec(post);
  if (match === null) {
    fail(
      `posts[${index}] is not a valid post URL: "${post}"; expected ` +
        `https://x.com/<handle>/status/<digits> (or twitter.com)`,
    );
  }
  if (seen.has(post)) {
    fail(`posts[${index}] duplicates an earlier entry: "${post}"`);
  }
  seen.add(post);

  const postHandle: string = match[1];
  if (handle === null) {
    handle = postHandle;
  } else if (postHandle !== handle) {
    fail(`all posts must share one handle; found @${handle} and @${postHandle}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, destPath);

console.log(
  `OK: validated ${posts.length} post(s) from @${handle} and copied POSTS.json to ${destPath}`,
);
