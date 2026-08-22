# The Social Shepherd — agency website

A static marketing site for a Canadian local-service marketing agency. No
framework, no npm, no build pipeline to break. Plain HTML, one stylesheet, one
small JavaScript file.

**Start here:**
- [`STRATEGY.md`](STRATEGY.md) — the ICP research, sitemap, conversion
  architecture, SEO plan and design direction. Read this before changing copy.
- [`PRELAUNCH.md`](PRELAUNCH.md) — **required** checklist. The site ships with
  placeholder case studies and testimonials that must be replaced.

---

## How it's built

```
build.py                 Generator: wraps page fragments in the shared layout
src/layout.html          The one place the <head>, header and scripts live
src/partials/            Reusable blocks: logo, footer, CTA band
src/pages/**.html        One fragment per page + a small front-matter block
assets/css/site.css      The whole design system
assets/js/site.js        Drawer, accordion, form validation, reveal, CTA tracking
```

Everything else in the repo root is **generated output** — do not edit
`index.html`, `services/`, `industries/` etc. by hand; edit the matching file in
`src/pages/` and rebuild.

## Build

```bash
python3 build.py            # build into the repo root
python3 build.py --clean    # wipe generated output first, then build
```

No dependencies beyond Python 3.9+. The build also regenerates `sitemap.xml`
and `robots.txt`.

## Preview locally

```bash
python3 build.py && python3 -m http.server 8000
# open http://localhost:8000
```

## Adding a page

1. Create `src/pages/your-page.html`
2. Start it with a front-matter block:

   ```html
   <!--meta
   title: Page title | The Social Shepherd
   description: One sentence, written for click-through.
   nav: services
   priority: 0.7
   -->
   ```

   `nav` highlights a top-level nav item; `noindex: true` adds a robots meta tag.
3. Write the body. Use `{% partial ctaband %}` to append the sitewide CTA band,
   and `{{site.phone_display}}`, `{{site.email}}` etc. for business details.
4. Run `python3 build.py`. The file lands at `/your-page/index.html`.

Nested pages work the same way: `src/pages/services/foo.html` → `/services/foo/`.

## Editing site-wide details

Phone number, email, domain and address live in the `SITE` dictionary at the top
of `build.py`. Change once, rebuild, and every page updates.

## Deploying

Configured for Netlify (`netlify.toml`): publishes the repo root and runs
`python3 build.py`. Forms use Netlify Forms — see `PRELAUNCH.md` if you deploy
elsewhere.

Any static host works, since the output is committed HTML.

## Section comments

Every section in `src/pages/` carries a comment explaining its **purpose** and
its **CRO rationale**. They are there so that the next person to touch the site —
including a future you — knows what a section is doing before removing it.
