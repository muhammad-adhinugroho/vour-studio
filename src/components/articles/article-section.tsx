import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Article } from "@/lib/articles";
import { SectionHeader } from "@/components/shared/section-header";
import { ArticleCard } from "./article-card";

export function ArticleSection({
  articles,
  latest = false,
}: {
  articles: Article[];
  latest?: boolean;
}) {
  if (!articles.length) return null;
  return (
    <section className="mt-section">
      <SectionHeader
        title={latest ? "Artikel terbaru" : "Artikel terkait"}
        action={
          latest && (
            <Button asChild>
              <Link href="/artikel">Lihat semua artikel</Link>
            </Button>
          )
        }
      />
      <ul className="mt-intro grid gap-x-gutter gap-y-intro tablet:grid-cols-2 desktop:grid-cols-3">
        {articles.map((article) => (
          <li key={article.slug} data-enter>
            <ArticleCard article={article} heading="h3" />
          </li>
        ))}
      </ul>
    </section>
  );
}
