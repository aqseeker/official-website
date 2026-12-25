# aqseeker

The aqseeker company website, built with Hugo and the local `micro` theme.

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

## Deploy

In the repository's Pages settings, select **GitHub Actions** as the source. Push a tag beginning with `v` (for example, `v202612032112`) to build and deploy the site. Hugo uses the URL configured for GitHub Pages.

## Customize

- Update the site title, contact details, company name, and tax ID in `hugo.toml`.
- Edit the homepage introduction in `content/_index.md`. Bold text in `headline` gets the vermilion domain mark; use it once.
- Add standalone pages as Markdown files under `content/`.
- Edit the Products and Contact sections in `themes/micro/layouts/index.html`.
- Colors, spacing, and font families are design system tokens in `themes/micro/assets/css/tokens.css`. Components and layout are in `main.css` beside it.

The theme includes responsive layouts, a persisted light/dark theme toggle, and Hugo's built-in sitemap and 404 page. It has no JavaScript framework. Geist is served from `themes/micro/static/fonts/`; Noto Sans TC loads from Google Fonts.
