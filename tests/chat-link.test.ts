import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { ChatLink } from "../src/components/shared/chat-link";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

afterEach(() => vi.unstubAllEnvs());

const render = () =>
  renderToStaticMarkup(
    createElement(
      ChatLink,
      { chat: buildWhatsAppLink({ type: "general" }) },
      "Chat",
    ),
  );

it("opens the business number directly with a prepared message", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", undefined);
  const html = render();
  expect(html).toContain('href="https://wa.me/6287787388296?text=Halo+vourdev');
  expect(html).not.toMatch(/<dialog|<button|Pratinjau/);
});

it("falls back to the brief form when the number is switched off", () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP", "");
  expect(render()).toBe('<a href="/kontak">Chat</a>');
});
