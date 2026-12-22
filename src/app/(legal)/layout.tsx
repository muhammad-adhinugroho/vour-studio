import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <Container className="py-intro">
      <article className="numeric [overflow-wrap:anywhere] [&>h1]:mb-intro [&>h1]:text-section">
        {children}
      </article>
    </Container>
  );
}
