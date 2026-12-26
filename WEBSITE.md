# Portfolio website

Source for [royalpinto007.com](https://royalpinto007.com/). The [README](README.md) is my GitHub profile; this file covers the site.

Built with Next.js (static export), React, Tailwind CSS, GSAP, three.js and the Remotion Player.

This repository is only the website code. Content (profile, projects, categories, case studies, contribution totals) and media (images, project clips, the film) live in Cloudflare R2 and are served from `assets.royalpinto007.com`.

## Run it

Requires Node 22.

```sh
npm ci
npm run dev      # pulls content, then http://localhost:3000
npm run lint
npm run build    # pulls content, then static site in out/
```

`out/` is plain static files, so it can be hosted anywhere.

## Games

The [games collection](https://royalpinto007.com/projects/games/) lists each game with its own browser build. Play [Guess When?](https://guess-when.royalpinto007.com/) or watch its [trailer](https://guess-when.royalpinto007.com/trailer.mp4). [BumbleCrate](https://bumblecrate.royalpinto007.com/) runs on a separate game Worker.

## Layout

| Path | What lives there |
| --- | --- |
| `app/` | Routes only: pages (including `case-studies/[slug]`), layout, icons, and page-specific CSS next to its page |
| `components/layout/` | Header, footer and site-wide behaviour |
| `components/home/` | Home page sections (hero, systems, calendar, reel, board demo) |
| `components/film/` | The Remotion film played in the reel |
| `components/projects/` | Project collections, previews, motion clips and Facetworks pages |
| `components/scenery/` | Painted backgrounds and coastal scenes |
| `components/ui/` | Small shared pieces (brand icons) |
| `styles/global/` | Tailwind entry, theme and site-wide styles |
| `styles/home/` | Home page styles, in load order |
| `lib/data/` | Shapes the content JSON into what pages render |
| `lib/motion/` | Motion helpers |
| `lib/seo.ts` | Metadata and structured data |
| `scripts/pull-content.mjs` | Downloads the content JSON into `content/` (not committed) |
| `public/` | Icons, font, `llms.txt`, `robots.txt` and the sitemap |

## Make it yours

1. Host your own content JSON files (same names as in `scripts/pull-content.mjs`) and set `CONTENT_BASE` to their URL.
2. Host your own images and update the URLs in your content and the components.
3. Replace `README.md`, and update `lib/seo.ts`, `public/llms.txt` and `public/robots.txt` with your domain.

The code is MIT licensed. My content, portrait, film and artwork are not. See [LICENSE](LICENSE).

## GitHub contribution calendar

[Weekly GitHub calendar](https://github.com/royalpinto007/royalpinto007/actions/workflows/contributions.yml) runs on Mondays at 01:00 UTC (06:30 IST). Run it manually on main to refresh sooner. It queries GitHub with the built-in Actions token, checks daily coverage and totals, then publishes the SVG and totals to R2. The first refresh of a new year also finishes the preceding year. A lower total stops publication for manual review.

Use `node scripts/refresh-contributions.mjs` with an authenticated GitHub CLI for a read-only check. Publishing also requires the AWS CLI and a dedicated R2 credential for the portfolio bucket. The workflow reads `CALENDAR_R2_KEY_ID`, `CALENDAR_R2_SECRET` and `CALENDAR_R2_ENDPOINT` from Actions secrets. The page refreshes its build-time totals in the browser, so a weekly update needs no site deployment.
