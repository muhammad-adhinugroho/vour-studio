import { projectKinds } from "@/lib/project-kinds";
import type { Project } from "@/lib/projects";

export const services = {
  website: "Website",
  "web-app": "Web App",
  pwa: "PWA",
  mobile: "Mobile App",
};

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap gap-x-field text-help numeric gap-y-label text-text-secondary">
      <span className="text-link">{projectKinds[project.kind]}</span>
      <span>{services[project.service]}</span>
      <span>{project.industry}</span>
      {project.year && <span>{project.year}</span>}
    </p>
  );
}
