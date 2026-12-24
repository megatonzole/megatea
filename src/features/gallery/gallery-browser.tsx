"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { ForwardIcon } from "@/components/icons";
import { CardRail, railItem } from "@/components/ui/card-rail";
import { Tilt } from "@/features/home/tilt";

export type GalleryCard = {
  slug: string;
  division: string;
  divisionLabel: string;
  title: string;
  summary: string;
  cover: string;
  coverAlt: string;
  count: string;
};

export type GalleryCategory = { slug: string; label: string; title: string; summary: string };

// Category tabs and the card rail. The selected category lives in the address
// (?category=), so it survives a reload, can be shared, and is restored when
// someone comes back from a collection page. ?item= scrolls that card into view.
export function GalleryBrowser({ cards, categories }: { cards: GalleryCard[]; categories: GalleryCategory[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("category");
  const current = categories.find((c) => c.slug === requested) ?? null;
  const item = params.get("item");

  useEffect(() => {
    if (!item) return;
    const el = document.querySelector<HTMLElement>(`[data-item="${CSS.escape(item)}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "auto" });
  }, [item, requested]);

  const visible = current ? cards.filter((c) => c.division === current.slug) : cards;
  const next = current ? categories[(categories.indexOf(current) + 1) % categories.length] : null;
  const select = (slug: string | null) => router.replace(slug ? `/gallery?category=${slug}` : "/gallery", { scroll: false });

  const tab = (active: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap px-5 font-bold transition-colors duration-200 ${
      active ? "bg-primary text-on-primary" : "bg-surface hover:text-primary"
    }`;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="rail mx-auto flex w-fit max-w-full overflow-x-auto rounded-control shadow-[0_4px_14px_rgb(11_38_59/0.1)]"
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          const slugs = [null, ...categories.map((c) => c.slug)];
          const index = slugs.indexOf(current?.slug ?? null);
          const to = slugs[(index + (event.key === "ArrowRight" ? 1 : -1) + slugs.length) % slugs.length];
          select(to);
          event.currentTarget.querySelector<HTMLElement>(`[data-tab="${to ?? "all"}"]`)?.focus();
        }}
      >
        <button type="button" role="tab" data-tab="all" aria-selected={!current} tabIndex={current ? -1 : 0} onClick={() => select(null)} className={tab(!current)}>
          All work <span className="tabular-nums opacity-80">{cards.length}</span>
        </button>
        {categories.map((category) => {
          const active = current?.slug === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              role="tab"
              data-tab={category.slug}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => select(category.slug)}
              className={tab(active)}
            >
              {category.label}
              <span className="tabular-nums opacity-80">{cards.filter((c) => c.division === category.slug).length}</span>
            </button>
          );
        })}
      </div>

      <section role="tabpanel" aria-labelledby="rail-title" className="mt-10">
        <h2 id="rail-title" className="text-2xl text-balance sm:text-3xl">
          {current ? current.title : "All engineering work"}
        </h2>
        <p className="mt-2 max-w-3xl text-text-muted">
          {current ? current.summary : "Every collection, across water, solar, power and infrastructure."}
        </p>

        <CardRail key={current?.slug ?? "all"} label={current ? current.title : "All engineering work"} className="rail-3d mt-4">
          {visible.map((card, index) => (
            <li key={card.slug} data-item={card.slug} className={railItem}>
              <Tilt>
                <Link
                  href={`/gallery/${card.slug}`}
                  draggable={false}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-[0_8px_24px_rgb(11_38_59/0.12)] transition-shadow duration-200 hover:shadow-[0_16px_36px_rgb(11_38_59/0.22)]"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-navy">
                    <Image
                      src={`/photos/${card.cover}.jpg`}
                      alt={card.coverAlt}
                      fill
                      draggable={false}
                      priority={index < 3}
                      sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, (min-width: 640px) 44vw, 78vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-4">
                    {current ? null : <span className="text-sm font-bold text-primary">{card.divisionLabel}</span>}
                    <span className="font-heading text-lg font-bold leading-snug text-pretty">{card.title}</span>
                    <span className="mt-1 text-sm text-text-muted">{card.summary}</span>
                    <span className="mt-auto flex items-center justify-between gap-2 pt-3 text-sm font-bold text-primary">
                      {card.count}
                      <ForwardIcon size={20} aria-hidden className="shrink-0" />
                    </span>
                  </span>
                </Link>
              </Tilt>
            </li>
          ))}
        </CardRail>
      </section>

      {next ? (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-wave-light/40 pt-6">
          <p className="min-w-0">
            <span className="font-heading text-xl font-bold">Next: {next.title}</span>
            <span className="ml-3 text-text-muted">{next.summary}</span>
          </p>
          <button type="button" onClick={() => select(next.slug)} className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline">
            View category <ForwardIcon size={18} aria-hidden />
          </button>
        </div>
      ) : null}
    </div>
  );
}
