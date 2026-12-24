"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon, ForwardIcon, NextIcon, PreviousIcon } from "@/components/icons";
import type { Photo } from "./photos";

export type PhotoLink = { title: string; href: string };

// A grid of photographs. Each opens in a larger view with its description,
// previous/next buttons (and arrow keys), and a link to the service it shows.
export function PhotoGrid({
  photos,
  links = {},
  columns = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  photos: Photo[];
  links?: Record<string, PhotoLink>;
  columns?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = photos.length;
  const step = useCallback((by: number) => setOpen((i) => (i === null ? i : (i + by + count) % count)), [count]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  const photo = open === null ? null : photos[open];
  const link = photo ? links[photo.service] : undefined;

  return (
    <>
      <ul className={`grid gap-4 ${columns}`}>
        {photos.map((p, index) => (
          <li key={p.id} className="reveal min-w-0">
            <figure className="h-full overflow-hidden rounded-card border border-border bg-surface shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-label={`View larger: ${p.title}`}
                className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-navy"
              >
                <Image
                  src={`/photos/${p.id}.jpg`}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </button>
              <figcaption className="p-4">
                <span className="block font-bold">{p.title}</span>
                <span className="mt-1 block text-text-muted">{p.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={photo ? photo.title : "Photograph"}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === dialog.current) setOpen(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-[94dvh] w-[min(94vw,64rem)] overflow-hidden rounded-card bg-navy p-0 text-white backdrop:bg-navy/80"
      >
        {photo ? (
          <div className="flex max-h-[94dvh] flex-col">
            <div className="relative min-h-0 flex-1 bg-black">
              <Image
                key={photo.id}
                src={`/photos/${photo.id}.jpg`}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 1024px, 94vw"
                className="mx-auto max-h-[68dvh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="min-w-0 flex-1 basis-64">
                <span className="block font-heading text-xl font-bold">{photo.title}</span>
                <span className="mt-1 block text-white/85">{photo.caption}</span>
                {link ? (
                  <Link href={link.href} className="mt-2 inline-flex min-h-11 items-center gap-1 font-bold text-lime underline-offset-4 hover:underline">
                    {link.title} <ForwardIcon size={18} aria-hidden />
                  </Link>
                ) : null}
              </p>
              <div className="flex items-center gap-2">
                {count > 1 ? (
                  <>
                    <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="inline-flex size-11 items-center justify-center rounded-control border-2 border-white/60 hover:bg-white hover:text-navy">
                      <PreviousIcon size={20} aria-hidden />
                    </button>
                    <span className="tabular-nums" aria-live="polite">
                      {(open ?? 0) + 1} of {count}
                    </span>
                    <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="inline-flex size-11 items-center justify-center rounded-control border-2 border-white/60 hover:bg-white hover:text-navy">
                      <NextIcon size={20} aria-hidden />
                    </button>
                  </>
                ) : null}
                <button type="button" onClick={() => setOpen(null)} aria-label="Close" autoFocus className="inline-flex size-11 items-center justify-center rounded-control bg-lime text-navy hover:bg-white">
                  <CloseIcon size={22} aria-hidden />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
