import type { CollectionEntry } from "astro:content";

// One rule for every page, search, preview image, sitemap and feed.
// Local development shows drafts and scheduled posts for review.
const buildTime = Date.now();
export default function postFilter({ data }: CollectionEntry<"blog">) {
  return import.meta.env.DEV || (!data.draft && data.pubDatetime.getTime() <= buildTime);
}
