import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm, SubmitButton } from "@/components/ui/action-form";
import { updateCustomer } from "@/features/admin/customer-actions";
import { CustomerFormFields } from "@/features/admin/customer-form-fields";
import { StatusBadge, typeLabel } from "@/features/admin/status";
import { AdminHeading, Panel } from "@/features/admin/ui";
import { requireStaff } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Customer" };

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function CustomerPage({ params }: PageProps<"/admin/customers/[id]">) {
  await requireStaff();
  const { id } = await params;
  if (!uuid.test(id)) notFound();

  const supabase = await sessionClient();
  const { data: customer } = await supabase
    .from("customers")
    .select("id, full_name, organisation, phone, email, location, notes, created_at")
    .eq("id", id)
    .maybeSingle();
  if (!customer) notFound();

  const { data: enquiries } = await supabase
    .from("enquiries")
    .select("id, created_at, type, status")
    .eq("customer_id", id)
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminHeading
        title={customer.full_name}
        lead={`Customer since ${formatDateTime(customer.created_at)}`}
        back={{ href: "/admin/customers", label: "Customers" }}
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Details" className="xl:col-span-2">
          <ActionForm action={updateCustomer.bind(null, customer.id)}>
            <CustomerFormFields customer={customer} />
            <SubmitButton>Save customer</SubmitButton>
          </ActionForm>
        </Panel>

        <Panel title="Enquiries">
          {enquiries && enquiries.length > 0 ? (
            <ul className="space-y-3">
              {enquiries.map((enquiry) => (
                <li key={enquiry.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 last:border-0 last:pb-0">
                  <Link href={`/admin/enquiries/${enquiry.id}`} className="font-bold text-primary underline underline-offset-4">
                    {typeLabel[enquiry.type]}, {formatDateTime(enquiry.created_at)}
                  </Link>
                  <StatusBadge status={enquiry.status} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-text-muted">No enquiries are linked to this customer.</p>
          )}
        </Panel>
      </div>
    </>
  );
}
