import { mediaFrame } from "@/components/ui/media-frame";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Dot } from "@/components/ui/badge";
import { projectKinds } from "@/lib/project-kinds";
import type { Project } from "@/lib/projects";
import { services } from "./project-meta";
import { cn } from "@/lib/utils";

// Each desktop column keeps its own crop. A tall crop needs a wider source.
const columns = [
  { ratio: "desktop:aspect-5/4", width: "45vw" },
  { ratio: "desktop:aspect-4/5", width: "70vw" },
  { ratio: "desktop:aspect-16/10", width: "35vw" },
];

export function ProjectCard({
  project,
  position,
  heading: Heading,
}: {
  project: Project;
  /** Place in the list, which decides the crop. */
  position: number;
  heading: "h2" | "h3";
}) {
  const { ratio, width } = columns[position % columns.length];
  const tags = [
    projectKinds[project.kind],
    services[project.service],
    project.industry,
  ];
  return (
    <Link href={`/projects/${project.slug}`} data-cursor="" className="block">
      <div className={cn("aspect-16/10", mediaFrame, ratio)}>
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          preload={Heading === "h2" && position < columns.length}
          sizes={`(min-width: 1120px) ${width}, (min-width: 768px) 50vw, 100vw`}
          style={{ "--focus": project.coverFocus } as CSSProperties}
          className="object-cover object-top desktop:object-[var(--focus)_0%]"
        />
      </div>
      <Heading className="mt-glyph text-package">{project.title}</Heading>
      <p className="mt-actions text-text-secondary">{project.tagline}</p>
      <p className="mt-field flex flex-wrap items-center gap-x-label gap-y-1 text-help text-link">
        {tags.map((tag, index) => (
          <span key={tag} className="flex items-center gap-label">
            {tag}
            {index < tags.length - 1 && <Dot className="bg-separator-hover" />}
          </span>
        ))}
      </p>
    </Link>
  );
}
