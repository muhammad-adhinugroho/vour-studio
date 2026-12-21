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
  featuredOrder: z.int().positive(),
  kind: z.literal("concept"),
  service: z.enum(["website", "web-app", "pwa", "mobile"]),
  industry: text,
  features: z.array(text).min(1),
  stack: z.array(text).min(1),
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
    .slice(0, 4);
}
