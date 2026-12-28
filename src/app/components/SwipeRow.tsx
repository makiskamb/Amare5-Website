import { Children, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { GUTTER, INK, SERIF } from "./editorial";

const DRAG_THRESHOLD = 5;
const FADED = 0.35;
const MAX_VELOCITY = 1.8; // px per ms, so a quick flick travels about one or two cards

interface SwipeRowProps {
  children: ReactNode;
  gap: string;
  /* Lets the row run to the screen edges while its content lines up with the page */
  bleed?: boolean;
}

/*
 * Horizontal row: finger swipe is native scrolling, a mouse can drag it with momentum.
 * Cards that are partly out of view fade, and a thin line below shows the position.
 */
export function SwipeRow({ children, gap, bleed }: SwipeRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0, lastX: 0, lastTime: 0, velocity: 0, frame: 0 });
  const count = Children.count(children);

  useEffect(() => {
    const row = rowRef.current;
    const marker = markerRef.current;
    if (!row || !marker) return;

    const updateMarker = () => {
      const visible = row.clientWidth / row.scrollWidth;
      if (controlsRef.current) controlsRef.current.hidden = visible > 0.995;
      marker.style.width = `${visible * 100}%`;
      marker.style.left = `${(row.scrollLeft / row.scrollWidth) * 100}%`;
    };
    const fade = new IntersectionObserver(
      (entries) => entries.forEach(({ target, intersectionRatio }) => {
        (target as HTMLElement).style.opacity = String(FADED + (1 - FADED) * intersectionRatio);
      }),
      { root: row, rootMargin: "100% 0px", threshold: [0, 0.2, 0.4, 0.6, 0.8, 0.98] }
    );
    const resize = new ResizeObserver(updateMarker);

    Array.from(row.children).forEach((card) => fade.observe(card));
    resize.observe(row);
    row.addEventListener("scroll", updateMarker, { passive: true });
    return () => {
      fade.disconnect();
      resize.disconnect();
      row.removeEventListener("scroll", updateMarker);
      cancelAnimationFrame(drag.current.frame);
    };
  }, [count]);

  const onPointerDown = (e: React.PointerEvent) => {
    const row = rowRef.current;
    if (!row || e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(drag.current.frame);
    drag.current = { active: true, moved: false, startX: e.clientX, startScroll: row.scrollLeft, lastX: e.clientX, lastTime: e.timeStamp, velocity: 0, frame: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const row = rowRef.current;
    const state = drag.current;
    if (!row || !state.active) return;
    const distance = e.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(distance) < DRAG_THRESHOLD) return;
      // Capture only once it is a drag, so plain clicks still reach the links
      state.moved = true;
      row.setPointerCapture(e.pointerId);
      row.style.scrollSnapType = "none";
      row.style.cursor = "grabbing";
    }
    const elapsed = e.timeStamp - state.lastTime;
    if (elapsed > 0) state.velocity = 0.7 * ((e.clientX - state.lastX) / elapsed) + 0.3 * state.velocity;
    state.lastX = e.clientX;
    state.lastTime = e.timeStamp;
    row.scrollLeft = state.startScroll - distance;
  };

  const onPointerEnd = (e: React.PointerEvent) => {
    const row = rowRef.current;
    const state = drag.current;
    if (!row || !state.active) return;
    state.active = false;
    if (!state.moved) return;
    row.style.cursor = "";

    let velocity = e.timeStamp - state.lastTime > 80 ? 0 : Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, state.velocity));
    let last = performance.now();
    const glide = (now: number) => {
      const elapsed = Math.min(now - last, 32);
      last = now;
      row.scrollLeft -= velocity * elapsed;
      velocity *= Math.pow(0.995, elapsed);
      if (Math.abs(velocity) > 0.15) state.frame = requestAnimationFrame(glide);
      else settle(row);
    };
    state.frame = requestAnimationFrame(glide);
  };

  // Come to rest with a card lined up at the left edge
  const settle = (row: HTMLElement) => {
    const cards = Array.from(row.children) as HTMLElement[];
    const stops = cards.map((card) => card.offsetLeft - cards[0].offsetLeft);
    const end = row.scrollWidth - row.clientWidth;
    if (row.scrollLeft >= end - 2) return;
    const nearest = stops.reduce((best, stop) => (Math.abs(stop - row.scrollLeft) < Math.abs(best - row.scrollLeft) ? stop : best), 0);
    row.scrollTo({ left: nearest, behavior: "smooth" });
  };

  const step = (direction: 1 | -1) => {
    const row = rowRef.current;
    const [first, second] = Array.from(row?.children ?? []) as HTMLElement[];
    if (!row || !first) return;
    cancelAnimationFrame(drag.current.frame);
    row.style.scrollSnapType = "";
    row.scrollBy({ left: direction * (second ? second.offsetLeft - first.offsetLeft : first.offsetWidth), behavior: "smooth" });
  };

  const inset: CSSProperties = bleed ? { paddingInline: GUTTER, scrollPaddingInline: GUTTER } : {};

  return (
    <div className="min-w-0">
      <div
        ref={rowRef}
        className="am-hscroll am-swipe"
        style={{ gap, ...inset }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={onPointerEnd}
        onDragStart={(e) => e.preventDefault()}
      >
        {children}
      </div>
      <div ref={controlsRef} className="flex items-center gap-8 mt-8 [&[hidden]]:hidden" style={bleed ? { paddingInline: GUTTER } : undefined}>
        <div className="relative flex-1 h-px bg-[#313131]/12" aria-hidden="true">
          <div ref={markerRef} className="absolute top-0 h-px bg-[#313131]" />
        </div>
        {([-1, 1] as const).map((direction) => (
          <button
            key={direction}
            type="button"
            onClick={() => step(direction)}
            aria-label={direction === -1 ? "Previous" : "Next"}
            className="px-1 hover:opacity-50 transition-opacity"
            style={{ fontFamily: SERIF, fontSize: "30px", lineHeight: 1, color: INK }}
          >
            {direction === -1 ? "‹" : "›"}
          </button>
        ))}
      </div>
    </div>
  );
}
