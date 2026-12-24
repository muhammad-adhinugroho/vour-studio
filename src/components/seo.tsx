import { textTarget } from "@/components/ui/text-link";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { websitePackages } from "@/config/pricing";
import { socialProfiles } from "@/config/navigation";
import { readSite } from "@/config/site";
import type { Article } from "@/lib/articles";
import { projectKinds } from "@/lib/project-kinds";
import type { Project } from "@/lib/projects";
import {
  homeShareImage,
  pages,
  publicationSection,
  publicationPath,
  siteUrl,
  type PagePath,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

const studio = {
  "@type": "Organization",
  "@id": siteUrl("/#organization"),
  name: "vourdev",
  url: siteUrl("/"),
};

export function HomeSchema() {
  const { email } = readSite(process.env);
  const profiles = Object.values(socialProfiles).filter(Boolean);
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            ...studio,
            logo: siteUrl("/apple-icon.png"),
            image: siteUrl(homeShareImage),
            address: {
              "@type": "PostalAddress",
              addressLocality: "Depok",
              addressRegion: "Jawa Barat",
              addressCountry: "ID",
            },
            areaServed: "ID",
            email: email ?? undefined,
            sameAs: profiles.length ? profiles : undefined,
          },
          {
            "@type": "WebSite",
            "@id": siteUrl("/#website"),
            name: "vourdev",
            url: siteUrl("/"),
            inLanguage: "id",
            publisher: studio,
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
    inLanguage: "id",
    mainEntityOfPage: siteUrl(path),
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
      publisher: studio,
    };
  return {
    ...common,
    "@type": "CreativeWork",
    name: item.title,
    genre: projectKinds[item.kind],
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
  visible = true,
}: {
  path: Exclude<PagePath, "/">;
  current?: { href: string; name: string };
  /** Pages one level below Home may leave the trail to search engines. */
  visible?: boolean;
}) {
  const crumbs = [
    { href: "/", name: pages["/"] },
    { href: path, name: pages[path] },
  ];
  if (current) crumbs.push(current);
  return (
    <>
      {visible && (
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
                    className="text-text-secondary [overflow-wrap:anywhere]"
                  >
                    {name}
                  </span>
                ) : (
                  <Link
                    href={href}
                    className={cn(
                      textTarget,
                      "inline-flex items-center text-link underline underline-offset-4",
                    )}
                  >
                    {name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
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
