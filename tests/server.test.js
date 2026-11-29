#!/usr/bin/env node
// Local-copy checks against the real dev server: node tests/server.test.js [port]
// Starts dev-server.js (default port 8099; pass another if that one is busy) and checks that the
// icon files and the manifest are served as real files, every page is served with the five icon
// tags, the sitemap pages are there, and that this local copy is never indexable: noindex, nofollow
// on every response (X-Robots-Tag and <meta name="robots">) and a robots.txt with no sitemap and no
// Disallow. The live site's own files are checked by tests/site.test.js.
const { spawn } = require("child_process");
const http = require("http");
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const ROOT = path.join(__dirname, "..");
const PORT = parseInt(process.argv[2] || "8099", 10);
const VERSION = fs.readFileSync(path.join(ROOT, "VERSION.md"), "utf8").trim();
const BASE_URL = "https://" + fs.readFileSync(path.join(ROOT, "CNAME"), "utf8").trim();
const PAGES = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(m => m[1].slice(BASE_URL.length));
const ICON_TAGS = [
  `<link rel="icon" href="/favicon.ico?v=${VERSION}" sizes="48x48">`,
  `<link rel="icon" type="image/png" sizes="32x32" href="/assets/img/icon-32.png?v=${VERSION}">`,
  `<link rel="icon" type="image/png" sizes="192x192" href="/assets/img/icon-192.png?v=${VERSION}">`,
  `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=${VERSION}">`,
  `<link rel="manifest" href="/site.webmanifest?v=${VERSION}">`,
];

function get(urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ host: "127.0.0.1", port: PORT, path: urlPath }, res => {
      const chunks = [];
      res.on("data", c => chunks.push(c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString("utf8") }));
    }).on("error", reject);
  });
}

let pass = 0, fail = 0;
async function check(name, fn) {
  try { await fn(); pass++; console.log("ok   - " + name); }
  catch (e) { fail++; console.log("FAIL - " + name + ": " + e.message); }
}

async function main() {
  const server = spawn(process.execPath, [path.join(ROOT, "dev-server.js"), String(PORT), "--no-dev-mode"], { stdio: ["ignore", "pipe", "pipe"] });
  let errOut = "";
  server.stderr.on("data", d => { errOut += d; });
  try {
    // Wait for it to listen (up to 5 s)
    let up = false;
    for (let i = 0; i < 50 && !up; i++) {
      try { await get("/robots.txt"); up = true; } catch { await new Promise(r => setTimeout(r, 100)); }
    }
    if (!up) throw new Error(`dev server didn't start on port ${PORT} (busy? pass another port) ${errOut}`);

    for (const [file, type] of [["/favicon.ico", "image/x-icon"], ["/apple-touch-icon.png", "image/png"],
      ["/assets/img/icon-32.png", "image/png"], ["/assets/img/icon-192.png", "image/png"],
      ["/assets/img/icon-512.png", "image/png"], ["/assets/img/icon-maskable-512.png", "image/png"],
      ["/site.webmanifest", "application/manifest+json"]]) {
      await check(`${file} is served (200, ${type})`, async () => {
        const r = await get(file + "?v=" + VERSION);
        assert.strictEqual(r.status, 200);
        assert(r.headers["content-type"].startsWith(type), r.headers["content-type"]);
      });
    }

    await check("sitemap.xml lists the pages (200)", async () => {
      const r = await get("/sitemap.xml");
      assert.strictEqual(r.status, 200);
      assert(PAGES.length >= 10 && PAGES.includes("/legal/opt-out/"), PAGES.join(" "));
    });

    for (const p of PAGES) {
      await check(`${p}: 200, five icon tags, noindex, nofollow (header and meta)`, async () => {
        const r = await get(p);
        assert.strictEqual(r.status, 200);
        const head = r.body.slice(0, r.body.indexOf("</head>"));
        for (const tag of ICON_TAGS) assert(head.includes(tag), "missing " + tag);
        assert.strictEqual(r.headers["x-robots-tag"], "noindex, nofollow");
        assert(head.includes('<meta name="robots" content="noindex, nofollow">'));
      });
    }

    await check("/sitemap links every page in sitemap.xml", async () => {
      const r = await get("/sitemap/");
      for (const p of PAGES) assert(r.body.includes(`<a href="${p}" class="legal-card">`), "no card for " + p);
    });

    await check("local robots.txt allows crawling, has no Sitemap and no Disallow, and sends noindex", async () => {
      const r = await get("/robots.txt");
      assert.strictEqual(r.status, 200);
      assert(/^User-agent: \*$/m.test(r.body) && /^Allow: \/$/m.test(r.body));
      assert(!/Sitemap:/i.test(r.body), "advertises a sitemap");
      assert(!/Disallow/i.test(r.body));
      assert.strictEqual(r.headers["x-robots-tag"], "noindex, nofollow");
    });
  } catch (e) {
    fail++; console.log("FAIL - " + e.message);
  } finally {
    server.kill();
  }
  console.log(pass + " passed, " + fail + " failed");
  process.exitCode = fail ? 1 : 0;
}

main();
