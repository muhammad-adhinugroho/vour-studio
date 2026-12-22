import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import {
  BundleOffer,
  CareCatalog,
} from "../src/components/home/bundling-catalog";
import * as maintenance from "../src/config/maintenance";
import { formatRupiah } from "../src/lib/pricing";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

it("lists every Care tier per month with its terms", () => {
  const html = renderToStaticMarkup(createElement(CareCatalog));
  expect(html.split("<article")).toHaveLength(maintenance.carePlans.length + 1);
  for (const plan of maintenance.carePlans)
    expect(html).toContain(formatRupiah(plan.monthly));
  for (const text of maintenance.careTerms) expect(html).toContain(text);
  expect(html).not.toMatch(/DP jasa/);
});

it("asks for a quotation until the owner approves the bundle rates", () => {
  // The prepared chat message is percent-encoded, so only visible text counts.
  const offer = () =>
    renderToStaticMarkup(createElement(BundleOffer)).replace(
      /href="[^"]*"/g,
      "",
    );
  expect(offer()).toContain("Minta penawaran paket");
  expect(offer()).not.toMatch(/diskon|<del|<s>|%/i);
  vi.spyOn(maintenance, "promoRatesApproved", "get").mockReturnValue(true);
  expect(offer()).toContain("Diskon jasa website 10%");
  expect(offer()).not.toContain("Minta penawaran paket");
});
