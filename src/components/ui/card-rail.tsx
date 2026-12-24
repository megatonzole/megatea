"use client";

import { useEffect, useRef } from "react";

/**
 * The site's one horizontal card collection. It is an ordinary scrolling list,
 * so touch swiping and trackpad gestures work natively. On top of that:
 * - mouse: click and drag, with momentum; a drag never triggers a card's link
 * - keyboard: focus the list, then Left/Right (Home/End for the ends)
 * - cards snap into place
 * There are no arrow buttons, counters or page dots. Children must be <li>.
 */
export function CardRail({
  label,
  children,
  className = "",
  restoreKey,
}: {
  label: string;
  /** When set, the scroll position is remembered for this browser tab under this name. */
  restoreKey?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const list = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0, lastX: 0, lastT: 0, velocity: 0, frame: 0 });

  useEffect(() => {
    const state = drag.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  // Remember where the visitor was, so coming back does not restart the row.
  useEffect(() => {
    const el = list.current;
    if (!el || !restoreKey) return;
    const name = `rail:${restoreKey}`;
    try {
      const saved = Number(window.sessionStorage.getItem(name));
      if (saved > 0) el.scrollLeft = saved;
    } catch {}
    let timer = 0;
    const save = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        try {
          window.sessionStorage.setItem(name, String(Math.round(el.scrollLeft)));
        } catch {}
      }, 150);
    };
    el.addEventListener("scroll", save, { passive: true });
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("scroll", save);
    };
  }, [restoreKey]);

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function settle(el: HTMLUListElement) {
    // Glide to the nearest card, then hand snapping back to the browser.
    const left = el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).scrollPaddingLeft || "0");
    let best = 0;
    let distance = Infinity;
    for (const item of Array.from(el.children) as HTMLElement[]) {
      const offset = item.getBoundingClientRect().left - left;
      if (Math.abs(offset) < distance) {
        distance = Math.abs(offset);
        best = offset;
      }
    }
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(0, Math.min(max, el.scrollLeft + best));
    el.scrollTo({ left: target, behavior: reduced() ? "auto" : "smooth" });
    window.setTimeout(() => el.classList.remove("rail-dragging"), reduced() ? 0 : 380);
  }

  function onPointerDown(event: React.PointerEvent<HTMLUListElement>) {
    const el = list.current;
    if (!el || event.pointerType !== "mouse" || event.button !== 0) return;
    const state = drag.current;
    cancelAnimationFrame(state.frame);
    Object.assign(state, { active: true, moved: false, startX: event.clientX, startLeft: el.scrollLeft, lastX: event.clientX, lastT: performance.now(), velocity: 0 });

    const move = (e: PointerEvent) => {
      const dx = e.clientX - state.startX;
      if (!state.moved && Math.abs(dx) < 6) return;
      if (!state.moved) {
        state.moved = true;
        el.classList.add("rail-dragging");
      }
      el.scrollLeft = state.startLeft - dx;
      const now = performance.now();
      const dt = now - state.lastT;
      if (dt > 0) state.velocity = 0.8 * ((state.lastX - e.clientX) / dt) + 0.2 * state.velocity;
      state.lastX = e.clientX;
      state.lastT = now;
    };

    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      state.active = false;
      if (!state.moved) return;
      if (reduced() || performance.now() - state.lastT > 80) return settle(el);
      let v = state.velocity * 16; // pixels per frame
      const glide = () => {
        if (Math.abs(v) < 0.6) return settle(el);
        const before = el.scrollLeft;
        el.scrollLeft += v;
        if (el.scrollLeft === before) return settle(el);
        v *= 0.94;
        state.frame = requestAnimationFrame(glide);
      };
      state.frame = requestAnimationFrame(glide);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  function onClickCapture(event: React.MouseEvent) {
    // The click that ends a drag must not open the card under the pointer.
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    const el = list.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "16") : 300;
    const behavior: ScrollBehavior = reduced() ? "auto" : "smooth";
    if (event.key === "ArrowRight") el.scrollBy({ left: step, behavior });
    else if (event.key === "ArrowLeft") el.scrollBy({ left: -step, behavior });
    else if (event.key === "Home") el.scrollTo({ left: 0, behavior });
    else if (event.key === "End") el.scrollTo({ left: el.scrollWidth, behavior });
    else return;
    event.preventDefault();
  }

  return (
    <ul
      ref={list}
      tabIndex={0}
      aria-label={`${label}. Swipe, drag or use the left and right arrow keys to see more.`}
      onPointerDown={onPointerDown}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
      onKeyDown={onKeyDown}
      className={`rail flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-3 ${className}`}
    >
      {children}
    </ul>
  );
}

/**
 * Card widths. Desktop shows exactly five complete cards (four on small laptops);
 * tablets and phones leave the next card partly visible to invite a swipe.
 */
export const railItem =
  "min-w-0 shrink-0 snap-start basis-[78%] sm:basis-[44%] md:basis-[30%] lg:basis-[calc((100%-3rem)/4)] xl:basis-[calc((100%-4rem)/5)]";
