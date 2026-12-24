import "server-only";
import { z } from "zod";
import { customPackages, websitePackages } from "@/config/pricing";
import {
  image,
  publication,
  selectPublished,
  sourcesIn,
  text,
  type Source,
} from "./publications";

const packages = [...websitePackages, ...customPackages];

const projectSchema = publication.extend({
  tagline: text,
  // Horizontal focus for the tall crop. Covers always align to their top edge.
  coverFocus: z
    .string()
    .regex(/^\d{1,3}%$/)
    .default("50%"),
  featuredOrder: z.int().positive(),
  kind: z.enum(["concept", "portfolio"]),
  service: z.enum(["website", "web-app", "pwa", "mobile"]),
  industry: text,
  features: z.array(z.strictObject({ title: text, description: text })).min(1),
  // Sections of the page that show how the features look.
  screens: z
    .array(
      z.strictObject({ src: image, alt: text, title: text, caption: text }),
    )
    .default([]),
  // The package a client would order for something similar.
  package: z.enum(packages.map(({ id }) => id)),
  // Set only when the owner approved a public link to the live site.
  url: z.url({ protocol: /^https$/ }).optional(),
  // Leave empty when the technology has not been confirmed.
  stack: z.array(text).default([]),
  year: z.int().min(1000).max(9999).optional(),
});

export type Project = z.infer<typeof projectSchema>;

export function projectSources() {
  return sourcesIn("content/projects");
}

export function publishedProjects() {
  return selectPublishedProjects(projectSources()).sort(editorialOrder);
}

export function selectPublishedProjects(sources: Source[], cutoff?: number) {
  return selectPublished(sources, projectSchema, cutoff).map(
    (item) => item.metadata,
  );
}

/** What a similar project costs. Custom packages only have a starting price. */
export function closestPackage(project: Project) {
  const item = packages.find(({ id }) => id === project.package)!;
  const custom = customPackages.some(({ id }) => id === item.id);
  return {
    ...item,
    custom,
    href: custom ? "/#harga-custom" : "/#harga-website",
  };
}

function editorialOrder(a: Project, b: Project) {
  return a.featuredOrder - b.featuredOrder || a.slug.localeCompare(b.slug);
}

export function featuredProjects(projects: Project[]) {
  return projects
    .filter((project) => project.featured)
    .sort(editorialOrder)
    .slice(0, 6);
}
