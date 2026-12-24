import Link from "next/link";
import { BackIcon, ForwardIcon, SearchIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";

export function AdminHeading({
  title,
  lead,
  back,
  action,
}: {
  title: string;
  lead?: string;
  back?: { href: string; label: string };
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-6">
      {back ? (
        <Link href={back.href} className="mb-2 inline-flex min-h-11 items-center gap-1 font-bold hover:text-primary">
          <BackIcon size={20} aria-hidden />
          {back.label}
        </Link>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl">{title}</h1>
        {action}
      </div>
      {lead ? <p className="mt-1 max-w-2xl text-text-muted">{lead}</p> : null}
    </header>
  );
}

export function Panel({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-card border border-border bg-surface p-5 ${className}`}>
      {title ? <h2 className="mb-3 text-xl">{title}</h2> : null}
      {children}
    </section>
  );
}

/** A GET form, so the search lives in the address and survives Back and reload. */
export function SearchBar({
  placeholder,
  query,
  children,
}: {
  placeholder: string;
  query: string;
  children?: React.ReactNode;
}) {
  return (
    <form method="get" role="search" className="mb-4 flex flex-wrap items-end gap-3">
      <div className="relative min-w-0 flex-1 basis-64">
        <label htmlFor="q" className="sr-only">
          {placeholder}
        </label>
        <SearchIcon size={20} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder={placeholder}
          className="min-h-11 w-full rounded-control border border-wave-deep bg-surface pl-10 pr-3 text-base placeholder:text-text-muted"
        />
      </div>
      {children}
      <button type="submit" className={buttonClass("secondary")}>
        Search
      </button>
    </form>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-card border border-border bg-surface p-8 text-center">
      <p className="font-bold">{title}</p>
      <p className="mt-1 text-text-muted">{text}</p>
    </div>
  );
}

export const PAGE_SIZE = 25;

export function Pagination({
  page,
  total,
  params,
  basePath,
}: {
  page: number;
  total: number;
  params: Record<string, string>;
  basePath: string;
}) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (pages <= 1) return <p className="mt-4 text-sm text-text-muted tabular-nums">{total} in total</p>;
  const href = (target: number) => {
    const search = new URLSearchParams({ ...params, page: String(target) });
    return `${basePath}?${search}`;
  };
  return (
    <nav aria-label="Pages" className="mt-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-text-muted tabular-nums">
        Page {page} of {pages}, {total} in total
      </p>
      <div className="flex gap-2">
        {page > 1 ? (
          <Link href={href(page - 1)} className={buttonClass("secondary")}>
            <BackIcon size={20} aria-hidden /> Previous
          </Link>
        ) : null}
        {page < pages ? (
          <Link href={href(page + 1)} className={buttonClass("secondary")}>
            Next <ForwardIcon size={20} aria-hidden />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}

/** Removes characters that have meaning in the database filter syntax. */
export function cleanQuery(value: string | string[] | undefined): string {
  const text = Array.isArray(value) ? value[0] : value;
  return (text ?? "").replace(/[,()%*\\]/g, " ").trim().slice(0, 80);
}

export function pageNumber(value: string | string[] | undefined): number {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

export const tableClass = "w-full border-collapse text-left";
export const thClass = "border-b-2 border-border px-3 py-2 text-sm font-bold text-text-muted";
export const tdClass = "border-b border-border px-3 py-3 align-top";
