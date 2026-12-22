// Read-only release smoke test. Sends GET requests only, never a brief or a chat.
// SMOKE_URL=https://domain-resmi node tests/e2e/smoke.mjs
// Preview: add SMOKE_STAGE=preview.
// Local candidate: set SMOKE_ORIGIN to the NEXT_PUBLIC_SITE_URL used for the build.
import { carePlans } from "../../src/config/maintenance.ts";
import {
  customServices,
  studentPackages,
  websitePackages,
} from "../../src/config/pricing.ts";
import { businessWhatsApp } from "../../src/config/site.ts";

const base = new URL(process.env.SMOKE_URL ?? "http://localhost:3000").origin;
const origin = new URL(process.env.SMOKE_ORIGIN ?? base).origin;
const production = (process.env.SMOKE_STAGE ?? "production") === "production";
const number = businessWhatsApp(process.env.NEXT_PUBLIC_WHATSAPP);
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

async function get(path, redirect = "manual") {
  const response = await fetch(new URL(path, base), {
    redirect,
    signal: AbortSignal.timeout(15_000),
  });
  return { response, body: await response.text() };
}

// Six requests at a time keeps the run short without loading the site.
async function each(items, visit) {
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

function checkChats(path, html) {
  const links = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)].map(
    ([, href]) => new URL(decode(href)),
  );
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
        : link.pathname === "/" + number && /^Halo vourdev!\s+\S/.test(message),
      `${path}: tujuan atau pembuka chat salah`,
    );
  }
  return links.length;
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
if (production) {
  check(
    listed.length > paths.length &&
      listed.every((url) => url.origin === origin),
    "Sitemap kosong atau memuat origin lain",
  );
  for (const path of paths)
    check(
      listed.some((url) => url.pathname === path),
      `Sitemap tidak memuat ${path}`,
    );
  check(
    robots.includes(`Sitemap: ${origin}/sitemap.xml`) &&
      !/^Disallow: \/\s*$/m.test(robots),
    "robots.txt menutup produksi atau salah menunjuk sitemap",
  );
} else check(/^Disallow: \/\s*$/m.test(robots), "robots.txt membuka preview");

const pages = new Map();
await each(
  new Set([...paths, ...listed.map((url) => url.pathname)]),
  async (path) => pages.set(path, await checkPage(path)),
);

const { response: missing } = await get("/smoke-halaman-tidak-ada");
check(missing.status === 404, `Rute asing: status ${missing.status}`);
if (production) {
  const { body } = await get("/?utm_source=smoke");
  check(canonical(body) === origin + "/", "Canonical membawa parameter");
}

const catalogs = {
  "/": [
    ...websitePackages.map((item) => item.price),
    ...customServices.map((item) => item.price),
    ...carePlans.map((item) => item.monthly),
  ],
  "/student-pack": studentPackages.map((item) => item.price),
};
for (const [path, prices] of Object.entries(catalogs)) {
  const visible = text(pages.get(path).body).replace(/Rp\s+/g, "Rp");
  for (const price of prices) {
    const label = "Rp" + price.toLocaleString("id-ID");
    check(
      new RegExp(label.replaceAll(".", "\\.") + "(?![\\d.]*\\d)").test(visible),
      `${path}: ${label} tidak tampil`,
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
await each(scripts, async (src) => {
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
  (total, page) => total + page.chats,
  0,
);
check(!number || chats > 0, "Tidak ada tautan chat");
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
