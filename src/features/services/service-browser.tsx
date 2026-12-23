"use client";

import { useEffect, useState } from "react";
import { SearchIcon } from "@/components/icons";
import type { Service } from "./catalogue";
import { ServiceCard } from "./service-card";

function matches(service: Service, query: string) {
  const text = `${service.title} ${service.summary} ${service.scope.join(" ")}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word));
}

export function ServiceBrowser({ services }: { services: Service[] }) {
  const [query, setQuery] = useState("");

  // Restore the search from the address so Back returns to the same results.
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    if (initial) setQuery(initial);
  }, []);

  function update(value: string) {
    setQuery(value);
    const url = new URL(window.location.href);
    if (value.trim()) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  const results = query.trim() ? services.filter((s) => matches(s, query)) : services;

  return (
    <div>
      <div className="relative max-w-sm">
        <label htmlFor="service-search" className="sr-only">
          Find a service
        </label>
        <SearchIcon size={20} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          id="service-search"
          type="search"
          value={query}
          onChange={(event) => update(event.target.value)}
          placeholder="Find a service"
          autoComplete="off"
          className="min-h-11 w-full rounded-control border border-wave-deep bg-surface pl-10 pr-3 text-base placeholder:text-text-muted"
        />
      </div>

      <p className="mt-6 font-bold tabular-nums" aria-live="polite">
        {results.length === services.length
          ? `${services.length} services`
          : `${results.length} of ${services.length} services`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((service) => (
            <li key={service.slug} className="min-w-0">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-card border border-border bg-surface p-6">
          <p className="font-bold">No services match “{query.trim()}”.</p>
          <p className="mt-1 text-text-muted">Try a different word, or clear the search to see every service.</p>
          <button type="button" onClick={() => update("")} className="mt-3 min-h-11 font-bold text-primary underline underline-offset-4">
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
