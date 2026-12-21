import { ArticleCard } from "@/components/articles/article-card";
import { Container } from "@/components/ui/container";
import { ArticleList } from "@/components/articles/article-list";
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
    const { slug, title, summary, category } = article;
    const featured = article === pick;
    return {
      featured,
      slug,
      title,
      summary,
      category,
      card: <ArticleCard article={article} featured={featured} heading="h2" />,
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
