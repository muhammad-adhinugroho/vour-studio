import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import { ArticleMeta } from "./article-meta";

export function ArticleCard({
  article,
  featured = false,
  heading: Heading,
}: {
  article: Article;
  featured?: boolean;
  heading: "h2" | "h3";
}) {
  const { slug, title, summary, cover, coverAlt } = article;
  return (
    <Link
      href={`/artikel/${slug}`}
      className={
        featured
          ? "group grid items-center gap-glyph tablet:grid-cols-2 desktop:gap-intro"
          : "group block"
      }
    >
      <div className="relative aspect-3/2 overflow-hidden rounded-image bg-surface">
        <Image
          src={cover}
          alt={coverAlt}
          preload={featured}
          fill
          sizes={
            featured
              ? "(min-width:768px) 45vw, 100vw"
              : "(min-width:1120px) 30vw, (min-width:768px) 45vw, 100vw"
          }
          className="object-cover"
        />
      </div>
      <div className={featured ? "max-w-description" : "mt-glyph"}>
        {featured && <p className="mb-label text-control">Artikel pilihan</p>}
        <ArticleMeta {...article} />
        <Heading
          className={
            featured
              ? "mt-field text-feature group-hover:text-link"
              : "mt-field text-package group-hover:text-link"
          }
        >
          {title}
        </Heading>
        <p className="mt-label text-text-muted">{summary}</p>
      </div>
    </Link>
  );
}
