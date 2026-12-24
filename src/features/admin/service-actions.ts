"use server";

import { updateTag } from "next/cache";
import type { FormState } from "@/components/ui/action-form";
import { CATALOGUE_TAG } from "@/features/services/catalogue";
import { requireAdmin } from "@/lib/auth";
import { findExcludedArea } from "@/lib/scope-control";
import { sessionClient } from "@/lib/supabase/server";

const lines = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export async function saveService(id: string, _state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const overview = String(formData.get("overview") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  const scope = lines(formData.get("scope"));
  const suitable_for = lines(formData.get("suitable_for"));
  const published = formData.get("published") === "on";

  const fieldErrors: Record<string, string> = {};
  if (title.length < 3 || title.length > 120) fieldErrors.title = "Enter a title of 3 to 120 characters.";
  if (summary.length < 10 || summary.length > 240) fieldErrors.summary = "Enter a summary of 10 to 240 characters.";
  if (overview.length > 1000) fieldErrors.overview = "Use 1,000 characters or fewer.";
  if (note.length > 600) fieldErrors.note = "Use 600 characters or fewer.";
  if (scope.length < 1) fieldErrors.scope = "List at least one item, one per line.";
  if (scope.some((item) => item.length > 160)) fieldErrors.scope = "Keep each item to 160 characters or fewer.";
  if (suitable_for.some((item) => item.length > 60)) fieldErrors.suitable_for = "Keep each item to 60 characters or fewer.";

  const checks: [string, string][] = [
    ["title", title],
    ["summary", summary],
    ["overview", overview],
    ["note", note],
    ["scope", scope.join(" ")],
    ["suitable_for", suitable_for.join(" ")],
  ];
  for (const [field, text] of checks) {
    const area = findExcludedArea(text);
    if (area && !fieldErrors[field])
      fieldErrors[field] = `This mentions ${area}, which Megaton does not offer. Remove it or ask the owner to approve the change of scope.`;
  }
  if (Object.keys(fieldErrors).length) return { error: "Some details need correcting. Nothing was saved.", fieldErrors };

  const supabase = await sessionClient();
  const { data, error } = await supabase
    .from("services")
    .update({
      title,
      summary,
      overview: overview || null,
      note: note || null,
      scope,
      suitable_for,
      published,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id");
  if (error || data.length === 0) return { error: "The service could not be saved. Please try again." };

  updateTag(CATALOGUE_TAG);
  return { ok: published ? "Service saved. The website now shows this version." : "Service saved and hidden from the website." };
}
