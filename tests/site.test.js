#!/usr/bin/env node
// Static-site checks: node tests/site.test.js
// Every page's icon tags, no-noindex and Discord component embed, the icon files and manifest,
// sitemap.xml, the /sitemap page, footers and the live robots.txt, and the changelog renderer's
// handling of Date Version headings. The local copy (dev server) is checked by tests/server.test.js.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const ROOT = path.join(__dirname, "..");
const VERSION = fs.readFileSync(path.join(ROOT, "VERSION.md"), "utf8").trim();
const BASE_URL = "https://" + fs.readFileSync(path.join(ROOT, "CNAME"), "utf8").trim();
const ICON_TAGS = [
  `<link rel="icon" href="/favicon.ico?v=${VERSION}" sizes="48x48">`,
  `<link rel="icon" type="image/png" sizes="32x32" href="/assets/img/icon-32.png?v=${VERSION}">`,
  `<link rel="icon" type="image/png" sizes="192x192" href="/assets/img/icon-192.png?v=${VERSION}">`,
  `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=${VERSION}">`,
  `<link rel="manifest" href="/site.webmanifest?v=${VERSION}">`,
];
let pass = 0, fail = 0;
function check(name, fn) {
  try { fn(); pass++; console.log("ok   - " + name); }
  catch (e) { fail++; console.log("FAIL - " + name + ": " + e.message); }
}

