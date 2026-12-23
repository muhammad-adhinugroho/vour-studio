import { MousePointer2 } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import styles from "./mock-cursor.module.css";

export function MockCursor({
  className,
  clicks,
}: {
  className: string;
  clicks: [number, number] | [number, number, number];
}) {
  return (
    <span
      aria-hidden
      className={cn(styles.cursor, className)}
      data-clicks={clicks.length}
      style={
        {
          "--press-delays": clicks.map((ms) => `${ms - 100}ms`).join(", "),
          "--ripple-delays": clicks.map((ms) => `${ms}ms`).join(", "),
        } as CSSProperties
      }
    >
      <MousePointer2
        size={25}
        strokeWidth={1.65}
        className="fill-text text-canvas"
      />
    </span>
  );
}
