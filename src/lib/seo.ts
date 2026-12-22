import "server-only";
import type { Metadata } from "next";
import { publicOrigin } from "@/config/site";
import type { Article } from "./articles";
import type { Project } from "./projects";

export const pages = {
  "/": "Beranda",
  "/tentang-kami": "Tentang kami",
  "/projects": "Projects",
  "/artikel": "Artikel",
  "/student-pack": "Student Pack",
  "/kontak": "Kontak",
  "/kebijakan-privasi": "Kebijakan privasi",
  "/syarat-ketentuan": "Syarat & ketentuan",
};

export type PagePath = keyof typeof pages;

export function siteUrl(path: string) {
  const origin = publicOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  return origin ? origin + path : undefined;
}

export function pageMetadata(
  path: PagePath,
  description: string,
  title = pages[path],
): Metadata {
  return metadataFor(path, title, description);
}

export function publicationSection(item: Article | Project) {
  return "author" in item ? "/artikel" : "/projects";
}

export function publicationPath(item: Article | Project) {
  return publicationSection(item) + "/" + item.slug;
}

export function publicationMetadata(item: Article | Project) {
  const article = "author" in item;
  return metadataFor(
    publicationPath(item),
    article ? item.title : item.title + " · Concept Project · " + item.industry,
    item.summary,
    item,
  );
}

function metadataFor(
  path: string,
  name: string,
  description: string,
  item?: Article | Project,
): Metadata {
  const title = name + " | vourdev";
  const url = siteUrl(path);
  const image = siteUrl(item?.cover ?? "/images/brand/vourdev-logo.jpeg");
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: "vourdev",
      locale: "id_ID",
      images: image
        ? [{ url: image, alt: item?.coverAlt ?? "Logo vourdev" }]
        : undefined,
      ...(item && "author" in item
        ? {
            type: "article",
            publishedTime: item.publishedAt,
            section: item.category,
          }
        : { type: "website" }),
    },
  };
}
