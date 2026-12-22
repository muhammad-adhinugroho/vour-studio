import { mediaFrame } from "@/components/ui/media-frame";
import Image from "next/image";
import { ChatLink, type Chat } from "@/components/shared/chat-link";
import { Button } from "@/components/ui/button";
import { StatusIndicator } from "@/components/shared/status-indicator";
import styles from "./hero.module.css";
import { heroImage } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function Hero({ chat }: { chat: Chat }) {
  return (
    <section id="hero" className="pt-group desktop:pt-intro">
      <div className={styles.item}>
        <StatusIndicator />
      </div>
      <h1 className="mt-(--hero-gap) max-w-[24ch]">
        <span className={cn("block [--order:1]", styles.item)}>
          Website dan aplikasi yang{" "}
        </span>
        <span
          className={cn(
            "accent-warm block w-fit pb-[0.1em] [--order:2]",
            styles.item,
          )}
        >
          tumbuh bersama bisnismu.
        </span>
      </h1>
      <p
        className={cn(
          "mt-group max-w-[60ch] text-lead [--order:3]",
          styles.item,
        )}
      >
        Kami membantu kamu memilih dan membangun website atau aplikasi, dari
        katalog sederhana sampai toko online dengan stok otomatis.
      </p>
      <div
        className={cn(
          "mt-group flex flex-wrap gap-actions [--order:4]",
          styles.item,
        )}
      >
        <Button asChild variant="blue">
          <a href="#konsultasi">Mulai konsultasi</a>
        </Button>
        <Button asChild variant="light-gray">
          <a href="#projects">Lihat proyek</a>
        </Button>
      </div>
      <figure className="mt-group">
        <div className={cn("flex justify-end pe-[6%]", styles.tab)}>
          <ChatLink
            chat={chat}
            aria-label="Let’s chat, konsultasi via WhatsApp"
            className="on-blue action-transition grid h-14 w-28 cursor-pointer place-items-center rounded-t-full pt-label text-meta font-medium uppercase hover:bg-action-bright focus-visible:bg-action-bright focus-visible:-outline-offset-8 desktop:h-17 desktop:w-34 desktop:pt-3.5 desktop:text-help"
          >
            <span lang="en">Let’s chat</span>
          </ChatLink>
        </div>
        <div className={cn("aspect-(--showcase-ratio)", mediaFrame)}>
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            sizes="(min-width: 1200px) 1136px, 100vw"
            preload
            fetchPriority="high"
            className={cn("object-cover", styles.showcase)}
          />
        </div>
      </figure>
    </section>
  );
}
