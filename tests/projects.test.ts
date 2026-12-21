import { readFileSync } from "node:fs";
import { expect, it, vi } from "vitest";
import { selectPublishedProjects } from "../src/lib/projects";

vi.mock("server-only", () => ({}));

const example = readFileSync("content/projects/arunika-living.mdx", "utf8");
const cutoff = Date.parse("2026-01-01T00:00:00Z");

function project(slug: string, published: boolean, at: string) {
  return {
    path: slug + ".mdx",
    source: example
      .replace(/^slug:.*/m, "slug: " + slug)
      .replace(/^published:.*/m, "published: " + published)
      .replace(/^publishedAt:.*/m, "publishedAt: " + at),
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
  const draft = project("arunika-living", false, "2025-01-01T00:00:00Z");
  expect(() =>
    selectPublishedProjects(
      [
        { path: "arunika-living.mdx", source: example },
        { ...draft, path: "copy.mdx" },
      ],
      cutoff,
    ),
  ).toThrow(/Slug duplikat "arunika-living".*arunika-living\.mdx.*copy\.mdx/);
});

it("rejects publication times without a time zone", () => {
  expect(() =>
    selectPublishedProjects(
      [project("local", true, "2025-01-01T00:00:00")],
      cutoff,
    ),
  ).toThrow(/local\.mdx:.*publishedAt/s);
});
