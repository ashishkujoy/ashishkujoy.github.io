# Portfolio

A static site built with [Astro](https://astro.build). Projects, articles and videos are Markdown files.

## Write something

```sh
npm install                       # first time only
npm run new article "My title"    # or: video, project
npm run dev                       # preview at http://localhost:4321
```

New files start with `draft: true`: visible in `npm run dev`, left out of the published site. Remove that line and push to `main` to publish.

| What | Where |
| --- | --- |
| Articles | `src/content/articles/` |
| Videos | `src/content/videos/` (set `youtube:` to the video URL) |
| Projects | `src/content/projects/` |
| About page | `src/content/about.md` |
| Name, headline, links | `src/site.ts` |
| Colours and type | `src/styles/global.css` |

To put a YouTube video or playlist inside an article, paste its URL on a line of its own. For a playlist on the Videos page, use the URL of its first video opened from the playlist (`watch?v=...&list=...`), so the page has a thumbnail. The `writing-guide.md` draft shows this and more.

## Show code from a project

Add a `code:` block to a project's front matter and the excerpt appears on the project's page. `src/content/projects/goqueue.md` is a short example.

## Hosting

**GitHub Pages:** push to a repository named `ashishkujoy.github.io`, then set Settings → Pages → Source to "GitHub Actions". `.github/workflows/deploy.yml` deploys every push to `main`.

**Vercel:** import the repository. No settings are needed.

The site lives at `www.ashishkujoy.in`, set in Settings → Pages → Custom domain, with DNS in Cloudflare. To change the domain, update both of those and the default in `astro.config.ts`. The site expects to be served from the root of its domain, not a subpath.
