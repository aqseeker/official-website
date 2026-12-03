# aqseeker

A lightweight personal website built with Hugo and the local `micro` theme.

## Getting started

Install [Hugo](https://gohugo.io/installation/) (the extended edition is not required), then run:

```sh
hugo server
```

Open the address printed by Hugo. Build the production site with `hugo`; generated files are written to `public/`.

Alternatively, with Docker running, start the development server without installing Hugo:

```sh
./scripts/dev.sh
```

The site is available at <http://localhost:1313/>. Additional arguments are passed to `hugo server`.

## Customize

- Update the site title, URL, navigation, and author details in `hugo.toml`.
- Edit the homepage introduction in `content/_index.md`. The homepage has Intro, Products, and Contact sections in that order.
- Add posts as Markdown files under `content/blog/`. Set a `title`, `date`, and `description` in the front matter.
- Adjust colors, typography, and layout in `themes/micro/assets/css/main.css`.

The theme includes responsive layouts, a persisted light/dark theme toggle, article metadata, and Hugo's built-in sitemap and 404 page. It has no JavaScript framework or external runtime dependencies.
