import { Breadcrumbs } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { services } from "@/components/projects/project-meta";
import { Button } from "@/components/ui/button";
import { choiceRing } from "@/components/ui/control";
import tabs from "@/components/ui/tabs.module.css";
import styles from "./filters.module.css";
import { EmptyState } from "@/components/ui/empty-state";
import { Container } from "@/components/ui/container";
import { FinalCallToAction } from "@/components/home/final-call";
import { FloatingChat } from "@/components/shared/floating-chat";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { publishedProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
  "/projects",
  "Lihat contoh rancangan website dan aplikasi vourdev, dari kebutuhan pengguna hingga pilihan fitur.",
  "Portofolio dan Konsep Website & Aplikasi",
);

export default function Projects() {
  const projects = publishedProjects();
  return (
    <>
      <Container className="pt-intro desktop:pt-28">
        <Breadcrumbs path="/projects" visible={false} />
        <h1 id="hero" className="max-w-[20ch]">
          Rancangan website dan aplikasi{" "}
          <span className="accent-warm box-decoration-clone pb-[0.1em]">
            untuk beragam bisnis.
          </span>
        </h1>
        {projects.length ? (
          <form className={styles.gallery}>
            <div className="mt-group flex flex-wrap items-center justify-between gap-x-group gap-y-field">
              <p className="max-w-description">
                Jelajahi portofolio dan konsep rancangan kami, dari menu kedai
                hingga portal pendaftaran.
              </p>
              <fieldset className="min-w-0">
                <legend className="sr-only">
                  Filter proyek berdasarkan layanan
                </legend>
                <div className={cn("flex flex-wrap gap-x-glyph", tabs.line)}>
                  {Object.entries({ all: "Semua", ...services }).map(
                    ([value, label]) => (
                      <label
                        key={value}
                        className={cn(
                          "action-transition relative flex min-h-target min-w-target cursor-pointer items-center justify-center text-body text-text-secondary hover:text-link has-checked:text-link",
                          choiceRing,
                          tabs.tab,
                        )}
                      >
                        <input
                          type="radio"
                          className="sr-only"
                          name="layanan"
                          value={value}
                          defaultChecked={value === "all"}
                          data-empty={
                            value !== "all" &&
                            !projects.some(
                              (project) => project.service === value,
                            )
                          }
                        />
                        {label}
                      </label>
                    ),
                  )}
                </div>
              </fieldset>
            </div>
            <ProjectShowcase projects={projects} heading="h2" />
            <div className={styles.empty} role="status">
              <EmptyState
                action={
                  <Button type="reset" variant="light-gray">
                    Tampilkan semua proyek
                  </Button>
                }
              >
                Belum ada proyek untuk kategori ini.
              </EmptyState>
            </div>
          </form>
        ) : (
          <EmptyState>Belum ada proyek yang diterbitkan.</EmptyState>
        )}
        <FloatingChat href={buildWhatsAppLink({ type: "general" }).href} />
      </Container>
      <FinalCallToAction />
    </>
  );
}
