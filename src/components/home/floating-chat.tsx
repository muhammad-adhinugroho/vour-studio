"use client";

import { MessageCircle, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import styles from "./floating-chat.module.css";

export function FloatingChat({
  href,
  message,
}: {
  href: string | null;
  message: string;
}) {
  const trigger = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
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
          "a,button,summary,input,select,textarea,label,#faq details,[tabindex]:focus-visible",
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
  const icon = <MessageCircle aria-hidden />;
  const action =
    "action-transition grid size-full cursor-pointer place-items-center rounded-pill bg-surface-inverse text-text-inverse hover:bg-action";
  return (
    <>
      <div ref={trigger} className={`${styles.trigger} z-10 size-floating`}>
        {href ? (
          <a
            className={action}
            href={href}
            aria-label="Konsultasi via WhatsApp"
            aria-describedby="chat-hint"
          >
            {icon}
          </a>
        ) : (
          <button
            type="button"
            className={action}
            aria-label="Pratinjau pesan WhatsApp"
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              dialog.current?.showModal();
            }}
          >
            {icon}
          </button>
        )}
      </div>
      {!href && (
        <dialog
          ref={dialog}
          aria-labelledby="chat-title"
          className="fixed inset-0 m-auto max-h-[90dvh] w-[min(28rem,92vw)] rounded-card bg-canvas p-card text-text backdrop:bg-surface-inverse/50"
        >
          <form
            method="dialog"
            className="flex items-center justify-between gap-label"
          >
            <h2 id="chat-title" className="text-package">
              Pratinjau pesan
            </h2>
            <Button
              type="submit"
              variant="secondary"
              aria-label="Tutup pratinjau"
              className="shrink-0 px-actions!"
            >
              <X aria-hidden />
            </Button>
          </form>
          <p className="mt-field numeric">{message}</p>
        </dialog>
      )}
    </>
  );
}
