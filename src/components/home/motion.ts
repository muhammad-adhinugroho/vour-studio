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

const longestQueue = 5;

// Items below the fold wait invisibly, then enter once in reading order.
export function revealOnScroll(items: (HTMLElement | SVGElement)[]) {
  const seen = new Set<Element>();
  return observeMotion(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          const item = target as HTMLElement;
          observer.unobserve(item);
          seen.add(item);
          item.style.setProperty("--order", String(order));
          item.dataset.reveal = "shown";
          order = Math.min(order + 1, longestQueue);
        }
      },
      // Reaching far above the viewport also reveals what a fast jump skipped.
      { rootMargin: "100000px 0px -12% 0px" },
    );
    for (const item of items) {
      if (seen.has(item)) continue;
      if (item.getBoundingClientRect().top < window.innerHeight) {
        seen.add(item);
        continue;
      }
      item.dataset.reveal = "waiting";
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      items.forEach((item) => delete item.dataset.reveal);
    };
  });
}
