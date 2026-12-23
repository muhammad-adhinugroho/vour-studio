import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  EllipsisVertical,
  Plus,
  RotateCw,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function WindowLights() {
  return (
    <span className="flex shrink-0 gap-1 [&>span]:size-2 [&>span]:rounded-full">
      <span className="bg-accent-start" />
      <span className="bg-label saturate-[4.5]" />
      <span className="bg-success-text brightness-150" />
    </span>
  );
}

export function MockBrowser({
  title,
  icon,
  address,
  children,
  className,
}: {
  title: string;
  icon: ReactNode;
  address: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("overflow-hidden rounded-card bg-canvas", className)}
    >
      <div className="border-b border-separator text-[0.6875rem] leading-none text-text-secondary">
        <div className="flex items-center gap-2 bg-separator px-2.5 pt-1.5 @xs:gap-3">
          <span className="mb-1.5 flex">
            <WindowLights />
          </span>
          <span className="flex min-w-0 items-center gap-1.5 rounded-t-card bg-canvas px-label py-2 text-text @xs:w-44">
            {icon}
            <span className="truncate">{title}</span>
            <X size={11} className="ms-auto" />
          </span>
          <Plus size={13} className="mb-1 hidden @min-[14rem]:block" />
          <ChevronDown size={13} className="ms-auto mb-1 hidden @xs:block" />
        </div>
        <div className="flex items-center gap-2 px-2.5 py-1.5">
          <ArrowLeft size={13} />
          <ArrowRight size={13} className="hidden opacity-50 @xs:block" />
          <RotateCw size={12} className="hidden @min-[15rem]:block" />
          <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-surface px-2 py-1.5">
            <SlidersHorizontal size={11} />
            <span className="truncate">{address}</span>
            <Star size={12} className="ms-auto hidden @xs:block" />
          </span>
          <EllipsisVertical size={13} />
        </div>
      </div>
      {children}
    </div>
  );
}
