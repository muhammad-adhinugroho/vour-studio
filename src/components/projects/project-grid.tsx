import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectMeta } from "./project-meta";

export function ProjectGrid({
  projects,
  featured = false,
}: {
  projects: Project[];
  featured?: boolean;
}) {
  const Heading = featured ? "h3" : "h2";
  return (
    <ul
      role="list"
      className="mt-intro grid gap-x-gutter gap-y-section desktop:grid-cols-2"
    >
      {projects.map((project, index) => (
        <li key={project.slug} data-service={project.service}>
          <Link className="group block" href={`/projects/${project.slug}`}>
            <div
              className={`relative mb-field overflow-hidden rounded-image bg-surface ${index % 2 ? "aspect-5/4" : "aspect-4/3"}`}
            >
              <Image
                src={project.cover}
                alt={project.coverAlt}
                fill
                preload={!featured && index === 0}
                sizes="(min-width: 1120px) 50vw, 100vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-(--motion-project) motion-safe:group-hover:scale-(--scale-project)"
              />
            </div>
            <ProjectMeta project={project} />
            <Heading className="mt-label flex items-center justify-between gap-field text-package">
              {project.title}
              <ArrowUpRight aria-hidden />
            </Heading>
            <p className="mt-label max-w-description text-text-muted">
              {project.summary}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
