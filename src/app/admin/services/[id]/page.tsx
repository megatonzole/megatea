import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLinkIcon } from "@/components/icons";
import { ActionForm, SubmitButton, TextAreaField, TextField } from "@/components/ui/action-form";
import { saveService } from "@/features/admin/service-actions";
import { AdminHeading, Panel } from "@/features/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Edit service" };

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function EditServicePage({ params }: PageProps<"/admin/services/[id]">) {
  await requireAdmin();
  const { id } = await params;
  if (!uuid.test(id)) notFound();

  const supabase = await sessionClient();
  const { data: service } = await supabase
    .from("services")
    .select("id, catalogue_id, slug, division_slug, title, summary, overview, scope, suitable_for, note, published")
    .eq("id", id)
    .maybeSingle();
  if (!service) notFound();

  return (
    <>
      <AdminHeading
        title={service.title}
        lead={`Catalogue ID ${service.catalogue_id}. The web address and division are fixed.`}
        back={{ href: "/admin/services", label: "Services" }}
        action={
          service.published ? (
            <Link
              href={`/services/${service.division_slug}/${service.slug}`}
              className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline underline-offset-4"
            >
              View on website <ExternalLinkIcon size={16} aria-hidden />
            </Link>
          ) : null
        }
      />
      <Panel className="max-w-3xl">
        <ActionForm action={saveService.bind(null, service.id)}>
          <TextField name="title" label="Title" required maxLength={120} defaultValue={service.title} />
          <TextAreaField name="summary" label="Summary" hint="One sentence, shown on service cards and under the page title." rows={2} required maxLength={240} defaultValue={service.summary} />
          <TextAreaField name="overview" label="Overview" optional hint="A short paragraph above the scope of work." rows={3} maxLength={1000} defaultValue={service.overview ?? ""} />
          <TextAreaField name="scope" label="Scope of work" hint="One item per line." rows={9} required defaultValue={service.scope.join("\n")} />
          <TextAreaField name="suitable_for" label="Suitable for" optional hint="One item per line. Leave empty to hide this section." rows={4} defaultValue={service.suitable_for.join("\n")} />
          <TextAreaField name="note" label="Note" optional hint="Conditions or qualifications shown under the scope of work." rows={3} maxLength={600} defaultValue={service.note ?? ""} />
          <label className="flex min-h-11 items-center gap-3 font-bold">
            <input type="checkbox" name="published" defaultChecked={service.published} className="size-5 accent-primary" />
            Show this service on the website
          </label>
          <SubmitButton>Save service</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  );
}
