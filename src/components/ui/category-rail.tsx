"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AllWorkIcon, ForwardIcon, SearchIcon } from "@/components/icons";
import { CardRail, railItem } from "@/components/ui/card-rail";
import { divisionIcons } from "@/features/home/content";

export type RailCard = {
  slug: string;
  href: string;
  category: string;
  categoryLabel: string;
  title: string;
  summary: string;
  /** A photograph under /photos, when one exists for this card. */
  image?: { id: string; alt: string };
  /** Extra words the search looks through. */
  keywords?: string;
};

export type RailCategory = { slug: string; label: string; more?: { href: string; label: string } };

function matches(card: RailCard, query: string) {
  const text = `${card.title} ${card.summary} ${card.keywords ?? ""}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => text.includes(word));
}

/**
 * Category tabs above one row of cards (WEBSITE_DESIGN_SYSTEM.md section 8b).
 * The selected category and any search live in the address (?category=, ?q=),
 * so they survive a reload, can be shared, and are restored on return.
 * The row remembers its own position.
 */
export function CategoryRail({
  path,
  name,
  allLabel,
  cards,
  categories,
  searchLabel,
}: {
  /** The page this sits on, e.g. "/gallery". */
  path: string;
  /** Names the remembered positions, e.g. "gallery". */
  name: string;
  allLabel: string;
  cards: RailCard[];
  categories: RailCategory[];
  /** Shows a search box with this label. */
  searchLabel?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const current = categories.find((c) => c.slug === params.get("category")) ?? null;
  const item = params.get("item");
  // The box keeps its own text so typing never loses focus; the address follows it.
  const [query, setQuery] = useState(() => (searchLabel ? (params.get("q") ?? "") : ""));
  const key = current?.slug ?? "all";

  // Arriving from a detail page for the first time in this tab: bring its card into view.
  useEffect(() => {
    if (!item) return;
    try {
      if (Number(window.sessionStorage.getItem(`rail:${name}-${key}`)) > 0) return;
    } catch {}
    document.querySelector<HTMLElement>(`[data-item="${CSS.escape(item)}"]`)?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [item, key, name]);

  function go(category: string | null, q: string) {
    const next = new URLSearchParams();
    if (category) next.set("category", category);
    if (q) next.set("q", q);
    const text = next.toString();
    router.replace(text ? `${path}?${text}` : path, { scroll: false });
  }

  const inCategory = current ? cards.filter((c) => c.category === current.slug) : cards;
  const visible = query.trim() ? inCategory.filter((c) => matches(c, query)) : inCategory;
  const tabs = [
    { slug: null as string | null, label: allLabel, Icon: AllWorkIcon },
    ...categories.map((c) => ({ slug: c.slug as string | null, label: c.label, Icon: divisionIcons[c.slug] ?? AllWorkIcon })),
  ];

  return (
    <div>
      {searchLabel ? (
        <div className="relative mx-auto mb-6 max-w-md">
          <label htmlFor={`${name}-search`} className="sr-only">{searchLabel}</label>
          <SearchIcon size={20} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            id={`${name}-search`}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              go(current?.slug ?? null, event.target.value);
            }}
            placeholder={searchLabel}
            autoComplete="off"
            className="min-h-11 w-full rounded-control border border-wave-deep bg-surface pl-10 pr-3 text-base placeholder:text-text-muted"
          />
        </div>
      ) : null}

      <div
        role="tablist"
        aria-label="Categories"
        className="rail flex overflow-x-auto border-b border-wave-light/60 xl:justify-center"
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          const index = tabs.findIndex((t) => t.slug === (current?.slug ?? null));
          const to = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
          go(to.slug, query);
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
              id={`${name}-tab-${slug ?? "all"}`}
              data-tab={slug ?? "all"}
              aria-selected={active}
              aria-controls={`${name}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => go(slug, query)}
              className={`-mb-px inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-t-control border-b-4 px-4 font-bold transition-colors duration-200 sm:px-5 ${
                active ? "border-primary bg-lime/20 text-primary" : "border-transparent hover:bg-surface/60 hover:text-primary"
              }`}
            >
              <Icon size={22} aria-hidden />
              {label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${name}-panel`} aria-labelledby={`${name}-tab-${key}`} className="mt-6">
        {searchLabel ? (
          <p className="sr-only" aria-live="polite">
            {visible.length} shown
          </p>
        ) : null}
        {visible.length > 0 ? (
          <CardRail key={`${key}:${query}`} restoreKey={query ? undefined : `${name}-${key}`} label={current ? current.label : allLabel}>
            {visible.map((card, index) => {
              const Icon = divisionIcons[card.category] ?? AllWorkIcon;
              return (
                <li key={card.slug} data-item={card.slug} className={railItem}>
                  <Link
                    href={card.href}
                    draggable={false}
                    className="rail-card group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-[0_8px_24px_rgb(11_38_59/0.12)] hover:shadow-[0_18px_40px_rgb(11_38_59/0.24)]"
                  >
                    <span className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-navy">
                      {card.image ? (
                        <Image
                          src={`/photos/${card.image.id}.jpg`}
                          alt={card.image.alt}
                          fill
                          draggable={false}
                          priority={index < 2}
                          sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, (min-width: 640px) 44vw, 78vw"
                          className="rail-parallax object-cover"
                        />
                      ) : (
                        <Icon aria-hidden strokeWidth={1.25} className="size-2/5 text-lime" />
                      )}
                    </span>
                    <span className="flex flex-1 flex-col p-4">
                      <span className="text-sm font-bold text-primary">{card.categoryLabel}</span>
                      <span className="mt-1 line-clamp-2 min-h-[2lh] font-heading text-xl font-bold leading-snug">{card.title}</span>
                      <span className="mt-2 line-clamp-3 min-h-[3lh] text-text-muted">{card.summary}</span>
                      <ForwardIcon size={24} aria-hidden className="mt-3 self-end text-primary transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </CardRail>
        ) : (
          <div className="rounded-card border border-border bg-surface p-6">
            <p className="font-bold">Nothing matches “{query.trim()}”{current ? ` in ${current.label}` : ""}.</p>
            <p className="mt-1 text-text-muted">Try a different word, or clear the search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                go(current?.slug ?? null, "");
              }}
              className="mt-3 min-h-11 cursor-pointer font-bold text-primary underline underline-offset-4">
              Clear search
            </button>
          </div>
        )}
        {current?.more ? (
          <p className="mt-4">
            <Link href={current.more.href} className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline">
              {current.more.label} <ForwardIcon size={18} aria-hidden />
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
