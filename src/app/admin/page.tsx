import Link from "next/link";
import { ForwardIcon } from "@/components/icons";
import { AdminHeading, tableClass, tdClass, thClass, Panel } from "@/features/admin/ui";
import { type EnquiryStatus, StatusBadge, typeLabel } from "@/features/admin/status";
import { requireStaff } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { sessionClient } from "@/lib/supabase/server";

async function count(table: "enquiries" | "customers", status?: EnquiryStatus) {
  const supabase = await sessionClient();
  let query = supabase.from(table).select("id", { count: "exact", head: true });
  if (status) query = query.eq("status", status);
  const { count: total, error } = await query;
  return error ? null : (total ?? 0);
}

export default async function DashboardPage() {
  await requireStaff();
  const supabase = await sessionClient();
  const [fresh, inProgress, customers, { data: latest }] = await Promise.all([
    count("enquiries", "new"),
    count("enquiries", "in_progress"),
    count("customers"),
    supabase
      .from("enquiries")
      .select("id, created_at, type, full_name, location, status")
      .neq("status", "closed")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const tiles = [
    { label: "New enquiries", value: fresh, href: "/admin/enquiries?status=new" },
    { label: "Enquiries in progress", value: inProgress, href: "/admin/enquiries?status=in_progress" },
    { label: "Customers", value: customers, href: "/admin/customers" },
  ];

  return (
    <>
      <AdminHeading title="Dashboard" />
      <ul className="grid gap-4 sm:grid-cols-3">
        {tiles.map((tile) => (
          <li key={tile.label}>
            <Link
              href={tile.href}
              className="flex items-center justify-between gap-3 rounded-card border border-border bg-surface p-5 transition-colors duration-200 hover:border-primary"
            >
              <span>
                <span className="block font-heading text-3xl font-bold tabular-nums">{tile.value ?? "–"}</span>
                <span className="block text-text-muted">{tile.label}</span>
              </span>
              <ForwardIcon size={24} aria-hidden className="shrink-0 text-primary" />
            </Link>
          </li>
        ))}
      </ul>

      <Panel title="Open enquiries, newest first" className="mt-6">
        {latest && latest.length > 0 ? (
          <div className="overflow-x-auto">
            <table className={tableClass}>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>Received</th>
                  <th scope="col" className={thClass}>Name</th>
                  <th scope="col" className={thClass}>Request</th>
                  <th scope="col" className={thClass}>Status</th>
                </tr>
              </thead>
              <tbody>
                {latest.map((row) => (
                  <tr key={row.id}>
                    <td className={`${tdClass} whitespace-nowrap tabular-nums`}>{formatDateTime(row.created_at)}</td>
                    <td className={tdClass}>
                      <Link href={`/admin/enquiries/${row.id}`} className="font-bold text-primary underline underline-offset-4">
                        {row.full_name}
                      </Link>
                      <span className="block text-sm text-text-muted">{row.location}</span>
                    </td>
                    <td className={tdClass}>{typeLabel[row.type]}</td>
                    <td className={tdClass}><StatusBadge status={row.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-text-muted">No open enquiries. New requests from the website appear here.</p>
        )}
      </Panel>
    </>
  );
}
