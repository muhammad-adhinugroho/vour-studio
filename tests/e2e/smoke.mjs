// Read-only release smoke test. Sends GET requests only, never a brief or a chat.
// SMOKE_URL=https://domain-resmi node tests/e2e/smoke.mjs
// Preview: add SMOKE_STAGE=preview.
// Protected preview: set VERCEL_AUTOMATION_BYPASS_SECRET in the shell.
// Local candidate: set SMOKE_ORIGIN to the NEXT_PUBLIC_SITE_URL used for the build.
import { readdirSync, readFileSync } from "node:fs";
import { basename } from "node:path";
import { parse } from "yaml";
import { carePlans } from "../../src/config/maintenance.ts";
import {
  customServices,
  studentPackages,
  websitePackages,
} from "../../src/config/pricing.ts";
import { legacyRedirects } from "../../src/config/redirects.ts";
import { businessWhatsApp } from "../../src/config/site.ts";

const base = new URL(process.env.SMOKE_URL ?? "http://localhost:3000").origin;
const origin = new URL(process.env.SMOKE_ORIGIN ?? base).origin;
const production = (process.env.SMOKE_STAGE ?? "production") === "production";
const chatNumber = businessWhatsApp(process.env.NEXT_PUBLIC_WHATSAPP);
const paths = [
  "/",
  "/tentang-kami",
  "/projects",
  "/artikel",
  "/student-pack",
  "/kontak",
  "/kebijakan-privasi",
  "/syarat-ketentuan",
];

const failures = [];
function check(ok, label) {
  if (!ok) failures.push(label);
}

const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
async function get(path) {
  const url = new URL(path, base);
  const response = await fetch(url, {
    redirect: "manual",
    headers:
      bypass && url.origin === base
        ? { "x-vercel-protection-bypass": bypass }
        : {},
    signal: AbortSignal.timeout(15_000),
  });
  return { response, body: await response.text() };
}

// Six requests at a time keeps the run short without loading the site.
async function visitAll(items, visit) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (queue.length) await visit(queue.shift());
    }),
  );
}

function decode(value) {
  return value
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16)),
    )
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

function text(html) {
  return decode(
    html
      .replace(/<script\b[^>]*>.*?<\/script>/gs, "")
      .replace(/<!--.*?-->/gs, "")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ");
}

function canonical(html) {
  const tag = html.match(/<link\b[^>]*rel="canonical"[^>]*>/)?.[0];
  const href = tag?.match(/href="([^"]*)"/)?.[1];
  return href && new URL(decode(href)).href;
}

function shareImage(html) {
  const content = html.match(
    /<meta property="og:image" content="([^"]*)"/,
  )?.[1];
  return content && new URL(decode(content), base);
}

function checkChats(path, html) {
  const links = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)].map(
    ([, href]) => new URL(decode(href)),
  );
  const messages = [];
  for (const link of links) {
    const message = link.searchParams.get("text") ?? "";
    const shared = link.pathname === "/";
    check(
      link.searchParams.size === 1 &&
        !link.hash &&
        !/undefined|null|[{}]|%20|%0A/i.test(message),
      `${path}: pesan chat tidak utuh`,
    );
    check(
      shared
        ? message.endsWith(origin + path)
        : link.pathname === "/" + chatNumber &&
            /^Halo vourdev!\s+\S/.test(message),
      `${path}: tujuan atau pembuka chat salah`,
    );
    if (!shared) messages.push(message.replace(/Rp\s+/g, "Rp"));
  }
  check(!chatNumber || messages.length > 0, `${path}: tidak ada tautan chat`);
  return messages;
}

async function checkPage(path) {
  const { response, body } = await get(path);
  check(response.status === 200, `${path}: status ${response.status}`);
  check(
    (body.match(/<h1\b/g) ?? []).length === 1,
    `${path}: harus punya satu H1`,
  );
  const hidden =
    /noindex/i.test(response.headers.get("x-robots-tag") ?? "") ||
    /<meta\b[^>]*name="robots"[^>]*noindex/i.test(body);
  check(
    hidden !== production,
    `${path}: ${hidden ? "tidak bisa" : "bisa"} diindeks`,
  );
  if (production)
    check(
      canonical(body) === new URL(path, origin).href,
      `${path}: canonical salah`,
    );
  return { body, chats: checkChats(path, body) };
}

const { response: sitemapResponse, body: sitemap } = await get("/sitemap.xml");
const { body: robots } = await get("/robots.txt");
check(sitemapResponse.status === 200, "sitemap.xml tidak tersedia");
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(decode(url)),
);
// Published content in this checkout. Drafts and scheduled items must stay hidden.
const expected = new Set(paths);
const hiddenPaths = [];
for (const [folder, section] of [
  ["projects", "/projects/"],
  ["articles", "/artikel/"],
]) {
  const root = new URL(`../../content/${folder}/`, import.meta.url);
  for (const file of readdirSync(root).filter((name) =>
    name.endsWith(".mdx"),
  )) {
    const source = readFileSync(new URL(file, root), "utf8");
    const item = parse(source.split(/^---[ \t]*\r?$/m)[1]);
    const path = section + basename(file, ".mdx");
    if (item.published && Date.parse(item.publishedAt) <= Date.now())
      expected.add(path);
    else hiddenPaths.push(path);
  }
}

