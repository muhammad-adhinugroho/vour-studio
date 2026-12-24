import { expect, it } from "vitest";
import { emptyBrief, initialBrief } from "../src/lib/brief";

it("keeps draft text but requires fresh consent when a catalog CTA replaces a project", () => {
  const catalog = {
    services: [
      {
        id: "custom",
        name: "Custom",
        packages: [
          { id: "web-app", name: "Web Application" },
          { id: "pwa", name: "PWA" },
        ],
      },
    ],
    projects: [
      {
        slug: "stockly",
        title: "Stockly",
        label: "Concept Project",
        service: "web-app",
      },
    ],
  };
  const project = initialBrief(
    catalog,
    new URLSearchParams("project=stockly"),
    null,
  );
  const stored = JSON.stringify({
    ...project,
    step: 2,
    submissionId: "previous",
    values: {
      ...emptyBrief,
      ...project.values,
      description: "Inventaris",
      consent: true,
    },
  });
  expect(
    initialBrief(catalog, new URLSearchParams("service=pwa"), stored),
  ).toMatchObject({
    source: "catalog",
    step: 0,
    submissionId: undefined,
    values: {
      service: "custom",
      packageId: "pwa",
      projectSlug: "",
      description: "Inventaris",
      consent: false,
    },
  });
});

const websites = {
  services: [
    {
      id: "website",
      name: "Website",
      packages: [{ id: "company-profile", name: "Company Profile" }],
    },
  ],
  projects: [],
};
const companyQuery = new URLSearchParams("service=company-profile");
const withCare = {
  serviceId: "company-profile",
  care: true,
  careId: "business",
  months: 6,
} as const;

it("carries the Care tier and duration from the order dialog into the brief", () => {
  const { values } = initialBrief(websites, companyQuery, null, withCare);
  expect(values).toMatchObject({
    packageId: "company-profile",
    extras: ["Care Business"],
    careMonths: "6 bulan",
  });
});

it("keeps a refreshed draft but follows a changed order", () => {
  const draft = initialBrief(websites, companyQuery, null, withCare);
  const stored = JSON.stringify({
    ...draft,
    step: 1,
    values: { ...draft.values, brand: "Rina", extras: ["Care Pro"] },
  });
  expect(initialBrief(websites, companyQuery, stored, withCare)).toMatchObject({
    step: 1,
    values: { extras: ["Care Pro"] },
  });
  expect(
    initialBrief(websites, companyQuery, stored, { ...withCare, months: 12 }),
  ).toMatchObject({
    step: 0,
    values: {
      brand: "Rina",
      extras: ["Care Business"],
      careMonths: "12 bulan",
    },
  });
  expect(
    initialBrief(websites, companyQuery, stored, { ...withCare, care: false })
      .values,
  ).toMatchObject({ brand: "Rina", extras: [], careMonths: "" });
});
