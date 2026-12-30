// Stops a build when a post that isn't a draft still has a "PhotoNeeded" spot in it.
import { readFile } from "node:fs/promises";

const blog = await readFile("lib/blog.ts", "utf8");
const files = Object.fromEntries([...blog.matchAll(/import (\w+) from '@\/content\/blog\/([^']+)'/g)].map(([, name, file]) => [name, file]));
const posts = [...blog.matchAll(/slug: '([^']+)'[\s\S]*?content: (\w+),\s*draft: (true|false)/g)];
const unfinished = [];
for (const [, slug, name, draft] of posts) {
  if (draft === "false" && (await readFile(`content/blog/${files[name]}.tsx`, "utf8")).includes("<PhotoNeeded>")) unfinished.push(slug);
}
if (unfinished.length) {
  console.error(`Add the photo, or remove its spot, before these posts go out:\n  ${unfinished.join("\n  ")}`);
  process.exit(1);
}
console.log(`${posts.length} posts checked, ${posts.filter(([, , , draft]) => draft === "true").length} drafts`);
