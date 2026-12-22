import "server-only";
import type { BrowserEvent } from "./analytics-event";
import { createHash, randomUUID } from "node:crypto";
import { readSite } from "@/config/site";

export function analyticsEnabled() {
  return Boolean(
    /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "") &&
    process.env.GA_API_SECRET?.trim() &&
    readSite(process.env).indexable,
  );
}

// Only validated events reach this server-only transport. Never forward browser headers.
export async function publish(
  request: Request,
  event:
    | BrowserEvent
    | {
        name: "generate_lead";
        params: {
          source: "catalog" | "project" | "contact";
          service_id: string;
        };
      },
) {
  try {
    if (!analyticsEnabled()) return;
    const url = new URL("https://www.google-analytics.com/mp/collect");
    url.searchParams.set("measurement_id", process.env.NEXT_PUBLIC_GA_ID!);
    url.searchParams.set("api_secret", process.env.GA_API_SECRET!);
    const session = request.headers.get("x-analytics-session") || randomUUID();
    const digest = createHash("sha256").update(session).digest();
    const client_id = [digest.readUInt32BE(0), digest.readUInt32BE(4)].join(
      ".",
    );
    await fetch(url, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(1500),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_id, events: [event] }),
    });
  } catch {
    // Analytics availability must never change delivery status.
  }
}
