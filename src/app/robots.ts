import type { MetadataRoute } from "next";
import { readSite } from "@/config/site";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!readSite(process.env).indexable)
    return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: siteUrl("/sitemap.xml"),
  };
}
