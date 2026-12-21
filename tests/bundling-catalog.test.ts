import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { WebsiteCatalog } from "../src/components/home/website-catalog";
import * as maintenance from "../src/config/maintenance";
import { buildWhatsAppLink } from "../src/lib/whatsapp";
import { formatRupiah } from "../src/lib/pricing";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

function cards() {
  const html = renderToStaticMarkup(createElement(WebsiteCatalog));
  return html
    .split("<article")
    .slice(-3)
    .map((card) => card.split("</article>")[0]);
}

it("serves default estimates and messages without exposing unapproved promotions", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "");
  const [online, bundle, care] = cards();
  expect(online).toContain("Siap Online");
  for (const value of [1850000, 750000, 1100000, 350000])
    expect(online).toContain(formatRupiah(value));
  expect(bundle).toContain("Minta penawaran paket");
  expect(bundle).toContain("Care Business selama 6 bulan");
  expect(bundle).not.toMatch(/diskon|<del|<s>|DP jasa|Rp\s*0/i);
  expect(care).toContain("Maintenance");
  expect(care).toContain(maintenance.careTerms[0]);
  expect(care).not.toMatch(/DP jasa|Hosting|Durasi Care/);
  for (const card of [online, bundle, care])
    expect(card).toContain("Pratinjau pesan");
});

it("shows H1 with approved rates and a matching editable WhatsApp message", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "081358927461");
  vi.spyOn(maintenance, "promoRatesApproved", "get").mockReturnValue(true);
  const [, bundle] = cards();
  for (const value of [150000, 1350000, 675000, 2825000, 3500000])
    expect(bundle).toContain(formatRupiah(value));
  expect(bundle).not.toContain("Minta penawaran paket");
  const link = new URL(bundle.match(/href="([^"]+)"/)![1]);
  expect(link.searchParams.get("text")).toContain(
    "Tagihan awal " + formatRupiah(2825000),
  );
});

it("keeps known domain ownership in the message when hosting is uncertain", () => {
  const { message } = buildWhatsAppLink({
    type: "online",
    input: {
      serviceId: "company-profile",
      ownsDomain: true,
      hosting: "unknown",
    },
  });
  expect(message).toContain("Saya sudah punya domain.");
  expect(message).toContain("belum tahu status hosting");
  expect(message).toContain(formatRupiah(1_650_000));
});
