import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { websitePackages } from "@/config/pricing";
import type { Article } from "@/lib/articles";
import type { Project } from "@/lib/projects";
import {
  pages,
  publicationSection,
  publicationPath,
  siteUrl,
  type PagePath,
} from "@/lib/seo";

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

const studio = { "@type": "Organization", name: "vourdev", url: siteUrl("/") };

export function HomeSchema() {
  return (
    <JsonLd
      data={{
        "@graph": [
          studio,
          {
            "@type": "WebSite",
            name: "vourdev",
            url: siteUrl("/"),
            inLanguage: "id",
          },
          ...websitePackages.map(({ name, price }) => ({
            "@type": "Service",
            name,
            provider: studio,
            offers: {
              "@type": "Offer",
              name: name + " · Biaya jasa per proyek",
              price,
              priceCurrency: "IDR",
              url: siteUrl("/#harga"),
            },
          })),
        ],
      }}
    />
  );
}

function publicationData(item: Article | Project, path: string) {
  const common = {
    url: siteUrl(path),
    image: siteUrl(item.cover),
    description: item.summary,
  };
  if ("author" in item)
    return {
      ...common,
      "@type": "Article",
      headline: item.title,
      datePublished: item.publishedAt,
      articleSection: item.category,
      author:
        item.author === "vourdev"
          ? studio
          : { "@type": "Person", name: item.author },
    };
  return {
    ...common,
    "@type": "CreativeWork",
    name: item.title,
    genre: "Concept Project",
    creator: studio,
  };
}

export function PublicationSeo({ item }: { item: Article | Project }) {
  const href = publicationPath(item);
  return (
    <>
      <Breadcrumbs
        path={publicationSection(item)}
        current={{ href, name: item.title }}
      />
      <JsonLd data={publicationData(item, href)} />
    </>
  );
}

export function Breadcrumbs({
  path,
  current,
}: {
  path: Exclude<PagePath, "/">;
  current?: { href: string; name: string };
}) {
  const crumbs = [
    { href: "/", name: pages["/"] },
    { href: path, name: pages[path] },
  ];
  if (current) crumbs.push(current);
  return (
    <>
      <nav aria-label="Jejak navigasi" className="mb-field text-help">
        <ol className="flex flex-wrap items-center gap-x-label">
          {crumbs.map(({ href, name }, index) => (
            <li
              key={href}
              className="flex min-h-target min-w-0 items-center gap-label"
            >
              {index > 0 && (
                <ChevronRight aria-hidden className="size-4 shrink-0" />
              )}
              {index === crumbs.length - 1 ? (
                <span
                  aria-current="page"
                  className="text-text-muted [overflow-wrap:anywhere]"
                >
                  {name}
                </span>
              ) : (
                <Link
                  href={href}
                  className="inline-flex min-h-target items-center text-link underline underline-offset-4"
                >
                  {name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(({ href, name }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: siteUrl(href),
          })),
        }}
      />
    </>
  );
}
