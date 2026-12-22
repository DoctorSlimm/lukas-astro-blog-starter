# Lukas Astro Blog Starter

A blank AstroPaper blog with Markdown posts, search, topic pages, archives, RSS and generated social images. Includes no sample posts or tracking.

[**Use this template**](https://github.com/DoctorSlimm/lukas-astro-blog-starter/generate) to create your own repository. You’ll need Node.js 22 or 24 and npm to run it locally.

## Start in 3 steps

1. **Open your copy.** Clone your new repository or unzip the downloaded folder. Open a terminal there and run `npm ci`.
2. **Make it yours.** Edit [site.json](site.json). Set the title, author, website and description. Use the full public URL, e.g. `https://www.example.org`. Leave optional fields blank to hide them.
3. **Run it.** Start `npm run dev` and open [localhost:4321](http://localhost:4321). Save a file to preview changes. Restart the server after changing the domain.

## Add a post

In a second terminal in the same folder, run

```sh
npm run new -- "My first post"
```

Open [src/content/blog/](src/content/blog) and edit `my-first-post.md`. Replace the description and write the body below the second `---`. The command sets today's date, starts a draft and refuses to overwrite a file.

Prefer GitHub's editor? Copy [templates/post.md](templates/post.md) into `src/content/blog/my-first-post.md`. Update the title, description, date and body. Use a short lowercase filename with hyphens.

## Publish and edit

- **Publish** by setting `draft: false`. Use a publication date of now or earlier. Push to the Git branch your host deploys.
- **Edit** the same Markdown file and keep its filename to preserve the URL. Add `modDatetime: 2026-03-20T12:00:00Z` with the actual edit time to display an update date.
- **Feature** a post with `featured: true`. The homepage also lists the four most recent unfeatured posts.
- **Group** posts with `tags: [design, engineering]`. Each topic page appears automatically.
- **Add an image** by saving it in `public/images/` and writing `![Description](/images/example.png)`. Share images are generated automatically. Override with `ogImage: /images/share.png` if needed.
- **Unpublish** by changing `draft` back to `true` and deploying. Local development shows drafts and future posts. Production excludes them from articles, previews, listings, archives, search and RSS. A future post needs a new build after its date.

Drafts in a public GitHub repository are visible in the source, even when excluded from the built site. Keep unpublished material private until you’re ready to share it.

## Customize

| Change | Edit |
| --- | --- |
| Site name, domain, author, homepage and About intro | [site.json](site.json) |
| Optional homepage link | Fill in both `buttonText` and `buttonUrl` in [site.json](site.json) |
| Footer links | Add an email address or full social profile URLs in [site.json](site.json) |
| More About text | [src/pages/about.md](src/pages/about.md), below the frontmatter |
| Colors | [src/styles/base.css](src/styles/base.css) |
| Logo | The site title is the default. To use an image, put `logo.png` in `public/assets/`, enable `LOGO_IMAGE` and set its dimensions in [src/config.ts](src/config.ts). |
| Browser icon | [public/favicon.svg](public/favicon.svg) |
| Header and navigation | [src/components/Header.astro](src/components/Header.astro) |
| Homepage structure | [src/pages/index.astro](src/pages/index.astro) |
| Post layout | [src/layouts/PostDetails.astro](src/layouts/PostDetails.astro) |
| Posts per page | `postPerPage` in [src/config.ts](src/config.ts) |

## Deploy to Vercel

1. **Import your copy.** In [Vercel](https://vercel.com/new), select the GitHub repository you created from this template. Confirm the production branch, usually `main`.
2. **Check the root directory.** Leave it blank or keep `./`. This starter has `package.json` and `astro.config.ts` at the repository root. Only choose a subfolder if you moved the app into one.
3. **Check the build settings.** Vercel should detect Astro. Leave all four **Override** switches off. You can review these under **Settings → Build and Deployment**.

| Setting | What to check |
| --- | --- |
| Framework Preset | Astro |
| Build Command | `npm run build` runs `astro build` |
| Output Directory | `dist` |
| Install Command | Automatic, using the committed `package-lock.json` |
| Development Command | Astro default (`astro dev`) |
| Ignored Build Step | Automatic |
| Environment Variables | None required for the starter |

**Node.js version.** This repo’s `.nvmrc` uses Node 22 locally. The `>=22` range in [package.json](package.json) lets Vercel select a newer major version. To match Node 22 exactly, set `engines.node` to `"22.x"` in your copy, select **22.x** in Vercel and redeploy. [Vercel explains how the package setting takes precedence](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

### Before you share the link

- [ ] Click **Deploy**. Check that the production deployment is **Ready** and shows the commit you expect.
- [ ] Pick your public URL. Use the production `.vercel.app` address or [add a custom domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain) under **Settings → Domains** and verify DNS.
- [ ] Replace `https://example.com` in [site.json](site.json) with that exact URL, including `https://`. Push the change to your production branch so Astro rebuilds the canonical links, RSS feed, sitemap and social image URLs.
- [ ] Open the homepage, `/posts/`, `/rss.xml` and `/sitemap-index.xml`. Check that the feed and sitemap point to your domain. After publishing your first post, open its direct URL in a private window.

**Hosting at `/blog/`?** Root Directory selects a source folder. The starter serves the site at `/`. For a subpath, configure Astro’s `base`, update root-relative links and asset paths, and route that prefix to the built site.

### Test locally

Run `npm run check` for type checks. Run `npm run build` followed by `npm run preview` to see production output. Check `/posts/`, `/tags/`, `/rss.xml` and `/sitemap-index.xml`. Search matches titles and descriptions.

Run `npm test` to build an empty site and a set of temporary posts. The tests expect the default page size of three and archives enabled. They leave your posts alone.

## Credits

Adapted from [AstroPaper 4.8.0](https://github.com/satnaing/astro-paper/tree/v4.8.0) by Sat Naing. The [MIT license](LICENSE) is included.
