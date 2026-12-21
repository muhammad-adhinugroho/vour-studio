import { describe, expect, it } from "vitest";
import { estimate, type EstimateInput } from "../src/lib/pricing";

const company = {
  serviceId: "company-profile",
  mode: "online",
  ownsDomain: false,
  hosting: "none",
} as const;

describe("Siap Online", () => {
  it.each([
    ["W2", false, "none", 350_000, 1_850_000, 1_100_000],
    ["W3", true, "none", 150_000, 1_650_000, 900_000],
    ["W4", false, "compatible", 200_000, 1_700_000, 950_000],
    ["both owned", true, "compatible", 0, 1_500_000, 750_000],
  ] as const)(
    "%s — Company Profile",
    (_, ownsDomain, hosting, infrastructure, total, dueAtStart) => {
      expect(estimate({ ...company, ownsDomain, hosting })).toMatchObject({
        kind: "fixed",
        infrastructure,
        annualRenewal: infrastructure,
        total,
        developmentDP: 750_000,
        dueAtStart,
        laterPayments: [750_000],
      });
    },
  );

  it("W6 — charges minimum Dynamic hosting upfront without changing installments", () => {
    const result = estimate({ ...company, serviceId: "toko-online" });
    expect(result).toMatchObject({
      kind: "from",
      infrastructure: 850_000,
      annualRenewal: 850_000,
      total: 6_350_000,
      developmentDP: 2_200_000,
      dueAtStart: 3_050_000,
      laterPayments: [1_650_000, 1_650_000],
    });
    expect(result.notes.join(" ")).toMatch(/provider|penyedia/i);
  });

  it.each([
    { cms: true },
    { backend: true },
    { serviceId: "booking-reservasi" },
  ])("requires Dynamic for %o", (options) => {
    expect(
      estimate({ ...company, ...options, ownsDomain: true }),
    ).toMatchObject({
      kind: "from",
      infrastructure: 650_000,
      annualRenewal: 650_000,
    });
  });

  it("separates service only from the full simulation for unknown assets", () => {
    const result = estimate({
      serviceId: "toko-online",
      mode: "online",
      hosting: "unknown",
    });
    expect(result).toMatchObject({
      kind: "fixed",
      total: 5_500_000,
      dueAtStart: 2_200_000,
      annualRenewal: 0,
      alternative: {
        kind: "from",
        total: 6_350_000,
        dueAtStart: 3_050_000,
        annualRenewal: 850_000,
      },
    });
  });

  it.each([true, false])(
    "quotes replacement separately for unverified hosting (ownsDomain=%s)",
    (ownsDomain) => {
      const result = estimate({
        ...company,
        ownsDomain,
        hosting: "unverified",
      });
      const domain = ownsDomain ? 0 : 200_000;
      expect(result.notes.join(" ")).toMatch(/kompatibilitas|diperiksa/i);
      expect(result).toMatchObject({
        infrastructure: domain,
        annualRenewal: domain,
        dueAtStart: 750_000 + domain,
        alternative: {
          infrastructure: domain + 150_000,
          annualRenewal: domain + 150_000,
          dueAtStart: 900_000 + domain,
        },
      });
    },
  );

  it.each([
    { hosting: "invalid" },
    { ownsDomain: "false" },
    { months: 6 },
    { careId: "pro" },
    { cms: 1 },
    { mode: "service" },
  ])("rejects %o", (options) => {
    expect(() => estimate({ ...company, ...options } as EstimateInput)).toThrow(
      RangeError,
    );
  });
});

it("keeps an owned domain and marks only the Dynamic replacement as a minimum", () => {
  const result = estimate({
    ...company,
    ownsDomain: true,
    hosting: "unverified",
    cms: true,
  });
  expect(result).toMatchObject({
    requiredHosting: "dynamic",
    kind: "fixed",
    annualRenewal: 0,
    total: 1_500_000,
  });
  expect(result.alternative).toMatchObject({
    kind: "from",
    annualRenewal: 650_000,
    total: 2_150_000,
    dueAtStart: 1_400_000,
  });
});
