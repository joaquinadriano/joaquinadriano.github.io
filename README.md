# joaquinadriano.github.io

My personal developer blog — notes on cloud, data, and side projects. Built with
[Astro 7](https://astro.build), MDX, Tailwind CSS v4, Expressive Code, and Pagefind. Static output,
zero client JS by default.

## Quick start

Requires **Node 24 LTS** (see `.nvmrc`) and **pnpm**.

```sh
pnpm install
pnpm dev        # http://localhost:4321 — drafts are visible here
pnpm build      # astro check → astro build → pagefind (search index)
pnpm preview    # serve dist/ locally (search works here, not in dev)
```

Other scripts: `pnpm new "Title"`, `pnpm lint`, `pnpm format`, `pnpm check`.

## Writing a post

```sh
pnpm new "My Post Title"
```

This creates `src/content/blog/my-post-title/index.mdx` with today's date and `draft: true`.
Put images in the same folder and reference them relatively (`![alt](./diagram.png)`).

Frontmatter:

| Field          | Required | Notes                                                              |
| -------------- | -------- | ------------------------------------------------------------------ |
| `title`        | yes      |                                                                    |
| `description`  | yes      | Used for meta tags, cards, RSS. Keep it under ~160 characters.     |
| `pubDate`      | yes      | `2026-12-02`                                                       |
| `updatedDate`  |          | Shown as "(updated …)"                                             |
| `tags`         |          | `['cloud', 'data']`                                                |
| `draft`        |          | `true` = visible in `pnpm dev` only; excluded from build/RSS/search |
| `heroImage`    |          | `./hero.jpg` — optimized to AVIF/WebP                              |
| `heroAlt`      | if hero  | The build fails if `heroImage` is set without it                   |
| `series`       |          | Posts with the same series name get a series box + `/series/<slug>` |
| `canonicalUrl` |          | For cross-posts (dev.to, Hashnode, Medium)                         |

Publish by setting `draft: false` (or removing it), then commit and push.

### Components available in every post (no import needed)

```mdx
<Callout type="note | tip | warning | danger" title="Optional title">…</Callout>

import diagram from './diagram.png';
<Figure src={diagram} alt="…" caption="…" />

<YouTube id="VIDEO_ID" title="Video title" />   {/* lite embed: no JS/iframe until clicked */}

<Kbd>Ctrl</Kbd>   or   <Kbd keys={['Ctrl', 'Shift', 'P']} />
```

### Code blocks

Powered by [Expressive Code](https://expressive-code.com):

````md
```ts title="src/file.ts" {2-3} ins={5} del={4} "highlighted text"
```
````

See the seed posts **Markdown & MDX kitchen sink** and **Code block showcase** — they double as a
living style guide. Delete or unpublish them whenever you like.

## Personal settings

Everything personal lives in **`src/site.config.ts`**: site title, tagline, production URL, author,
accent color, nav links, socials, posts per page, and Giscus.

- **Rebrand:** change `accent.light` / `accent.dark`, then run `node scripts/generate-favicons.mjs`
  to regenerate the favicons. OG images pick up the new color on the next build.
- **About page:** edit `src/pages/about.mdx`.
- **Projects:** add Markdown files to `src/content/projects/` (`order` sets their position on the Projects page).

## Deploying

### GitHub Pages (current)

The site is live at **https://joaquinadriano.github.io**, served from this repo
(`joaquinadriano/joaquinadriano.github.io` — that exact name is what makes GitHub serve it at the root).

Every push to `main` runs `.github/workflows/deploy.yml`: lint → `pnpm build` → publish `dist/` to Pages.
Pull requests run the same lint + build via `.github/workflows/ci.yml` without deploying.
Pages is configured with **Settings → Pages → Source: GitHub Actions**.

### Moving to Cloudflare Pages later

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick this repo.
2. Build command `pnpm build`, output directory `dist`, env var `NODE_VERSION` = `24`.
3. Update `url` in `src/site.config.ts` to the new URL (or your custom domain), commit, push.
   Canonical URLs, RSS, sitemap, robots.txt, and OG tags all derive from it.
4. Disable the GitHub Pages deploy (delete `deploy.yml`, or turn off Pages in repo settings).

## Setting up Giscus comments

1. Make the repo **public** and enable **Discussions** (repo Settings → General → Features).
2. Install the [giscus app](https://github.com/apps/giscus) on the repo.
3. Create a discussion category (e.g. "Comments", type _Announcement_ so only giscus can create threads).
4. Go to [giscus.app](https://giscus.app), enter the repo, choose mapping **pathname** and your
   category, then copy `data-repo-id` and `data-category-id`.
5. In `src/site.config.ts` set `giscus.enabled: true` and fill in `repo`, `repoId`, `category`,
   `categoryId`.

Comments load lazily when the reader scrolls near them and follow the site's light/dark theme.
Set `enabled: false` to turn them off.

## Project structure

```
src/
  components/        BaseHead, Header, Footer, PostCard, TableOfContents, ThemeToggle, …
  components/mdx/    Callout, Figure, YouTube, Kbd (auto-provided to posts)
  content/blog/      posts — one folder per post
  content/projects/  project cards
  layouts/           BaseLayout, PostLayout, PageLayout
  lib/               posts helpers (drafts, reading time, related, tags, series), OG renderer
  pages/             routes, incl. rss.xml, robots.txt, og/[...slug].png
  styles/global.css  Tailwind import + theme tokens
  content.config.ts  content schemas
  site.config.ts     all personal settings
scripts/             new-post, generate-favicons
```

## Notes

- **Astro 7** uses the Sätteri Markdown processor by default; this project opts into the `unified()`
  processor from `@astrojs/markdown-remark` so rehype plugins (heading anchors) and Expressive Code work.
- `compressHTML` defaults to `'jsx'` in Astro 7: whitespace between elements on separate lines is
  removed. Use `{' '}` when you need a space between an element and following text on a new line.
- Reading time is computed from each post's Markdown source (`src/lib/posts.ts`).
