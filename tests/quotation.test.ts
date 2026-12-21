import { expect, it } from "vitest";
import { estimate } from "../src/lib/pricing";

it.each([
  ["custom-website", 3_500_000, [14, 21], 2, 30],
  ["web-app", 7_500_000, [21, 35], 3, 60],
  ["pwa", 9_500_000, [25, 40], 3, 60],
  ["mobile", 12_000_000, [30, 45], 3, 90],
] as const)(
  "returns only a starting price for %s",
  (serviceId, price, workingDays, developmentRevisions, warrantyDays) => {
    expect(estimate({ mode: "service", serviceId })).toMatchObject({
      kind: "from",
      infrastructurePending: true,
      serviceNet: price,
      total: price,
      developmentDP: null,
      dueAtStart: null,
      laterPayments: [],
      service: {
        id: serviceId,
        workingDays,
        developmentRevisions,
        warrantyDays,
      },
      terms: { designRevisions: 2 },
    });
  },
);

it("keeps the audited upgrade under PWA with its own minimum and limits", () => {
  const pwa = estimate({ mode: "service", serviceId: "pwa" });
  const upgrade = estimate({ mode: "service", serviceId: "pwa-upgrade" });
  expect(upgrade).toMatchObject({
    kind: "from",
    infrastructurePending: true,
    serviceNet: 2_000_000,
    total: 2_000_000,
    developmentDP: null,
    dueAtStart: null,
    laterPayments: [],
    service: {
      workingDays: [5, 10],
      warrantyDays: 14,
      included: expect.arrayContaining([expect.stringMatching(/audit/i)]),
      excluded: expect.arrayContaining([expect.stringMatching(/push/i)]),
    },
  });
  expect(pwa).toMatchObject({ service: { upgrade: upgrade.service } });
});

it("leaves unspecified custom needs unpriced", () => {
  expect(estimate({ mode: "service", serviceId: "custom" })).toMatchObject({
    kind: "quote",
    serviceNet: null,
    total: null,
    developmentDP: null,
    dueAtStart: null,
    laterPayments: [],
  });
});

it.each([
  ["Basic", "student-basic", 300_000, [1, 1], 3, 1, 1],
  ["S1", "student-plus", 500_000, [1, 2], 7, 3, 2],
] as const)(
  "%s is prepaid without a second deposit",
  (_, serviceId, price, workingDays, supportDays, crudExamples, roles) => {
    expect(estimate({ mode: "student", serviceId })).toMatchObject({
      kind: "fixed",
      serviceNet: price,
      total: price,
      dueAtStart: price,
      developmentDP: 0,
      laterPayments: [],
      discount: 0,
      infrastructure: 0,
      prepaidCare: 0,
      service: { workingDays, supportDays, crudExamples, roles },
    });
  },
);

it.each([
  { mode: "student", serviceId: "landing-page" },
  { mode: "service", serviceId: "student-basic" },
  { mode: "student", serviceId: "student-plus", months: 6 },
  { mode: "student", serviceId: "student-basic", ownsDomain: false },
  { mode: "service", serviceId: "pwa", hosting: "none" },
  { mode: "online", serviceId: "web-app", hosting: "none", ownsDomain: false },
] as const)("rejects mismatched options %o", (input) => {
  expect(() => estimate(input)).toThrow(RangeError);
});
