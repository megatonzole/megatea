import type { Metadata } from "next";
import Link from "next/link";
import { AddIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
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
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Customers" };

export default async function CustomersPage({ searchParams }: PageProps<"/admin/customers">) {
  await requireStaff();
  const params = await searchParams;
  const q = cleanQuery(params.q);
  const page = pageNumber(params.page);

  const supabase = await sessionClient();
  let query = supabase
    .from("customers")
    .select("id, full_name, organisation, phone, location", { count: "exact" })
    .order("full_name")
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,organisation.ilike.%${q}%`);
  const { data: rows, count, error } = await query;

  return (
    <>
      <AdminHeading
        title="Customers"
        action={
          <ButtonLink href="/admin/customers/new">
            <AddIcon size={20} aria-hidden /> Add customer
          </ButtonLink>
        }
      />
      <SearchBar placeholder="Search name, phone or organisation" query={q} />

      {error ? (
        <EmptyState title="Customers could not be loaded" text="Reload the page to try again." />
      ) : rows.length === 0 ? (
        q ? (
          <EmptyState title="No customers match" text="Change the search to see more." />
        ) : (
          <EmptyState title="No customers yet" text="Add a customer, or create one from an enquiry." />
        )
      ) : (
        <>
          <div className="overflow-x-auto rounded-card border border-border bg-surface">
            <table className={tableClass}>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>Name</th>
                  <th scope="col" className={thClass}>Phone</th>
                  <th scope="col" className={thClass}>Location</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td className={tdClass}>
                      <Link href={`/admin/customers/${row.id}`} className="font-bold text-primary underline underline-offset-4">
                        {row.full_name}
                      </Link>
                      {row.organisation ? <span className="block text-sm text-text-muted">{row.organisation}</span> : null}
                    </td>
                    <td className={`${tdClass} whitespace-nowrap tabular-nums`}>{row.phone}</td>
                    <td className={tdClass}>{row.location ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} total={count ?? rows.length} params={q ? { q } : {}} basePath="/admin/customers" />
        </>
      )}
    </>
  );
}
