import type { ComponentProps } from "react";
import { contactHref } from "@/config/navigation";

export type Chat = { href: string | null };

/** Opens WhatsApp with a prepared message, or the brief when no number is set. */
export function ChatLink({
  chat,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { chat: Chat }) {
  return <a href={chat.href ?? contactHref} {...props} />;
}
