import { PublicationSeo } from "@/components/seo";
import { publicationMetadata } from "@/lib/seo";
import { ArticleSection } from "@/components/articles/article-section";
import { articlesForProject } from "@/lib/articles";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FloatingChat } from "@/components/home/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { publishedProjects } from "@/lib/projects";
import { ProjectMeta } from "@/components/projects/project-meta";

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
    publishedSlug: project.slug,
  });
  const { default: Story } = await import(
    `../../../../content/projects/${project.slug}.mdx`
  );
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <article>
        <header id="hero">
          <PublicationSeo item={project} />
          <ProjectMeta project={project} />
          <h1 className="mt-(--hero-gap)">{project.title}</h1>
          <p className="mt-group max-w-description text-lead text-text-muted">
            {project.summary}
          </p>
          <div className="relative mt-(--showcase-gap) aspect-(--showcase-ratio) overflow-hidden rounded-image bg-surface">
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1600px) 1440px, 100vw"
              className="object-cover"
            />
          </div>
        </header>
        <div className="page-grid mt-section gap-y-intro">
          <div className="col-span-full desktop:col-span-7 [&_h2:not(:first-child)]:mt-intro [&_p]:mt-field [&_p]:max-w-article [&_p]:text-text-muted">
            <Story />
          </div>
          <div className="col-span-full space-y-intro desktop:col-span-4 desktop:col-start-9">
            <section className="border-t border-separator pt-field">
              <h2 className="text-package">Fitur yang dirancang</h2>
              <ul className="mt-field list-disc space-y-label pl-field">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
            <section className="border-t border-separator pt-field">
              <h2 className="text-package">Pilihan teknologi</h2>
              <p className="mt-field">{project.stack.join(", ")}</p>
            </section>
          </div>
        </div>
      </article>
      <details
        className="mt-intro max-w-article"
        data-project-slug={project.slug}
        data-service={project.service}
      >
        <Button asChild>
          <summary className="list-none [&::-webkit-details-marker]:hidden">
            Buat proyek serupa <MessageCircle aria-hidden />
          </summary>
        </Button>
        <p className="mt-field text-help text-text-muted">
          Pratinjau pesan WhatsApp
        </p>
        <p className="mt-label [overflow-wrap:anywhere]">{chat.message}</p>
        {chat.href && (
          <>
            <p className="mt-label text-help text-text-muted">
              Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
            </p>
            <Button asChild variant="secondary" className="mt-field">
              <a href={chat.href}>
                Buka WhatsApp <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </>
        )}
      </details>
      <ArticleSection articles={articlesForProject(project.slug)} />
      <nav
        aria-label="Navigasi proyek"
        className="mt-intro flex flex-wrap items-center justify-between gap-group border-t border-separator pt-group"
      >
        <Button asChild variant="link">
          <Link href="/projects">
            <ArrowLeft aria-hidden />
            Kembali ke Projects
          </Link>
        </Button>
        {next && (
          <Link href={`/projects/${next.slug}`} className="group block">
            <span className="metadata text-text-muted">Proyek berikutnya</span>
            <span className="mt-label flex items-center gap-actions font-heading text-package group-hover:text-link">
              {next.title} <ArrowRight aria-hidden />
            </span>
          </Link>
        )}
      </nav>
      <FloatingChat {...chat} />
    </Container>
  );
}
