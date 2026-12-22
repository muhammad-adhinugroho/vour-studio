import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
// Names every text size, or a merge mistakes it for a color and drops it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: [
        "label",
        "field",
        "group",
        "intro",
        "target",
        "action",
        "button",
        "actions",
        "glyph",
        "card",
        "section",
        "gutter",
        "margin",
        "edge",
        "header",
        "floating",
        "safe",
        "logo",
        "strip",
      ],
      radius: ["button", "input", "card", "image"],
      text: [
        "hero",
        "section",
        "row",
        "menu",
        "feature",
        "package",
        "quote",
        "question",
        "story",
        "price",
        "lead",
        "body",
        "control",
        "help",
        "meta",
      ],
    },
  },
});
