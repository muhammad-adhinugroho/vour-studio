import { HomeSchema } from "@/components/seo";
import { pageMetadata } from "@/lib/seo";
import { ArticleSection } from "@/components/articles/article-section";
import { publishedArticles } from "@/lib/articles";
import { featuredProjects, publishedProjects } from "@/lib/projects";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { WebsiteCatalog } from "@/components/home/website-catalog";
import { Benefits } from "@/components/home/studio";
import { RouteMap } from "@/components/home/route-map";
import { Technologies } from "@/components/home/technologies";
import { technologies } from "@/config/technologies";
import { Faq } from "@/components/home/faq";
import { FinalCallToAction } from "@/components/home/final-call";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";
import { publishedTestimonials } from "@/data/testimonials";
import { FloatingChat } from "@/components/shared/floating-chat";
import { Hero } from "@/components/home/hero";
import { RevealContainer } from "@/components/home/reveal-container";
import { Consultation } from "@/components/home/consultation";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { readSite } from "@/config/site";

export const metadata = pageMetadata(
  "/",
  "Bandingkan paket jasa pembuatan website dan aplikasi, lihat contoh proyek, dan konsultasikan kebutuhan bisnismu dengan vourdev.",
  "Jasa Pembuatan Website & Aplikasi Profesional",
);

export default function Home() {
  const featured = featuredProjects(publishedProjects());
  const { indexable } = readSite(process.env);
  const chat = buildWhatsAppLink({ type: "general" });

  return (
    <>
      <HomeSchema />
      <RevealContainer>
        <Hero chat={chat} />
        <Technologies items={technologies} />
        <section
          id="konsultasi"
          tabIndex={-1}
          className="mt-section outline-none"
        >
          <Consultation />
        </section>
        <Benefits />
        <Services />
        <WebsiteCatalog />
        <FeaturedProjects projects={featured} />
      </RevealContainer>
      <RouteMap />
      <Testimonials items={publishedTestimonials(indexable)} />
      <RevealContainer>
        <Faq />
        <ArticleSection articles={publishedArticles().slice(0, 3)} latest />
      </RevealContainer>
      <FinalCallToAction />
      <FloatingChat href={chat.href} />
    </>
  );
}
