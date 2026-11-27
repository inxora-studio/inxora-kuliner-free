import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const business = JSON.parse(
  await readFile(
    new URL("../src/config/business.json", import.meta.url),
    "utf8",
  ),
);
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    const relative = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    const target = path.resolve(root, relative || "index.html");
    if (!target.startsWith(root)) throw new Error("Path outside export");
    const body = await readFile(target);
    response.writeHead(200, {
      "Content-Type": types[path.extname(target)] || "application/octet-stream",
      "Content-Length": body.byteLength,
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/html" });
    response.end(await readFile(path.join(root, "404.html")));
  }
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});

try {
  const origin = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(origin);
  assert.equal(home.status, 200);
  const html = await home.text();
  assert.ok(html.includes("Rasa yang bikin"));
  assert.ok(html.includes("Lagi ingin makan"));
  assert.ok(
    !html.includes('data-reveal="pending"'),
    "Server HTML must remain readable before JavaScript",
  );
  assert.ok(html.includes('id="galeri"'));
  assert.ok(html.includes("Buka galeri"));
  assert.ok(html.includes("Pulang bawa cerita."));
  if (business.demo) assert.ok(html.includes("Placeholder testimoni"));
  const ids = new Set(
    [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
  );
  const anchors = [...html.matchAll(/\bhref="#([^"]+)"/g)].map(
    (match) => match[1],
  );
  for (const anchor of anchors)
    assert.ok(ids.has(anchor), `Anchor missing: ${anchor}`);

  const assets = new Set(
    [...html.matchAll(/\b(?:src|href)="(\/(?:_next|images)\/[^"#]+)"/g)].map(
      (match) => match[1].replaceAll("&amp;", "&"),
    ),
  );
  assert.ok(assets.size > 6);
  for (const asset of assets) {
    const result = await fetch(new URL(asset, origin));
    assert.equal(result.status, 200, `Asset missing: ${asset}`);
    assert.ok(
      Number(result.headers.get("content-length")) !== 0,
      `Empty asset: ${asset}`,
    );
    if (asset.endsWith(".css")) {
      const css = await result.text();
      for (const match of css.matchAll(/url\(["']?([^\s)"']+)["']?\)/g)) {
        if (match[1].startsWith("data:")) continue;
        const nested = new URL(match[1], new URL(asset, origin));
        assert.equal(
          (await fetch(nested)).status,
          200,
          `CSS asset missing: ${nested.pathname}`,
        );
      }
    }
  }
  if (business.demo)
    assert.ok(
      !/<a\b[^>]*href="https:\/\/wa\.me\//.test(html),
      "Demo must not expose a live order link",
    );
  const indexable = html.includes('name="robots" content="index, follow"');
  const robots = await (await fetch(new URL("/robots.txt", origin))).text();
  const sitemap = await (await fetch(new URL("/sitemap.xml", origin))).text();
  if (!indexable) {
    assert.ok(html.includes("noindex"));
    assert.ok(robots.includes("Disallow: /"));
    assert.ok(!sitemap.includes("<loc>"));
  }
  assert.equal(
    (await fetch(new URL("/route-yang-tidak-ada", origin))).status,
    404,
  );
  console.log(
    `PASS: beranda 200, ${anchors.length} anchor, ${assets.size} aset dan font CSS, konfigurasi indexing, demo tanpa kontak nyata, serta 404.`,
  );
  console.log(
    "Batas: ini pemeriksaan HTTP, bukan QA visual atau klik browser.",
  );
} finally {
  await new Promise((resolve) => server.close(resolve));
}
