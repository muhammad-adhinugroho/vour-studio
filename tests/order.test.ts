import { afterEach, expect, it, vi } from "vitest";
import * as maintenance from "../src/config/maintenance";
import {
  changeWebsite,
  estimateOrder,
  findWebsite,
  newOrder,
  orderContext,
  rememberOrder,
  rememberedOrder,
} from "../src/lib/order";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const landing = findWebsite("landing-page")!;
const company = findWebsite("company-profile")!;

it("starts with the service price and its deposit", () => {
  expect(estimateOrder(newOrder(company))).toMatchObject({
    total: 2_500_000,
    dueAtStart: 1_250_000,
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
    discount: 250_000,
    total: 4_050_000,
    dueAtStart: 2_925_000,
  });
});

it("omits client-supplied hosting wording when adding Care to included packages", () => {
  const order = newOrder(company, true);
  const { message } = buildWhatsAppLink(orderContext(order));
  expect(message).not.toContain("Saya menyiapkan domain dan hosting sendiri.");
  expect(message).not.toMatch(/perpanjangan|infrastruktur/i);
});

it("raises Care to the new package minimum", () => {
  const order = newOrder(landing, true);
  expect(changeWebsite(order, company)).toMatchObject({
    serviceId: "company-profile",
    careId: "business",
  });
  expect(estimateOrder(changeWebsite(order, company)).care?.id).toBe(
    "business",
  );
});

function stubStorage() {
  const items = new Map<string, string>();
  vi.stubGlobal("sessionStorage", {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  });
  return items;
}

it("remembers the latest order for its own package only", () => {
  stubStorage();
  const order = { ...newOrder(company, true), months: 12 as const };
  rememberOrder(order);
  expect(rememberedOrder("company-profile")).toEqual(order);
  expect(rememberedOrder("landing-page")).toBeNull();
  expect(rememberedOrder(undefined)).toBeNull();
  rememberOrder(newOrder(company));
  expect(rememberedOrder("company-profile")?.care).toBe(false);
});

it.each([
  "{",
  "null",
  JSON.stringify({ ...newOrder(company, true), months: 5 }),
  JSON.stringify({ ...newOrder(company, true), careId: "basic" }),
])("ignores a damaged or ineligible order %#", (raw) => {
  const items = stubStorage();
  rememberOrder(newOrder(company, true));
  const [key] = items.keys();
  items.set(key, raw);
  expect(rememberedOrder("company-profile")).toBeNull();
});

it("keeps the brief usable when storage is blocked", () => {
  vi.stubGlobal("sessionStorage", {
    getItem() {
      throw new Error("blocked");
    },
    setItem() {
      throw new Error("blocked");
    },
  });
  expect(() => rememberOrder(newOrder(company, true))).not.toThrow();
  expect(rememberedOrder("company-profile")).toBeNull();
});
