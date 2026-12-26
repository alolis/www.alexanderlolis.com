# www.alexanderlolis.com

My personal blog, built with [Astro](https://astro.build/) and the [AstroPaper](https://github.com/satnaing/astro-paper) theme.

## Local development

```console
pnpm install
pnpm dev
```

The site runs at `http://localhost:4321`. Stop it with `pnpm astro dev stop`.

## Writing

Posts are Markdown files in `src/content/posts`. The file name is the post's address. Set `draft: true` to keep a post hidden.

## Build

```console
pnpm build
```

The static site goes to `dist`.

## Deployment

A push to `master` builds the site and publishes it to GitHub Pages.
