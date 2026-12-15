// Boost X, 14 December edition: hand in the four quote posts.
//
// The posts are the entry; this program validates POSTS.json and
// copies it into the output directory so the grader reads exactly
// the committed list. Offline, standard library only, same bytes
// every run.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

// The pool floor for this edition: make.fun posts with a smaller id
// are not in the pool, so a quote of one would not count. The four
// posts below all answer pool posts at or above this id.
const POOL_FLOOR = 2130763312912814529n;

function loadPosts(): string[] {
  const parsed = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as {
    posts?: unknown;
  };
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json: expected an object with a posts array");
  }
  return parsed.posts as string[];
}

function checkPostUrl(url: string, index: number): void {
  const match = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/.exec(url);
  if (!match) {
    throw new Error(`POSTS.json: post ${index + 1} is not an x.com status URL: ${url}`);
  }
  if (match[1] !== "yorstan_id") {
    throw new Error(`POSTS.json: post ${index + 1} is not from @yorstan_id: ${url}`);
  }
  if (BigInt(match[2]) < POOL_FLOOR) {
    throw new Error(`POSTS.json: post ${index + 1} predates the pool floor: ${url}`);
  }
}

function main(): void {
  const posts = loadPosts();
  if (posts.length === 0 || posts.length > 4) {
    throw new Error(`POSTS.json: expected 1 to 4 posts, found ${posts.length}`);
  }
  const seen = new Set<string>();
  posts.forEach((url, index) => {
    checkPostUrl(url, index);
    if (seen.has(url)) {
      throw new Error(`POSTS.json: duplicate post ${url}`);
    }
    seen.add(url);
  });

  mkdirSync(outputDir, { recursive: true });
  // Clear the contents, never the directory itself: in the grader
  // the output mount is root-owned and cannot be removed.
  for (const entry of readdirSync(outputDir)) {
    rmSync(join(outputDir, entry), { recursive: true, force: true });
  }

  // Stable key order and a trailing newline: identical bytes per run.
  writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
  console.log(`boost-x-1214: wrote ${posts.length} posts to ${join(outputDir, "POSTS.json")}`);
}

main();
