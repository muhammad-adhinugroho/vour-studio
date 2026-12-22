import Link from "next/link";
import type { Project } from "@/lib/projects";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudioStatus } from "./studio-status";
import styles from "./hero.module.css";

export function Hero({ project }: { project: Project | undefined }) {
  return (
    <section id="hero" className="pt-group tablet:pt-intro">
      <StudioStatus />
      <div className="page-grid mt-(--hero-gap) items-center gap-y-group">
        <h1 className={`col-span-full desktop:col-span-11 ${styles.title}`}>
          Website dan aplikasi yang tumbuh bersama bisnismu.
        </h1>
        <p className="col-span-full max-w-description text-lead text-text-muted desktop:col-span-6">
          Kami membantu kamu memilih dan membangun website atau aplikasi, dari
          katalog sederhana sampai toko online dengan stok otomatis.
        </p>
        <div className="col-span-full flex flex-wrap gap-actions desktop:col-span-5 desktop:col-end-[-1] desktop:justify-end">
          <Button asChild>
            <a href="#konsultasi">
              Mulai konsultasi <ArrowDown aria-hidden />
            </a>
          </Button>
          <Button asChild variant="link" className="px-0!">
            <a href="#projects">Lihat Projects</a>
          </Button>
        </div>
      </div>
      {project && (
        <Link
          href={`/projects/${project.slug}`}
          className="mt-(--showcase-gap) block"
        >
          <figure>
            <div className="relative aspect-(--showcase-ratio) overflow-hidden rounded-image bg-surface">
              <Image
                src={project.cover}
                alt={project.coverAlt}
                fill
                sizes="(min-width: 1600px) 1440px, (min-width: 768px) 90vw, 125vw"
                preload
                fetchPriority="high"
                className={`object-cover ${styles.showcase}`}
              />
            </div>
            <figcaption className="mt-field flex flex-wrap items-center justify-between gap-label">
              <span className="font-medium">{project.title}</span>
              <span className="metadata text-text-muted">Concept Project</span>
            </figcaption>
          </figure>
        </Link>
      )}
    </section>
  );
}
