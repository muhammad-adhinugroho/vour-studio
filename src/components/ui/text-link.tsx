import motion from "./action.module.css";
import type { ComponentProps } from "react";

export function TextLink({
  className = "",
  ...props
}: ComponentProps<"a"> & { href: string }) {
  return (
    <a
      className={`${motion.action} action-transition inline-flex min-h-target min-w-target items-center gap-label text-control underline underline-offset-4 hover:decoration-2 ${className}`}
      {...props}
    />
  );
}
