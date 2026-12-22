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
