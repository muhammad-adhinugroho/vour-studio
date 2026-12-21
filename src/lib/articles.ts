import "server-only";
import { cache } from "react";
import { basename } from "node:path";
import { publicOrigin } from "@/config/site";
import { projectSources, selectPublishedProjects } from "./projects";
import { createProcessor } from "@mdx-js/mdx";
import { visit } from "unist-util-visit";
import { z } from "zod";
import {
  publication,
  selectPublished,
  sourcesIn,
  text,
  type Source,
} from "./publications";

const articleSchema = publication.extend({
  author: text,
  category: z.enum([
    "Tentang vourdev",
    "Website",
    "Aplikasi",
    "Bisnis Digital",
    "Tips & Insight",
    "Studi Kasus",
  ]),
});

const parser = createProcessor();
function inspectBody(body: string, slug: string, paths: Set<string>) {
  const origin =
    publicOrigin(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://local.invalid";
  const base = new URL("/artikel/" + slug, origin);
  function checkLink(href: string) {
    const url = new URL(href, base);
    if (url.origin !== base.origin) return;
    const path = decodeURIComponent(url.pathname).replace(/\/$/, "");
    if (/^\/(artikel|projects)\//.test(path) && !paths.has(path)) {
      throw new Error(
        `${slug}.mdx: Tautan belum terbit atau tidak ditemukan: ${href}`,
      );
    }
  }
  let words = 0;
  visit(parser.parse(body), (node) => {
    if (node.type === "text") words += node.value.match(/\S+/g)?.length ?? 0;
    if (node.type === "link" || node.type === "definition") checkLink(node.url);
    if (
      node.type === "mdxJsxTextElement" ||
      node.type === "mdxJsxFlowElement"
    ) {
      for (const attr of node.attributes) {
        if (attr.type !== "mdxJsxAttribute" || attr.name !== "href") continue;
        if (typeof attr.value !== "string")
          throw new Error(
            `${slug}.mdx: Gunakan tautan statis agar tujuan bisa diperiksa`,
          );
        checkLink(attr.value);
      }
    }
  });
  return Math.max(1, Math.ceil(words / 200));
}

export function selectPublishedArticles(
  sources: Source[],
  cutoff?: number,
  projects: Source[] = [],
) {
  const known = new Set(projects.map((item) => basename(item.path, ".mdx")));
  const schema = articleSchema.extend({
    relatedProjects: z.array(
      publication.shape.slug.refine((slug) => known.has(slug), {
        error: (issue) => `Proyek tidak ditemukan: ${issue.input}`,
      }),
    ),
  });
  const articles = selectPublished(sources, schema, cutoff);
  const visibleProjects = selectPublishedProjects(projects, cutoff).sort(
    newestFirst,
  );
  const paths = new Set([
    ...articles.map(({ metadata }) => "/artikel/" + metadata.slug),
    ...visibleProjects.map((project) => "/projects/" + project.slug),
  ]);
  return articles
    .map(({ metadata, body }) => ({
      ...metadata,
      relatedProjects: visibleProjects.filter((project) =>
        metadata.relatedProjects.includes(project.slug),
      ),
      body,
      minutes: inspectBody(body, metadata.slug, paths),
    }))
    .sort(newestFirst);
}

export const publishedArticles = cache(() =>
  selectPublishedArticles(
    sourcesIn("content/articles"),
    undefined,
    projectSources(),
  ),
);

function newestFirst(a: { publishedAt: string }, b: { publishedAt: string }) {
  return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
}

export type Article = ReturnType<typeof publishedArticles>[number];

const articlesByProject = cache(() => {
  const index = new Map<string, Article[]>();
  for (const article of publishedArticles()) {
    for (const { slug } of article.relatedProjects) {
      const entries = index.get(slug) ?? [];
      entries.push(article);
      index.set(slug, entries);
    }
  }
  return index;
});

export function articlesForProject(slug: string) {
  return articlesByProject().get(slug) ?? [];
}

export function relatedArticles(article: Article) {
  const projects = new Set(article.relatedProjects.map(({ slug }) => slug));
  return publishedArticles().filter(
    (item) =>
      item.slug !== article.slug &&
      item.relatedProjects.some(({ slug }) => projects.has(slug)),
  );
}
