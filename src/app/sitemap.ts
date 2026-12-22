import { existsSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { publishedArticles } from "@/lib/articles";
import { publishedProjects } from "@/lib/projects";
import { pages, publicationPath, siteUrl } from "@/lib/seo";

function hasPage(path: string) {
  return ["src/app", "src/app/(legal)"].some((root) =>
    existsSync(join(root, path, "page.tsx")),
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl("");
  if (!origin) return [];
  return [
    ...Object.keys(pages).filter(hasPage),
    ...publishedProjects().map(publicationPath),
    ...publishedArticles().map(publicationPath),
  ].map((path) => ({ url: origin + path }));
}
