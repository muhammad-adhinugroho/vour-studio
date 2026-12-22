import type { MetadataRoute } from "next";
import { publishedArticles } from "@/lib/articles";
import { publishedProjects } from "@/lib/projects";
import { pages, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl("");
  if (!origin) return [];
  return [
    ...Object.keys(pages),
    ...publishedProjects().map(({ slug }) => "/projects/" + slug),
    ...publishedArticles().map(({ slug }) => "/artikel/" + slug),
  ].map((path) => ({ url: origin + path }));
}
