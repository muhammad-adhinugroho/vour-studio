import { HomeSchema } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { ArticleSection } from "@/components/articles/article-section";
import { publishedArticles } from "@/lib/articles";
import Link from "next/link";
import { featuredProjects, publishedProjects } from "@/lib/projects";
import { ProjectGrid } from "@/components/projects/project-grid";
import { WebsiteCatalog } from "@/components/home/website-catalog";
import { Benefits, Workflow } from "@/components/home/studio";
import { Technologies } from "@/components/home/technologies";
import { technologies } from "@/config/technologies";
import { Faq, FinalCallToAction } from "@/components/home/faq";
import { FloatingChat } from "@/components/home/floating-chat";
import { Hero } from "@/components/home/hero";
import { ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HomeSections } from "@/components/home/home-sections";
import { Consultation } from "@/components/home/consultation";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { readSite } from "@/config/site";

export const metadata = pageMetadata(
  "/",
  "Bandingkan paket jasa pembuatan website dan aplikasi, lihat contoh proyek, dan konsultasikan kebutuhan bisnismu dengan vourdev.",
  "Jasa Pembuatan Website & Aplikasi Profesional",
);

export default function Home() {
  const projects = publishedProjects();
  const featured = featuredProjects(projects);
  const hero =
    projects.find((project) => project.slug === "arunika-living") ??
    featured[0];
  const { email } = readSite(process.env);
  const chat = buildWhatsAppLink({ type: "general" });

  return (
    <>
      <HomeSchema />
      <HomeSections>
        <Hero project={hero} />
        <Technologies items={technologies} />
        <section id="konsultasi" tabIndex={-1} className="mt-section">
          <div className="page-grid items-start gap-y-group">
            <div className="col-span-full desktop:col-span-5">
              <h2>Website atau aplikasi seperti apa yang kamu butuhkan?</h2>
              <p className="mt-field max-w-description text-text-muted [@media(scripting:none)]:hidden">
                Jawab dua pertanyaan untuk melihat rekomendasi dan perkiraan
                biaya tanpa mengisi data kontak.
              </p>
              <div id="kontak" tabIndex={-1} className="mt-field">
                {chat.href ? (
                  <>
                    <Button asChild variant="link" className="px-0!">
                      <a href={chat.href}>
                        Tanya langsung via WhatsApp{" "}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                    <p className="mt-field">
                      Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.
                    </p>
                  </>
                ) : (
                  <details className="group">
                    <Button asChild variant="link" className="px-0!">
                      <summary className="list-none w-fit flex! [&::-webkit-details-marker]:hidden">
                        Pratinjau pesan umum{" "}
                        <Plus
                          aria-hidden="true"
                          className="group-open:rotate-45"
                        />
                      </summary>
                    </Button>
                    <p className="mt-field">{chat.message}</p>
                  </details>
                )}
                {email && (
                  <a
                    className="mt-field flex min-h-target w-fit items-center underline"
                    href={`mailto:${email}`}
                  >
                    Kirim email
                  </a>
                )}
              </div>
            </div>
            <div className="col-span-full desktop:col-span-7">
              <Consultation />
              <noscript>
                <p>
                  Untuk mendapatkan saran tanpa formulir, hubungi kami atau
                  lihat katalog.
                </p>
                <a
                  className="flex min-h-target w-fit items-center underline"
                  href="#harga"
                >
                  Bandingkan harga layanan
                </a>
              </noscript>
            </div>
          </div>
        </section>
        <Benefits />
        <WebsiteCatalog />
        <section id="projects" tabIndex={-1} className="mt-section">
          <div className="flex flex-wrap items-center justify-between gap-field">
            <h2>Proyek pilihan</h2>
            <Button asChild variant="link">
              <Link href="/projects">
                Lihat semua Projects <ArrowUpRight aria-hidden />
              </Link>
            </Button>
          </div>
          {featured.length > 0 && <ProjectGrid projects={featured} featured />}
        </section>
        <Workflow />
        <ArticleSection articles={publishedArticles().slice(0, 3)} latest />
        <Faq />
      </HomeSections>
      <FinalCallToAction />
      <FloatingChat {...chat} />
    </>
  );
}
