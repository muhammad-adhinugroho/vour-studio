import { mediaFrame } from "@/components/ui/media-frame";
import { PublicationSeo } from "@/components/seo";
import { publicationMetadata } from "@/lib/seo";
import { ArticleSection } from "@/components/articles/article-section";
import { articlesForProject } from "@/lib/articles";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Maximize2 } from "lucide-react";
import { ChatLink } from "@/components/shared/chat-link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { TextLink } from "@/components/ui/text-link";
import { FloatingChat } from "@/components/shared/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { websiteTerms } from "@/config/pricing";
import { formatRupiah } from "@/lib/pricing";
import { projectKinds, services } from "@/lib/project-kinds";
import { closestPackage, publishedProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects().map(({ slug }) => ({ slug }));
}

async function getProject({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projects = publishedProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  return {
    project: projects[index],
    next: projects.length > 1 ? projects[(index + 1) % projects.length] : null,
  };
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const { project } = await getProject(props);
  return publicationMetadata(project);
}

export default async function ProjectDetail(
  props: PageProps<"/projects/[slug]">,
) {
  const { project, next } = await getProject(props);
  const chat = buildWhatsAppLink({
    type: "project",
    title: project.title,
    label: projectKinds[project.kind],
    publishedSlug: project.slug,
  });
  const { default: Story } = await import(
    `../../../../content/projects/${project.slug}.mdx`
  );
  const similar = `/kontak?project=${project.slug}`;
  const offer = closestPackage(project);
  const facts = [
    ["Jenis", projectKinds[project.kind]],
    ["Layanan", services[project.service]],
    ["Bidang", project.industry],
    ["Teknologi", project.stack.join(", ")],
    ["Tahun", project.year],
  ].filter(([, value]) => value);
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <article data-project-slug={project.slug} data-service={project.service}>
        <header id="hero">
          <PublicationSeo item={project} />
          <div className="page-grid items-end gap-y-group">
            <div className="col-span-full desktop:col-span-7">
              <h1>{project.title}</h1>
              <p className="mt-glyph max-w-description text-lead text-text-secondary">
                {project.summary}
              </p>
              <div className="mt-group flex flex-wrap gap-actions">
                <Button variant="blue" asChild>
                  <a href={similar}>Buat proyek serupa</a>
                </Button>
                {project.url && (
                  <Button variant="light-gray" asChild>
                    <a href={project.url} target="_blank" rel="noopener">
                      Kunjungi website
                      <span className="sr-only"> (tab baru)</span>
                      <ExternalLink aria-hidden />
                    </a>
                  </Button>
                )}
              </div>
            </div>
            <div className="col-span-full desktop:col-span-4 desktop:col-start-9">
              <dl className="border-b border-separator numeric">
                {facts.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-field border-t border-separator py-actions text-help"
                  >
                    <dt className="text-text-secondary">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {project.kind === "concept" && (
                <p className="mt-actions text-help text-text-secondary">
                  Concept Project adalah contoh rancangan, bukan pesanan klien.
                </p>
              )}
            </div>
          </div>
          <div
            className={cn(
              "mt-intro aspect-16/10 desktop:aspect-(--showcase-ratio)",
              mediaFrame,
            )}
          >
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </header>

        {/* Each heading sits beside its paragraph, joined by one line above. */}
        <div className="mt-section border-b border-separator tablet:grid tablet:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] [&_h2]:border-t [&_h2]:border-separator [&_h2]:pt-glyph [&_h2]:text-feature [&_p]:mt-actions [&_p]:max-w-article [&_p]:pb-group [&_p]:text-story [&_p]:text-text-secondary">
          <Story
            components={{
              p: ({ children }: { children?: ReactNode }) => (
                <div className="tablet:border-t tablet:border-separator tablet:pt-actions">
                  <p>{children}</p>
                </div>
              ),
            }}
          />
        </div>

        <section aria-labelledby="fitur" className="mt-section">
          <h2 id="fitur" className="text-feature">
            Fitur utama
          </h2>
          <ul
            role="list"
            className={cn(
              "mt-group grid gap-x-gutter gap-y-group tablet:grid-cols-2",
              project.features.length % 3
                ? "desktop:grid-cols-4"
                : "desktop:grid-cols-3",
            )}
          >
            {project.features.map(({ title, description }) => (
              <li key={title} className="border-t border-separator pt-field">
                <h3 className="text-question">{title}</h3>
                <p className="mt-label max-w-[44ch] text-help text-text-secondary">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {project.screens.length > 0 && (
          <section aria-labelledby="tampilan" className="mt-section">
            <h2 id="tampilan" className="text-feature">
              Tampilan halaman
            </h2>
            <div className="mt-group grid gap-x-gutter gap-y-intro tablet:grid-cols-2">
              {project.screens.map(({ src, alt, title, caption }) => (
                <figure key={src}>
                  <a
                    href={src}
                    target="_blank"
                    rel="noopener"
                    className={cn("block aspect-16/10", mediaFrame)}
                  >
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="(min-width: 1200px) 558px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <span className="inverse absolute end-0 bottom-0 grid size-target place-items-center">
                      <Maximize2 aria-hidden size={18} />
                      <span className="sr-only">Buka gambar penuh</span>
                    </span>
                  </a>
                  <figcaption className="mt-field">
                    <h3 className="text-question">{title}</h3>
                    <p className="mt-label text-help text-text-secondary">
                      {caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section
          aria-labelledby="paket"
          className="page-grid mt-section items-center gap-y-group rounded-card border border-separator p-card desktop:p-12"
        >
          <div className="col-span-full desktop:col-span-6">
            <h2 id="paket" className="text-feature">
              {project.service === "website"
                ? "Ingin website seperti ini?"
                : "Ingin aplikasi seperti ini?"}
            </h2>
            <p className="mt-field max-w-description text-text-secondary">
              Paket yang paling mendekati adalah {offer.name}. Kirim brief
              singkat, lalu kami sesuaikan fiturnya dengan kebutuhanmu.
            </p>
            <div className="mt-glyph flex flex-wrap gap-actions">
              <Button variant="blue" asChild>
                <a href={similar}>Buat proyek serupa</a>
              </Button>
              <Button variant="light-gray" asChild>
                <ChatLink chat={chat} className="max-tablet:px-5">
                  <WhatsAppIcon />
                  Bahas lewat WhatsApp
                </ChatLink>
              </Button>
            </div>
          </div>
          <div className="@container col-span-full desktop:col-span-5 desktop:col-start-8">
            <p className="text-help text-text-secondary">
              {offer.custom ? `${offer.name}, mulai` : offer.name}
            </p>
            <p className="price mt-label">{formatRupiah(offer.price)}</p>
            <p className="mt-label numeric">
              Selesai{" "}
              {"workingDaysLabel" in offer && offer.workingDaysLabel
                ? offer.workingDaysLabel
                : `${offer.workingDays.join("–")} hari kerja`}
            </p>
            <p className="mt-field max-w-description text-help text-text-secondary">
              Harga jasa untuk proyek baru, bukan biaya pembuatan{" "}
              {project.title}.{" "}
              {"hostingNote" in offer && offer.hostingNote
                ? offer.hostingNote
                : websiteTerms.clientHosting}
            </p>
            <TextLink asChild className="mt-label text-link">
              <Link href={offer.href}>Lihat isi paket</Link>
            </TextLink>
          </div>
        </section>
      </article>
      <div className="[&_h2]:text-feature">
        <ArticleSection articles={articlesForProject(project.slug)} />
      </div>
      <nav
        aria-label="Navigasi proyek"
        className="mt-intro flex flex-wrap items-center justify-between gap-group border-t border-separator pt-group"
      >
        <TextLink asChild className="text-link">
          <Link href="/projects">
            <ArrowLeft aria-hidden />
            Kembali ke Projects
          </Link>
        </TextLink>
        {next && (
          <Link href={`/projects/${next.slug}`} className="group block">
            <span className="metadata text-text-secondary">
              Proyek berikutnya
            </span>
            <span className="mt-label flex items-center gap-actions font-heading text-package group-hover:text-link">
              {next.title} <ArrowRight aria-hidden />
            </span>
          </Link>
        )}
      </nav>
      <FloatingChat href={chat.href} />
    </Container>
  );
}
