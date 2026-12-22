"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { circleControl } from "@/components/ui/control";
import { CursorArea } from "@/components/ui/cursor";
import styles from "./testimonials.module.css";
import { cn } from "@/lib/utils";

const arrow = `${circleControl} border-separator-inverse hover:border-transparent hover:bg-action aria-disabled:pointer-events-none aria-disabled:opacity-40`;

function step(track: HTMLUListElement) {
  const [first, second] = track.children as Iterable<HTMLElement>;
  return second ? second.offsetLeft - first.offsetLeft : 1;
}

// Wide screens show several quotes, so the final scroll position comes early.
function measure(track: HTMLUListElement) {
  const { scrollLeft, scrollWidth, clientWidth } = track;
  return {
    first: Math.round(scrollLeft / step(track)),
    visible: Math.max(1, Math.round(clientWidth / step(track))),
    end: scrollLeft >= scrollWidth - clientWidth - 2,
  };
}

export function TestimonialSlider({ children }: { children: ReactNode }) {
  const quotes = Children.toArray(children);
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{
    x: number;
    left: number;
    lastX: number;
    lastTime: number;
    speed: number;
  } | null>(null);
  const [view, setView] = useState({ first: 0, visible: 1, end: false });
  const last = quotes.length - 1;

  useEffect(() => {
    if (!last) return;
    const node = track.current!;
    const observer = new ResizeObserver(() => setView(measure(node)));
    observer.observe(node);
    return () => observer.disconnect();
  }, [last]);

  function show(position: number) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current!.scrollTo({
      left: Math.max(0, position) * step(track.current!),
      behavior: reduced ? "instant" : "smooth",
    });
  }
  const from = view.end ? quotes.length - view.visible : view.first;
  const to = from + view.visible;

  // Touch keeps native scrolling. Mouse and pen drag the same scroll position.
  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || event.button !== 0) return;
    drag.current = {
      x: event.clientX,
      left: track.current!.scrollLeft,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      speed: 0,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state) return;
    track.current!.scrollLeft = state.left - (event.clientX - state.x);
    const elapsed = event.timeStamp - state.lastTime;
    if (elapsed > 0) state.speed = (event.clientX - state.lastX) / elapsed;
    state.lastX = event.clientX;
    state.lastTime = event.timeStamp;
  }
  function end(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state) return;
    drag.current = null;
    const { scrollLeft } = track.current!;
    if (Math.abs(scrollLeft - state.left) <= 4) return;
    // A quick flick carries on to the next quote. A pause before release does not.
    const flick = event.timeStamp - state.lastTime < 80 ? state.speed * 200 : 0;
    // Quotes are wide, so a short pull already commits to its direction.
    const position = (scrollLeft - flick) / step(track.current!);
    show(
      scrollLeft > state.left
        ? Math.ceil(position - 0.15)
        : Math.floor(position + 0.15),
    );
  }

  const list = (
    <ul
      ref={track}
      role="list"
      aria-label="Testimoni"
      tabIndex={last ? 0 : undefined}
      className={cn(styles.track, "flex overflow-x-auto overscroll-x-contain")}
      onScroll={(event) => setView(measure(event.currentTarget))}
    >
      {quotes.map((quote, position) => (
        <li
          key={position}
          className={
            last
              ? "w-[85%] shrink-0 pe-group tablet:w-[70%] desktop:w-[58.5%] desktop:pe-30"
              : "max-w-article"
          }
        >
          {quote}
        </li>
      ))}
    </ul>
  );
  if (!last) return <div className="mt-intro">{list}</div>;

  return (
    <CursorArea
      replace
      className="mt-intro"
      label={
        <span
          className={cn("flex items-center gap-3.5 text-question", styles.knob)}
        >
          <ChevronLeft size={20} />
          Drag
          <ChevronRight size={20} />
        </span>
      }
    >
      <div
        data-cursor=""
        className={cn("py-group", styles.drag)}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      >
        {list}
      </div>
      <div className="mt-field flex items-center gap-actions [@media(scripting:none)]:hidden">
        <button
          type="button"
          aria-label="Testimoni sebelumnya"
          aria-disabled={view.first === 0}
          className={arrow}
          onClick={() => show(view.first - 1)}
        >
          <ChevronLeft aria-hidden size={20} />
        </button>
        <button
          type="button"
          aria-label="Testimoni berikutnya"
          aria-disabled={view.end}
          className={arrow}
          onClick={() => show(view.first + 1)}
        >
          <ChevronRight aria-hidden size={20} />
        </button>
        <p
          role="status"
          className="ms-label numeric text-text-inverse-secondary"
        >
          {to > from + 1 ? `${from + 1}–${to}` : to} dari {quotes.length}
        </p>
      </div>
    </CursorArea>
  );
}
