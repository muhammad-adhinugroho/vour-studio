// Aktifkan hanya setelah pemilik mengonfirmasi izin tertulis.
export const testimonialsEnabled = false;

export function productionTestimonials<T extends { dummy: boolean }>(
  items: T[],
  enabled = testimonialsEnabled,
) {
  return enabled ? items.filter((item) => !item.dummy) : [];
}
