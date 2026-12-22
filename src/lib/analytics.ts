import type { BrowserEvent } from "@/lib/analytics-event";

let session: string | undefined;
export function analyticsHeaders(): Record<string, string> {
  if (!document.body.hasAttribute("data-analytics")) return {};
  if (session) return { "x-analytics-session": session };
  try {
    session ??=
      sessionStorage.getItem("vourdev.analytics") || crypto.randomUUID();
    sessionStorage.setItem("vourdev.analytics", session);
  } catch {
    if (!session) return {};
  }
  return { "x-analytics-session": session };
}

export function track(
  name: BrowserEvent["name"],
  params: BrowserEvent["params"] = {},
) {
  if (!document.body.hasAttribute("data-analytics")) return;
  void fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...analyticsHeaders() },
    body: JSON.stringify({ name, params }),
    keepalive: true,
    referrerPolicy: "origin",
    credentials: "omit",
  }).catch(() => {});
}

// Opening details and continuing to WhatsApp represent one package choice.
const selections = new WeakMap<HTMLElement, string>();
export function selectPackage(
  card: HTMLElement,
  params: BrowserEvent["params"],
) {
  if (!params.service_id || selections.get(card) === params.service_id) return;
  selections.set(card, params.service_id);
  track("select_package", params);
}
