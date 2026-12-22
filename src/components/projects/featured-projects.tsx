import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/projects";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectShowcase } from "./project-showcase";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  return (
    <section id="projects" tabIndex={-1} className="mt-section outline-none">
      <SectionHeader
        title={
          <>
            Proyek <br />
            Pilihan.
          </>
        }
        intro="Contoh rancangan kami untuk kebutuhan bisnis yang berbeda, dari kedai kopi sampai agen perjalanan."
        action={
          <Button asChild>
            <Link href="/projects">Lihat semua proyek</Link>
          </Button>
        }
      />
      <ProjectShowcase projects={projects} heading="h3" />
    </section>
  );
}
