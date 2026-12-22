import type { ComponentProps } from "react";

/**
 * Lucide has no brand marks. This one is "brand whatsapp" from Tabler, on the
 * same 24 px grid and 2 px stroke.
 * https://21st.dev/community/icons?icon=75c724db-2776-4f22-91a7-4b7095dd62a5
 */
export function WhatsAppIcon({
  size = 24,
  ...props
}: ComponentProps<"svg"> & { size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m3 21l1.65-3.8a9 9 0 1 1 3.4 2.9z" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0za5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}
