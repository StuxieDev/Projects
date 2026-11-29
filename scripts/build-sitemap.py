#!/usr/bin/env python3
"""Regenerate sitemap.xml and sitemap/index.html for this static site.

Run from anywhere: python scripts/build-sitemap.py
             python scripts/build-sitemap.py --check   (CI: exit 1 if the committed files are stale)
The page list is PAGES below, the one list both files are built from, so they can't drift apart;
each page's <lastmod> is the date of the last git commit that touched its source file (left out if the file has no history yet). URLs always use BASE_URL,
the site's production address (from CNAME). The HTML page reuses the Boring Legal Stuff hub as
its layout (header, theme, footer) and lists the pages in groups, as cards.

robots.txt is the live site's: only main is published (GitHub Pages), so it always advertises
the sitemap. Local copies (dev-server.js) serve their own robots.txt without it, plus noindex.

Copyright (c) 2026 StuxieDev. All Rights Reserved.
"""
import html
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "https://" + (ROOT / "CNAME").read_text(encoding="utf-8").strip()

# Groups, in the order the sitemap page shows them.
GROUPS = ["The site", "Boring Legal Stuff", "Finding your way"]

# (group, path, source file, label, description, priority, changefreq)
PAGES = [
    ("The site", "/", "index.html", "Home", "Projects built and maintained by StuxieDev: tools, mods and utilities.", "1.0", "monthly"),
    ("The site", "/changelogs/", "changelogs/index.html", "Changelogs", "Release notes for this site, release by release, newest first.", "0.3", "monthly"),
    ("Boring Legal Stuff", "/legal/", "legal/index.html", "Boring Legal Stuff", "Privacy, terms, cookies, imprint, disclaimer and opt-out preferences, all in one place.", "0.3", "yearly"),
    ("Boring Legal Stuff", "/legal/privacy/", "legal/privacy/index.html", "Privacy Policy", "What we collect (almost nothing) and why.", "0.2", "yearly"),
    ("Boring Legal Stuff", "/legal/terms/", "legal/terms/index.html", "Terms and Ethics", "The rules for using the site, and using it responsibly.", "0.2", "yearly"),
    ("Boring Legal Stuff", "/legal/cookies/", "legal/cookies/index.html", "Cookies Policy", "No tracking cookies, just one local preference, if that.", "0.2", "yearly"),
    ("Boring Legal Stuff", "/legal/imprint/", "legal/imprint/index.html", "Imprint", "Who operates this site and how to reach them.", "0.2", "yearly"),
    ("Boring Legal Stuff", "/legal/disclaimer/", "legal/disclaimer/index.html", "Disclaimer", "Copyright, accuracy, and third-party links.", "0.2", "yearly"),
    ("Boring Legal Stuff", "/legal/opt-out/", "legal/opt-out/index.html", "Opt-Out Preferences", "There's nothing to sell, so nothing to opt out of.", "0.2", "yearly"),
    ("Finding your way", "/sitemap/", "sitemap/index.html", "Sitemap", "Every page on this site, with a link to the XML version.", "0.1", "monthly"),
]


def lastmod(rel: str) -> str:
    return subprocess.run(["git", "log", "-1", "--format=%cs", "--", rel], cwd=ROOT,
                          capture_output=True, text=True).stdout.strip()


def build_xml() -> str:
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for _group, loc, src, _label, _desc, priority, freq in PAGES:
        lines.append("  <url>")
        lines.append(f"    <loc>{html.escape(BASE_URL + loc)}</loc>")
        mod = lastmod(src)
        if mod:
            lines.append(f"    <lastmod>{mod}</lastmod>")
        lines.append(f"    <changefreq>{freq}</changefreq>")
        lines.append(f"    <priority>{priority}</priority>")
        lines.append("  </url>")
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


def build_html() -> str:
    """The sitemap page, in the legal hub's layout."""
    page = (ROOT / "legal" / "index.html").read_text(encoding="utf-8")
    page = page.replace("<title>Boring Legal Stuff — StuxieDev Projects</title>", "<title>Sitemap — StuxieDev Projects</title>")
    page = re.sub(r'(<meta name="description" content=")[^"]*(">)',
                  r"\g<1>Every page on StuxieDev Projects, with a link to the XML sitemap.\g<2>", page, count=1)
    page = page.replace('<span class="bc-cur">Boring Legal Stuff</span>', '<span class="bc-cur">Sitemap</span>')
    page = page.replace('<h1 class="page-title">Boring Legal Stuff</h1>', '<h1 class="page-title">Sitemap</h1>')
    page = re.sub(r'<p class="page-desc">.*?</p>',
                  '<p class="page-desc">Every page on this site. Looking for the XML version? <a href="/sitemap.xml">sitemap.xml</a></p>',
                  page, count=1, flags=re.S)
    groups = []
    for group in GROUPS:
        cards = []
        for g, loc, _src, label, desc, _p, _f in PAGES:
            if g != group:
                continue
            cards.append(f"""        <a href="{html.escape(loc)}" class="legal-card">
          <div>
            <div class="legal-card-desc" style="overflow-wrap: anywhere;">{html.escape(BASE_URL + loc)}</div>
            <div class="legal-card-name">{html.escape(label)}</div>
            <div class="legal-card-desc">{html.escape(desc)}</div>
          </div>
        </a>""")
        groups.append(f'<h2 class="sitemap-group-title">{html.escape(group)}</h2>\n'
                      '      <div class="legal-grid">\n' + "\n".join(cards) + "\n      </div>")
    start = page.index('<div class="legal-grid">')
    end = page.index("</div>\n\n      <p", start) + len("</div>")
    page = page[:start] + "\n      ".join(groups) + page[end:]
    page = re.sub(r'\n      <p style="margin-top: 2rem;.*?</p>', "", page, count=1, flags=re.S)
    notice = "<!-- Generated by scripts/build-sitemap.py; edit the PAGES list there, then re-run it. -->\n"
    return page.replace("<body>\n", "<body>\n" + notice, 1)


def check() -> int:
    """Exit 1 if sitemap.xml or sitemap/index.html isn't what PAGES builds (lastmod aside: CI's shallow clone has no history)."""
    no_lastmod = lambda s: re.sub(r"\s*<lastmod>[^<]*</lastmod>", "", s.replace("\r\n", "\n"))
    stale = []
    if no_lastmod((ROOT / "sitemap.xml").read_text(encoding="utf-8")) != no_lastmod(build_xml()):
        stale.append("sitemap.xml")
    if (ROOT / "sitemap" / "index.html").read_text(encoding="utf-8").replace("\r\n", "\n") != build_html():
        stale.append("sitemap/index.html")
    if stale:
        print("Stale: " + ", ".join(stale) + ". Run python scripts/build-sitemap.py and commit the result.")
        return 1
    print(f"sitemap.xml and sitemap/index.html match the {len(PAGES)} pages in PAGES")
    return 0


def main() -> None:
    if "--check" in sys.argv[1:]:
        sys.exit(check())
    (ROOT / "sitemap").mkdir(exist_ok=True)
    (ROOT / "sitemap" / "index.html").write_text(build_html(), encoding="utf-8", newline="\n")
    (ROOT / "sitemap.xml").write_text(build_xml(), encoding="utf-8", newline="\n")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {BASE_URL}/sitemap.xml\n",
                                     encoding="utf-8", newline="\n")
    print(f"Wrote sitemap.xml, sitemap/index.html and robots.txt for {BASE_URL} ({len(PAGES)} pages)")


if __name__ == "__main__":
    main()
