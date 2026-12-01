import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { setTimeout } from "node:timers/promises";

const require = createRequire(import.meta.url);
const { name } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url)),
);
const isAzra = name === "azra";
const port = 4179;
const origin = `http://127.0.0.1:${port}`;
const testSecret = randomUUID();
const server = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  {
    env: {
      ...process.env,
      NODE_ENV: "production",
      SANITY_REVALIDATE_SECRET: testSecret,
    },
    stdio: ["ignore", "pipe", "pipe"],
  },
);
let logs = "";
for (const stream of [server.stdout, server.stderr]) {
  stream.on("data", (chunk) => {
    logs = `${logs}${chunk}`.slice(-4000);
  });
}
const exited = new Promise((resolve) => server.once("exit", resolve));

async function request(path, expected = 200, options = {}) {
  const response = await fetch(`${origin}${path}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
    ...options,
  });
  assert.equal(
    response.status,
    expected,
    `${path}: expected ${expected}, got ${response.status}`,
  );
  return response;
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null)
      throw new Error(`Server exited before readiness: ${logs}`);
    try {
      const response = await fetch(origin, {
        signal: AbortSignal.timeout(1000),
      });
      if (response.status === 200) {
        ready = true;
        break;
      }
    } catch {
      /* The server is still starting. */
    }
    await setTimeout(300);
  }
  assert.ok(ready, `Production server did not become ready: ${logs}`);
  const home = await request("/");
  const homeHtml = await home.text();
  assert.match(homeHtml, /<title>.+?<\/title>/);
  for (const path of isAzra
    ? [
        "/hakkinda",
        "/iletisim",
        "/urunler/katlanir-cam-balkon",
        "/blog",
        "/referanslar",
        "/yonetim",
        "/robots.txt",
        "/sitemap.xml",
      ]
    : ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/pars.png"]) {
    await request(path);
  }
  const imagePath = isAzra
    ? "/images/products/katlanir-cam-balkon.webp"
    : "/images/samet.webp";
  const image = await request(
    `/_next/image?url=${encodeURIComponent(imagePath)}&w=640&q=75`,
  );
  assert.match(image.headers.get("content-type"), /^image\//);
  assert.ok((await image.arrayBuffer()).byteLength > 100);
  await request("/.env.production", 404);
  if (isAzra) {
    const webhookRequire = createRequire(
      require.resolve("next-sanity/webhook"),
    );
    const { encodeSignatureHeader } = webhookRequire("@sanity/webhook");
    const body = JSON.stringify({ _type: "blogPost", slug: "ci-smoke-test" });
    const invalid = await encodeSignatureHeader(
      body,
      Date.now(),
      "wrong-secret",
    );
    await request("/api/sanity/revalidate", 401, {
      method: "POST",
      headers: { "sanity-webhook-signature": invalid },
      body,
    });
    const signature = await encodeSignatureHeader(body, Date.now(), testSecret);
    const valid = await request("/api/sanity/revalidate", 200, {
      method: "POST",
      headers: { "sanity-webhook-signature": signature },
      body,
    });
    assert.ok((await valid.json()).revalidated.includes("content:blog"));
  } else {
    assert.match(homeHtml, /<title>sawet - full stack developer<\/title>/);
    assert.match(
      home.headers.get("content-security-policy") ?? "",
      /(?:^|; )script-src-attr 'none'(?:;|$)/,
    );
    assert.match(homeHtml, /name="robots" content="index, follow"/);
    assert.match(homeHtml, /rel="canonical" href="https:\/\/sawet\.co\/?"/);
    assert.match(
      homeHtml,
      /property="og:image" content="https:\/\/sawet\.co\/opengraph-image(?:\?[^"]*)?"/,
    );
    const openGraph = await request("/opengraph-image");
    assert.match(openGraph.headers.get("content-type"), /^image\/png/);
    const openGraphBytes = Buffer.from(await openGraph.arrayBuffer());
    assert.equal(openGraphBytes.readUInt32BE(16), 1200);
    assert.equal(openGraphBytes.readUInt32BE(20), 630);
    assert.match(homeHtml, /<a\b[^>]*href="\/cv"/);
    assert.match(homeHtml, /href="https:\/\/cal\.com\/sawet"/);
    assert.match(homeHtml, /"@type":"WebSite"/);
    const notFound = await request("/sayfa-mevcut-degil", 404);
    const notFoundHtml = await notFound.text();
    assert.match(notFoundHtml, /name="robots" content="noindex"/);
    assert.doesNotMatch(notFoundHtml, /<link rel="canonical"/);
    await request("/ozgecmis", 404);
    const resume = await request("/cv");
    const resumeHtml = await resume.text();
    assert.match(resumeHtml, /<title>sawet - cv<\/title>/);
    assert.match(resumeHtml, /name="robots" content="noindex, follow"/);
    assert.equal(resume.headers.get("x-robots-tag"), "noindex");
    assert.match(resumeHtml, /rel="canonical" href="https:\/\/sawet\.co\/cv"/);
    assert.match(
      resumeHtml,
      /property="og:url" content="https:\/\/sawet\.co\/cv"/,
    );
    assert.match(resumeHtml, /"@type":"ProfilePage"/);
    assert.match(resumeHtml, /class="portfolio-page"/);
    assert.match(resumeHtml, /Anadolu Üniversitesi/);
    assert.match(resumeHtml, /\bPostgreSQL\b/);
    assert.match(
      resume.headers.get("link") ?? "",
      /<\/cv\.md>; rel="alternate"; type="text\/markdown"/,
    );

    const resumePdf = await request("/ozgecmis.pdf");
    assert.match(resumePdf.headers.get("content-type"), /^application\/pdf/);
    assert.equal(resumePdf.headers.get("x-robots-tag"), "noindex");
    assert.match(
      resumePdf.headers.get("link") ?? "",
      /<https:\/\/sawet\.co\/cv>; rel="canonical"/,
    );
    const resumeBytes = Buffer.from(await resumePdf.arrayBuffer());
    assert.equal(resumeBytes.subarray(0, 5).toString(), "%PDF-");

    const markdown = await request("/index.md");
    assert.match(markdown.headers.get("content-type"), /^text\/markdown/);
    assert.equal(markdown.headers.get("x-robots-tag"), "noindex");
    const markdownText = await markdown.text();
    assert.match(markdownText, /^# sawet - full stack developer\n/);
    assert.match(markdownText, /Modern web projelerinde kullanıcı deneyimi/);
    assert.match(markdownText, /Anadolu Üniversitesi/);
    assert.match(markdownText, /Veri Bilimi Bölümünü tamamladım/);
    assert.match(markdownText, /Aklınızdaki projeyi gerçeğe dönüştürelim\./);
    assert.match(markdownText, /\(https:\/\/sawet\.co\/cv\)/);
    assert.match(
      markdown.headers.get("link") ?? "",
      /<https:\/\/sawet\.co\/>; rel="canonical"/,
    );
    assert.match(
      home.headers.get("link") ?? "",
      /<\/index\.md>; rel="alternate"; type="text\/markdown"/,
    );
    assert.match(
      home.headers.get("link") ?? "",
      /<\/llms\.txt>; rel="describedby"/,
    );
    const resumeMarkdown = await request("/cv.md");
    assert.match(resumeMarkdown.headers.get("content-type"), /^text\/markdown/);
    assert.equal(resumeMarkdown.headers.get("x-robots-tag"), "noindex");
    assert.match(
      resumeMarkdown.headers.get("link") ?? "",
      /<https:\/\/sawet\.co\/cv>; rel="canonical"/,
    );
    assert.match(await resumeMarkdown.text(), /\bPostgreSQL\b/);
    const llms = await request("/llms.txt");
    assert.equal(llms.headers.get("x-robots-tag"), "noindex");
    const guide = await llms.text();
    assert.match(guide, /https:\/\/sawet\.co\/index\.md/);
    assert.match(guide, /https:\/\/sawet\.co\/cv\.md/);
    const sitemap = await (await request("/sitemap.xml")).text();
    assert.deepEqual(sitemap.match(/<loc>[^<]+<\/loc>/g), [
      "<loc>https://sawet.co/</loc>",
    ]);
    const data = await (await request("/api/contributions")).json();
    assert.equal(data.account, "sawetco");
    assert.equal(data.days.length, 365);
    assert.ok(
      data.days.every(
        (day) => Number.isSafeInteger(day.count) && day.count >= 0,
      ),
    );
    const statsImage = await request("/api/contributions/stats.svg");
    assert.match(statsImage.headers.get("content-type"), /^image\/svg\+xml/);
    assert.equal(
      statsImage.headers.get("cross-origin-resource-policy"),
      "cross-origin",
    );
    assert.equal(statsImage.headers.get("x-robots-tag"), "noindex");
    assert.match(await statsImage.text(), /^<svg\b.+?role="img"/);
  }
  console.log(`${name}: production HTTP, assets and API smoke checks passed.`);
} finally {
  server.kill("SIGTERM");
  await Promise.race([exited, setTimeout(5000)]);
  if (server.exitCode === null && server.signalCode === null)
    server.kill("SIGKILL");
}
