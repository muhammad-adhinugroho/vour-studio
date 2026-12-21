import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { WebsiteCatalog } from "../src/components/home/website-catalog";
import { websitePackages, websiteTerms } from "../src/config/pricing";
import { formatRupiah } from "../src/lib/pricing";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

it("serves six packages with their scope and contextual chat before hydration", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  expect(html.match(/Rekomendasi/g)).toHaveLength(1);
  const websitePanel = html.split('role="tabpanel"')[1];
  const cards = websitePanel.split("<article").slice(1);
  expect(cards).toHaveLength(6);
  websitePackages.forEach((item, i) => {
    const card = cards[i].split("</article>")[0].replaceAll("&amp;", "&");
    expect(card.includes("Rekomendasi")).toBe(item.recommended);
    for (const text of [
      item.name,
      formatRupiah(item.price),
      websiteTerms.payment,
      ...item.initialQuota,
      ...item.included,
      ...item.excluded,
    ])
      expect(card).toContain(text);
    const chat = buildWhatsAppLink({ type: "website", serviceId: item.id });
    expect(card).toContain(chat.href ?? chat.message);
  });
  expect(cards[0]).toContain(formatRupiah(250000));
  expect(cards[5]).toContain(formatRupiah(2200000));
  expect(cards[5].split(formatRupiah(1650000))).toHaveLength(3);
});

it("links to Student Pack once after all three catalog panels", () => {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  expect(html.match(/href="\/student-pack"/g)).toHaveLength(1);
  expect(html.lastIndexOf('href="/student-pack"')).toBeGreaterThan(
    html.lastIndexOf('role="tabpanel"'),
  );
  expect(html).toContain("Mulai " + formatRupiah(300000));
});
