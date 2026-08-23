#!/usr/bin/env python3
"""
The Social Shepherd — static site builder.

No npm, no dependencies. Reads src/pages/*.html, wraps each in the shared
shell (src/partials/), and writes clean-URL directories into public/.

    python3 build.py

Page source format — an HTML comment block of `key: value` lines, then markup:

    <!--
    title: Google Ads Management
    desc: One-sentence meta description under 155 characters.
    slug: services/google-ads          (empty slug = homepage)
    nav: services                      (highlights the nav item)
    priority: 0.8                      (sitemap only, optional)
    -->
    <section>...</section>

Tokens available inside partials and pages: {{TITLE}} {{DESC}} {{CANONICAL}}
{{NAV}} {{SITE}} {{YEAR}} {{OG_IMAGE}} {{HEAD_EXTRA}} {{BODY_CLASS}}
"""

import json
import os
import re
import shutil
from datetime import date

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
PAGES = os.path.join(SRC, "pages")
PARTIALS = os.path.join(SRC, "partials")
OUT = os.path.join(ROOT, "public")

SITE = "https://thesocialshepherd.ca"
BRAND = "The Social Shepherd"
META_RE = re.compile(r"^\s*<!--(.*?)-->", re.S)


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def parse(raw):
    """Split a page source into (meta dict, body html)."""
    meta, body = {}, raw
    match = META_RE.match(raw)
    if match:
        for line in match.group(1).splitlines():
            if ":" in line:
                key, _, value = line.partition(":")
                key = key.strip().lower()
                if key and not key.startswith("<"):
                    meta[key] = value.strip()
        body = raw[match.end():]
    return meta, body.strip()


def fill(template, values):
    for key, value in values.items():
        template = template.replace("{{%s}}" % key, value)
    return template


def build():
    head = read(os.path.join(PARTIALS, "head.html"))
    header = read(os.path.join(PARTIALS, "header.html"))
    footer = read(os.path.join(PARTIALS, "footer.html"))

    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)

    urls = []
    sources = sorted(
        os.path.join(dirpath, name)
        for dirpath, _, names in os.walk(PAGES)
        for name in names
        if name.endswith(".html")
    )

    for path in sources:
        meta, body = parse(read(path))
        slug = meta.get("slug", "").strip("/")
        title = meta.get("title", BRAND)
        full_title = title if title.endswith(BRAND) else "%s | %s" % (title, BRAND)
        canonical = "%s/%s" % (SITE, slug + "/" if slug else "")
        standalone = meta.get("standalone", "").lower() == "true"

        values = {
            "TITLE": full_title,
            "DESC": meta.get("desc", ""),
            "CANONICAL": canonical,
            "NAV": meta.get("nav", ""),
            "BODY_CLASS": meta.get("class", ""),
            "SITE": SITE,
            "BRAND": BRAND,
            "YEAR": str(date.today().year),
            "OG_IMAGE": meta.get("image", SITE + "/assets/img/og-default.svg"),
            "HEAD_EXTRA": meta.get("head_extra", ""),
        }

        page = fill(head, values)
        if not standalone:
            page += fill(header, values)
        page += fill(body, values)
        if not standalone:
            page += fill(footer, values)
        page = fill(page, values)  # second pass: tokens introduced by partials

        if slug in ("404",):
            dest = os.path.join(OUT, "404.html")
        elif slug:
            dest = os.path.join(OUT, slug, "index.html")
        else:
            dest = os.path.join(OUT, "index.html")

        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, "w", encoding="utf-8") as fh:
            fh.write(page)

        if meta.get("noindex", "").lower() != "true" and slug != "404":
            urls.append((canonical, meta.get("priority", "0.6")))

    # Static assets
    for folder in ("assets",):
        source = os.path.join(ROOT, folder)
        if os.path.isdir(source):
            shutil.copytree(source, os.path.join(OUT, folder))

    today = date.today().isoformat()
    entries = "\n".join(
        "  <url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>"
        % (loc, today, pri)
        for loc, pri in sorted(urls, key=lambda u: -float(u[1]))
    )
    with open(os.path.join(OUT, "sitemap.xml"), "w", encoding="utf-8") as fh:
        fh.write(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            "%s\n</urlset>\n" % entries
        )

    with open(os.path.join(OUT, "robots.txt"), "w", encoding="utf-8") as fh:
        fh.write("User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % SITE)

    print("Built %d pages -> public/" % len(sources))


if __name__ == "__main__":
    build()
