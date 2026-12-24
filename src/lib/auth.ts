import { redirect } from "next/navigation";
import { sessionClient } from "./supabase/server";

export type Role = "administrator" | "staff";
export type CurrentUser = { id: string; email: string; fullName: string | null; role: Role };

/** The signed-in, active staff member, or null. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await sessionClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("email, full_name, role, active")
    .eq("id", auth.user.id)
    .maybeSingle();
  if (!profile || !profile.active) return null;

  return { id: auth.user.id, email: profile.email, fullName: profile.full_name, role: profile.role };
}

export async function requireStaff(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");
  return user;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireStaff();
  if (user.role !== "administrator") redirect("/admin");
  return user;
}
