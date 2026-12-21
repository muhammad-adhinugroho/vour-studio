import Image from "next/image";
import type { Technology } from "@/config/technologies";
import { Marquee } from "./marquee";

export function Technologies({ items }: { items: readonly Technology[] }) {
  const verified = items.filter((item) => item.verified);
  if (!verified.length) return null;

  return (
    <Marquee>
      {verified.map(({ name, logo }) => (
        <li key={name}>
          <Image
            src={logo}
            alt={name}
            width={128}
            height={32}
            unoptimized
            className="h-8 w-auto max-w-32 object-contain"
          />
        </li>
      ))}
    </Marquee>
  );
}
