import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Article } from "@/lib/articles";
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
      <div className="flex flex-wrap items-center justify-between gap-field">
        <h2>{latest ? "Artikel terbaru" : "Artikel terkait"}</h2>
        {latest && (
          <Button asChild variant="link">
            <Link href="/artikel">
              Lihat semua artikel <ArrowUpRight aria-hidden />
            </Link>
          </Button>
        )}
      </div>
      <ul className="mt-intro grid gap-x-gutter gap-y-intro desktop:grid-cols-3">
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} heading="h3" />
          </li>
        ))}
      </ul>
    </section>
  );
}
