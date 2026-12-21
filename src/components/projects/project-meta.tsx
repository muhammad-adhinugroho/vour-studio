import type { Project } from "@/lib/projects";

export const services = {
  website: "Website",
  "web-app": "Web App",
  pwa: "PWA",
  mobile: "Mobile App",
};

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="metadata flex flex-wrap gap-x-field gap-y-label text-text-muted">
      <span className="text-link">Concept Project</span>
      <span>{services[project.service]}</span>
      <span>{project.industry}</span>
      {project.year && <span>{project.year}</span>}
    </p>
  );
}
