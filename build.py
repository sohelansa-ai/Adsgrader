#!/usr/bin/env python3
"""
Static site generator for The Social Shepherd.

Why this exists
---------------
The site is ~20 pages that all share one header, footer and CTA band. Hand-editing
20 copies of the navigation is how agency sites rot. This script keeps a single
layout (src/layout.html) and lets you edit each page as a plain HTML fragment
(src/pages/**.html) with a small front-matter block at the top.

Usage
-----
    python3 build.py            # build the site into the repo root
    python3 build.py --clean    # remove generated output first

No dependencies. No npm. The output is plain static HTML that any host will serve.
"""

from __future__ import annotations

import argparse
import os
import re
import shutil
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).parent.resolve()
SRC = ROOT / "src"
PAGES = SRC / "pages"
LAYOUT = SRC / "layout.html"
PARTIALS = SRC / "partials"

# ── Site-wide configuration ──────────────────────────────────────────────────
# Change these once and every page updates on the next build.
SITE = {
    "name": "The Social Shepherd",
    "short": "Social Shepherd",
    "domain": "https://thesocialshepherd.ca",
    "phone_display": "(647) 555-0142",
    "phone_href": "+16475550142",
    "email": "info@thesocialshepherd.ca",
    "address_locality": "Toronto",
    "address_region": "ON",
    "address_country": "CA",
    "booking_url": "/book/",
    "audit_url": "/free-audit/",
    "founded": "2019",
}

FRONT_MATTER_RE = re.compile(r"^\s*<!--meta\s*(.*?)-->", re.DOTALL)
TOKEN_RE = re.compile(r"\{\{\s*([a-z0-9_.]+)\s*\}\}", re.IGNORECASE)
PARTIAL_RE = re.compile(r"\{\%\s*partial\s+([a-z0-9_\-/]+)\s*\%\}", re.IGNORECASE)

NAV_ITEMS = [
    ("services", "Services", "/services/"),
    ("industries", "Industries", "/industries/"),
    ("results", "Results", "/results/"),
    ("pricing", "Pricing", "/pricing/"),
    ("about", "About", "/about/"),
    ("resources", "Resources", "/resources/"),
]


def parse_front_matter(raw: str) -> tuple[dict, str]:
    """Pull the <!--meta ... --> block off the top of a page fragment."""
    match = FRONT_MATTER_RE.match(raw)
    if not match:
        return {}, raw
    meta: dict[str, str] = {}
    for line in match.group(1).splitlines():
        line = line.strip()
        if not line or ":" not in line:
            continue
        key, _, value = line.partition(":")
        meta[key.strip()] = value.strip()
    return meta, raw[match.end():]


def load_partials() -> dict[str, str]:
    if not PARTIALS.is_dir():
        return {}
    return {p.stem: p.read_text(encoding="utf-8") for p in PARTIALS.glob("*.html")}


def render_tokens(text: str, values: dict[str, str]) -> str:
    def swap(match: re.Match) -> str:
        key = match.group(1).lower()
        return values.get(key, match.group(0))

    # Two passes so a token inside a partial still resolves.
    for _ in range(2):
        text = TOKEN_RE.sub(swap, text)
    return text


def expand_partials(text: str, partials: dict[str, str]) -> str:
    for _ in range(3):  # partials may nest
        if not PARTIAL_RE.search(text):
            break
        text = PARTIAL_RE.sub(lambda m: partials.get(m.group(1), ""), text)
    return text


def build_nav(active: str) -> str:
    links = []
    for key, label, href in NAV_ITEMS:
        cls = "nav__link is-active" if key == active else "nav__link"
        aria = ' aria-current="page"' if key == active else ""
        links.append(f'<a class="{cls}" href="{href}"{aria}>{label}</a>')
    return "\n            ".join(links)


def build_mobile_nav(active: str) -> str:
    links = []
    for key, label, href in NAV_ITEMS:
        cls = "drawer__link is-active" if key == active else "drawer__link"
        links.append(f'<a class="{cls}" href="{href}">{label}</a>')
    return "\n        ".join(links)


