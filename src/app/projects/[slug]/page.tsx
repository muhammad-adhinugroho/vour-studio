import { mediaFrame } from "@/components/ui/media-frame";
import { PublicationSeo } from "@/components/seo";
import { publicationMetadata } from "@/lib/seo";
import { ArticleSection } from "@/components/articles/article-section";
import { articlesForProject } from "@/lib/articles";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ChatLink } from "@/components/shared/chat-link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { TextLink } from "@/components/ui/text-link";
import { FloatingChat } from "@/components/shared/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { projectKinds } from "@/lib/project-kinds";
import { publishedProjects } from "@/lib/projects";
import { ProjectMeta } from "@/components/projects/project-meta";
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
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <article>
        <header id="hero">
          <PublicationSeo item={project} />
          <ProjectMeta project={project} />
          <h1 className="mt-(--hero-gap)">{project.title}</h1>
          <p className="mt-group max-w-description text-lead text-text-secondary">
            {project.summary}
          </p>
          <div
            className={cn(
              "mt-(--showcase-gap) aspect-16/10 desktop:aspect-(--showcase-ratio)",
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
        <div className="page-grid mt-section gap-y-intro">
          <div className="col-span-full desktop:col-span-7 [&_h2:not(:first-child)]:mt-intro [&_p]:mt-field [&_p]:max-w-article [&_p]:text-text-secondary">
            <Story />
          </div>
          <div className="col-span-full space-y-intro desktop:col-span-4 desktop:col-start-9">
            <section className="border-t border-separator pt-field">
              <h2 className="text-package">
                {project.kind === "concept"
                  ? "Fitur yang dirancang"
                  : "Fitur utama"}
              </h2>
              <ul className="mt-field list-disc space-y-label ps-field">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
            {project.stack.length > 0 && (
              <section className="border-t border-separator pt-field">
                <h2 className="text-package">Pilihan teknologi</h2>
                <p className="mt-field">{project.stack.join(", ")}</p>
              </section>
            )}
          </div>
        </div>
      </article>
      <div
        className="mt-intro flex flex-wrap gap-actions"
        data-project-slug={project.slug}
        data-service={project.service}
      >
        <Button variant="blue" asChild>
          <a href={`/kontak?project=${project.slug}`}>Buat proyek serupa</a>
        </Button>
        <Button variant="light-gray" asChild>
          <ChatLink chat={chat}>
            <WhatsAppIcon />
            Konsultasi via WhatsApp
          </ChatLink>
        </Button>
      </div>
      <ArticleSection articles={articlesForProject(project.slug)} />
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
