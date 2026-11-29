<p align="center">
  <img src="assets/img/logo.svg" width="300" alt="StuxieDev Projects">
</p>

# Contributing to StuxieDev Projects

This is a personal project — the repository isn't open to public pull requests, and per the [License](README.md#license) section it isn't licensed for redistribution or reuse. This document exists for future-me (or anyone with write access) working on it consistently.

Questions: [hello@stuxie.dev](mailto:hello@stuxie.dev).

## Local setup

```
git clone https://github.com/StuxieDev/Projects.git
cd Projects
./dev-server.sh
```

No install step — there's no `package.json`, no dependencies, nothing to build. `dev-server.js` is a single dependency-free Node script; the only requirement is having Node itself installed. Pass `--no-dev-mode` to test the site as it behaves in production (no dev banner). Pass `--lan` to open it on a phone or another device on your local network: the server then listens on every interface instead of 127.0.0.1 only, and prints the addresses to open (usually the 192.168.x.x one; allow Node through the firewall if asked).

## Project conventions

- **Plain HTML/CSS/JS, no framework, no build step.** Every page is a real `.html` file — no templating engine, no client-side router.
- **A new page goes in the shared page list as well as on disk.** The sitemap (`sitemap.xml`, `sitemap/index.html`, `robots.txt`) is generated from the one `PAGES` list in `scripts/build-sitemap.py`, each page with its group, title and one-line description: after adding or removing a page, edit `PAGES` and run `python scripts/build-sitemap.py`, then commit the result. CI runs `python3 scripts/build-sitemap.py --check` and fails if the committed files don't match the list. Every page's footer links "Boring Legal Stuff" and, next to it, "Sitemap".
- **Every page's `<head>` carries the five icon tags** (favicon.ico, `icon-32.png`, `icon-192.png`, apple-touch-icon.png, site.webmanifest), each with `?v=` set to `VERSION.md`; copy them from an existing page. The icon files are built from `assets/img/icon-512.png` by `php scripts/make-icons.php` (needs PHP with GD): re-run it after the icon changes and commit the results.
- **Environments:** only `main` is published (GitHub Pages), so the committed files are the live site's: `robots.txt` advertises the sitemap and no page carries noindex. There is no hosted staging or test copy. Local copies come from `dev-server.js`, which sends `X-Robots-Tag: noindex, nofollow`, adds `<meta name="robots">` to every page and serves a robots.txt without the sitemap, so a local copy is never indexed. `tests/server.test.js` checks this against the running dev server.
- Clean URLs use a folder-per-page layout (`legal/privacy/index.html` → `/legal/privacy/`), not a `.html` suffix.
- Shared styles live in `assets/css/style.css`; shared behaviour in `assets/js/main.js`. There's enough page-to-page duplication (header/footer markup) that a real templating system isn't worth the added tooling for a site this size — copy the existing header/footer block when adding a page rather than introducing one.
- `assets/js/dev-mode.js` is the production default (`DEV_MODE = false`), committed as-is. `dev-server.js` intercepts that one path locally and serves a generated version instead — see the comment at the top of `dev-server.js`.

## Adding or retiring a project card

The projects list has four sections, in this order:

- **Featured**: the flagship projects (currently the StuxieDev Website, RoboStux, and SNAIRK)
- **More projects**: other apps, mods, and sites with their own home
- **Scripts & smaller bits**: scripts, bot cogs, and small utilities, shown as compact cards (44px icons)
- **Discontinued**: retired projects (see step 4)

