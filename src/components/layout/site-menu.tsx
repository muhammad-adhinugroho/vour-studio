"use client";

import { useRef, type ReactNode } from "react";
import { useHydrated } from "@/lib/use-hydrated";
import styles from "./site-menu.module.css";
import { cn } from "@/lib/utils";

const control = "grid size-target cursor-pointer place-items-center";

// A shared element, not a component: React DevTools throws when hydration
// swaps a component placed before server-rendered children.
const menuIcon = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    stroke="currentColor"
    className={cn("size-9", styles.icon)}
  >
    <line x1="5" x2="19" y1="12" y2="12" />
    <line x1="5" x2="19" y1="12" y2="12" />
  </svg>
);

export function SiteMenu({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      {hydrated ? (
        <button
          type="button"
          aria-label="Buka menu"
          aria-haspopup="dialog"
          className={cn(control, styles.trigger)}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            dialog.current?.showModal();
          }}
        >
          {menuIcon}
        </button>
      ) : (
        // The footer repeats every destination, so the menu works before hydration.
        <a
          href="#navigasi"
          aria-label="Buka menu"
          className={cn(control, styles.trigger)}
        >
          {menuIcon}
        </a>
      )}
      <dialog
        ref={dialog}
        aria-label="Menu utama"
        className={cn(
          styles.drawer,
          "on-blue fixed inset-auto start-edge top-3.5 m-0 max-h-[calc(100dvh-28px)] w-[min(350px,100vw-2*var(--margin))] max-w-none overflow-y-auto overscroll-contain backdrop:bg-transparent tablet:top-5.5 tablet:max-h-[calc(100dvh-44px)]",
        )}
        onClick={({ target, currentTarget }) => {
          if (!(target instanceof Element)) return;
          if (target === currentTarget || target.closest("a"))
            currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls =
            event.currentTarget.querySelectorAll<HTMLElement>(
              "button, a[href]",
            );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }}
      >
        <div className="grid gap-group px-6.5 pb-group">
          <form method="dialog" className="-mt-1 -mb-0.5 flex">
            <button
              type="submit"
              aria-label="Tutup menu"
              className={cn(control, "-ms-[11px]")}
            >
              {menuIcon}
            </button>
          </form>
          {children}
        </div>
      </dialog>
    </>
  );
}
