import { getCollection, type CollectionEntry } from "astro:content";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import postFilter from "./postFilter";

// An empty starter has no collection entries yet. Astro 4 warns on every
// getCollection call in this case, so return an empty list until the first post.
export default async function getPosts(): Promise<CollectionEntry<"blog">[]> {
  const dir = join(process.cwd(), "src/content/blog");
  if (!existsSync(dir) || !readdirSync(dir).some(name => name.endsWith(".md"))) return [];
  return getCollection("blog", postFilter);
}
