import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import kebabCase from "lodash.kebabcase";

const root = resolve(import.meta.dirname, "..");
const title = process.argv.slice(2).join(" ").trim();
const slug = kebabCase(title);
if (!title || !slug) {
  console.error('Use npm run new -- "My first post"');
  process.exit(1);
}
const file = "src/content/blog/" + slug + ".md";
const template = await readFile(join(root, "templates/post.md"), "utf8");
const article = template
  .replace(/^title: .*$/m, () => "title: " + JSON.stringify(title))
  .replace(/^pubDatetime: .*$/m, () => "pubDatetime: " + new Date().toISOString());
await mkdir(join(root, "src/content/blog"), { recursive: true });
try {
  await writeFile(join(root, file), article, { flag: "wx" });
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.error(file + " already exists. Edit that file or choose another title.");
  process.exit(1);
}
console.log("Draft created in " + file);
console.log("Edit the description and body. Set draft to false when ready to publish.");