def output_path(page: Path) -> Path:
    """src/pages/services/google-ads.html -> services/google-ads/index.html"""
    rel = page.relative_to(PAGES)
    if rel.name == "index.html":
        return ROOT / rel
    if rel.name in {"404.html"}:
        return ROOT / rel
    return ROOT / rel.parent / rel.stem / "index.html"


def canonical_for(out: Path) -> str:
    rel = out.relative_to(ROOT).as_posix()
    if rel == "index.html":
        return "/"
    if rel.endswith("/index.html"):
        return "/" + rel[: -len("index.html")]
    return "/" + rel


def collect_pages() -> list[Path]:
    return sorted(PAGES.rglob("*.html"))


def build(clean: bool = False) -> int:
    if not LAYOUT.exists():
        sys.exit("Missing src/layout.html")

    layout = LAYOUT.read_text(encoding="utf-8")
    partials = load_partials()
    generated: list[tuple[str, str]] = []
    warnings = 0

    for page in collect_pages():
        raw = page.read_text(encoding="utf-8")
        meta, body = parse_front_matter(raw)
        out = output_path(page)
        canonical = canonical_for(out)

        if not meta.get("title"):
            print(f"  ! {page.relative_to(ROOT)} has no title")
            warnings += 1
        if not meta.get("description"):
            print(f"  ! {page.relative_to(ROOT)} has no description")
            warnings += 1

        values = {f"site.{k}": v for k, v in SITE.items()}
        values.update(
            {
                "title": meta.get("title", SITE["name"]),
                "description": meta.get("description", ""),
                "canonical": SITE["domain"] + canonical,
                "path": canonical,
                "bodyclass": meta.get("bodyclass", ""),
                "schema": meta.get("schema", ""),
                "og_image": meta.get("og_image", "/assets/img/og-default.png"),
                "nav": build_nav(meta.get("nav", "")),
                "mobile_nav": build_mobile_nav(meta.get("nav", "")),
                "year": str(date.today().year),
                "noindex": (
                    '<meta name="robots" content="noindex,follow">'
                    if meta.get("noindex") == "true"
                    else ""
                ),
            }
        )

        html = layout.replace("{{body}}", body)
        html = expand_partials(html, partials)
        html = render_tokens(html, values)

        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(html.strip() + "\n", encoding="utf-8")
        generated.append((canonical, meta.get("priority", "0.6")))
        print(f"  · {canonical:<34} <- {page.relative_to(SRC).as_posix()}")

        if "SAMPLE CONTENT" in body:
            warnings += 1

    write_sitemap(generated)
    write_robots()

    samples = sum(
        1
        for p in collect_pages()
        if "SAMPLE CONTENT" in p.read_text(encoding="utf-8")
    )
    print(f"\nBuilt {len(generated)} pages.")
    if samples:
        print(
            f"NOTE: {samples} page(s) contain placeholder proof marked "
            "'SAMPLE CONTENT'. See PRELAUNCH.md before you publish."
        )
    return 0


def write_sitemap(pages: list[tuple[str, str]]) -> None:
    today = date.today().isoformat()
    rows = []
    for path, priority in sorted(pages):
        if path.endswith("404.html") or path in {"/thank-you/"}:
            continue
        rows.append(
            "  <url>\n"
            f"    <loc>{SITE['domain']}{path}</loc>\n"
            f"    <lastmod>{today}</lastmod>\n"
            f"    <priority>{priority}</priority>\n"
            "  </url>"
        )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(rows)
        + "\n</urlset>\n"
    )
    (ROOT / "sitemap.xml").write_text(xml, encoding="utf-8")


def write_robots() -> None:
    (ROOT / "robots.txt").write_text(
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /thank-you/\n\n"
        f"Sitemap: {SITE['domain']}/sitemap.xml\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build the static site.")
    parser.add_argument("--clean", action="store_true", help="wipe generated output first")
    args = parser.parse_args()

    if args.clean:
        for target in ("services", "industries", "results", "resources", "about",
                       "pricing", "book", "free-audit", "contact", "thank-you",
                       "privacy", "terms"):
            shutil.rmtree(ROOT / target, ignore_errors=True)
        for f in ("index.html", "404.html", "sitemap.xml", "robots.txt"):
            (ROOT / f).unlink(missing_ok=True)

    print("Building The Social Shepherd\n")
    raise SystemExit(build())
