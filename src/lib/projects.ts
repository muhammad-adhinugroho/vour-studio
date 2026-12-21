import "server-only";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";

const text = z.string().trim().min(1);
const projectSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  summary: text,
  cover: z
    .string()
    .regex(/^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:webp|png|jpe?g|avif)$/)
    .refine(
      (path) =>
        statSync(join("public", path), { throwIfNoEntry: false })?.isFile(),
      "Berkas cover tidak ditemukan",
    ),
  coverAlt: text,
  published: z.boolean(),
  publishedAt: z.iso.datetime({ offset: true }),
  featured: z.boolean(),
  featuredOrder: z.int().positive(),
  kind: z.literal("concept"),
  service: z.enum(["website", "web-app", "pwa", "mobile"]),
  industry: text,
  features: z.array(text).min(1),
  stack: z.array(text).min(1),
  year: z.int().min(1000).max(9999).optional(),
});

export type Project = z.infer<typeof projectSchema>;

function readProject(file: string, source: string) {
  const header = /^---\r?\n([\s\S]*?)^---\s*$/m.exec(source);
  if (!header || header.index !== 0)
    throw new Error(`${file}: frontmatter YAML wajib di awal berkas`);
  try {
    return projectSchema.parse({
      slug: basename(file, ".mdx"),
      ...parse(header[1]),
    });
  } catch (error) {
    throw new Error(`${file}: ${error}`);
  }
}

export function publishedProjects() {
  const directory = "content/projects";
  const files = readdirSync(directory)
    .filter((name) => name.endsWith(".mdx"))
    .sort();
  const sources = files.map((name) => {
    const path = join(directory, name);
    return { path, source: readFileSync(path, "utf8") };
  });
  return selectPublishedProjects(sources).sort(editorialOrder);
}

export function selectPublishedProjects(
  sources: { path: string; source: string }[],
  cutoff = process.env.PROJECT_BUILD_TIME
    ? Date.parse(process.env.PROJECT_BUILD_TIME)
    : Date.now(),
) {
  const seen = new Map<string, string>();
  const projects: Project[] = [];
  for (const { path, source } of sources) {
    const project = readProject(path, source);
    const previous = seen.get(project.slug);
    if (previous)
      throw new Error(
        `Slug duplikat "${project.slug}" di ${previous} dan ${path}`,
      );
    seen.set(project.slug, path);
    if (project.published && Date.parse(project.publishedAt) <= cutoff)
      projects.push(project);
  }
  for (const [slug, path] of seen) {
    if (basename(path, ".mdx") !== slug)
      throw new Error(`${path}: slug "${slug}" harus sama dengan nama berkas`);
  }
  return projects;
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
