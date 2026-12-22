// Wednesday boost ledger: read the quote-post list and sanity-check it.
import { readFileSync } from "node:fs";

type Ledger = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const ledger = JSON.parse(raw) as Ledger;

if (!Array.isArray(ledger.posts) || ledger.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post");
}
if (ledger.posts.length > 4) {
  throw new Error("this bounty accepts at most four posts");
}

const seen = new Set<string>();
for (const url of ledger.posts) {
  const parsed = new URL(url);
  if (parsed.hostname !== "x.com") throw new Error(`not an X post: ${url}`);
  if (!/^\/SchroederRosaw\/status\/\d+$/.test(parsed.pathname)) {
    throw new Error(`unexpected post path: ${url}`);
  }
  if (seen.has(url)) throw new Error(`duplicate post: ${url}`);
  seen.add(url);
}

const remaining = 4 - ledger.posts.length;
console.log(`boost ledger ok: ${ledger.posts.length} post(s), ${remaining} slot(s) left`);
for (const [index, url] of ledger.posts.entries()) {
  console.log(`${index + 1}. ${url}`);
}