if (production) {
  check(
    listed.length > paths.length &&
      listed.every((url) => url.origin === origin),
    "Sitemap kosong atau memuat origin lain",
  );
  const actual = new Set(listed.map((url) => url.pathname));
  for (const path of expected)
    check(actual.has(path), `Sitemap tidak memuat ${path}`);
  for (const path of actual)
    check(expected.has(path), `Sitemap memuat ${path} yang tidak terbit`);
  check(
    robots.includes(`Sitemap: ${origin}/sitemap.xml`) &&
      !/^Disallow: \/\s*$/m.test(robots),
    "robots.txt menutup produksi atau salah menunjuk sitemap",
  );
} else check(/^Disallow: \/\s*$/m.test(robots), "robots.txt membuka preview");

const pages = new Map();
await visitAll(
  new Set([...expected, ...listed.map((url) => url.pathname)]),
  async (path) => pages.set(path, await checkPage(path)),
);

await visitAll(legacyRedirects, async ({ source, destination }) => {
  const { response } = await get(source);
  const target = new URL(destination, base);
  const location = response.headers.get("location");
  check(
    response.status === 308 &&
      location !== null &&
      new URL(location, base).href === target.href &&
      pages.has(target.pathname) &&
      (!target.hash ||
        pages
          .get(target.pathname)
          .body.includes(`id="${target.hash.slice(1)}"`)),
    `${source}: tidak dialihkan ke ${destination}`,
  );
});

if (production) {
  const images = new Set();
  for (const [path, { body }] of pages) {
    const image = shareImage(body);
    check(image?.origin === origin, `${path}: og:image kosong atau salah asal`);
    if (image) images.add(image.pathname);
  }
  await visitAll(images, async (path) => {
    const { response } = await get(path);
    check(
      response.status === 200 &&
        response.headers.get("content-type") === "image/jpeg",
      `${path}: gambar berbagi tidak tersedia`,
    );
  });
}

const { response: missing } = await get("/smoke-halaman-tidak-ada");
check(missing.status === 404, `Rute asing: status ${missing.status}`);
await visitAll(hiddenPaths, async (path) => {
  const { response } = await get(path);
  check(response.status === 404, `${path}: draf bisa dibuka`);
});
if (production) {
  const { body } = await get("/?utm_source=smoke");
  check(canonical(body) === origin + "/", "Canonical membawa parameter");
}

// Pair each amount with its package, since several packages share a price.
const catalogs = {
  "/": [
    ...websitePackages,
    ...customServices,
    ...carePlans.map((plan) => ({
      name: "Care " + plan.name,
      price: plan.monthly,
    })),
  ],
  "/student-pack": studentPackages,
};
for (const [path, items] of Object.entries(catalogs)) {
  const { body, chats } = pages.get(path);
  const visible = text(body).replace(/Rp\s+/g, "Rp");
  for (const { name, price } of items) {
    const label = "Rp" + price.toLocaleString("id-ID");
    const shown = (value) => value.match(/Rp\d+(?:\.\d{3})*/g) ?? [];
    check(
      shown(visible).includes(label),
      `${path}: ${name} ${label} tidak tampil`,
    );
    check(
      !chatNumber ||
        chats.some(
          (message) =>
            message.includes(name) &&
            shown(message.slice(message.indexOf(name)))[0] === label,
        ),
      `${path}: pesan ${name} tidak memuat ${label}`,
    );
  }
}

const scripts = new Set(
  [...pages.values()].flatMap(({ body }) =>
    [...body.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(([, src]) =>
      decode(src),
    ),
  ),
);
const secret =
  /RESEND_API_KEY|CONTACT_TO|GA_API_SECRET|RATE_LIMIT_SECRET|api\.resend\.com|\bre_[A-Za-z0-9_]{16,}/;
for (const [path, { body }] of pages)
  check(!secret.test(body), `${path}: penanda konfigurasi server terbuka`);
await visitAll(scripts, async (src) => {
  const { response, body } = await get(src);
  check(response.status === 200, `${src}: status ${response.status}`);
  check(!secret.test(body), `${src}: penanda konfigurasi server terbuka`);
});

if (base.startsWith("https:")) {
  const insecure = await fetch(base.replace("https:", "http:"), {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  check(
    insecure.status >= 300 &&
      insecure.status < 400 &&
      insecure.headers.get("location")?.startsWith("https://"),
    "HTTP tidak dialihkan ke HTTPS",
  );
}

const chats = [...pages.values()].reduce(
  (total, page) => total + page.chats.length,
  0,
);
console.log(
  JSON.stringify({
    base,
    stage: production ? "production" : "preview",
    checkedAt: new Date().toISOString(),
    pages: pages.size,
    sitemap: listed.length,
    chats,
    scripts: scripts.size,
    failures,
  }),
);
process.exitCode = failures.length ? 1 : 0;
