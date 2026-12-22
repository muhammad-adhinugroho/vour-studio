import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { ProjectGrid } from "@/components/projects/project-grid";
import { services } from "@/components/projects/project-meta";
import { Button } from "@/components/ui/button";
import styles from "./filters.module.css";
import { Container } from "@/components/ui/container";
import { FloatingChat } from "@/components/home/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { publishedProjects } from "@/lib/projects";

export const metadata = pageMetadata(
  "/projects",
  "Lihat contoh rancangan website dan aplikasi vourdev, dari kebutuhan pengguna hingga pilihan fitur.",
);

export default function Projects() {
  const projects = publishedProjects();
  return (
    <Container className="pt-group pb-section tablet:pt-intro">
      <header id="hero">
        <Breadcrumbs path="/projects" />

        <h1>Projects</h1>
        <p className="mt-group max-w-description text-lead text-text-muted">
          {projects.length
            ? "Pilih jenis layanan untuk melihat contoh rancangan kami, dari menu kedai hingga aplikasi inventaris."
            : "Belum ada proyek yang diterbitkan."}
        </p>
      </header>
      {projects.length > 0 && (
        <form className={styles.gallery}>
          <fieldset className="mt-group min-w-0 border-b border-separator">
            <legend className="sr-only">
              Filter proyek berdasarkan layanan
            </legend>
            <div className="flex flex-wrap gap-x-glyph gap-y-label">
              {Object.entries({ all: "Semua", ...services }).map(
                ([value, label]) => (
                  <label
                    key={value}
                    className="relative flex min-h-action min-w-target cursor-pointer items-center justify-center border-b-2 border-transparent text-control text-text-muted hover:text-link has-checked:border-action has-checked:text-link"
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      name="layanan"
                      value={value}
                      defaultChecked={value === "all"}
                      data-empty={
                        value !== "all" &&
                        !projects.some((project) => project.service === value)
                      }
                    />
                    {label}
                  </label>
                ),
              )}
            </div>
          </fieldset>
          <ProjectGrid projects={projects} />
          <div className={styles.empty} role="status">
            <p>Belum ada proyek untuk kategori ini.</p>
            <Button type="reset" className="mt-field" variant="secondary">
              Tampilkan semua proyek
            </Button>
          </div>
        </form>
      )}
      <FloatingChat {...buildWhatsAppLink({ type: "general" })} />
    </Container>
  );
}
