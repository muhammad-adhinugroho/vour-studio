import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { Website } from "@/lib/order";
import { buildWhatsAppLink, type WhatsAppContext } from "@/lib/whatsapp";

/** Opens the add-on dialog of `OrderArea`. Without JavaScript it is a plain link. */
export function OrderLink({
  service,
  withCare = false,
  choose = false,
  context = { type: "website", serviceId: service },
  variant,
  className,
  children,
}: {
  service: Website["id"];
  withCare?: boolean;
  /** Let the visitor change the website inside the dialog. */
  choose?: boolean;
  context?: WhatsAppContext;
  variant?: ComponentProps<typeof Button>["variant"];
  className?: string;
  children: ReactNode;
}) {
  const href = buildWhatsAppLink(context).href;
  return (
    <Button asChild variant={variant} className={className}>
      <a
        href={href ?? `/kontak?service=${service}`}
        aria-haspopup="dialog"
        data-order={service}
        data-care={withCare ? "" : undefined}
        data-choose={choose ? "" : undefined}
      >
        {children}
      </a>
    </Button>
  );
}
