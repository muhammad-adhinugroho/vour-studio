"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

// Sebelum hidrasi, tautan menu menuju navigasi di footer.
const subscribe = () => () => {};

export function MobileMenu({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 70rem)");
    function closeOnDesktop() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const label = (
    <>
      <Menu aria-hidden /> Buka menu
    </>
  );
  return (
    <div className="desktop:hidden">
      <Button asChild variant="secondary" className="min-h-target px-3!">
        {hydrated ? (
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            {label}
          </button>
        ) : (
          <a href="#navigasi">{label}</a>
        )}
      </Button>
      <dialog
        ref={dialog}
        aria-label="Menu utama"
        className="fixed inset-0 m-0 h-dvh max-h-dvh w-full max-w-none overflow-y-auto overscroll-contain bg-canvas text-text motion-safe:transition-[opacity,translate] motion-safe:duration-(--motion-menu) motion-safe:ease-enter starting:open:-translate-y-3 starting:open:opacity-0"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a"))
            event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls =
            event.currentTarget.querySelectorAll<HTMLElement>(
              "button, a[href]",
            );
          const first = controls[0],
            last = controls[controls.length - 1];
          if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }}
      >
        <Container className="pb-group">
          <form
            method="dialog"
            className="flex min-h-header items-center justify-end border-b border-separator"
          >
            <Button
              type="submit"
              variant="secondary"
              className="min-h-target px-3"
            >
              <X aria-hidden />
              Tutup menu
            </Button>
          </form>
          <div className="pt-field">{children}</div>
        </Container>
      </dialog>
    </div>
  );
}
