export type Availability = {
  status: "unknown" | "available" | "limited" | "full" | "waitlist" | "holiday";
  slots: number | null;
  validUntil: string | null;
};

// Pemilik memperbarui slot setelah verifikasi DP. Isi batas waktu ISO dengan zona (+07:00).
export const availability: Availability = {
  status: "unknown",
  slots: null,
  validUntil: null,
};
