import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { studentPackages } from "@/config/pricing";
import type { publishedStudentTemplates } from "@/lib/student-templates";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const editReminder =
  "Kamu bisa mengubah pesan sebelum mengirimnya di WhatsApp.";
type StudentPackage = (typeof studentPackages)[number];
export function StudentChat({
  item,
  template,
}: {
  item: StudentPackage;
  template?: string;
}) {
  const chat = buildWhatsAppLink({
    type: "student",
    serviceId: item.id,
    template,
  });
  const context = (
    <span className={template ? "" : "sr-only"}>
      {" "}
      {item.name}
      {template && <span className="sr-only"> untuk {template}</span>}
    </span>
  );
  return chat.href ? (
    <Button asChild variant="secondary">
      <a href={chat.href} data-package={item.id} data-price={item.price}>
        Buka WhatsApp{context}
        <ArrowUpRight aria-hidden />
      </a>
    </Button>
  ) : (
    <details>
      <Button asChild variant="secondary">
        <summary className="list-none [&::-webkit-details-marker]:hidden">
          <MessageCircle aria-hidden />
          Pratinjau pesan{context}
        </summary>
      </Button>
      <p className="mt-field numeric">{chat.message}</p>
    </details>
  );
}

export function StudentTemplates({
  templates,
}: {
  templates: ReturnType<typeof publishedStudentTemplates>;
}) {
  return (
    <section id="template" className="mt-section">
      <h2>Template yang tersedia</h2>
      {templates.map((template) => (
        <article
          key={template.slug}
          className="page-grid mt-group gap-y-group border-t border-separator pt-group"
        >
          <div className="relative col-span-full aspect-[4/3] tablet:col-span-3 desktop:col-span-5">
            <Image
              src={template.cover}
              alt={template.coverAlt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="col-span-full space-y-field tablet:col-span-5 desktop:col-span-7">
            <h3>{template.title}</h3>
            <p>{template.summary}</p>
            <h4 className="font-semibold">Yang kamu pelajari</h4>
            <ul className="list-disc pl-5">
              {template.learningGoals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
            <p className="text-text-muted">
              Teknologi yang digunakan — {template.stack.join(", ")}
            </p>
            <TextLink href={template.preview}>
              Lihat pratinjau {template.title}
              <ArrowUpRight aria-hidden />
            </TextLink>
            <p className="text-text-muted">{editReminder}</p>
            <div className="grid gap-field">
              {studentPackages
                .filter((item) => template.packageIds.includes(item.id))
                .map((item) => (
                  <StudentChat
                    key={item.id}
                    item={item}
                    template={template.title}
                  />
                ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
