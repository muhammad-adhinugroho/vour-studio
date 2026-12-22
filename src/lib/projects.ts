import "server-only";
import { z } from "zod";
import {
  publication,
  selectPublished,
  sourcesIn,
  text,
  type Source,
} from "./publications";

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
  features: z.array(text).min(1),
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

function editorialOrder(a: Project, b: Project) {
  return a.featuredOrder - b.featuredOrder || a.slug.localeCompare(b.slug);
}

export function featuredProjects(projects: Project[]) {
  return projects
    .filter((project) => project.featured)
    .sort(editorialOrder)
    .slice(0, 6);
}
