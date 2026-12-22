import { ArrowUpRight } from "lucide-react";
import { CursorArea } from "@/components/ui/cursor";
import type { Project } from "@/lib/projects";
import { ProjectCard } from "./project-card";

/** Every list of projects: three crops, and a disc in place of the cursor. */
export function ProjectShowcase({
  projects,
  heading,
}: {
  projects: Project[];
  /** Use h2 where the list itself is the page. */
  heading: "h2" | "h3";
}) {
  return (
    <CursorArea
      replace
      className="mt-intro"
      label={
        <span
          lang="en"
          className="grid w-[78px] gap-1.5 text-lead leading-[1.2]"
        >
          <ArrowUpRight size={20} />
          Explore Portfolios
        </span>
      }
    >
      <ul
        role="list"
        className="grid gap-x-gutter gap-y-12 tablet:grid-cols-2 desktop:grid-cols-3"
      >
        {projects.map((project, index) => (
          <li key={project.slug} data-enter data-service={project.service}>
            <ProjectCard project={project} position={index} heading={heading} />
          </li>
        ))}
      </ul>
    </CursorArea>
  );
}
