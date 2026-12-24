import type { Metadata } from "next";
import { ActionForm, SubmitButton, TextAreaField, TextField } from "@/components/ui/action-form";
import { saveContent } from "@/features/admin/content-actions";
import { AdminHeading, EmptyState, Panel } from "@/features/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Website content" };

export default async function ContentPage() {
  await requireAdmin();
  const supabase = await sessionClient();
  const { data: blocks, error } = await supabase
    .from("site_content")
    .select("key, label, page, value, multiline")
    .order("sort_order");

  if (error || !blocks) return <EmptyState title="Wording could not be loaded" text="Reload the page to try again." />;
  const pages = [...new Set(blocks.map((block) => block.page))];

  return (
    <>
      <AdminHeading
        title="Website content"
        lead="The wording on the home and about pages. Changes appear on the website as soon as they are saved."
      />
      <ActionForm action={saveContent} className="max-w-3xl space-y-6">
        {pages.map((page) => (
          <Panel key={page} title={page}>
            <div className="space-y-5">
              {blocks
                .filter((block) => block.page === page)
                .map((block) =>
                  block.multiline ? (
                    <TextAreaField key={block.key} name={block.key} label={block.label} rows={4} maxLength={1200} required defaultValue={block.value} />
                  ) : (
                    <TextField key={block.key} name={block.key} label={block.label} maxLength={1200} required defaultValue={block.value} />
                  ),
                )}
            </div>
          </Panel>
        ))}
        <SubmitButton>Save wording</SubmitButton>
      </ActionForm>
    </>
  );
}
