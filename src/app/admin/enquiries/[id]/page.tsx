import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm, SelectField, SubmitButton, TextAreaField } from "@/components/ui/action-form";
import {
  addEnquiryNote,
  createCustomerFromEnquiry,
  linkEnquiryToCustomer,
  setEnquiryStatus,
} from "@/features/admin/enquiry-actions";
import { enquiryStatuses, StatusBadge, statusLabel, typeLabel } from "@/features/admin/status";
import { AdminHeading, Panel } from "@/features/admin/ui";
import { requireStaff } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Enquiry" };

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function EnquiryPage({ params }: PageProps<"/admin/enquiries/[id]">) {
  await requireStaff();
  const { id } = await params;
  if (!uuid.test(id)) notFound();

  const supabase = await sessionClient();
  const { data: enquiry } = await supabase
    .from("enquiries")
    .select("id, created_at, type, service_slug, full_name, phone, email, location, details, status, customer_id")
    .eq("id", id)
    .maybeSingle();
  if (!enquiry) notFound();

  const [{ data: notes }, { data: service }, { data: customer }, { data: matches }] = await Promise.all([
    supabase
      .from("enquiry_notes")
      .select("id, created_at, body, author:profiles(full_name, email)")
      .eq("enquiry_id", id)
      .order("created_at"),
    enquiry.service_slug
      ? supabase.from("services").select("title").eq("slug", enquiry.service_slug).maybeSingle()
      : Promise.resolve({ data: null }),
    enquiry.customer_id
      ? supabase.from("customers").select("id, full_name").eq("id", enquiry.customer_id).maybeSingle()
      : Promise.resolve({ data: null }),
    enquiry.customer_id
      ? Promise.resolve({ data: [] })
      : supabase.from("customers").select("id, full_name, phone").eq("phone", enquiry.phone).limit(3),
  ]);

  const facts: [string, React.ReactNode][] = [
    ["Request", typeLabel[enquiry.type]],
    ["Service", service?.title ?? "Not specified"],
    ["Received", formatDateTime(enquiry.created_at)],
    ["Phone", <a key="p" href={`tel:${enquiry.phone.replace(/\s/g, "")}`} className="font-bold text-primary underline underline-offset-4 tabular-nums">{enquiry.phone}</a>],
    ["Email", enquiry.email ? <a key="e" href={`mailto:${enquiry.email}`} className="font-bold text-primary underline underline-offset-4 break-all">{enquiry.email}</a> : "Not given"],
    ["Site location", enquiry.location],
  ];

  return (
    <>
      <AdminHeading
        title={enquiry.full_name}
        back={{ href: "/admin/enquiries", label: "Enquiries" }}
        action={<StatusBadge status={enquiry.status} />}
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Panel title="Request">
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-5 text-sm font-normal text-text-muted font-body">What they asked for</h3>
            <p className="whitespace-pre-wrap">{enquiry.details}</p>
          </Panel>

          <Panel title="Internal notes">
            {notes && notes.length > 0 ? (
              <ul className="mb-5 space-y-3">
                {notes.map((note) => {
                  const author = Array.isArray(note.author) ? note.author[0] : note.author;
                  return (
                    <li key={note.id} className="border-l-4 border-lime pl-4">
                      <p className="whitespace-pre-wrap">{note.body}</p>
                      <p className="mt-1 text-sm text-text-muted">
                        {author?.full_name ?? author?.email ?? "Staff"}, {formatDateTime(note.created_at)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mb-5 text-text-muted">No notes yet. Notes are only visible to staff.</p>
            )}
            <ActionForm action={addEnquiryNote.bind(null, enquiry.id)} resetOnSuccess>
              <TextAreaField name="body" label="Add a note" rows={3} maxLength={4000} />
              <SubmitButton variant="secondary">Add note</SubmitButton>
            </ActionForm>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Status">
            <ActionForm action={setEnquiryStatus.bind(null, enquiry.id)}>
              <SelectField name="status" label="Enquiry status" defaultValue={enquiry.status}>
                {enquiryStatuses.map((value) => (
                  <option key={value} value={value}>{statusLabel[value]}</option>
                ))}
              </SelectField>
              <SubmitButton>Save status</SubmitButton>
            </ActionForm>
          </Panel>

          <Panel title="Customer">
            {customer ? (
              <p>
                Linked to{" "}
                <Link href={`/admin/customers/${customer.id}`} className="font-bold text-primary underline underline-offset-4">
                  {customer.full_name}
                </Link>
                .
              </p>
            ) : (
              <div className="space-y-4">
                {matches && matches.length > 0 ? (
                  <div>
                    <p className="text-text-muted">A customer with this phone number already exists:</p>
                    <ul className="mt-2 space-y-3">
                      {matches.map((match) => (
                        <li key={match.id}>
                          <ActionForm action={linkEnquiryToCustomer.bind(null, enquiry.id, match.id)} className="space-y-2">
                            <p className="font-bold">{match.full_name}</p>
                            <SubmitButton variant="secondary" pendingLabel="Linking">Link to this customer</SubmitButton>
                          </ActionForm>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-text-muted">Not linked to a customer record yet.</p>
                )}
                <ActionForm action={createCustomerFromEnquiry.bind(null, enquiry.id)}>
                  <SubmitButton variant="secondary" pendingLabel="Creating">Create customer from this enquiry</SubmitButton>
                </ActionForm>
              </div>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
