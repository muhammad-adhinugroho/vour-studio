import "server-only";
import { cache } from "react";
import { statSync } from "node:fs";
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
  relatedProjects: z.array(
    publication.shape.slug.pipe(
      z.string().refine(
        (slug) =>
          statSync(`content/projects/${slug}.mdx`, {
            throwIfNoEntry: false,
          })?.isFile(),
        { error: (issue) => `Proyek tidak ditemukan: ${issue.input}` },
      ),
    ),
  ),
});

const parser = createProcessor();
function readingMinutes(body: string) {
  let words = 0;
  visit(parser.parse(body), "text", (node) => {
    words += node.value.match(/\S+/g)?.length ?? 0;
  });
  return Math.max(1, Math.ceil(words / 200));
}

export function selectPublishedArticles(sources: Source[], cutoff?: number) {
  return selectPublished(sources, articleSchema, cutoff)
    .map(({ metadata, body }) => ({
      ...metadata,
      body,
      minutes: readingMinutes(body),
    }))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export const publishedArticles = cache(() => {
  return selectPublishedArticles(sourcesIn("content/articles"));
});
