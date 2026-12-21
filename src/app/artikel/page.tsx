import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ArticleList } from "@/components/articles/article-list";
import { ArticleMeta } from "@/components/articles/article-meta";
import { FloatingChat } from "@/components/home/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { publishedArticles } from "@/lib/articles";

export const metadata = {
  title: "Artikel | vourdev",
  description:
    "Baca panduan website dan aplikasi untuk usaha kamu serta cerita di balik rancangan vourdev.",
};

export default function Articles() {
  const articles = publishedArticles();
  const pick = articles.find((article) => article.featured);
  const ordered = pick
    ? [pick, ...articles.filter((item) => item !== pick)]
    : articles;
  const items = ordered.map((article) => {
    const { slug, title, summary, category, cover, coverAlt } = article;
    const featured = article === pick;
    return {
      featured,
      slug,
      title,
      summary,
      category,
      card: (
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
            {featured && (
              <p className="mb-label text-control">Artikel pilihan</p>
            )}
            <ArticleMeta {...article} />
            <h2
              className={
                featured
                  ? "mt-field text-feature group-hover:text-link"
                  : "mt-field text-package group-hover:text-link"
              }
            >
              {title}
            </h2>
            <p className="mt-label text-text-muted">{summary}</p>
          </div>
        </Link>
      ),
    };
  });

  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <header id="hero">
        <h1>Artikel</h1>
      </header>
      {items.length ? (
        <ArticleList items={items} />
      ) : (
        <p className="mt-group">Belum ada artikel yang terbit.</p>
      )}
      <FloatingChat {...buildWhatsAppLink({ type: "general" })} />
    </Container>
  );
}
