import { afterEach, expect, it, vi } from "vitest";
import * as maintenance from "../src/config/maintenance";
import {
  changeWebsite,
  estimateOrder,
  findWebsite,
  newOrder,
  orderContext,
} from "../src/lib/order";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

afterEach(() => vi.restoreAllMocks());

const company = findWebsite("company-profile")!;
const shop = findWebsite("toko-online")!;

it("starts with the service price and its deposit", () => {
  expect(estimateOrder(newOrder(company))).toMatchObject({
    total: 1_500_000,
    dueAtStart: 750_000,
  });
});

it("keeps Care unpriced until bundle rates are approved", () => {
  const order = newOrder(company, true);
  expect(estimateOrder(order).total).toBeNull();
  expect(buildWhatsAppLink(orderContext(order)).message).toContain(
    "Boleh saya minta penawaran paket?",
  );
  vi.spyOn(maintenance, "promoRatesApproved", "get").mockReturnValue(true);
  expect(estimateOrder(order)).toMatchObject({
    discount: 150_000,
    total: 3_150_000,
    dueAtStart: 2_475_000,
  });
});

it("keeps client responsibility clear when adding Care", () => {
  const order = newOrder(company, true);
  const { message } = buildWhatsAppLink(orderContext(order));
  expect(message).toContain("Saya menyiapkan domain dan hosting sendiri.");
  expect(message).not.toMatch(/perpanjangan|infrastruktur/i);
});

it("raises Care to the new package minimum", () => {
  const order = newOrder(company, true);
  expect(changeWebsite(order, shop)).toMatchObject({
    serviceId: "toko-online",
    careId: "pro",
  });
  expect(estimateOrder(changeWebsite(order, shop)).care?.id).toBe("pro");
});
