import type { Availability } from "@/config/availability";

const jakarta = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  timeStyle: "medium",
  hourCycle: "h23",
});

export function formatWib(now: number) {
  return jakarta.format(now) + " WIB";
}

const fallback = "Konsultasikan jadwal proyek";

function current(
  validUntil: Availability["validUntil"],
  now: number | null,
): boolean {
  if (now === null || !validUntil || !/(Z|[+-]\d{2}:\d{2})$/.test(validUntil))
    return false;
  const expiry = Date.parse(validUntil);
  return Number.isFinite(expiry) && now < expiry;
}

export function availabilityOpen(
  { status, validUntil }: Availability,
  now: number | null,
) {
  return (
    !current(validUntil, now) || (status !== "full" && status !== "holiday")
  );
}

export function availabilityLabel(
  { status, slots, validUntil }: Availability,
  now: number | null,
) {
  if (!current(validUntil, now)) return fallback;

  switch (status) {
    case "available":
    case "limited":
      if (slots === null)
        return status === "available"
          ? "Slot proyek tersedia"
          : "Slot proyek terbatas";
      if (!Number.isSafeInteger(slots) || slots <= 0) return fallback;
      return `${status === "available" ? "Tersedia" : "Tersisa"} ${slots} slot proyek`;
    case "full":
      return "Jadwal bulan ini sudah penuh. Tanyakan jadwal berikutnya.";
    case "waitlist":
      return "Antrean proyek dibuka";
    case "holiday":
      return "Studio sedang libur";
    default:
      return fallback;
  }
}
