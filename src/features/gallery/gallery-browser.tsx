"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { AllWorkIcon, ForwardIcon } from "@/components/icons";
import { CardRail, railItem } from "@/components/ui/card-rail";
import { divisionIcons } from "@/features/home/content";

export type GalleryCard = {
  slug: string;
  division: string;
  divisionLabel: string;
  title: string;
  summary: string;
  cover: string;
  coverAlt: string;
};

export type GalleryCategory = { slug: string; label: string };

// Category tabs and the card row. The selected category lives in the address
// (?category=), so it survives a reload, can be shared, and is restored when
// someone comes back from an activity page. The row remembers its own position.
export function GalleryBrowser({ cards, categories }: { cards: GalleryCard[]; categories: GalleryCategory[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("category");
  const current = categories.find((c) => c.slug === requested) ?? null;
  const item = params.get("item");
  const key = current?.slug ?? "all";

  // Arriving from an activity page for the first time in this tab: bring its card into view.
  useEffect(() => {
    if (!item) return;
    try {
      if (Number(window.sessionStorage.getItem(`rail:gallery-${key}`)) > 0) return;
    } catch {}
    document.querySelector<HTMLElement>(`[data-item="${CSS.escape(item)}"]`)?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [item, key]);

  const visible = current ? cards.filter((c) => c.division === current.slug) : cards;
  const select = (slug: string | null) => router.replace(slug ? `/gallery?category=${slug}` : "/gallery", { scroll: false });
  const tabs = [{ slug: null as string | null, label: "All work", Icon: AllWorkIcon }, ...categories.map((c) => ({ slug: c.slug as string | null, label: c.label, Icon: divisionIcons[c.slug] ?? AllWorkIcon }))];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="rail flex overflow-x-auto border-b border-wave-light/60 lg:justify-center"
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          const index = tabs.findIndex((t) => t.slug === (current?.slug ?? null));
          const to = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
          select(to.slug);
          event.currentTarget.querySelector<HTMLElement>(`[data-tab="${to.slug ?? "all"}"]`)?.focus();
        }}
      >
        {tabs.map(({ slug, label, Icon }) => {
          const active = (current?.slug ?? null) === slug;
          return (
            <button
              key={slug ?? "all"}
              type="button"
              role="tab"
              id={`tab-${slug ?? "all"}`}
              data-tab={slug ?? "all"}
              aria-selected={active}
              aria-controls="gallery-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => select(slug)}
              className={`-mb-px inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-t-control border-b-4 px-4 font-bold transition-colors duration-200 sm:px-6 ${
                active ? "border-primary bg-lime/20 text-primary" : "border-transparent hover:bg-surface/60 hover:text-primary"
              }`}
            >
              <Icon size={22} aria-hidden />
              {label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id="gallery-panel" aria-labelledby={`tab-${key}`} className="mt-6">
        <CardRail key={key} restoreKey={`gallery-${key}`} label={current ? current.label : "All work"}>
          {visible.map((card, index) => (
            <li key={card.slug} data-item={card.slug} className={railItem}>
              <Link
                href={`/gallery/${card.slug}`}
                draggable={false}
                className="rail-card group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-[0_8px_24px_rgb(11_38_59/0.12)] hover:shadow-[0_18px_40px_rgb(11_38_59/0.24)]"
              >
                <span className="relative block aspect-[4/3] overflow-hidden bg-navy">
                  <Image
                    src={`/photos/${card.cover}.jpg`}
                    alt={card.coverAlt}
                    fill
                    draggable={false}
                    priority={index < 2}
                    sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, (min-width: 640px) 44vw, 78vw"
                    className="rail-parallax object-cover"
                  />
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="text-sm font-bold text-primary">{card.divisionLabel}</span>
                  <span className="mt-1 line-clamp-2 min-h-[2lh] font-heading text-xl font-bold leading-snug">{card.title}</span>
                  <span className="mt-2 line-clamp-3 min-h-[3lh] text-text-muted">{card.summary}</span>
                  <ForwardIcon size={24} aria-hidden className="mt-3 self-end text-primary transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                </span>
              </Link>
            </li>
          ))}
        </CardRail>
      </div>
    </div>
  );
}
