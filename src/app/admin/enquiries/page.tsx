import type { Metadata } from "next";
import Link from "next/link";
import { type EnquiryStatus, enquiryStatuses, StatusBadge, statusLabel, typeLabel } from "@/features/admin/status";
import {
  AdminHeading,
  cleanQuery,
  EmptyState,
  PAGE_SIZE,
  pageNumber,
  Pagination,
  SearchBar,
  tableClass,
  tdClass,
  thClass,
} from "@/features/admin/ui";
import { requireStaff } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Enquiries" };

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireStaff();
  const params = await searchParams;
  const q = cleanQuery(params.q);
  const statusParam = Array.isArray(params.status) ? params.status[0] : params.status;
  const status = enquiryStatuses.includes(statusParam as EnquiryStatus) ? (statusParam as EnquiryStatus) : "";
  const page = pageNumber(params.page);

  const supabase = await sessionClient();
  let query = supabase
    .from("enquiries")
    .select("id, created_at, type, service_slug, full_name, phone, location, status", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (status) query = query.eq("status", status);
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,location.ilike.%${q}%`);
  const { data: rows, count, error } = await query;

  const filters: Record<string, string> = {};
  if (q) filters.q = q;
  if (status) filters.status = status;

  return (
    <>
      <AdminHeading title="Enquiries" lead="Quotation and site-assessment requests from the website." />
      <SearchBar placeholder="Search name, phone or location" query={q}>
        <div>
          <label htmlFor="status" className="sr-only">Status</label>
          <select id="status" name="status" defaultValue={status} className="min-h-11 rounded-control border border-wave-deep bg-surface px-3 text-base">
            <option value="">All statuses</option>
            {enquiryStatuses.map((value) => (
              <option key={value} value={value}>{statusLabel[value]}</option>
            ))}
          </select>
        </div>
      </SearchBar>

      {error ? (
        <EmptyState title="Enquiries could not be loaded" text="Reload the page to try again." />
      ) : rows.length === 0 ? (
        q || status ? (
          <EmptyState title="No enquiries match" text="Change the search or status to see more." />
        ) : (
          <EmptyState title="No enquiries yet" text="Requests sent from the website will appear here." />
        )
      ) : (
        <>
          <div className="overflow-x-auto rounded-card border border-border bg-surface">
            <table className={tableClass}>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>Received</th>
                  <th scope="col" className={thClass}>Name</th>
                  <th scope="col" className={thClass}>Phone</th>
                  <th scope="col" className={thClass}>Request</th>
                  <th scope="col" className={thClass}>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td className={`${tdClass} whitespace-nowrap tabular-nums`}>{formatDateTime(row.created_at)}</td>
                    <td className={tdClass}>
                      <Link href={`/admin/enquiries/${row.id}`} className="font-bold text-primary underline underline-offset-4">
                        {row.full_name}
                      </Link>
                      <span className="block text-sm text-text-muted">{row.location}</span>
                    </td>
                    <td className={`${tdClass} whitespace-nowrap tabular-nums`}>{row.phone}</td>
                    <td className={tdClass}>
                      {typeLabel[row.type]}
                      {row.service_slug ? <span className="block text-sm text-text-muted">{row.service_slug}</span> : null}
                    </td>
                    <td className={tdClass}><StatusBadge status={row.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} total={count ?? rows.length} params={filters} basePath="/admin/enquiries" />
        </>
      )}
    </>
  );
}
