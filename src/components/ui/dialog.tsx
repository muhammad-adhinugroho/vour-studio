"use client";

import { X } from "lucide-react";
import { useId, useRef, type ReactNode, type Ref } from "react";
import { Button } from "./button";
import styles from "./dialog.module.css";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  ref?: Ref<HTMLDialogElement>;
  /** What the dialog is about, above its title. */
  eyebrow?: string;
  title: string;
  closeLabel: string;
  /** Totals and actions that stay in view while the content scrolls. */
  footer?: ReactNode;
  children: ReactNode;
  [data: `data-${string}`]: string | number | undefined;
};

// Invoker commands open and close the dialog before hydration too.
const command = (name: "show-modal" | "close", id: string) => ({
  command: name,
  commandfor: id,
});

/** The one dialog of this site: fixed header, scrolling content, fixed footer. */
export function Dialog({
  id,
  ref,
  eyebrow,
  title,
  closeLabel,
  footer,
  children,
  ...data
}: Props) {
  const heading = useId();
  return (
    <dialog
      id={id}
      ref={ref}
      aria-labelledby={heading}
      className={cn(
        "dialog-panel",
        styles.dialog,
        "fixed inset-0 m-auto w-[min(44rem,calc(100vw-24px))] max-w-none p-0 backdrop:bg-surface-inverse/60",
      )}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      {...data}
    >
      <div className={styles.frame}>
        <header className="flex items-start justify-between gap-field border-b border-separator px-card py-glyph">
          <div className="min-w-0">
            {eyebrow && (
              <p className="mb-1 text-help text-text-secondary">{eyebrow}</p>
            )}
            <h2 id={heading} className="text-feature">
              {title}
            </h2>
          </div>
          <Button
            variant="light-gray"
            aria-label={closeLabel}
            className="shrink-0 px-actions"
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
            {...command("close", id)}
          >
            <X aria-hidden />
          </Button>
        </header>
        <div
          role="region"
          aria-labelledby={heading}
          tabIndex={0}
          className={cn(
            "px-card py-glyph focus-visible:-outline-offset-4",
            styles.body,
          )}
        >
          {children}
        </div>
        {footer && (
          <footer className="border-t border-separator px-card py-glyph">
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  );
}

/** An underlined button that shows details in a dialog instead of growing its card. */
export function DetailsDialog({
  name,
  eyebrow,
  footer,
  children,
}: {
  name: string;
  eyebrow?: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button
        variant="underline"
        className="justify-self-center"
        aria-haspopup="dialog"
        onClick={(event) => {
          // Safari does not focus a clicked button, so focus could not return.
          event.currentTarget.focus({ preventScroll: true });
          if (!dialog.current?.open) dialog.current?.showModal();
        }}
        {...command("show-modal", id)}
      >
        <span>
          Lihat rincian<span className="sr-only"> {name}</span>
        </span>
      </Button>
      <Dialog
        id={id}
        ref={dialog}
        eyebrow={eyebrow}
        title={name}
        closeLabel={`Tutup rincian ${name}`}
        footer={footer}
      >
        {children}
      </Dialog>
    </>
  );
}
