import { contactHref, destinations } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";

export function Navigation({
  placement = "desktop",
}: {
  placement?: "desktop" | "menu" | "footer";
}) {
  const footer = placement === "footer";
  return (
    <nav
      aria-label={footer ? "Footer" : "Utama"}
      className={
        placement === "desktop"
          ? "hidden flex-1 items-center justify-between desktop:flex"
          : "flex flex-col items-start gap-field"
      }
    >
      <ul
        className={placement === "desktop" ? "mx-auto flex gap-group" : "grid"}
      >
        {destinations.map(({ label, href }) => (
          <li key={label}>
            <TextLink href={href}>{label}</TextLink>
          </li>
        ))}
      </ul>
      {!footer && (
        <Button
          asChild
          variant={placement === "desktop" ? "secondary" : "primary"}
        >
          <a href={contactHref}>Mulai proyek</a>
        </Button>
      )}
    </nav>
  );
}
