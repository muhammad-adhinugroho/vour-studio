import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { CustomCatalog } from "../src/components/home/custom-catalog";
import {
  customPackages,
  customServices,
  customTerms,
} from "../src/config/pricing";
import { formatRupiah } from "../src/lib/pricing";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

afterEach(() => vi.unstubAllEnvs());

it("shows four custom cards and keeps the upgrade inside PWA", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "");
  const html = renderToStaticMarkup(createElement(CustomCatalog));
  const cards = html.split("<article").slice(1);
  expect(cards).toHaveLength(4);
  expect(html).toContain(customTerms.quotation);
  expect(html).not.toMatch(/wa\.me|iOS|Rp\s*0|DP jasa|Pelunasan/);
  customPackages.forEach((item, index) => {
    const card = cards[index].replaceAll("&amp;", "&");
    expect(card).toContain(item.name);
    expect(card.includes("Upgrade PWA")).toBe(item.id === "pwa");
    expect(card).toContain(`>${item.developmentRevisions}x<`);
    expect(card).not.toContain("putaran");
    for (const service of item.id === "pwa" ? [item, item.upgrade] : [item]) {
      expect(card.replace(/<[^>]*>/g, "")).toContain(
        "Mulai " + formatRupiah(service.price),
      );
      expect(card).toContain(service.workingDays.join("–") + " hari kerja");
      expect(card).toContain(service.warrantyDays + " hari kalender");
      for (const text of [...service.included, ...service.excluded])
        expect(card).toContain(text);
      expect(card).toContain(`href="/kontak?service=${service.id}"`);
    }
  });
});

it("links each discussion to its own service and starting price when WhatsApp is configured", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "081358927461");
  const html = renderToStaticMarkup(createElement(CustomCatalog));
  const links = [...html.matchAll(/href="(https:[^"]+)"/g)].map(
    ([, href]) => new URL(href),
  );
  // The chat sits in the dialog only, so a card keeps two actions.
  expect(links).toHaveLength(customServices.length);
  for (const service of customServices) {
    const text = buildWhatsAppLink({
      type: "custom",
      serviceId: service.id,
    }).message;
    expect(
      links.some(
        (link) =>
          link.origin === "https://wa.me" &&
          link.searchParams.get("text") === text,
      ),
    ).toBe(true);
  }
});
