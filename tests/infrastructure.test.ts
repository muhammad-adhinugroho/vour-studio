import { expect, it } from "vitest";
import { websitePackages } from "../src/config/pricing";
import { estimate, type EstimateInput } from "../src/lib/pricing";

it.each(websitePackages)("charges only the service for $id", (pkg) => {
  const bill = estimate({ mode: "service", serviceId: pkg.id });
  expect(bill.total).toBe(pkg.price);
  expect(bill.dueAtStart).toBe(bill.developmentDP);
  expect(bill.notes.join(" ")).toContain(
    "hostingNote" in pkg && pkg.hostingNote
      ? pkg.hostingNote
      : "Domain dan hosting kamu siapkan sendiri",
  );
});

it.each([
  { mode: "online", ownsDomain: false, hosting: "none" },
  { mode: "infrastructure", ownsDomain: false, hosting: "none" },
  { mode: "bundle", careId: "business", hosting: "unknown" },
  { mode: "service", ownsDomain: true },
  { mode: "service", hosting: "compatible" },
])("rejects outdated pricing requests %o", (legacy) => {
  expect(() =>
    estimate({ serviceId: "company-profile", ...legacy } as EstimateInput),
  ).toThrow(RangeError);
});
