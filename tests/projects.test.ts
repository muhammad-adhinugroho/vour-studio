import { expect, it, vi } from "vitest";
import { selectPublishedProjects } from "../src/lib/projects";

vi.mock("server-only", () => ({}));

const cutoff = Date.parse("2026-01-01T00:00:00Z");

function project(slug: string, published: boolean, at: string) {
  return {
    path: slug + ".mdx",
    source: `---
slug: ${slug}
title: Contoh interior
summary: Profil studio interior
cover: /images/arunika-living.webp
coverAlt: Ilustrasi kursi dan lampu
published: ${published}
publishedAt: "${at}"
featured: true
featuredOrder: 1
kind: concept
service: website
industry: Interior
features: [Galeri]
stack: [Next.js]
---
`,
  };
}

it("publishes only approved concepts at or before the build instant", () => {
  const projects = selectPublishedProjects(
    [
      project("public", true, "2026-01-01T07:00:00+07:00"),
      project("scheduled", true, "2026-01-01T00:00:01Z"),
      project("draft", false, "2025-01-01T00:00:00Z"),
    ],
    cutoff,
  );
  expect(projects.map((project) => project.slug)).toEqual(["public"]);
});

it("reports both sources of a duplicate slug even for a draft", () => {
  const draft = project("interior", false, "2025-01-01T00:00:00Z");
  expect(() =>
    selectPublishedProjects(
      [
        project("interior", true, "2025-01-01T00:00:00Z"),
        { ...draft, path: "copy.mdx" },
      ],
      cutoff,
    ),
  ).toThrow(/Slug duplikat "interior".*interior\.mdx.*copy\.mdx/);
});

it("rejects publication times without a time zone", () => {
  expect(() =>
    selectPublishedProjects(
      [project("local", true, "2025-01-01T00:00:00")],
      cutoff,
    ),
  ).toThrow(/local\.mdx:.*publishedAt/s);
});
