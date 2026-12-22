import type { ReactNode } from "react";

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="page-grid gap-y-field border-t border-separator py-group">
      <h2 className="col-span-full text-package desktop:col-span-4">{title}</h2>
      <div className="col-span-full max-w-[65ch] space-y-field desktop:col-span-7 desktop:col-start-6">
        {children}
      </div>
    </section>
  );
}
