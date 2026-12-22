"use client";

import { useEffect, useRef } from "react";
import { ChatLink, type Chat } from "@/components/shared/chat-link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import styles from "./floating-chat.module.css";
import { cn } from "@/lib/utils";

export function FloatingChat({ href }: Chat) {
  const trigger = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const button = trigger.current;
    const hero = document.getElementById("hero");
    const footer = document.getElementById("navigasi");
    const contact = document.getElementById("kontak");
    const main = document.getElementById("utama");
    if (!button || !hero || !footer || !main) return;

    const overlap = new Set<Element>();
    const update = () => {
      const pastHero = hero.getBoundingClientRect().bottom <= 0;
      const aboveFooter =
        footer.getBoundingClientRect().top > window.innerHeight;
      const contactBox = contact?.matches(":target")
        ? contact.getBoundingClientRect()
        : null;
      const atContact =
        contactBox &&
        contactBox.bottom > 0 &&
        contactBox.top < window.innerHeight;
      button.toggleAttribute(
        "data-visible",
        pastHero && aboveFooter && !atContact && !overlap.size,
      );
    };

    // Only test the corner occupied by the action and its focus ring.
    let corner: IntersectionObserver;
    const observeControls = () => {
      corner?.disconnect();
      overlap.clear();
      const { top, left } = button.getBoundingClientRect();
      corner = new IntersectionObserver(
        (entries, observer) => {
          if (observer !== corner) return;
          for (const entry of entries) {
            if (entry.isIntersecting) overlap.add(entry.target);
            else overlap.delete(entry.target);
          }
          update();
        },
        { rootMargin: `${6 - top}px 0px 0px ${6 - left}px` },
      );
      main
        .querySelectorAll(
          'a,button,summary,input,select,textarea,label,#faq details,[tabindex="0"]:focus-visible',
        )
        .forEach((element) => {
          if (!button.contains(element)) corner.observe(element);
        });
    };
    const edges = new IntersectionObserver(update);
    edges.observe(hero);
    edges.observe(footer);
    if (contact) edges.observe(contact);
    const changes = new MutationObserver(observeControls);
    changes.observe(main, { childList: true, subtree: true });
    observeControls();
    main.addEventListener("focusin", observeControls);
    window.addEventListener("resize", observeControls);
    window.addEventListener("hashchange", update);
    return () => {
      corner.disconnect();
      edges.disconnect();
      changes.disconnect();
      main.removeEventListener("focusin", observeControls);
      window.removeEventListener("resize", observeControls);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  return (
    <div ref={trigger} className={cn(styles.trigger, "z-10 size-floating")}>
      <ChatLink
        chat={{ href }}
        aria-label="Konsultasi via WhatsApp"
        className={cn(
          styles.link,
          "action-transition grid size-full place-items-center rounded-full text-text-on-action",
        )}
      >
        <WhatsAppIcon size={30} />
      </ChatLink>
    </div>
  );
}
