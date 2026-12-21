"use client";

import { X } from "lucide-react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

const subscribe = () => () => {};

export function PackageDetails({
  name,
  children,
  action,
}: {
  name: string;
  children: ReactNode;
  action: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const modal = useSyncExternalStore(
    subscribe,
    () =>
      typeof HTMLDialogElement !== "undefined" &&
      !!HTMLDialogElement.prototype.showModal,
    () => false,
  );
  const label = (
    <>
      Lihat rincian<span className="sr-only"> {name}</span>
    </>
  );
  if (!modal)
    return (
      <details>
        <summary className="cursor-pointer py-actions text-control underline underline-offset-4">
          {label}
        </summary>
        {children}
      </details>
    );

  return (
    <>
      <Button
        variant="link"
        className="self-start px-0!"
        aria-haspopup="dialog"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          dialog.current?.showModal();
        }}
      >
        {label}
      </Button>
      <dialog
        ref={dialog}
        aria-label={name}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(42rem,92vw)] max-w-none overflow-y-auto overscroll-contain rounded-card bg-canvas px-card pb-card text-text backdrop:bg-surface-inverse/50"
      >
        <form
          method="dialog"
          className="sticky top-0 flex items-center justify-between gap-label border-b border-separator bg-canvas py-field"
        >
          <h3 className="text-package">{name}</h3>
          <Button
            variant="secondary"
            type="submit"
            aria-label="Tutup rincian"
            className="shrink-0 px-actions!"
          >
            <X aria-hidden />
          </Button>
        </form>
        {children}
        {action}
      </dialog>
    </>
  );
}
