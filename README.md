# The Social Shepherd — website

Static marketing site. No npm, no framework, no build dependencies beyond
Python 3 (which is only needed if you edit the source).

## Structure

```
src/pages/        Page content + front-matter. Edit these.
src/partials/     Shared <head>, header, footer. Edit these.
assets/           CSS, JS, images. Edit these.
build.py          Assembles src/ + assets/ into public/
public/           Generated output — committed so Netlify needs no build step
netlify/          Serverless function (from the AdsGrader tool; unused by the site)
STRATEGY.md       Why the site is built this way. Read before redesigning anything.
LAUNCH-CHECKLIST.md   Every placeholder that must be replaced before going live.
```

## Editing

1. Edit a file in `src/pages/` or `src/partials/` or `assets/`.
2. Run `python3 build.py`.
3. Commit both your source change and the regenerated `public/`.

Do **not** edit files in `public/` directly — the next build overwrites them.

### Page front-matter

Each page starts with an HTML comment block:

```html
<!--
title: Google Ads Management       Page title (brand name is appended)
desc: Meta description, under 155 characters.
slug: services/google-ads          URL path; empty for the homepage
nav: services                      Highlights the matching nav item
priority: 0.8                      Sitemap priority (optional)
noindex: true                      Excludes from sitemap (optional)
-->
```

## Local preview

```bash
python3 build.py && python3 -m http.server 8000 --directory public
```

Then open <http://localhost:8000>. (Opening the files directly with `file://`
won't work — links and assets are root-relative.)

## Deploying

Netlify is already configured (`netlify.toml`): publish directory `public`,
no build command. Push to the connected branch and it deploys.

**Forms** use Netlify Forms — no backend required. Submissions appear under
*Forms* in the Netlify dashboard; set up an email notification there.
The scorecard form is rendered by JavaScript, so a hidden twin form exists in
`src/pages/free-audit.html` to register the field names at build time. Don't
remove it.

## Conventions worth keeping

- **Ember (`--ember`) is for primary CTAs only.** One per viewport.
- **Every page has two exits:** book a call (high commitment) and free audit
  (low commitment).
- Section comments in `src/pages/index.html` explain each block's conversion
  purpose. Keep them updated if you restructure.
- Run the link check after structural changes:
  `python3 build.py && grep -ro 'href="/[^"]*"' public | sort -u`
