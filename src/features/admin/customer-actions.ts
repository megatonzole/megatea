"use server";

import { redirect } from "next/navigation";
import type { FormState } from "@/components/ui/action-form";
import { requireStaff } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";
import { parseCustomer } from "./customer-fields";

export async function createCustomer(_state: FormState, formData: FormData): Promise<FormState> {
  const user = await requireStaff();
  const parsed = parseCustomer(formData);
  if (!parsed.ok) return { error: "Some details need correcting. Nothing was saved.", fieldErrors: parsed.fieldErrors };

  const supabase = await sessionClient();
  const { data, error } = await supabase
    .from("customers")
    .insert({ ...parsed.data, created_by: user.id })
    .select("id")
    .single();
  if (error) return { error: "The customer could not be saved. Please try again." };
  redirect(`/admin/customers/${data.id}`);
}

export async function updateCustomer(id: string, _state: FormState, formData: FormData): Promise<FormState> {
  await requireStaff();
  const parsed = parseCustomer(formData);
  if (!parsed.ok) return { error: "Some details need correcting. Nothing was saved.", fieldErrors: parsed.fieldErrors };

  const supabase = await sessionClient();
  const { data, error } = await supabase
    .from("customers")
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("id");
  if (error || data.length === 0) return { error: "The customer could not be saved. Please try again." };
  return { ok: "Customer saved." };
}
