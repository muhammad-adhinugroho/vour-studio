import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { WebsiteCatalog } from "../src/components/home/website-catalog";
import { websitePackages, websiteTerms } from "../src/config/pricing";
import { formatRupiah } from "../src/lib/pricing";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

const blocks = ["harga-website", "harga-custom", "maintenance", "paket-hemat"];

it("lists every price block on one page in buying order", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  const positions = blocks.map((id) => html.indexOf(`<section id="${id}"`));
  expect(positions).not.toContain(-1);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
  expect(html).not.toMatch(
    /harga-domain|siap-online|Siap Online|Domain &amp; hosting|Perpanjangan per tahun/,
  );
  expect(html).not.toContain('role="tab"');
});

it("serves six packages with their scope and an order link before hydration", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  const marked = html
    .split('<section id="')
    .filter((block) => block.includes("Rekomendasi"))
    .map((block) => block.split('"')[0]);
  expect(marked).toEqual(["harga-website", "harga-custom", "maintenance"]);
  expect(html.match(/Rekomendasi/g)).toHaveLength(3);
  const cards = html
    .split('id="harga-website"')[1]
    .split('id="harga-custom"')[0]
    .split("<article")
    .slice(1);
  expect(cards).toHaveLength(6);
  websitePackages.forEach((item, i) => {
    const card = cards[i].split("</article>")[0].replaceAll("&amp;", "&");
    const words = card.replaceAll(/<[^>]+>/g, "");
    expect(card.includes("Rekomendasi")).toBe(item.recommended);
    const revisionText =
      "revisionsLabel" in item && item.revisionsLabel
        ? item.revisionsLabel
        : `Revisi minor ${"minorRevisions" in item ? item.minorRevisions : 0}x`;
    for (const text of [
      item.name,
      formatRupiah(item.price),
      websiteTerms.payment,
      revisionText,
      ...item.included,
      ...item.excluded,
    ])
      expect(words).toContain(text);
    if (
      "includesInitialInfrastructure" in item &&
      item.includesInitialInfrastructure
    ) {
      expect(words).not.toContain("Di luar paketDomain dan hosting");
    }
    expect(words).not.toMatch(
      /Kuota awal|Butuh hosting|hosting kamu siapkan sendiri|putaran/,
    );
    const chat = buildWhatsAppLink({ type: "website", serviceId: item.id });
    expect(card).toContain(
      `href="${chat.href ?? "/kontak?service=" + item.id}"`,
    );
    expect(card).toContain(`data-order="${item.id}"`);
  });
  expect(cards[0]).toContain(formatRupiah(250000));
  expect(cards[0]).toContain(
    "Termasuk domain 1 tahun dan hosting bulan pertama. Perpanjangan hosting mulai bulan ke-2 dan perpanjangan domain tahun berikutnya ditanggung klien.",
  );
  const websiteBlock = html
    .split('id="harga-website"')[1]
    .split('id="harga-custom"')[0];
  expect(websiteBlock).toContain(
    "Termasuk domain 1 tahun dan hosting bulan pertama. Perpanjangan hosting mulai bulan ke-2 dan perpanjangan domain tahun berikutnya ditanggung klien.",
  );
  expect(cards[5]).toContain(formatRupiah(2200000));
  expect(cards[5].split(formatRupiah(1650000))).toHaveLength(3);
});

it("links to Student Pack once after the last price block", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  expect(html.match(/href="\/student-pack"/g)).toHaveLength(1);
  expect(html.lastIndexOf('href="/student-pack"')).toBeGreaterThan(
    html.indexOf('id="paket-hemat"'),
  );
  expect(html).toContain("Mulai " + formatRupiah(300000));
});

it("puts the features first, then the order button, then the underlined buttons", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  const cards = html
    .split('id="harga-website"')[1]
    .split('id="harga-custom"')[0]
    .split("<article")
    .slice(1);
  for (const card of cards) {
    const order = ["lucide-badge-check", "data-order=", "Lihat rincian"].map(
      (text) => card.indexOf(text),
    );
    expect(order).not.toContain(-1);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  }
});

it("opens a live example website in a new tab instead of a project page", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  expect(html).not.toContain('href="/projects/');
  const cards = html
    .split('id="harga-website"')[1]
    .split('id="harga-custom"')[0]
    .split("<article")
    .slice(1);
  const examples = cards.map(
    (card) =>
      card.match(
        /<a href="(https:[^"]+)" target="_blank" rel="noopener"[^>]*><span>Lihat konsep/,
      )?.[1] ?? null,
  );
  // Toko Online has no example website yet.
  expect(websitePackages.map((item, i) => [item.id, examples[i]])).toEqual([
    ["landing-page", "https://gotravel-landing-page.vercel.app"],
    ["personal-portfolio", "https://adhinugroho.tech"],
    ["company-profile", "https://agency-ai-six-black.vercel.app"],
    ["katalog-produk", "https://bakalkopi.vour.dev"],
    ["booking-reservasi", "https://restro-nine-psi.vercel.app"],
    ["toko-online", null],
  ]);
  expect(html.match(/Lihat konsep/g)).toHaveLength(5);
});
