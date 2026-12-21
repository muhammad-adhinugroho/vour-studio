import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FloatingChat } from "@/components/home/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { publishedProjects } from "@/lib/projects";
import { ProjectMeta } from "./project-meta";

export const metadata = {
  title: "Projects | vourdev",
  description:
    "Lihat contoh rancangan website dan aplikasi vourdev, dari kebutuhan pengguna hingga pilihan fitur.",
};

export default function Projects() {
  const projects = publishedProjects();
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <header id="hero">
        <h1>Projects</h1>
        <p className="mt-group max-w-description text-lead text-text-muted">
          {projects.length
            ? "Lewat contoh konsep ini, kamu bisa melihat bagaimana kami merancang fitur untuk kebutuhan bisnis."
            : "Belum ada proyek yang diterbitkan."}
        </p>
      </header>
      {projects.length > 0 && (
        <ul
          role="list"
          className="mt-intro grid gap-x-gutter gap-y-section desktop:grid-cols-2"
        >
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Link className="group block" href={`/projects/${project.slug}`}>
                <div className="relative mb-field aspect-4/3 overflow-hidden rounded-image bg-surface">
                  <Image
                    src={project.cover}
                    alt={project.coverAlt}
                    fill
                    preload={index === 0}
                    sizes="(min-width: 1120px) 50vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-(--motion-project) motion-safe:group-hover:scale-(--scale-project)"
                  />
                </div>
                <ProjectMeta project={project} />
                <h2 className="mt-label flex items-center justify-between gap-field text-package">
                  {project.title}
                  <ArrowUpRight aria-hidden />
                </h2>
                <p className="mt-label max-w-description text-text-muted">
                  {project.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <FloatingChat {...buildWhatsAppLink({ type: "general" })} />
    </Container>
  );
}
