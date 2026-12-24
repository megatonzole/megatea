"use client";

import Link from "next/link";
import { useState } from "react";
import { ForwardIcon } from "@/components/icons";
import { type ServiceLink, SystemExplorer } from "./system-explorer";
import { featuredSystems, type SystemId, systems as allSystems } from "./systems";

const systems = allSystems.filter((s) => featuredSystems.includes(s.id));

/** Home page: one model at a time, chosen with tabs. */
export function SystemsShowcase({ links }: { links: Record<string, ServiceLink> }) {
  const [current, setCurrent] = useState<SystemId>("borehole");
  const system = systems.find((s) => s.id === current)!;
  const service = links[system.service];

  function onKeyDown(event: React.KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = systems.findIndex((s) => s.id === current);
    const next = systems[(index + step + systems.length) % systems.length];
    setCurrent(next.id);
    document.getElementById(`system-tab-${next.id}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Engineering systems" onKeyDown={onKeyDown} className="flex gap-2 overflow-x-auto pb-2">
        {systems.map((item) => {
          const selected = item.id === current;
          return (
            <button
              key={item.id}
              id={`system-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="system-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setCurrent(item.id)}
              className={`min-h-11 shrink-0 rounded-control border-2 px-4 font-bold whitespace-nowrap transition-colors duration-200 ${
                selected ? "border-primary bg-primary text-on-primary" : "border-border bg-surface text-text hover:border-primary"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div id="system-panel" role="tabpanel" aria-labelledby={`system-tab-${current}`} className="mt-4">
        <SystemExplorer key={system.id} system={system} links={links} headingLevel="h3" />
        {service ? (
          <Link href={service.href} className="mt-6 inline-flex min-h-11 items-center gap-1 font-bold text-primary">
            {service.title} <ForwardIcon size={20} aria-hidden />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
