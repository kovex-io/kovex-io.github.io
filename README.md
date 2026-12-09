# Kovex site

The public site for Kovex: home page and docs, built with VitePress and deployed to GitHub Pages.

- Live: https://kovex-io.github.io
- Design: [`docs/superpowers/specs/2026-12-09-kovex-site-design.md`](docs/superpowers/specs/2026-12-09-kovex-site-design.md)

## Develop

```sh
pnpm install
pnpm dev       # http://localhost:5173
pnpm build     # static output in .vitepress/dist
```

Node 22.18 or newer. Content is markdown in `docs/` and `index.md`. Pages deploy from `main` through `.github/workflows/pages.yml`.
