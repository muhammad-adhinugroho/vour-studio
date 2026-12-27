import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { WebsiteCatalog } from "../src/components/home/website-catalog";
import { websitePackages, websiteTerms } from "../src/config/pricing";
import { formatRupiah } from "../src/lib/pricing";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

const blocks = ["harga-website", "harga-custom", "paket-hemat"];

it("lists every price block on one page in buying order", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  const positions = blocks.map((id) => html.indexOf(`<section id="${id}"`));
  expect(positions).not.toContain(-1);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
  expect(html).not.toMatch(
    /harga-domain|siap-online|Siap Online|Domain &amp; hosting|Perpanjangan per tahun|Perawatan setelah online|id="maintenance"/,
  );
  expect(html).not.toContain('role="tab"');
});

it("serves four packages with their scope and an order link before hydration", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  const marked = html
    .split('<section id="')
    .filter((block) => block.includes("Rekomendasi"))
    .map((block) => block.split('"')[0]);
  expect(marked).toEqual(["harga-website", "harga-custom"]);
  expect(html.match(/Rekomendasi/g)).toHaveLength(2);
  const cards = html
    .split('id="harga-website"')[1]
    .split('id="harga-custom"')[0]
    .split("<article")
    .slice(1);
  expect(cards).toHaveLength(4);
  websitePackages.forEach((item, i) => {
    const card = cards[i].split("</article>")[0].replaceAll("&amp;", "&");
    const words = card.replaceAll(/<[^>]+>/g, "");
    const plain = card.replaceAll(/<[^>]+>/g, " ").replaceAll(/\s+/g, " ");
    expect(card.includes("Rekomendasi")).toBe(item.recommended);
    const revisionText =
      "revisionsLabel" in item && item.revisionsLabel
        ? item.revisionsLabel
        : `Revisi minor ${"minorRevisions" in item ? item.minorRevisions : 0}x`;
    expect(plain).toContain(revisionText);
    for (const text of [
      item.name,
      formatRupiah(item.price),
      websiteTerms.payment,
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
    "Termasuk domain .my.id / .biz.id dan hosting selama 1 tahun pertama. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
  );
  const websiteBlock = html
    .split('id="harga-website"')[1]
    .split('id="harga-custom"')[0];
  expect(websiteBlock).toContain(
    "Termasuk domain .my.id / .biz.id dan hosting selama 1 tahun pertama. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
  );
  expect(cards[0]).toContain(
    "Halaman promosi satu halaman untuk campaign, produk, atau event.",
  );
  expect(cards[0]).toContain(
    "Cocok untuk: Campaign iklan, launching produk, event, jasa personal",
  );
  expect(cards[1]).toContain(formatRupiah(600000));
  expect(cards[1]).toContain(
    "Tampilkan karya terbaik Anda dengan website portfolio yang elegan dan profesional.",
  );
  expect(cards[1]).toContain(
    "Cocok untuk: Freelancer, desainer, fotografer, arsitek, kreator konten",
  );
  expect(cards[1].replaceAll("&amp;", "&")).toContain(
    "Termasuk domain .com dan hosting selama 1 tahun pertama. Materi projects (gambar & teks) disediakan klien. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
  );
  expect(websiteBlock.replaceAll("&amp;", "&")).toContain(
    "Termasuk domain .com dan hosting selama 1 tahun pertama. Materi projects (gambar & teks) disediakan klien. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
  );
  expect(cards[2]).toContain(formatRupiah(1250000));
  expect(cards[2]).toContain(
    "Bangun kesan profesional perusahaan dengan website yang informatif dan mudah dikelola. Dilengkapi CMS agar konten bisa diedit sendiri tanpa coding.",
  );
  expect(cards[2]).toContain(
    "Cocok untuk: Perusahaan, CV/PT, UMKM, kontraktor, jasa logistik",
  );
  expect(cards[2].replaceAll("&amp;", "&")).toContain(
    "Termasuk domain .com dan hosting selama 1 tahun pertama. Materi konten (teks, foto, & logo) disediakan klien. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
  );
  expect(websiteBlock.replaceAll("&amp;", "&")).toContain(
    "Termasuk domain .com dan hosting selama 1 tahun pertama. Materi konten (teks, foto, & logo) disediakan klien. Perpanjangan domain dan hosting pada tahun berikutnya ditanggung klien.",
  );
  expect(cards[3]).toContain(formatRupiah(2200000));
  expect(cards[3].split(formatRupiah(1650000))).toHaveLength(3);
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
    ["toko-online", null],
  ]);
  expect(html.match(/Lihat konsep/g)).toHaveLength(3);
});
