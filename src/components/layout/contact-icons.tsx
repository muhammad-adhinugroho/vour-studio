import { Mail } from "lucide-react";
import { ChatLink } from "@/components/shared/chat-link";
import { circleControl } from "@/components/ui/control";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { contactHref, socialProfiles } from "@/config/navigation";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// Lucide no longer ships brand marks.
const marks = {
  instagram: {
    name: "Instagram",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.4A4 4 0 1 1 12.6 8a4 4 0 0 1 3.4 3.4zM17.5 6.5h.01",
  },
  linkedin: {
    name: "LinkedIn",
    path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM6 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0z",
  },
  facebook: {
    name: "Facebook",
    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
};

export function ContactIcons({
  email,
  inverse = false,
}: {
  email: string | null;
  inverse?: boolean;
}) {
  const circle = cn(
    circleControl,
    "size-11",
    inverse
      ? "border-separator-inverse hover:bg-canvas hover:text-link"
      : "border-separator text-text-secondary hover:border-action hover:text-link",
  );
  return (
    <ul role="list" className="flex flex-wrap gap-label">
      <li>
        <ChatLink
          chat={buildWhatsAppLink({ type: "general" })}
          aria-label="Konsultasi via WhatsApp"
          className={circle}
        >
          <WhatsAppIcon size={20} />
        </ChatLink>
      </li>
      <li>
        <a
          href={email ? `mailto:${email}` : contactHref}
          aria-label={email ? "Kirim email" : "Kirim brief proyek"}
          className={circle}
        >
          <Mail aria-hidden size={20} />
        </a>
      </li>
      {(Object.keys(marks) as (keyof typeof marks)[]).map((key) => {
        const href = socialProfiles[key];
        return (
          href && (
            <li key={key}>
              <a href={href} aria-label={marks[key].name} className={circle}>
                <svg
                  aria-hidden
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={marks[key].path} />
                </svg>
              </a>
            </li>
          )
        );
      })}
    </ul>
  );
}
