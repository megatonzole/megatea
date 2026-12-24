"use server";

import { updateTag } from "next/cache";
import type { FormState } from "@/components/ui/action-form";
import { CONTENT_TAG } from "@/features/content/content";
import { requireAdmin } from "@/lib/auth";
import { findExcludedArea } from "@/lib/scope-control";
import { sessionClient } from "@/lib/supabase/server";

export async function saveContent(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const supabase = await sessionClient();
  const { data: blocks, error: readError } = await supabase.from("site_content").select("key, value");
  if (readError) return { error: "The wording could not be loaded. Please try again." };

  const fieldErrors: Record<string, string> = {};
  const changes: { key: string; value: string }[] = [];
  for (const block of blocks) {
    const value = String(formData.get(block.key) ?? "").trim();
    if (value.length < 1 || value.length > 1200) fieldErrors[block.key] = "Enter 1 to 1,200 characters.";
    const area = findExcludedArea(value);
    if (area) fieldErrors[block.key] = `This mentions ${area}, which Megaton does not offer.`;
    if (value !== block.value) changes.push({ key: block.key, value });
  }
  if (Object.keys(fieldErrors).length) return { error: "Some wording needs correcting. Nothing was saved.", fieldErrors };
  if (changes.length === 0) return { ok: "Nothing had changed." };

  for (const change of changes) {
    const { data, error } = await supabase
      .from("site_content")
      .update({ value: change.value, updated_at: new Date().toISOString() })
      .eq("key", change.key)
      .select("key");
    if (error || data.length === 0) return { error: "Some wording could not be saved. Please try again." };
  }
  updateTag(CONTENT_TAG);
  return { ok: "Wording saved. The website now shows it." };
}
