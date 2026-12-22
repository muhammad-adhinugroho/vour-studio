import { publish } from "@/lib/ga";
import { event } from "@/lib/analytics-event";

export async function POST(request: Request) {
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    request.headers.get("content-type") !== "application/json" ||
    !/^[0-9]{1,3}$/.test(request.headers.get("content-length") ?? "") ||
    Number(request.headers.get("content-length")) > 512
  )
    return new Response(null, { status: 400 });
  const parsed = event.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  await publish(request, parsed.data);
  return new Response(null, { status: 204 });
}
