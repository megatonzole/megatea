"use server";

import { redirect } from "next/navigation";
import type { FormState } from "@/components/ui/action-form";
import { requireStaff } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";

export async function signIn(_state: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const supabase = await sessionClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: "Email or password is incorrect." };

  const { data: profile } = await supabase.from("profiles").select("active").eq("id", data.user.id).maybeSingle();
  if (!profile?.active) {
    await supabase.auth.signOut();
    return { error: "This account is not active. Ask an administrator for access." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await sessionClient();
  await supabase.auth.signOut();
  redirect("/sign-in");
}

export async function changePassword(_state: FormState, formData: FormData): Promise<FormState> {
  await requireStaff();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const fieldErrors: Record<string, string> = {};
  if (password.length < 10) fieldErrors.password = "Use at least 10 characters.";
  if (confirm !== password) fieldErrors.confirm = "The two passwords do not match.";
  if (Object.keys(fieldErrors).length) return { error: "The password was not changed.", fieldErrors };

  const supabase = await sessionClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "The password could not be changed. Try a different password." };
  return { ok: "Password changed." };
}
