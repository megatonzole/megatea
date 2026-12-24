"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ForwardIcon, NextIcon, PreviousIcon } from "@/components/icons";
import { Schematic } from "./schematic";
import type { EngineeringSystem } from "./systems";

const ModelCanvas = dynamic(() => import("./model-canvas"), { ssr: false });

export type ServiceLink = { title: string; href: string };
type Mode = "waiting" | "model" | "light" | "unavailable";

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function lowPowered() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return Boolean(nav.connection?.saveData) || (nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2;
}

/**
 * One engineering system: a figure (3D model or light drawing) and the list of
 * its parts. Every explanation is ordinary page text, so it is readable and
 * indexable with no 3D at all; the model only adds a way to look around.
 */
export function SystemExplorer({
  system,
  links,
  headingLevel = "h2",
}: {
  system: EngineeringSystem;
  /** Service pages by slug, for the links under parts. */
  links: Record<string, ServiceLink>;
  headingLevel?: "h2" | "h3";
}) {
  const [active, setActive] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("waiting");
  const figure = useRef<HTMLDivElement>(null);
  const api = useRef<{ setActive: (id: string | null) => void; rotate: (direction: 1 | -1) => void } | null>(null);
  const Heading = headingLevel;

  // Decide what to show only when the figure is about to scroll into view.
  useEffect(() => {
    const el = figure.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setMode(!webglAvailable() ? "unavailable" : lowPowered() ? "light" : "model");
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = (id: string) => setActive((current) => (current === id ? null : id));
  const control =
    "inline-flex size-11 items-center justify-center rounded-control border-2 border-primary bg-surface text-primary transition-colors duration-200 hover:border-navy hover:text-navy";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
      <div className="lg:sticky lg:top-24">
        <div
          ref={figure}
          role="img"
          aria-label={`Model of ${system.title.toLowerCase()}. Its parts are explained in the list that follows.`}
          className="relative aspect-4/3 overflow-hidden rounded-card border border-border bg-aqua-50 max-sm:aspect-square"
        >
          {mode === "model" ? (
            <ModelCanvas system={system} active={active} onSelect={toggle} onFailure={() => setMode("unavailable")} apiRef={api} />
          ) : (
            <Schematic system={system} active={active} />
          )}
        </div>
        <div className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-3">
          {mode === "model" ? (
            <>
              <p className="text-sm text-text-muted">Drag to turn the model. Select a number to see that part.</p>
              <div className="flex gap-2">
                <button type="button" className={control} onClick={() => api.current?.rotate(-1)}>
                  <PreviousIcon size={20} aria-hidden />
                  <span className="sr-only">Turn model left</span>
                </button>
                <button type="button" className={control} onClick={() => api.current?.rotate(1)}>
                  <NextIcon size={20} aria-hidden />
                  <span className="sr-only">Turn model right</span>
                </button>
              </div>
            </>
          ) : mode === "light" ? (
            <>
              <p className="text-sm text-text-muted">Showing a simple drawing to save data and battery.</p>
              <button type="button" onClick={() => setMode("model")} className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4">
                Show the 3D model
              </button>
            </>
          ) : (
            <p className="text-sm text-text-muted">Schematic drawing, not to scale.</p>
          )}
        </div>
      </div>

      <div>
        <Heading className="text-2xl text-balance sm:text-3xl">{system.title}</Heading>
        <p className="mt-2 text-text-muted text-pretty">{system.intro}</p>
        <ol className="mt-4 space-y-2">
          {system.parts.map((part, index) => {
            const on = part.id === active;
            const link = part.service ? links[part.service] : undefined;
            return (
              <li
                key={part.id}
                className={`rounded-card border bg-surface transition-colors duration-200 ${on ? "border-primary" : "border-border"}`}
              >
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(part.id)}
                  className="flex min-h-11 w-full items-start gap-3 p-3 text-left"
                >
                  <span
                    aria-hidden
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold ${
                      on ? "bg-lime text-navy" : "bg-navy text-white"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-bold">{part.name}</span>
                    <span className="mt-0.5 block text-text-muted">{part.text}</span>
                  </span>
                </button>
                {link ? (
                  <Link href={link.href} className="mb-2 ml-13 inline-flex min-h-9 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline">
                    {link.title} <ForwardIcon size={16} aria-hidden />
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