function pages(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules" || e.name === "tests") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(pages(p));
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

const ALLOWED = new Set([1, 2, 9, 10, 11, 12, 14, 17]);
function walk(c, f) { f(c); (c.components || []).forEach(x => walk(x, f)); if (c.accessory) walk(c.accessory, f); }

for (const file of pages(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  const html = fs.readFileSync(file, "utf8");
  if (!/<head/.test(html)) continue;
  const head = html.slice(html.indexOf("<head"), html.indexOf("</head>"));

  check(rel + ": the five icon tags, each with ?v=" + VERSION, () => {
    for (const tag of ICON_TAGS) assert(head.includes(tag), "missing " + tag);
  });

  // The committed files are the live site (only main is published), and live never carries noindex.
  check(rel + ": no noindex (the live site is indexable)", () => assert(!/noindex/i.test(html)));

  const m = head.match(/<script id="discord:component-embed" type="application\/json">([\s\S]*?)<\/script>/);
  if (rel === "404.html" || rel === "changelog/index.html") {
    check(rel + ": no Discord embed", () => assert(!m && !head.includes("discord:component-embed")));
    continue;
  }
  check(rel + ": Discord embed is valid", () => {
    assert(m, "embed missing");
    assert(Buffer.byteLength(m[1]) <= 3000, "over 3000 bytes");
    assert(!/\\$1|\$1/.test(m[1]), 'contains "$1"');
    const root = JSON.parse(m[1]).component;
    assert.strictEqual(root.type, 17);
    let count = 0;
    (root.components || []).forEach(c => walk(c, x => {
      count++;
      assert(ALLOWED.has(x.type), "type " + x.type);
      assert.notStrictEqual(x.type, 17, "nested container");
      if (x.type === 2) {
        assert.strictEqual(x.style, 5);
        assert(/^https?:\/\//.test(x.url));
        for (const k of Object.keys(x)) assert(["id", "type", "url", "style", "label", "emoji", "disabled"].includes(k), "button key " + k);
      }
    }));
    assert(count <= 40);
  });
}

check("the embed escaper never prints a literal $1 (markdown in titles is backslash-escaped)", () => {
  const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert(!/discord:component-embed[^]*?\$1/.test(home.split("</head>")[0]));
});

check("the home page lists the fluxer.name profile card for rel=\"me\" verification at all three addresses", () => {
  const head = fs.readFileSync(path.join(ROOT, "index.html"), "utf8").split("</head>")[0];
  for (const href of ["https://fluxer.name/stuxiedev", "https://stuxiedev.fluxer.name", "https://name.stuxie.dev"]) {
    assert(head.includes(`<link rel="me" href="${href}">`), href);
  }
});

check("favicon.ico is a PNG-in-ICO with 16, 32 and 48", () => {
  const b = fs.readFileSync(path.join(ROOT, "favicon.ico"));
  assert.strictEqual(b.readUInt16LE(2), 1);
  const n = b.readUInt16LE(4), sizes = [];
  for (let i = 0; i < n; i++) sizes.push(b[6 + i * 16] || 256);
  assert.deepStrictEqual(sizes.sort((a, c) => a - c), [16, 32, 48]);
});

// PNG header: width, height, and colour type (2 = RGB, no transparency; 6 = RGBA)
function pngInfo(rel) {
  const b = fs.readFileSync(path.join(ROOT, rel));
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), type: b[25] };
}

check("apple-touch-icon.png is 180x180 on a solid background", () => {
  const p = pngInfo("apple-touch-icon.png");
  assert.strictEqual(p.w, 180); assert.strictEqual(p.h, 180);
  assert.strictEqual(p.type, 2, "has an alpha channel (iOS fills transparency with black)");
});

check("icon-32.png, icon-192.png and both 512s have the right sizes", () => {
  for (const [rel, s] of [["assets/img/icon-32.png", 32], ["assets/img/icon-192.png", 192], ["assets/img/icon-512.png", 512], ["assets/img/icon-maskable-512.png", 512]]) {
    const p = pngInfo(rel);
    assert(p.w === s && p.h === s, rel + " is " + p.w + "x" + p.h);
  }
  assert.strictEqual(pngInfo("assets/img/icon-maskable-512.png").type, 2, "the maskable icon must be on a solid background");
});

check("site.webmanifest has the required fields and icons exist", () => {
  const w = JSON.parse(fs.readFileSync(path.join(ROOT, "site.webmanifest"), "utf8"));
  assert(w.name && w.short_name && w.start_url === "/" && w.display === "standalone" && w.theme_color && w.background_color);
  assert(w.icons.some(i => i.sizes === "192x192" && !i.purpose));
  assert(w.icons.some(i => i.sizes === "512x512" && !i.purpose));
  assert(w.icons.some(i => i.sizes === "512x512" && i.purpose === "maskable"));
  w.icons.forEach(i => assert(fs.existsSync(path.join(ROOT, i.src)), i.src));
});

// sitemap.xml and sitemap/index.html are both built from PAGES in scripts/build-sitemap.py (CI also runs its --check).
const locs = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
check("sitemap.xml is a sitemaps.org 0.9 urlset of absolute URLs on " + BASE_URL, () => {
  assert(fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  assert(locs.length >= 10, locs.length + " URLs");
  for (const l of locs) assert(l.startsWith(BASE_URL + "/"), l);
});
check("sitemap.xml lists every page: home, changelogs, the legal hub and its 6 pages, the sitemap", () => {
  for (const p of ["/", "/changelogs/", "/legal/", "/legal/privacy/", "/legal/terms/", "/legal/cookies/", "/legal/imprint/", "/legal/disclaimer/", "/legal/opt-out/", "/sitemap/"]) {
    assert(locs.includes(BASE_URL + p), "missing " + p);
  }
  for (const l of locs) {
    const rel = l.slice(BASE_URL.length).replace(/^\//, "");
    assert(fs.existsSync(path.join(ROOT, rel, "index.html")), "no page for " + l);
  }
});
check("the /sitemap page links every URL in sitemap.xml, and points to sitemap.xml", () => {
  const page = fs.readFileSync(path.join(ROOT, "sitemap", "index.html"), "utf8");
  for (const l of locs) assert(page.includes(`<a href="${l.slice(BASE_URL.length)}" class="legal-card">`), "no card for " + l);
  assert(page.includes('<a href="/sitemap.xml">'));
  assert(page.includes('class="breadcrumb"'));
});
check("every page with a footer links Boring Legal Stuff and, next to it, Sitemap", () => {
  for (const file of pages(ROOT)) {
    const html = fs.readFileSync(file, "utf8");
    if (!html.includes('class="footer-links"')) continue;
    assert(/<a href="\/legal\/">Boring Legal Stuff<\/a>\s*<a href="\/sitemap\/">Sitemap<\/a>/.test(html), path.relative(ROOT, file));
  }
});
check("robots.txt (the live site's) allows all, advertises the sitemap, and has no Disallow", () => {
  const r = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
  assert(/^User-agent: \*$/m.test(r) && /^Allow: \/$/m.test(r));
  assert(r.includes("Sitemap: " + BASE_URL + "/sitemap.xml"));
  assert(!/Disallow/i.test(r));
});

// The changelog renderer must accept Date Version headings and keep the global section order.
check("changelog renderer handles ## vYY.MM.DD and ## vYY.MM.DD-N headings in order", () => {
  const md = "# Changelog\n\n## v26.10.23-1\n\n### Fixed\n\n- f\n\n### Added\n\n- a\n\n### Security\n\n- s\n\n### Deprecated\n\n- d\n\n## v26.10.23\n\n### Changed\n\n- c\n";
  const els = { "cl-body": { innerHTML: "" }, "cl-version": { textContent: "" } };
  const sandbox = {
    document: { getElementById: id => els[id] },
    fetch: url => Promise.resolve({ ok: true, text: () => Promise.resolve(/CHANGELOG/.test(url) ? md : "26.10.23-1\n") }),
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/changelogs.js"), "utf8"), sandbox);
  return new Promise(r => setTimeout(r, 50)).then(() => {
    const h = els["cl-body"].innerHTML;
    assert(h.includes("<h2>v26.10.23-1</h2>") && h.includes("<h2>v26.10.23</h2>"));
    const order = ["added", "fixed", "security", "deprecated"].map(t => h.indexOf("cl-label-" + t));
    assert(order.every(i => i > 0) && order.every((v, i) => !i || v > order[i - 1]), "order " + order);
    assert.strictEqual(els["cl-version"].textContent, "v26.10.23-1");
  }).then(() => { console.log("ok   - (async) changelog renderer"); }, e => { console.log("FAIL - changelog renderer: " + e.message); process.exitCode = 1; });
});

console.log(pass + " passed, " + fail + " failed");
if (fail) process.exitCode = 1;
