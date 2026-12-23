# Changelog

All notable changes to StuxieDev Projects are documented here. The format is
based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project adheres to [Date Versioning](https://datevers.ing) since v26.10.23 (`YY.MM.DD`, the UTC release date, with `-1`, `-2`… for later releases the same day); earlier releases used [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## v26.12.23

### Changed

- **Stoots links point at its new addresses**: the Stoots card's Website and Docs links and the README rows go to
  stoots.org and docs.stoots.org instead of stoots.stuxie.dev and docs.stoots.stuxie.dev, which now redirect there.

## v26.12.18

### Added

- **fluxer.name verification**: the home page lists StuxieDev's fluxer.name profile card at all three of its addresses
  (fluxer.name/stuxiedev, stuxiedev.fluxer.name and name.stuxie.dev) as `<link rel="me">`, so the card can mark
  projects.stuxie.dev as verified.

## v26.12.10-1

### Changed

- **Get your own Kat has its own repository and site**, with twenty breeds and a kat maker: its card and README row say
  so, and the README links StuxieDev/Kat.

## v26.12.10

### Changed

- **The Stoots website is live**, so the Stoots card and the README's Stoots Website row no longer say it's coming soon.

## v26.12.02

### Added

- **A Stoots card**: StuxieDev's fast, light, safety-focused fediverse server, a hard fork of GoToSocial. It's in
  development, with links to its website (stoots.stuxie.dev, coming soon), its docs and its repository. The README's
  project table lists Stoots and the Stoots website.

### Changed

- **StuxieDev Social runs Stoots**, so its card and README row say Stoots instead of GoToSocial.

## v26.11.29-1

### Added

- **Fluxer.Dad and Fluxer.How cards.** Fluxer.Dad (fluxer.dad), the fan-made pet-the-founder page, is live with its own
  status monitor; Fluxer.How, FluxerHost's docs site made by StuxieDev, is in development and coming soon, with no link yet.

### Changed

- **Fluxer.Now is now Setup.Fluxer.Now**, at setup.fluxer.now, with its red logo and FluxerHost's own credit wording.
- **Fluxer Music is now written Fluxer.Music**, co-owned by Ziad Agamy and StuxieDev, and mentions its music from AGAMY
  and Stux Sharp. Fluxer.Life's card mentions fluxer.life/name and its partnership with FluxerHost.

## v26.11.29

### Added

- **The sitemap page groups its cards**: The site (Home, Changelogs), Boring Legal Stuff (the hub and its six pages)
  and Finding your way (the Sitemap). `sitemap/index.html` and `sitemap.xml` are still built from the one page list
  in `scripts/build-sitemap.py`, which now has a `--check` mode that CI runs, so neither can drift from the list.
- **The full site icon set**, built by `scripts/make-icons.php` (run by hand, PHP with GD) from
  `assets/img/icon-512.png`: `favicon.ico` (16, 32 and 48), a new `assets/img/icon-32.png`, `icon-192.png`, the
  maskable 512 and `apple-touch-icon.png`, the last two on the site's dark background with no transparency.
- **Every page's `<head>` has the five icon tags**: favicon.ico, the 32 and 192 px PNGs, the 180 px Apple touch icon
  and the web manifest, each with `?v=` set to the release so browsers pick up a new icon.
- **Local copies are never indexable**: the dev server sends `X-Robots-Tag: noindex, nofollow` on every response,
  adds `<meta name="robots" content="noindex, nofollow">` to every page, and serves a robots.txt that allows crawling
  but advertises no sitemap. The live site (only `main` is published) keeps its robots.txt with the sitemap and has no
  noindex anywhere.
- **Tests**: `tests/server.test.js` starts the dev server and checks the icon files and manifest are served (the
  manifest as `application/manifest+json`), every page in the sitemap returns 200 with the five icon tags and
  noindex, the sitemap page links every page, and the local robots.txt has no sitemap. `tests/site.test.js` now checks
  sitemap.xml's absolute URLs, the sitemap page's cards, the Sitemap link next to Boring Legal Stuff in every footer,
  the live robots.txt, and that no page carries noindex; `tests/version.sh` checks the icon links' `?v=` too.

### Changed

- **The web manifest opens the site standalone** (`"display": "standalone"`), and its theme and background colours,
  like every page's `theme-color`, now match the site's dark background (`#120915`).
- **The old `/changelog/` redirect page drops its noindex**: it keeps its canonical link to `/changelogs/`.
- **The live site no longer publishes the `scripts/` folder** (the sitemap and icon build scripts).

### Fixed

- **The Changelogs page's footer was missing its Sitemap link** next to Boring Legal Stuff.

## v26.11.28-2

### Changed

- **RoboStux v1's and v2's Archive links point at their new addresses**, under the year each was archived:
  `/2020/robostux-v1` and `/2025/robostux-v2` (the old ones redirect).

## v26.11.28-1

### Fixed

- **The pages load this release's CSS and JavaScript**: their `?v=` links still named the previous release, so
  browsers could keep showing the old styles and scripts.

## v26.11.28

### Added

- **RoboStux v1, v2 and v3**, the three earlier robo.st websites, as discontinued projects: v1 (2018 to 2020, the
  "under construction" holding page), v2 (2020 to 2025) and v3 (September 2025 to 2026). Each links to its archived
  copy (v1.robo.st, v2.robo.st, v3.robo.st) and to the StuxieDev Archives.

## v26.11.26-4

### Fixed

- **Deploys to GitHub Pages work again, and only publish the site.** The repo's Pages source is now "GitHub Actions",
  so GitHub no longer also publishes the whole `main` branch alongside this workflow. The workflow moves to the
  current Pages actions (`configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`): with `deploy-pages@v4`
  the deploy couldn't find its own upload. `upload-pages-artifact` never had an `exclude_assets` option, so the
  exclusions were ignored and `commit.sh`, `README.md` and `CONTRIBUTING.md` were public; the workflow now copies just
  the site into `_site` first (keeping `CHANGELOG.md` and `VERSION.md`, which the changelog page and footer read).

## v26.11.26-3

### Added

- **Fluxer.Life, in development**: an unofficial fan project for the Fluxer chat app, a joke life-status page with four
  silly needs to keep topped up, at fluxer.life (coming soon for now). Its card has the "In development" badge, and
  it's in the README's project table.

## v26.11.26-2

### Fixed

- **A release no longer shows new pages with last release's styles.** Every page's stylesheets and scripts are linked
  with `?v=<version>`, so browsers fetch the new ones with each release instead of keeping a cached copy for up to 10
  minutes (which showed Fluxer.Now's light and dark icons side by side after v26.11.26-1). `tests/version.sh` checks
  the links carry the current version, so bump them with `VERSION.md` on every release.

## v26.11.26-1

### Changed

- **Fluxer.Now's icon switches with the theme**: Fluxer.Now's own light logo (a cream "!") on the dark theme and its
  dark logo on the light theme, following the system preference or the theme switch (`.project-icon.on-dark` and
  `.on-light`). They replace the single `fluxer-now.svg`.

## v26.11.26

### Added

- **Fluxer.Now**: free, plain-English guides for moving from Discord to Fluxer, at fluxer-now.stuxie.dev. Built and
  maintained by StuxieDev for FluxerHost, who own it. Its card shows its live status from status.stuxie.dev
  (monitor `fluxer-now`), and it's in the README's project table.

## v26.11.22-1

### Added

- **StuxieDev Website v1 in Discontinued**: the original WordPress stuxie.dev (2016–2026), replaced by the fully
  custom stuxie.dev and kept as it was at v1.stuxie.dev and in the StuxieDev Archives.

## v26.11.22

### Changed

- **Fluxer Music is live.** Its card drops the "In development" badge and shows fluxer.music's live status from
  status.stuxie.dev instead (monitor `fluxer-music`), like the other live projects.

### Fixed

- **Fluxer Music is in the README's project table**, which it was missing from.

## v26.11.21

### Changed

- **StuxieDev Social is live.** Its card drops the "In development" badge and shows social.stuxie.dev's live status
  from status.stuxie.dev instead (monitor `stuxiedev-social`), like the other live projects. The README's project
  table no longer calls it in development.

## v26.11.15-1

### Changed

- **A `staging` branch between `test` and `main`.** Changes now go live in two steps, through pull requests: `test` →
  `staging`, then `staging` → `main`. Nothing is pushed to `staging` or `main` directly. GitHub Pages still publishes
  only from `main`, and CI now runs on `staging` too. CONTRIBUTING.md has a new "Branches and going live" section, and
  the README's Versioning section says how releases move.
- **`commit.sh` and `commit.bat` refuse to run on `staging` or `main`**, since releases are made on `test`. After
  tagging, they print the push command and the two `gh pr create` commands for going live.

## v26.11.15

### Added

- **`--lan` for the dev server**: `./dev-server.sh --lan` (or `dev-server.bat --lan`) listens on every network
  interface instead of 127.0.0.1 only, so a phone or another device on the same network can open the local copy. It
  prints the addresses to open, one per IPv4 address of the machine (usually the 192.168.x.x one), and a reminder to
  let Node through the firewall if asked. Without it, the server stays on 127.0.0.1.

## v26.11.12

### Added

- **Fluxer Music** ([fluxer.music](https://fluxer.music)), in development: the website of a community on Fluxer for
  musicians, producers and everyone else who makes music, run with Ziad Agamy. It has its own card under "More
  projects", with its own icon (`assets/img/projects/fluxer-music-icon.png`)

## v26.11.10

### Changed

- **The Bi Kat card is now "Get your own Kat"**, and shows kat.stuxie.dev's live status from status.stuxie.dev, like
  the other live projects
- Its icon has the bi kat's new, slimmer glasses

## v26.11.08

### Changed

- The StuxieDev Status card says its sites are "checked regularly", not "every 5 minutes": GitHub runs the
  status checks' 5-minute schedule best-effort, often less often, and the status page now shows the real rhythm

## v26.11.07-5

### Added

- **The bi kat:** the pixel kat from [kat.stuxie.dev](https://kat.stuxie.dev) follows your pointer around every page,
  as on stuxie.dev, and "Your kat" in the footer swaps it for one of the Ridgwell cats (Olly, Lily, Poppy or Dougal)
  or turns it off. It stays away if you prefer reduced motion

### Changed

- The Cookies Policy and Privacy Policy say what's kept in your browser (the theme and kat you picked) and what loads
  from elsewhere (the seasonal overlays and the kat); the Cookies Policy had said nothing was stored

## v26.11.07-4

### Added

- **Bi Kat:** a card for [kat.stuxie.dev](https://kat.stuxie.dev), the pixel kat from stuxie.dev that follows your
  pointer, now for any site. It links to the site, the script and the userscript, and covers the kat picker (in
  stuxie.dev's footer, on kat.stuxie.dev and in the userscript's menu) and the oneko spritesheets. Its icon is the bi
  kat itself, sitting, drawn from its own pixel art

### Changed

- The project counts include it (13 in the header, 17 in the Discord embed), and the README no longer lists the
  StuxieDev Website as in development

## v26.11.07-3

### Changed

- **The StuxieDev Website is no longer in development:** it reached its first stable release and launched, so its
  card drops the "In development" badge and shows its live status from status.stuxie.dev, like the other live projects

## v26.11.07-2

### Fixed

- **The SNAIRK icon's border was cut off at the corners:** its tile was less rounded than the page rounds project icons,
  so the corners clipped its green edge. It's now rounded to match, like the other tile icons

## v26.11.07-1

### Fixed

- **The SNAIRK icon stayed dark in light mode:** its tile was a fixed near-black. It's now a soft tint of SNAIRK's green
  with a thin green edge, like the StuxieDev-style icons, so it suits both themes and follows the theme switch

## v26.11.07

### Changed

- **The status eyebrow shows only the status:** once the status loads, the hero's eyebrow reads just "All operational"
  (or Degraded, Partial outage, Major outage), without "StuxieDev ·" in front. If the status can't load, it still reads
  "StuxieDev" as a plain eyebrow

## v26.11.06-10

### Changed

- **The hero's eyebrow is a live status badge:** it keeps the eyebrow's size and shape, but takes a status badge's
  colour (green, amber or red) and pulsing dot from StuxieDev Status, reads "StuxieDev · All operational" (or Degraded,
  Partial outage, Major outage), and links to status.stuxie.dev. If the status can't load, it stays a plain eyebrow

## v26.11.06-9

### Fixed

- The header's icon is no longer clipped: its rounded corners cut off the corner of the badge, and the icon is already
  round with a transparent background

## v26.11.06-8

### Changed

- **The site uses stuxie.dev's bi theme:** its dark and light palettes, the bi-flag gradient (pink, purple, blue) on the
  headline, the primary button and the "Projects" in the header, a pink, purple and blue glow behind the hero, and
  stuxie.dev's fonts: IBM Plex Sans for body copy and JetBrains Mono for headings, self-hosted in `assets/fonts/`
  with their licences
- The StuxieDev Social icon's Fediverse badge has hollow nodes and solid white lines, like the other badges' white
  line marks, instead of pink, purple and blue dots

### Removed

- The Lato and Poppins font files, no longer used

## v26.11.06-7

### Added

- The StuxieDev Links card shows its live status (Online, Degraded or Offline), now that StuxieDev Status monitors links.stuxie.dev

## v26.11.06-6

### Changed

- CI runs `tests/site.test.js` and `tests/version.sh` too
- CONTRIBUTING.md describes the tests, instead of saying the project has none

## v26.11.06-5

### Changed

- **The Status card is called StuxieDev Status**, like the other StuxieDev projects (here and in the README).

## v26.11.06-4

### Changed

- **This site's own icon is now the StuxieDev Projects badge icon**: the StuxieDev avatar with the `<•>` badge, as on
  the StuxieDev Status and Archives icons. It replaces the pink line-drawn `<•>` tile in the header, the favicon, the
  home-screen and app icons, and the README logo.
- **CU Classification Calculator, git-scripts, PokeFusion and StuxCogs have their own icons**, instead of all sharing
  the same pink line-drawn tile: a calculator in a graduation cap on teal and blue, a terminal prompt with a branch on
  git orange, two orbs fusing on yellow and purple, and a pair of cogs on red. Only the StuxieDev projects use the
  avatar-and-badge style.

## v26.11.06-3

### Added

- **An avatar-and-badge icon for StuxieDev Status**, with a heartbeat line, in place of the plain StuxieDev avatar.

## v26.11.06-2

### Added

- **The same avatar-and-badge icon style for StuxieDev Projects and StuxieDev Archives**: `<•>` (this site's own
  mark) for Projects, used by the stuxie.dev portfolio, and an archive box for the Archives card, which had been
  borrowing the plain StuxieDev avatar.

## v26.11.06-1

### Changed

- **StuxieDev Social's and StuxieDev Links' icons are now the StuxieDev avatar with a badge**: the Fediverse mark for
  Social and a chain link for Links, in a bi-flag ring. The line-drawing icons from v26.11.06 stay in
  `assets/img/projects/` (`stuxiedev-social.svg`, `stuxiedev-links.svg`) as a backup.

## v26.11.06

### Added

- **Their own icons for StuxieDev Social and StuxieDev Links**, in the house style of the other StuxieDev icons (a
  softly tinted tile with a pink gradient line drawing): the Fediverse mark for Social and a chain link for Links.
  They had been borrowing the StuxieDev avatar.

## v26.11.05-2

### Changed

- **A new branch flow**: work happens on `test`, `main` only changes through a pull request (GitHub protects it), and
  merging into `main` is what publishes the site. CONTRIBUTING.md describes it.
- CI runs on pushes to `test` too, not just `main`.

## v26.11.05-1

### Added

- A **StuxieDev Links** card (links.stuxie.dev, StuxieDev's one-screen links page) in More projects, and its row in
  the README's project table

## v26.11.05

### Added

- A **StuxieDev Social** card (social.stuxie.dev, StuxieDev's own Fediverse server, home of @stuxiedev@stuxie.dev) in More projects, and its row in the README's project table
- A **Stuxie.com** card in Discontinued, with its own icon and a link to its copy in the StuxieDev Archives, and its row
  in the README's project table
- An **In development** status badge with a code-brackets icon: give a card `data-state="development"`. It ranks after Maintenance and before Coming soon

### Changed

- Synced with the portfolio on stuxie.dev:
  - The **StuxieDev Website** card describes version 2 (fully custom PHP, CSS and JavaScript, replacing the WordPress site now at v1.stuxie.dev), with the new slogan, new tech pills and an In development badge
  - **RoboStux** is described as a bot rather than a Discord bot, since StuxieDev makes bots for Fluxer, Discord and Twitch
  - The four **Jellyfin plugins** show an In development badge, since they're pre-stable
  - The README's project table says the same, and notes the portfolio to keep it in step with

### Fixed

- **Project icons that didn't match the projects' own**:
  - **TWRAR** uses its site's current icon (a browser window)
  - **SNAIRK** uses its own icon (`public/brand/icon.svg` in its repo), on a black tile
  - **Fix Blank Steam Icons** uses the icon tile from its repo's logo instead of a made-up one
  - **StuxieDev Archives** and **Status** use the StuxieDev icon, as their sites do. `archives-icon.svg` and `status.svg` are removed
- **Icons that stayed dark in light mode**: the StuxieDev-style icons (CU Classification Calculator, git-scripts, PokeFusion,
  StuxCogs, and the site's own `icon.svg` in the header) had a fixed near-black tile. It's now a soft tint of their pink
  gradient, which suits both themes and follows the theme switch

## v26.10.31

### Changed

- **The footer's brand line is in normal case**, not capitals, with the wide letter-spacing that went with the
  capitals gone and the text a little larger (`assets/css/brand-footer.css`).

## v26.10.23-1

### Added

- The **MyAnimeList** Jellyfin plugin (anime metadata and watch status sync) in the Jellyfin plugins section, with its icon, and its row in the README's project table

## v26.10.23

### Added

- A Discord link preview (component embed) on every page except the 404 and redirect pages, with the site's colour, icon and a few link buttons
- A full favicon set: `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest` and 192/512/maskable icons, linked from every page's head
- `tests/site.test.js`, which checks the favicon tags, the Discord embeds, the icon files and that the changelog page handles Date Version headings
- `tests/version.sh`, which checks that `VERSION.md` is a valid Date Version, a real calendar date not in the future, and the same as the newest entry in this changelog

### Changed

- The dev server serves `.webmanifest` files as `application/manifest+json`
- Switched from Semantic Versioning to [Date Versioning](https://datevers.ing): releases are numbered by their UTC release date as `YY.MM.DD`, with `-1`, `-2`… for later releases the same day. This release follows v1.7.0
- `commit.sh` and `commit.bat` refuse a `VERSION.md` that isn't a valid Date Version or is dated in the future (UTC), and warn when it's dated before today
- `README.md` and `CONTRIBUTING.md` describe Date Versioning and the release steps

## v1.7.0

### Added

- A light/dark toggle at the end of the header on every page, like the brand pages': it shows the theme it switches to (a sun on dark, a moon on light). Until it's used the site follows the system theme; after that the choice is remembered in this browser

## v1.6.0

### Added

- A light theme, following the system preference: light backgrounds and cards, dark text, and StuxieDev purple deepened to `#84397f` (pink `#b0025c`) so text, links and the gradient buttons keep at least 4.5:1 contrast. The status badges, changelog labels and dev-mode banner switch to their deeper light-theme colours too. The dark theme is unchanged

## v1.5.5

### Changed

- SNAIRK's card uses SNAIRK's new logo, the smirking robot in a speech bubble, in place of the old lightning bolt (still on a translucent tile, as in SNAIRK's header)

## v1.5.4

### Changed

- SNAIRK's card says eight AIs: "Eight AIs. Zero useful answers. Infinite snairk.", and its description includes SNAIRK itself, which answers as any of the other seven at random

## v1.5.3

### Fixed

- SNAIRK's card uses SNAIRK's logo icon (the lightning bolt on a translucent tile, as in its header) instead of its favicon

## v1.5.2

### Fixed

- SNAIRK's slogan reads "Seven AIs. Zero useful answers. Infinite snairk."

## v1.5.1

### Fixed

- SNAIRK's card uses its slogan, "Seven AIs. Zero answers. Infinite snairk."

## v1.5.0

### Added

- SNAIRK, the satirical parody of snarky AI chat products, as a featured project, with a live status badge from StuxieDev Status
- Status (status.stuxie.dev) in More projects; its badge shows the status page's overall status ("All operational", "Partial outage", …) through the new `data-monitor="<source>:*"`

### Changed

- The footer has a single StuxieDev mark: the icon beside the copyright line is gone (the StuxieDev logo on the row below stays)

### Removed

- Sm.lol, which is a Stux.Dev service rather than a StuxieDev project (it's listed on services.stux.dev)

## v1.4.3

### Fixed

- Card icons no longer sit in a bordered tile (2 icons)

### Removed

- The `.project-icon.on-tile` style, so icons can't be put in the bordered tile again

## v1.4.2

### Fixed

- Sm.lol's icon no longer sits in the bordered tile

## v1.4.1

### Changed
- The Sm.lol card now presents Sm.lol as "A Stux.Dev Service" (linking to services.stux.dev) rather than a personal StuxieDev project; its live badge is unchanged

## v1.4.0

### Added
- Cards can name their status source with `data-monitor="<source>:<slug>"` (sources `stuxiedev` (default), `stux-dev`, `stux-group`, `robostux`); Sm.lol now shows its live badge from Stux.Dev Status
- `scripts/check-repo-links.sh`, which lists linked GitHub repositories that are not public, and a matching rule in `CONTRIBUTING.md`

### Changed
- Project card titles wrap at word boundaries and, as a safety net, anywhere (`overflow-wrap: anywhere`)

### Fixed
- The RoboStux card's monitor now points at the real slug on RoboStux Status (`robostux:website`), so its live badge shows

### Removed
- The README's link to the private StuxieDev/Archives repository

## v1.3.0

### Added
- Project cards use the same one-badge system as Stux.Group Services: a badge above the description, chosen from the card's `data-state` (Discontinued, Template, Maintenance, Coming soon), with Coming soon showing a rocket and Maintenance a wrench
- Cards with `data-monitor="<slug>"` show a live Online, Degraded or Offline badge (with a pulsing dot for Online) read from the StuxieDev Status page's `summary.json` on raw.githubusercontent.com; the badge stays hidden if it can't be loaded

### Changed
- The hard-coded "Live" badges are replaced by the live status badge, so they now reflect real uptime. Cards with no monitor (Sm.lol, plugins, scripts) show no badge
- The Discontinued cards (StuxCogs, PokeFusion) use the Discontinued badge instead of "Archived in 09/2026"
- The privacy page mentions the status data request to raw.githubusercontent.com. CONTRIBUTING explains how to mark a card

## v1.2.0

### Added
- A seasonal overlay button in the hero, using SeasonalOverlaysLibrary from StuxAPIs. Its label is derived from today's overlay and reads "Pumpkins?" until clicked, then "Pumpkins!" while the overlay plays, then back to "?" when it ends. The label change also applies when reduced motion is requested

### Changed
- The privacy policy lists the seasonal overlay script (served from seasonaloverlayslibrary.stuxapis.net) as a third-party resource

## v1.1.1

### Fixed

- The footer's Created-with icons are optically sized, so the heart no longer looks bigger than the code and coffee icons

## v1.1.0

### Added
- A **Changelogs** page at `/changelogs/`, rendering this changelog in the site's own layout with colour-coded section badges (Added, Changed, Fixed, Removed, Security, Deprecated, always in that order). `/changelog/` redirects to it, and the page is in the sitemap
- The footer's version number (read from the published `VERSION.md`, falling back to "Changelogs") links to the changelogs page
- `CHANGELOG.md` and `VERSION.md` are now published with the site

### Removed
- The "A StuxieDev Project" text link and its separator from the footer brand block; the logo, "Created with" line and links stay

## v1.0.0

### Changed
- The first stable release: StuxieDev Projects moves from 0.x to 1.0.0. The site is unchanged from v0.8.0; from here on, versions follow semantic versioning with 1.0.0 as the stable baseline

## v0.8.0

### Added
- `/sitemap/`, a page in the site's own layout listing every page with its full URL, and `sitemap.xml` for crawlers, both generated by `scripts/build-sitemap.py` (the page list lives in that script; `<lastmod>` is each page's last git commit date). `robots.txt` points crawlers at the XML, and a "Sitemap" link sits in every footer next to Boring Legal Stuff.
- CI checks the generated sitemap files exist.

## v0.7.0

### Added
- A footer brand block on every page: the StuxieDev logo and "A StuxieDev Project" (linking to projects.stuxie.dev), grey and dimmed until hovered or focused, and a "Created with love / code / coffee by StuxieDev" line. There's no Powered by Stuxedo badge, because the site is served by GitHub Pages
- In dev mode, `?banner=soon,maintenance,site` previews the other banner variants; production never shows them

### Changed
- The dev-mode strip is now the shared Stux site banner (`assets/css/site-banner.css` + `assets/js/site-banner.js`): a muted tint with a faint icon pattern and a label chip, above the sticky header, which moves down by the banner's height so nothing is covered
- The footer's copyright sign is an inline copyright glyph (read as "Copyright" by screen readers)

## v0.6.1

### Changed
- The Live badge now sits before a project's description, in the same place as the Archived badge.

## v0.6.0

### Added
- The StuxieDev icon beside the copyright line in the footer of every page.

### Changed
- StuxCogs is discontinued: it moved to the Discontinued section, and its repository is archived on GitHub.
- Archived projects show an "Archived in MM/YYYY" badge before their description, on the site and in the README's project table.

## v0.5.0

### Added
- A **Jellyfin plugins** section with YouTubeSync, Trakt and AnimeThemes, and their rows in the README's project table.

## v0.4.0

### Added
- GitHub Actions CI (`.github/workflows/ci.yml`) checking the key site and repo files exist (including the legal hub and all six legal pages), every HTML file parses with no broken local links, workflow YAML is valid, and `VERSION.md` has a matching `CHANGELOG.md` release heading.
- Release workflow (`.github/workflows/release.yml`) that publishes a GitHub Release when a `vX.Y.Z` tag is pushed, with notes taken from the matching `CHANGELOG.md` section.

### Changed
- CHANGELOG sections reordered to Added, Changed, Fixed, Removed, Security, Deprecated.

## v0.3.3

### Changed
- The README and CONTRIBUTING header logo is back to 300px wide. With the empty space trimmed in v0.3.2, the logo now fills that width, so it appears about 75% larger than before instead of the same size.

## v0.3.2

### Fixed
- `assets/img/logo.svg` had a large empty gap on the right: the canvas was 360 units wide, but the text ends at about 197. It's now trimmed to 206, leaving a small margin in Segoe UI or Arial. The README and CONTRIBUTING headers now show it at 172px wide instead of 300px, so it appears the same size as before.

## v0.3.1

### Changed
- The StuxieDev Website card's tagline changed from "stuxie.dev · Always Developing!" to the fuller "Websites, Games & Apps, Always Developing!", in line with the other featured cards.

## v0.3.0

### Added
- A Featured section of flagship projects: the StuxieDev Website (stuxie.dev), RoboStux, and Sm.lol. Their icons (`stuxiedev-icon.png`, `robostux-icon.png`, `smlol-icon.png`) come from each project's own site, and all three are in the README project table.

### Changed
- StuxieDev Archives, TIGHC, TS4RLS, and TWRAR moved out of Featured into a new "More projects" section.
- Featured cards get a larger icon and an accent border. More projects shows two cards per row.
- Fix Blank Steam Icons moved from Featured to "Scripts & smaller bits", since it's a set of scripts rather than an app. Like the other script cards, it has no status badge, and the section now fits four compact cards per row on desktop.
- Hero project count updated from 9 to 12.

## v0.2.2

### Changed
- PokeFusion's badge changed from "Discontinued" to "Archived", and its note now says the repository is archived on GitHub and read-only. The README entry says the same.

## v0.2.1

### Added
- A "Discontinued" section at the end of the projects list. Its cards are dimmed, with a dashed border and a short note on why the project ended.

### Changed
- Footer copyright lines now show a year range starting from the repo's first commit (2026), in the same style as the Archives site: "© 2026 StuxieDev" for now, "© 2026–2027 StuxieDev" from next year. The start year is set with `data-year-start` and rendered by `assets/js/main.js`.
- StuxieDev Archives status changed from "Building" to "Live".
- PokeFusion moved from Featured to the new Discontinued section, and its Website link is removed. The upstream repo that hosted its sprite assets was taken down, so the site no longer works. The card and README entry say why.

### Fixed
- The contact address was `contact@stuxie.dev`. The home page contact button and `CONTRIBUTING.md` now use `hello@stuxie.dev`, and the legal hub and all six legal pages use `legal@stuxie.dev`.
- The v0.2.0 restyle loaded Poppins and Lato from Google Fonts, which contradicted the Cookies Policy's "no third-party fonts" statement. Both fonts are now self-hosted in `assets/fonts/` (latin subset, SIL Open Font License), so the site makes no third-party requests again.
- The legal hub's "Questions about any of this?" link used `--accent-2`, a colour variable the v0.2.0 restyle removed. It now uses `--accent-bright`.
- The StuxieDev Archives icon and logo (`archives-icon.svg`, `archives-logo.svg`) were gold and teal. They now use the StuxieDev Archives colours: a purple-to-pink gradient (`#9b4f96`/`#d60270`) on dark plum `#170b1c`, matching `themes.php` in the Archives repo.

## v0.2.0

### Added
- New projects on the index: Fix Blank Steam Icons and PokeFusion (featured), plus a "Scripts & smaller bits" section with StuxCogs, git-scripts, and the CU Classification Calculator — each with its own icon tile in `assets/img/projects/`.
- Hero stats row, a contact card, and a `theme-color` meta tag on every page.

### Changed
- The site is now credited to "StuxieDev" alone, without "Leo Ridgwell": hero eyebrow, meta description, every footer copyright line, the disclaimer page, and `README.md`.
- Restyled the site in the purple/pink theme used by stuxie.dev (`#9b4f96` / `#d60270`), with Poppins headings and Lato body text. The old purple/cyan colours in `icon.svg` and `logo.svg` were updated to match.
- Project icons now use separate square `-icon` files (`tighc-icon.png`, `ts4rls-icon.png`, `twrar-icon.png`, `archives-icon.svg`), and the wide logos are kept as `-logo` files.

### Fixed
- Project icons were being stretched and squashed. Icons now sit in a fixed square box with `object-fit: contain` and explicit width/height. Icons with a transparent background (TIGHC) get a backing tile.

## v0.1.2

### Added
- `404.html`: a custom not-found page matching the site's header/footer and dark purple/cyan theme, instead of GitHub Pages' default error page.

## v0.1.1

### Changed
- `README.md`'s tagline was wrapped in `**bold**` — changed to the `### *italic*` heading style used for taglines elsewhere in the family.

### Fixed
- `CNAME` pointed at the wrong custom domain, `portfolio.stuxie.dev` — corrected to `projects.stuxie.dev`, matching the site's actual name and every other reference to it.
- `README.md`'s tagline linked "StuxieDev" to its GitHub org page instead of `stuxie.dev`, and referenced the stale `portfolio.stuxie.dev` domain — both corrected.

## v0.1.0

### Added
- Initial static site: home page with a project index (StuxieDev Archives, TIGHC, TS4RLS, TWRAR), about/skills section, and contact links
- "Boring Legal Stuff" hub at `/legal/` with the six standard sub-pages: privacy, terms, cookies, imprint, disclaimer, opt-out
- `dev-server.js` local dev server (used by `dev-server.sh`/`dev-server.bat`), forcing `DEV_MODE` on by default with a `--no-dev-mode` opt-out
- GitHub Pages deploy workflow (`.github/workflows/pages.yml`)
- Project logo and icon (`assets/img/logo.svg`, `assets/img/icon.svg`)
