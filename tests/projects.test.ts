import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { featuredProjects, selectPublishedProjects } from "../src/lib/projects";

vi.mock("server-only", () => ({}));

const cutoff = Date.parse("2026-01-01T00:00:00Z");

function project(slug: string, published: boolean, at: string) {
  return {
    path: slug + ".mdx",
    source: `---
slug: ${slug}
title: Contoh interior
summary: Profil studio interior
tagline: Profil studio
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

it("limits Home to six featured projects in editorial order with slug ties", () => {
  const projects = selectPublishedProjects(
    ["zulu", "echo", "alpha", "charlie", "delta", "bravo", "golf", "hotel"].map(
      (slug) => project(slug, true, "2025-01-01T00:00:00Z"),
    ),
    cutoff,
  );
  projects[0].featured = false;
  projects[1].featuredOrder = 2;
  projects[2].featuredOrder = 3;
  expect(featuredProjects(projects).map(({ slug }) => slug)).toEqual([
    "bravo",
    "charlie",
    "delta",
    "golf",
    "hotel",
    "echo",
  ]);
});

function linkedProjects(html: string) {
  return [...html.matchAll(/href="\/projects\/([^"]+)"/g)].map(
    (match) => match[1],
  );
}

const featured = [
  "gotravel",
  "bakal-kopi",
  "restro",
  "agency-ai",
  "tripzo",
  "estate",
];

const more = [
  "portal-ujian-bppp",
  "eod",
  "spmb-online",
  "lmp-global",
  "metaversus",
  "sso-btu",
  "hoobank",
  "vourdev-2025",
];

it("links all six concepts to published details from Home", async () => {
  const { default: Home } = await import("../src/app/page");
  const html = renderToStaticMarkup(createElement(Home));
  const showcase = html.split('id="projects"')[1].split("</section>")[0];
  expect(linkedProjects(showcase)).toEqual(featured);
  expect(showcase.match(/Concept Project/g)).toHaveLength(6);
  expect(showcase).toContain("Website kedai dengan menu dan pesan meja.");
  expect(showcase).toMatch(/href="\/projects"[^>]*>Lihat semua proyek/);
});

it("offers all service filters and links each concept once on the Projects page", async () => {
  const { default: Projects } = await import("../src/app/projects/page");
  const html = renderToStaticMarkup(createElement(Projects));
  for (const service of ["Semua", "Website", "Web App", "PWA", "Mobile App"]) {
    expect(html).toContain(service + "</label>");
  }
  expect(html).toContain("Tampilkan semua proyek");
  expect(linkedProjects(html)).toEqual([
    ...featured,
    ...more,
    "ruang-barber",
    "rona-coffee",
    "arunika-living",
    "stockly",
    "forma-supply",
    "nusa-goods",
  ]);
  // Work that exists outside this site is never presented as a concept.
  expect(html.match(/Portofolio/g)).toHaveLength(6);
});
