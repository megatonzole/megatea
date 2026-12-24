"use client";

import Link from "next/link";
import { useRef } from "react";
import { ForwardIcon, NextIcon, PreviousIcon } from "@/components/icons";
import { type Service, servicePath } from "@/features/services/paths";
import { headingText } from "@/lib/heading";

/**
 * A swipeable row of every service. It is an ordinary scrolling list: swipe,
 * drag the scrollbar, use the arrow keys when focused, or use the buttons.
 */
export function ServiceCarousel({
  services,
  divisionLabels,
}: {
  services: Service[];
  divisionLabels: Record<string, string>;
}) {
  const list = useRef<HTMLUListElement>(null);

  function scroll(direction: 1 | -1) {
    const el = list.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : 320;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: smooth ? "smooth" : "auto" });
  }

  const arrow =
    "inline-flex size-11 items-center justify-center rounded-control border-2 border-primary bg-surface text-primary transition-colors duration-200 hover:border-navy hover:text-navy";

  return (
    <div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} className={arrow}>
          <PreviousIcon size={20} aria-hidden />
          <span className="sr-only">Previous services</span>
        </button>
        <button type="button" onClick={() => scroll(1)} className={arrow}>
          <NextIcon size={20} aria-hidden />
          <span className="sr-only">Next services</span>
        </button>
      </div>
      <ul
        ref={list}
        tabIndex={0}
        aria-label="All services"
        className="coverflow -mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1rem,calc(50%-9.5rem))] pb-6 lg:px-4 pt-2"
      >
        {services.map((service) => (
          <li key={service.slug} className="w-[min(78vw,19rem)] shrink-0 snap-center">
            <Link
              href={servicePath(service)}
              className="flex h-full min-h-56 flex-col justify-between rounded-card border border-border border-t-4 border-t-lime bg-surface p-5 shadow-[0_10px_30px_rgb(11_38_59/0.14)] transition-colors duration-200 hover:border-primary hover:border-t-primary"
            >
              <span>
                <span className="block text-sm font-bold text-primary">{divisionLabels[service.division]}</span>
                <span className="mt-1 block font-heading text-xl font-bold text-pretty">
                  {headingText(service.title)}
                </span>
                <span className="mt-2 block text-text-muted">{service.summary}</span>
              </span>
              <span className="mt-4 inline-flex items-center gap-1 font-bold text-primary">
                View service <ForwardIcon size={20} aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
