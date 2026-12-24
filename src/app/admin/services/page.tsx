import type { Metadata } from "next";
import Link from "next/link";
import { HiddenIcon, PublishedIcon } from "@/components/icons";
import { AdminHeading, EmptyState, tableClass, tdClass, thClass } from "@/features/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Services" };

export default async function AdminServicesPage() {
  await requireAdmin();
  const supabase = await sessionClient();
  const [{ data: services, error }, { data: divisions }] = await Promise.all([
    supabase.from("services").select("id, catalogue_id, title, division_slug, published").order("sort_order"),
    supabase.from("divisions").select("slug, label"),
  ]);
  const divisionLabel = new Map((divisions ?? []).map((d) => [d.slug, d.label]));

  return (
    <>
      <AdminHeading
        title="Services"
        lead="The services shown on the website. Changes appear on the website as soon as they are saved."
      />
      {error || !services ? (
        <EmptyState title="Services could not be loaded" text="Reload the page to try again." />
      ) : (
        <div className="overflow-x-auto rounded-card border border-border bg-surface">
          <table className={tableClass}>
            <thead>
              <tr>
                <th scope="col" className={thClass}>ID</th>
                <th scope="col" className={thClass}>Service</th>
                <th scope="col" className={thClass}>Division</th>
                <th scope="col" className={thClass}>Website</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td className={`${tdClass} tabular-nums`}>{service.catalogue_id}</td>
                  <td className={tdClass}>
                    <Link href={`/admin/services/${service.id}`} className="font-bold text-primary underline underline-offset-4">
                      {service.title}
                    </Link>
                  </td>
                  <td className={tdClass}>{divisionLabel.get(service.division_slug) ?? service.division_slug}</td>
                  <td className={tdClass}>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      {service.published ? <PublishedIcon size={16} aria-hidden /> : <HiddenIcon size={16} aria-hidden />}
                      {service.published ? "Shown" : "Hidden"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
