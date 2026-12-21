import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FloatingChat } from "@/components/home/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { publishedProjects } from "@/lib/projects";
import { ProjectMeta } from "../project-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects().map(({ slug }) => ({ slug }));
}

async function getProject({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return (
    publishedProjects().find((project) => project.slug === slug) ?? notFound()
  );
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const project = await getProject(props);
  return {
    title: `${project.title} · Concept Project | vourdev`,
    description: project.summary,
  };
}

export default async function ProjectDetail(
  props: PageProps<"/projects/[slug]">,
) {
  const project = await getProject(props);
  const { default: Story } = await import(
    `../../../../content/projects/${project.slug}.mdx`
  );
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <article>
        <header id="hero">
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
      <Button asChild variant="link" className="mt-intro">
        <Link href="/projects">
          <ArrowLeft aria-hidden />
          Kembali ke Projects
        </Link>
      </Button>
      <FloatingChat
        {...buildWhatsAppLink({
          type: "project",
          title: project.title,
          publishedSlug: project.slug,
        })}
      />
    </Container>
  );
}
