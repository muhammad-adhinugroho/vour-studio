import type { ReactNode } from "react";
import { SectionHeader } from "@/components/shared/section-header";

export function PriceBlock({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={id + "-judul"}
      className="mt-24 outline-none desktop:mt-30"
    >
      <SectionHeader
        id={id + "-judul"}
        heading="h3"
        title={title}
        intro={intro}
      />
      <div data-enter className="mt-group desktop:mt-12">
        {children}
      </div>
    </section>
  );
}
