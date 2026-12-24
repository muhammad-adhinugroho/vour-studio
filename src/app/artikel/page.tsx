import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { ArticleCard } from "@/components/articles/article-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Container } from "@/components/ui/container";
import { ArticleList } from "@/components/articles/article-list";
import { FinalCallToAction } from "@/components/home/final-call";
import { FloatingChat } from "@/components/shared/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { publishedArticles } from "@/lib/articles";

export const metadata = pageMetadata(
  "/artikel",
  "Panduan untuk pemilik usaha tentang biaya, jenis website, domain, hosting, dan perawatan. Ditulis oleh vourdev.",
  "Artikel dan Panduan Website & Aplikasi",
);

export default function Articles() {
  const articles = publishedArticles();
  const pick = articles.find((article) => article.featured);
  const items = articles.map((article) => ({
    slug: article.slug,
    category: article.category,
    card: <ArticleCard article={article} heading="h2" />,
  }));

  return (
    <>
      <Container className="pt-intro desktop:pt-28">
        <Breadcrumbs path="/artikel" visible={false} />
        <h1 id="hero">Artikel terbaru</h1>
        {items.length ? (
          <ArticleList
            items={items}
            featured={
              pick && {
                slug: pick.slug,
                card: <ArticleCard article={pick} featured heading="h2" />,
              }
            }
            intro="Panduan untuk pemilik usaha tentang biaya, jenis website, domain, hosting, dan perawatan."
          />
        ) : (
          <EmptyState>Belum ada artikel yang terbit.</EmptyState>
        )}
        <FloatingChat href={buildWhatsAppLink({ type: "general" }).href} />
      </Container>
      <FinalCallToAction />
    </>
  );
}
