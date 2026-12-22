import { mediaFrame } from "@/components/ui/media-frame";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import card from "@/components/ui/card-link.module.css";
import type { Article } from "@/lib/articles";
import { ArticleMeta } from "./article-meta";
import { cn } from "@/lib/utils";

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
          ? cn(
              "grid items-center gap-glyph tablet:grid-cols-2 desktop:gap-12",
              card.card,
            )
          : cn("block", card.card)
      }
    >
      <div className={cn("aspect-14/9", mediaFrame)}>
        <Image
          src={cover}
          alt={coverAlt}
          preload={featured}
          fill
          sizes={
            featured
              ? "(min-width:1200px) 544px, (min-width:768px) 45vw, 100vw"
              : "(min-width:1120px) 366px, (min-width:768px) 45vw, 100vw"
          }
          className={cn("object-cover", card.image)}
        />
      </div>
      <div className={featured ? "" : "mt-glyph"}>
        <ArticleMeta
          category={article.category}
          publishedAt={article.publishedAt}
        />
        <Heading
          className={
            featured
              ? "mt-glyph max-w-[500px] text-feature"
              : "mt-glyph max-w-[345px] text-package"
          }
        >
          <span className={card.title}>{title}</span>
        </Heading>
        <p
          className={cn(
            "text-text-secondary",
            featured ? "mt-glyph max-w-[450px]" : "mt-glyph max-w-[366px]",
          )}
        >
          {summary}
        </p>
        {featured && (
          <Button asChild className="mt-group desktop:mt-12">
            <span>Baca artikel</span>
          </Button>
        )}
      </div>
    </Link>
  );
}
