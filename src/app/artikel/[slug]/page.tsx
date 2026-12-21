import { WebsitePrice } from "@/components/articles/website-price";
import { ProjectGrid } from "@/components/projects/project-grid";
import { ArticleSection } from "@/components/articles/article-section";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Share2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ArticleMeta } from "@/components/articles/article-meta";
import { FloatingChat } from "@/components/home/floating-chat";
import { publishedArticles, relatedArticles } from "@/lib/articles";
import { renderArticle } from "@/lib/render-article";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedArticles().map(({ slug }) => ({ slug }));
}

async function getArticle({ params }: PageProps<"/artikel/[slug]">) {
  const { slug } = await params;
  const article = publishedArticles().find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: PageProps<"/artikel/[slug]">) {
  const article = await getArticle(props);
  return { title: `${article.title} | vourdev`, description: article.summary };
}

export default async function ArticlePage(props: PageProps<"/artikel/[slug]">) {
  const article = await getArticle(props);
  const { Story, headings } = renderArticle(article.body);
  const publication = { title: article.title, publishedSlug: article.slug };
  const { href: share } = buildWhatsAppLink({
    type: "share-article",
    ...publication,
  });
  const chat = buildWhatsAppLink({
    type: "article",
    ...publication,
    topic:
      article.category === "Tentang vourdev"
        ? "cara kerja vourdev"
        : article.category,
  });
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <article>
        <header id="hero">
          <Button asChild variant="link">
            <Link href="/artikel">
              <ArrowLeft aria-hidden />
              Semua artikel
            </Link>
          </Button>
          <h1 className="mt-field">{article.title}</h1>
          <p className="mt-group max-w-description text-lead text-text-muted">
            {article.summary}
          </p>
          <p className="mt-group mb-label text-control">
            Oleh {article.author}
          </p>
          <ArticleMeta {...article} />
        </header>
        <div className="page-grid mt-intro gap-y-group">
          {headings.length > 0 && (
            <nav
              aria-label="Daftar isi"
              className="col-span-full self-start border-t border-separator pt-field desktop:col-span-4"
            >
              <h2 className="mb-field text-package">Daftar isi</h2>
              <ol>
                {headings.map(({ title, id, depth }) => (
                  <li key={id} className={depth > 2 ? "ps-field" : ""}>
                    <a
                      href={`#${id}`}
                      className="inline-flex min-h-target items-center py-2 text-control underline underline-offset-4 hover:text-link"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="col-span-full max-w-article desktop:col-span-7 desktop:col-start-6">
            <div className="relative aspect-3/2 overflow-hidden rounded-image bg-surface">
              <Image
                src={article.cover}
                alt={article.coverAlt}
                fill
                preload
                sizes="(min-width:1120px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-field [overflow-wrap:anywhere] [&_a]:text-link [&_a]:underline [&_h2]:mt-intro [&_h2]:text-feature [&_h3]:mt-group [&_h3]:text-package [&_ol]:list-decimal [&_ol]:ps-glyph [&_pre]:overflow-auto [&_ul]:list-disc [&_ul]:ps-glyph">
              <Story components={{ WebsitePrice }} />
            </div>
            <footer className="mt-group border-t border-separator pt-field">
              {share && (
                <div>
                  <Button asChild variant="link">
                    <a href={share}>
                      <Share2 aria-hidden />
                      Bagikan via WhatsApp
                    </a>
                  </Button>
                  <p className="text-help text-text-muted">
                    Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
                  </p>
                </div>
              )}
              <h2 className="mt-group mb-field text-package">
                Ingin membahas topik ini?
              </h2>
              {chat.href ? (
                <>
                  <Button asChild>
                    <a href={chat.href}>
                      <MessageCircle aria-hidden />
                      Konsultasi via WhatsApp
                    </a>
                  </Button>
                  <p className="mt-label text-help text-text-muted">
                    Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
                  </p>
                </>
              ) : (
                <details>
                  <Button asChild>
                    <summary className="list-none [&::-webkit-details-marker]:hidden">
                      <MessageCircle aria-hidden />
                      Pratinjau pesan
                    </summary>
                  </Button>
                  <p className="mt-field numeric [overflow-wrap:anywhere]">
                    {chat.message}
                  </p>
                </details>
              )}
            </footer>
          </div>
        </div>
      </article>
      {article.relatedProjects.length > 0 && (
        <section className="mt-section">
          <h2>Proyek terkait</h2>
          <ProjectGrid projects={article.relatedProjects} featured />
        </section>
      )}
      <ArticleSection articles={relatedArticles(article)} />
      <FloatingChat {...chat} />
    </Container>
  );
}
