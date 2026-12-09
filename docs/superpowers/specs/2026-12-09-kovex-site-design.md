# Kovex site: design

Date: 2026-12-09. Status: approved by the owner in conversation (direction and option B).

## Intent

A public site for Kovex, the Node backend framework, so a developer can decide whether to try it, install it in about five minutes, and find the docs for each module. The site is the org's root: `kovex-io.github.io`. Kovex is the first product; later products get `/<product>/`.

## Goals

- Home page: what Kovex is, one real code sample, install, links into the docs.
- Docs: getting started, install, concepts, the core and build CLI, each plugin, testing, deployment, benchmarks.
- State pre-alpha status and the version on npm.
- Good developer experience (fast, copyable code, searchable), UX (clear paths), and UI (a distinct look).

## Non-goals

- Marketing copy or testimonials.
- A blog, a changelog page (the CHANGELOG in the Kovex repo is the source).
- Product pages for products that do not exist yet.
- Publishing the contributor docs (`GUIDELINES`, `REVIEW`, `NORTHSTAR`, `superpowers/`).

## Anti-goals

- A generic docs template with the default theme, the card grid, gradient washes, numbered steps without a sequence, eyebrow labels, or all-caps labels.
- Overclaiming performance. Benchmarks are shown with their date, machine and caveats, and Kovex is shown as slower than raw `node:http` where the data says so.

## Constraints

- GitHub Pages on the Free plan: the repository must be public.
- The Kovex repo is public. The site adds no secret.
- Small static build; no runtime dependency on the site.
- Node 22.18 or newer; pnpm for the site too.

## Approaches

1. **Separate repo, static generator (chosen).** One repo for all products, one nav, one theme, one deploy. VitePress reads markdown directly.
2. Pages from `kovex-io/kovex`. Rejected: each later product would need its own site, and the nav would split.
3. Hand-written HTML. Rejected: no navigation, search or versioning without custom work.

## Design

- Stack: VitePress (markdown, search, sidebar, code copy), a custom theme that overrides the palette and type.
- Palette: paper `#F3F4F1`, ink `#111827`, muted ink `#4B5563`, rule `#D6D8D2`, accent kiln ochre `#B8561F`.
- Type: Instrument Sans for headings and body, IBM Plex Mono for code only.
- Layout: left sidebar, reading column about 72 characters, right table of contents, copy button on each code block.
- Hero: the one memorable element. The app source on the left, the build's output on the right. Left-aligned.
- Motion: none beyond hover and focus. Reduced motion respected.

## Information architecture

- `/` home
- `/docs/getting-started`, `/docs/install`, `/docs/concepts`
- `/docs/core`, `/docs/build` (the `kovex` CLI)
- `/docs/plugins` (one section per plugin)
- `/docs/testing`, `/docs/deployment`, `/docs/benchmarks`

## Content source

Version 1: content is written in this repo, adapted from the Kovex repo's README and `docs/`, with the date and the Kovex version stated. A sync from `kovex-io/kovex` by `repository_dispatch` is the next step, not part of version 1.

## Deploy

GitHub Actions: build on push to `main`, upload the artifact, deploy with `actions/deploy-pages`. Pages source is the workflow.

## Calls made without the owner

- Version 1 content is written here, not synced yet. Changed from the approved design, which listed the sync as part of the first build.
- The site uses VitePress as a dev dependency only.

## Left to the builder

- Exact copy for each page, within the concepts above.
- Font loading strategy.
