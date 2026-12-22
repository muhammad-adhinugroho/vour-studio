import { textTarget } from "@/components/ui/text-link";
import { mediaFrame } from "@/components/ui/media-frame";
import { PublicationSeo } from "@/components/seo";
import { publicationMetadata } from "@/lib/seo";
import { WebsitePrice } from "@/components/articles/website-price";
import { ArticleSection } from "@/components/articles/article-section";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Share2 } from "lucide-react";
import { ChatLink } from "@/components/shared/chat-link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { ArticleMeta } from "@/components/articles/article-meta";
import { FinalCallToAction } from "@/components/home/final-call";
import { FloatingChat } from "@/components/shared/floating-chat";
import { publishedArticles, relatedArticles } from "@/lib/articles";
import { renderArticle } from "@/lib/render-article";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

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
  return publicationMetadata(article);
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
    <>
      <article>
        <header
          id="hero"
          className="inverse [--color-link:var(--white)] [--color-text-secondary:var(--white-70)]"
        >
          <Container className="pt-group pb-gutter tablet:pt-intro">
            <PublicationSeo item={article} />
            <div className="mt-group desktop:mt-intro">
              <ArticleMeta {...article} />
            </div>
            <h1 className="mt-glyph max-w-[18ch]">{article.title}</h1>
            <p className="mt-group max-w-[600px]">{article.summary}</p>
            <div className="mt-intro flex flex-wrap items-end justify-between gap-glyph">
              <p className="text-help text-text-inverse-secondary">
                Penulis
                <span className="mt-label block text-question text-text-inverse">
                  {article.author}
                </span>
              </p>
              {share && (
                <Button asChild>
                  <a href={share}>
                    <Share2 aria-hidden />
                    Bagikan via WhatsApp
                  </a>
                </Button>
              )}
            </div>
            <div
              className={cn(
                "mt-group aspect-4/3 tablet:aspect-2/1",
                mediaFrame,
              )}
            >
              <Image
                src={article.cover}
                alt={article.coverAlt}
                fill
                preload
                sizes="(min-width:1200px) 1136px, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </header>
        <Container className="page-grid mt-intro gap-y-group desktop:mt-30">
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
                      className={cn(
                        textTarget,
                        "inline-flex items-center text-control underline underline-offset-4 hover:text-link",
                      )}
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="col-span-full max-w-article desktop:col-span-7 desktop:col-start-6">
            <div className="space-y-glyph text-story [overflow-wrap:anywhere] [&>:first-child]:mt-0! [&_a]:text-link [&_a]:underline [&_h2]:mt-intro [&_h2]:text-feature [&_h3]:mt-group [&_h3]:text-package [&_ol]:list-decimal [&_ol]:ps-glyph [&_pre]:overflow-auto [&_ul]:list-disc [&_ul]:ps-glyph">
              <Story components={{ WebsitePrice }} />
            </div>
            <footer className="mt-group border-t border-separator pt-field">
              <h2 className="mb-field text-package">
                Ingin membahas topik ini?
              </h2>
              <Button variant="blue" asChild>
                <ChatLink chat={chat}>
                  <WhatsAppIcon />
                  Konsultasi via WhatsApp
                </ChatLink>
              </Button>
            </footer>
          </div>
        </Container>
      </article>
      <Container>
        <ArticleSection articles={relatedArticles(article)} />
        <FloatingChat href={chat.href} />
      </Container>
      <FinalCallToAction />
    </>
  );
}
