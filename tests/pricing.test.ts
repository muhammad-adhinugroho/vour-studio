import { describe, expect, it } from "vitest";
import { websitePackages } from "../src/config/pricing";
import {
  estimate,
  developmentPayments,
  formatRupiah,
} from "../src/lib/pricing";

describe("Website Only", () => {
  it.each([
    ["W1", "landing-page", 500_000, 250_000, [250_000]],
    ["W5", "toko-online", 5_500_000, 2_200_000, [1_650_000, 1_650_000]],
  ] as const)("%s — %s", (_, serviceId, total, dp, laterPayments) => {
    expect(estimate({ serviceId, mode: "service" })).toMatchObject({
      kind: "fixed",
      serviceNet: total,
      discount: 0,
      infrastructure: 0,
      prepaidCare: 0,
      total,
      developmentDP: dp,
      dueAtStart: dp,
      laterPayments,
      annualRenewal: 0,
      monthlyCare: 0,
    });
  });

  it("prices all six packages and recommends only Company Profile", () => {
    expect(
      websitePackages.map(({ id, recommended }) => [
        id,
        estimate({ serviceId: id, mode: "service" }).total,
        recommended,
      ]),
    ).toEqual([
      ["landing-page", 500_000, false],
      ["personal-portfolio", 750_000, false],
      ["company-profile", 1_500_000, true],
      ["katalog-produk", 2_000_000, false],
      ["booking-reservasi", 3_000_000, false],
      ["toko-online", 5_500_000, false],
    ]);
  });

  it.each(["", "constructor", "unknown"])(
    "rejects invalid id %s",
    (serviceId) => {
      expect(() => estimate({ serviceId, mode: "service" })).toThrow();
    },
  );

  it("rejects unsupported combinations", () => {
    const serviceId = "landing-page";
    expect(() => estimate({ serviceId, mode: "online" })).toThrow();
    expect(() =>
      estimate({ serviceId, mode: "service", careId: "pro" }),
    ).toThrow();
  });

  it("formats whole rupiah", () => {
    expect(formatRupiah(5_500_000)).toMatch(/^Rp\s?5\.500\.000$/);
  });
});

describe("development payments", () => {
  it.each([
    [4_999_999, 2_500_000, [2_499_999]],
    [5_000_000, 2_500_000, [2_500_000]],
    [5_000_001, 2_000_000, [1_500_000, 1_500_001]],
    [5_000_005, 2_000_002, [1_500_002, 1_500_001]],
    [14_999_999, 6_000_000, [4_500_000, 4_499_999]],
    [15_000_000, 6_000_000, [4_500_000, 4_500_000]],
    [15_000_001, 4_500_000, [6_000_000, 4_500_001]],
    [15_000_007, 4_500_002, [6_000_003, 4_500_002]],
    [15_000_005, 4_500_002, [6_000_002, 4_500_001]],
  ] as const)("reconciles %i rupiah", (net, dp, later) => {
    const { developmentDP, laterPayments } = developmentPayments(net);
    expect(developmentDP).toBe(dp);
    expect(laterPayments).toEqual(later);
    expect(
      laterPayments.reduce((sum, amount) => sum + amount, developmentDP),
    ).toBe(net);
  });

  it.each([-1, 0.5, NaN, Infinity])("rejects invalid net %s", (net) => {
    expect(() => developmentPayments(net)).toThrow();
  });
});
