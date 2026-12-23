import { readFileSync } from "node:fs";

type PostList = { posts: string[] };

const parsed = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as PostList;

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json needs at least one post");
}
if (parsed.posts.length > 4) {
  throw new Error("at most four posts per entry");
}

const unique = new Set(parsed.posts);
if (unique.size !== parsed.posts.length) {
  throw new Error("duplicate post links");
}

for (const link of parsed.posts) {
  const url = new URL(link);
  if (url.hostname !== "x.com") throw new Error(`not an X link: ${link}`);
  if (!/^\/SchroederRosaw\/status\/\d+$/.test(url.pathname)) {
    throw new Error(`unexpected X path: ${link}`);
  }
}

const slotsLeft = 4 - parsed.posts.length;
console.log(`checked ${parsed.posts.length} boost post(s), ${slotsLeft} slot(s) left`);
parsed.posts.forEach((link, i) => console.log(`${i + 1}. ${link}`));
