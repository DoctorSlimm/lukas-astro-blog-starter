import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync,
  readFileSync, rmSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Exercise the stock settings without modifying the author's posts or build.
const root = resolve(import.meta.dirname, "..");
const sandbox = mkdtempSync(join(tmpdir(), "astro-paper-test-"));
const posts = join(sandbox, "src/content/blog");
const dist = join(sandbox, "dist");
const read = path => readFileSync(join(dist, path), "utf8");

function build() {
  execFileSync(process.execPath, [join(sandbox, "node_modules/astro/astro.js"), "build"], {
    cwd: sandbox,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1" },
    stdio: "inherit",
  });
}

function post(slug, day, draft = false) {
  writeFileSync(join(posts, slug + ".md"), `---
title: ${slug}
description: An isolated test article.
pubDatetime: ${day}T12:00:00Z
featured: ${slug === "latest-story"}
draft: ${draft}
tags: [testing]
---

This is the body of ${slug}.
`);
}

try {
  for (const name of ["src", "public", "site.json", "package.json", "tsconfig.json", "astro.config.ts", "tailwind.config.cjs"]) {
    cpSync(join(root, name), join(sandbox, name), {
      recursive: true,
      filter: path => path !== join(root, "src/content/blog"),
    });
  }
  mkdirSync(posts, { recursive: true });
  // Astro 4 needs a real local path to compile its own components.
  cpSync(join(root, "node_modules"), join(sandbox, "node_modules"), {
    recursive: true, verbatimSymlinks: true,
    filter: path => !path.endsWith("/.vite"),
  });

  build();
  for (const file of ["index.html", "posts/index.html", "tags/index.html"]) {
    assert.match(read(file), /<main\b/, file);
    assert.doesNotMatch(read(file), /href="\/posts\/[^"]+"/, file);
  }
  assert.doesNotMatch(read("rss.xml"), /<item\b/);
  console.log("Empty site passed.");

  post("latest-story", "2024-01-04");
  post("third-story", "2024-01-03");
  post("second-story", "2024-01-02");
  post("oldest-story", "2024-01-01");
  post("hidden-draft", "2024-01-05", true);
  post("hidden-future", "2099-01-01");
  build();

  assert.match(read("posts/latest-story/index.html"), /This is the body of latest-story/);
  for (const file of ["index.html", "posts/index.html", "tags/testing/index.html",
    "archives/index.html", "rss.xml", "sitemap-0.xml", "search/index.html"]) {
    assert.match(read(file), /latest-story/, file);
  }
  assert.match(read("tags/index.html"), /\/tags\/testing/);
  assert.match(read("posts/2/index.html"), /oldest-story/);
  assert.equal(read("rss.xml").match(/<item\b/g)?.length, 4);
  for (const slug of ["hidden-draft", "hidden-future"]) {
    assert.ok(!existsSync(join(dist, "posts", slug)), slug);
  }
  for (const file of readdirSync(dist, { recursive: true })) {
    assert.doesNotMatch(file, /hidden-(draft|future)/);
    if (/\.(html|xml)$/.test(file)) {
      assert.doesNotMatch(read(file), /hidden-(draft|future)/, file);
    }
  }
  console.log("Published posts, pagination, discovery and visibility passed.");
} finally {
  rmSync(sandbox, { recursive: true, force: true });
}