1. Add/update the entry in the README's project table
2. Add/update the matching `<article class="project-card">` block in `index.html`
3. Drop a logo/icon into `assets/img/projects/` if the project doesn't already have a suitable square icon there
4. **One badge per card**, above the description, from the card's `data-state` (space-separated; the first that applies wins: `discontinued`, `template`, `maintenance`, `soon`). Render the matching badge in the HTML, e.g. `<span class="badge-status soon"><i class="badge-ico" aria-hidden="true"></i>Coming soon</span>` (Maintenance uses `maintenance`, Template `template`, Discontinued `discontinued`; `main.js` re-resolves it if a card lists several). Each badge shows exactly one icon: Coming soon a rocket, Maintenance a wrench, the live states a status dot, Template and Discontinued none.
5. **Live status:** with no `data-state`, a card with `data-monitor="<slug>"` (a monitor slug from `StuxieDev/Status`'s `.githup.yml`) gets one live badge from `main.js`, read from `https://raw.githubusercontent.com/StuxieDev/Status/main/data/summary.json`: Online, Degraded or Offline. Add `<span class="badge-status live" hidden></span>` above the description; don't hard-code a "Live" badge. No monitor, or status unavailable: no badge.
6. **The hero eyebrow is a live status badge too:** `data-status-eyebrow="stuxiedev:*"` (the whole status page, or `<source>:<slug>` for one monitor) gives it a status badge's colour and pulsing dot and swaps its text for the state alone, with no brand name: "All operational", "Degraded", "Partial outage" or "Major outage" (one monitor: Online, Degraded or Offline). It links to status.stuxie.dev, keeps the eyebrow's size and shape, and stays a plain "StuxieDev" eyebrow if the status can't load. Keep its `<span class="eyebrow-label">` and `<span class="eyebrow-state" hidden></span>`.
7. When a project is discontinued, move its card into the "Discontinued" section: add the `discontinued` class, set `data-state="discontinued"` on the card and use the `<span class="badge-status discontinued">` badge, drop any dead Website link, and add a one-line `<p class="discontinued-note">` saying why

## Legal pages

All six live under `legal/` (`privacy`, `terms`, `cookies`, `imprint`, `disclaimer`, `opt-out`), each its own folder with an `index.html`, linked from the hub at `legal/index.html`. Keep the six in sync with what the site actually does — if analytics or a form is ever added, the privacy/cookies pages need a real update, not a copy-paste from another project.

## Branches and going live

- **`main` is what's live.** Nothing is pushed to it directly: it only changes when a pull request from `staging` is
  merged, and GitHub protects it so that can't be skipped. Merging into it publishes projects.stuxie.dev on GitHub
  Pages.
- **`staging` is the last check before live.** Nothing is pushed to it directly either: it only changes when a pull
  request from `test` is merged.
- **Work happens on `test`**, or on a branch off `test` that's merged back into it. CI runs on every push and on every
  pull request. Releases are made on `test` too: `commit.sh` / `commit.bat` refuse to run on `staging` or `main`.
- **Going live:** push `test` with its tag, open a pull request into staging (`gh pr create --base staging --head
  test`), check staging once it's merged, then open one from staging into main (`gh pr create --base main --head
  staging`). The commit script prints these commands after tagging.

## Versioning

This project uses [Date Versioning](https://datevers.ing). To release:

1. Add a `## vYY.MM.DD` entry at the top of `CHANGELOG.md`, with its sections in this order: Added, Changed, Fixed, Removed, Security, Deprecated.
2. Set `VERSION.md` to the same bare version (no `v`): today's **UTC** date as `YY.MM.DD`, or `YY.MM.DD-1`, `-2`… for later releases the same UTC day. Never a future date. Use UTC, not local time: just after midnight in the UK it is still the previous day in UTC.
   Change the `?v=` on every page's `/assets/` stylesheet and script links and its five icon tags to the same version,
   so browsers load the new ones (`tests/version.sh` fails if one is left behind), then re-run
   `python scripts/build-sitemap.py` (the sitemap page copies its `<head>` from the legal hub).
3. Run `bash tests/version.sh`.
4. Run `./commit.sh` (or `commit.bat` on Windows). It checks the version, commits and tags `vYY.MM.DD`, and never pushes.
5. `git push origin test --tags`, then open a pull request from `test` into `staging`, and once staging is checked one
   from `staging` into `main` (see Branches and going live).

## Before committing

- Run `node tests/site.test.js` (icon tags, embeds, icon files, sitemap, robots.txt and the changelog renderer), `node tests/server.test.js` (the local copy through the dev server; pass a port if 8099 is busy), `python scripts/build-sitemap.py --check` and `bash tests/version.sh`; CI runs all of them, along with its HTML and local link checks
- Open changed pages in a browser via `./dev-server.sh` and click through: the tests don't cover layout or content, so a live check is still the real verification
- Check both the dev-mode banner (default) and `--no-dev-mode` behave as expected if you touched `dev-server.js` or `assets/js/dev-mode.js`
- Only link a repository if it is public: no "Repository" link on a card for a private or missing repo. Run `scripts/check-repo-links.sh` (needs `gh`) to list linked repos that are not public
