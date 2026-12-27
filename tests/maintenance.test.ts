import { afterEach, expect, it, vi } from "vitest";
import { websitePackages } from "../src/config/pricing";
import * as maintenance from "../src/config/maintenance";
import { estimate, type EstimateInput } from "../src/lib/pricing";

const company = {
  serviceId: "company-profile",
  mode: "bundle",
  careId: "business",
} as const;
const store = { ...company, serviceId: "toko-online", careId: "pro" } as const;

function simulatePromo() {
  vi.spyOn(maintenance, "promoRatesApproved", "get").mockReturnValue(true);
}
afterEach(() => vi.restoreAllMocks());

it.each([
  [
    "H1",
    company,
    "fixed",
    250_000,
    2_250_000,
    300_000,
    4_050_000,
    1_125_000,
    2_925_000,
  ],
  [
    "H2",
    store,
    "fixed",
    550_000,
    4_950_000,
    500_000,
    7_950_000,
    2_475_000,
    5_475_000,
  ],
] as const)(
  "%s applies the default six months and calculates DP on net development",
  (
    _,
    input,
    kind,
    discount,
    serviceNet,
    monthlyCare,
    total,
    developmentDP,
    dueAtStart,
  ) => {
    simulatePromo();
    expect(estimate(input)).toMatchObject({
      kind,
      discount,
      serviceNet,
      monthlyCare,
      prepaidCare: monthlyCare * 6,
      total,
      developmentDP,
      dueAtStart,
      laterPayments: [developmentDP],
    });
  },
);

it.each([company, store])(
  "requests a quote without unapproved savings for $serviceId",
  (input) => {
    const result = estimate(input);
    expect(result).toMatchObject({
      kind: "quote",
      discount: 0,
      total: null,
      developmentDP: null,
      dueAtStart: null,
      laterPayments: [],
    });
    expect(result.notes.join(" ")).toContain("Minta penawaran paket");
    expect(result.notes.join(" ")).not.toMatch(/hemat|diskon|%/i);
  },
);

it.each([
  [3, 125_000],
  [6, 250_000],
  [12, 375_000],
] as const)(
  "charges upgraded Care in full for %i months",
  (months, discount) => {
    simulatePromo();
    const result = estimate({ ...company, months, careId: "pro" });
    expect(result).toMatchObject({
      discount,
      prepaidCare: 500_000 * months,
      monthlyCare: 500_000,
      total: 2_500_000 - discount + 500_000 * months,
    });
  },
);

it.each([
  { months: 1 },
  { months: "6" },
  { months: null },
  { careId: "basic" },
  { careId: "invalid" },
  { careId: undefined },
  { serviceId: "web-app" },
  { ...store, careId: "business" },
])("rejects invalid bundles before quoting %o", (options) => {
  expect(() => estimate({ ...company, ...options } as EstimateInput)).toThrow(
    RangeError,
  );
});

it.each([
  ["basic", 150_000],
  ["business", 300_000],
  ["pro", 500_000],
  ["custom", 1_000_000],
] as const)(
  "charges standalone %s monthly without DP",
  (careId, monthlyCare) => {
    expect(
      estimate({ mode: "care", serviceId: "landing-page", careId }),
    ).toMatchObject({
      kind: careId === "custom" ? "from" : "fixed",
      serviceNet: 0,
      developmentDP: 0,
      prepaidCare: monthlyCare,
      monthlyCare,
      total: monthlyCare,
      dueAtStart: monthlyCare,
      laterPayments: [],
    });
  },
);

it.each(websitePackages)(
  "balances payments for the service and Care for $id",
  ({ id, minimumCare }) => {
    simulatePromo();
    for (const months of [3, 6, 12] as const) {
      const result = estimate({
        mode: "bundle",
        serviceId: id,
        careId: minimumCare,
        months,
      });
      if (result.dueAtStart === null)
        throw new Error("Missing initial payment");
      expect(result.total).toBe(
        result.laterPayments.reduce((sum, n) => sum + n, result.dueAtStart),
      );
      expect(result.laterPayments.every((n) => n >= 0)).toBe(true);
    }
  },
);

it("precharges the full selected term for standalone Care and enforces the minimum", () => {
  const input = {
    mode: "care",
    serviceId: "company-profile",
    months: 3,
  } as const;
  expect(estimate({ ...input, careId: "business" })).toMatchObject({
    total: 900_000,
    dueAtStart: 900_000,
    developmentDP: 0,
    laterPayments: [],
  });
  expect(() => estimate({ ...input, careId: "basic" })).toThrow(RangeError);
});
