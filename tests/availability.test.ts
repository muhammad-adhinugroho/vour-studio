import { expect, it } from "vitest";
import {
  availabilityLabel,
  availabilityOpen,
  formatWib,
} from "../src/lib/availability";

const now = Date.parse("2026-05-01T17:00:00Z");
const validUntil = "2026-05-03T00:00:00+07:00";
const fallback = "Konsultasikan jadwal proyek";

it("uses Jakarta time across midnight", () => {
  expect(formatWib(now - 1000)).toBe("23:59:59 WIB");
  expect(formatWib(now)).toBe("00:00:00 WIB");
});

it("keeps static HTML and missing or expired data neutral", () => {
  const offer = { status: "available", slots: 2, validUntil } as const;
  expect(availabilityLabel(offer, null)).toBe(fallback);
  expect(availabilityLabel(offer, Date.parse(validUntil))).toBe(fallback);
  for (const date of [
    null,
    "",
    "invalid",
    "2099-01-01T00:00:00",
    "2025-01-01T00:00:00Z",
  ]) {
    expect(availabilityLabel({ ...offer, validUntil: date }, now)).toBe(
      fallback,
    );
  }
  expect(
    availabilityLabel({ status: "unknown", slots: null, validUntil }, now),
  ).toBe(fallback);
});

it("only shows positive whole counts supplied for open slots", () => {
  const offer = { status: "limited", slots: 2, validUntil } as const;
  expect(availabilityLabel(offer, now)).toBe("Tersisa 2 slot proyek");
  expect(availabilityLabel({ ...offer, status: "available" }, now)).toBe(
    "Tersedia 2 slot proyek",
  );
  expect(availabilityLabel({ ...offer, slots: null }, now)).toBe(
    "Slot proyek terbatas",
  );
  for (const slots of [-1, 0, 1.5]) {
    expect(availabilityLabel({ ...offer, slots }, now)).toBe(fallback);
  }
});

it("offers the next schedule when full and hides counts when closed", () => {
  const data = { slots: 4, validUntil };
  expect(availabilityLabel({ ...data, status: "full" }, now)).toBe(
    "Jadwal bulan ini sudah penuh. Tanyakan jadwal berikutnya.",
  );
  expect(availabilityLabel({ ...data, status: "waitlist" }, now)).toBe(
    "Antrean proyek dibuka",
  );
  expect(availabilityLabel({ ...data, status: "holiday" }, now)).toBe(
    "Studio sedang libur",
  );
});

it("marks the studio as closed only while a valid full or holiday notice applies", () => {
  const data = { slots: null, validUntil };
  for (const status of ["full", "holiday"] as const) {
    expect(availabilityOpen({ ...data, status }, now)).toBe(false);
    expect(availabilityOpen({ ...data, status }, Date.parse(validUntil))).toBe(
      true,
    );
  }
  expect(availabilityOpen({ ...data, status: "available" }, now)).toBe(true);
  expect(availabilityOpen({ ...data, status: "full" }, null)).toBe(true);
});
