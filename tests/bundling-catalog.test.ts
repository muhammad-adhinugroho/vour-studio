import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { BundleOffer } from "../src/components/home/bundling-catalog";
import * as maintenance from "../src/config/maintenance";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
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
