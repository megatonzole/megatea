"use server";

import { refresh } from "next/cache";
import type { FormState } from "@/components/ui/action-form";
import { requireAdmin, type Role } from "@/lib/auth";
import { adminClient } from "@/lib/supabase/admin";
import { sessionClient } from "@/lib/supabase/server";

const roles: Role[] = ["administrator", "staff"];

export async function createUser(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const full_name = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role")) as Role;

  const fieldErrors: Record<string, string> = {};
  if (full_name.length < 2 || full_name.length > 120) fieldErrors.full_name = "Enter the person's name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Enter a valid email address.";
  if (password.length < 10) fieldErrors.password = "Use at least 10 characters.";
  if (!roles.includes(role)) fieldErrors.role = "Choose a role.";
  if (Object.keys(fieldErrors).length) return { error: "The account was not created.", fieldErrors };

  const { data, error } = await adminClient().auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name },
  });
  if (error || !data.user) {
    return {
      error: error?.message.toLowerCase().includes("already")
        ? "An account with this email already exists."
        : "The account could not be created. Please try again.",
    };
  }

  if (role === "administrator") {
    const supabase = await sessionClient();
    const { error: roleError } = await supabase.from("profiles").update({ role }).eq("id", data.user.id);
    if (roleError) return { error: "The account was created as Staff, but the Administrator role could not be set." };
  }
  refresh();
  return { ok: `Account created for ${email}. Give them the temporary password and ask them to change it after signing in.` };
}

export async function updateUserAccess(id: string, _state: FormState, formData: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (id === me.id) return { error: "You cannot change your own role or access. Ask another administrator." };

  const role = String(formData.get("role")) as Role;
  const active = formData.get("active") === "on";
  if (!roles.includes(role)) return { error: "Choose a role." };

  const supabase = await sessionClient();
  const { data, error } = await supabase.from("profiles").update({ role, active }).eq("id", id).select("id");
  if (error || data.length === 0) return { error: "The change could not be saved. Please try again." };
  refresh();
  return { ok: "Saved." };
}

export async function setUserPassword(id: string, _state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const password = String(formData.get("password") ?? "");
  if (password.length < 10)
    return { error: "The password was not changed.", fieldErrors: { password: "Use at least 10 characters." } };

  const { error } = await adminClient().auth.admin.updateUserById(id, { password });
  if (error) return { error: "The password could not be changed. Please try again." };
  return { ok: "Password changed. Give them the new password and ask them to change it after signing in." };
}
