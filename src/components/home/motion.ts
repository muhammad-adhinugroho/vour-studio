// Only attach decorative observers while the visitor allows motion.
export function observeMotion(start: () => () => void, condition = "") {
  if (!("IntersectionObserver" in window)) return;
  const media = window.matchMedia(
    "(prefers-reduced-motion: no-preference)" + condition,
  );
  let stop: (() => void) | undefined;
  function update() {
    stop?.();
    stop = media.matches ? start() : undefined;
  }
  update();
  media.addEventListener("change", update);
  return () => {
    media.removeEventListener("change", update);
    stop?.();
  };
}
