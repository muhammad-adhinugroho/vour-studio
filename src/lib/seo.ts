import "server-only";
import type { Metadata } from "next";
import { publicOrigin } from "@/config/site";
import type { Article } from "./articles";
import { projectKinds } from "@/lib/project-kinds";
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

export const shareImageSize = { width: 1200, height: 630 };
export const homeShareImage = "/og/vourdev.jpg";

/** The sentence under the Home headline, also used as its search description. */
export const heroDescription =
  "Jasa pembuatan website dan aplikasi untuk UMKM, perusahaan, dan mahasiswa di seluruh Indonesia. Mari kembangkan bisnismu bersama vourdev.";

/** Shown in the Home hero and shared by every page without its own cover. */
export const heroImage = {
  src: "/images/hero-vourdev-depok.webp",
  alt: "Dua laptop di atas permukaan beton, laptop depan menampilkan Beranda vourdev.",
};

export function shareImagePath(item: Article | Project) {
  return "/og" + publicationPath(item) + ".jpg";
}

export function publicationMetadata(item: Article | Project) {
  const article = "author" in item;
  return metadataFor(
    publicationPath(item),
    article
      ? item.title
      : [item.title, projectKinds[item.kind], item.industry].join(" · "),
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
  const image = siteUrl(item ? shareImagePath(item) : homeShareImage);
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
        ? [
            {
              url: image,
              ...shareImageSize,
              type: "image/jpeg",
              alt: item ? `${item.title}. ${item.coverAlt}` : heroImage.alt,
            },
          ]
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
