import Link from "next/link";
import type { Division } from "./catalogue";

// Each choice is a real page with its own address, so Back and shared links work.
export function DivisionTabs({ divisions, current }: { divisions: Division[]; current?: string }) {
  const tabs = [{ href: "/services", label: "All services", active: !current }].concat(
    divisions.map((d) => ({ href: `/services/${d.slug}`, label: d.label, active: d.slug === current })),
  );

  return (
    <nav aria-label="Service divisions" className="min-w-0">
      <ul className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <li key={tab.href}>
            <Link
              href={tab.href}
              aria-current={tab.active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-control px-4 text-base font-bold transition-colors duration-200 ${
                tab.active ? "bg-primary text-on-primary" : "bg-surface text-text hover:text-primary"
              }`}
            >
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
