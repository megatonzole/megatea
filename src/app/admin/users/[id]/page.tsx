import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActionForm, SelectField, SubmitButton, TextField } from "@/components/ui/action-form";
import { setUserPassword, updateUserAccess } from "@/features/admin/user-actions";
import { AdminHeading, Panel } from "@/features/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "User" };

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function UserPage({ params }: PageProps<"/admin/users/[id]">) {
  const me = await requireAdmin();
  const { id } = await params;
  if (!uuid.test(id)) notFound();

  const supabase = await sessionClient();
  const { data: user } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, active")
    .eq("id", id)
    .maybeSingle();
  if (!user) notFound();
  const isMe = user.id === me.id;

  return (
    <>
      <AdminHeading title={user.full_name ?? user.email} lead={user.email} back={{ href: "/admin/users", label: "Users" }} />
      <div className="grid max-w-4xl gap-6 md:grid-cols-2">
        <Panel title="Role and access">
          {isMe ? (
            <p className="text-text-muted">
              This is your own account. Another administrator must change your role or access, so the dashboard is never
              left without an administrator.
            </p>
          ) : (
            <ActionForm action={updateUserAccess.bind(null, user.id)}>
              <SelectField name="role" label="Role" defaultValue={user.role}>
                <option value="staff">Staff</option>
                <option value="administrator">Administrator</option>
              </SelectField>
              <label className="flex min-h-11 items-center gap-3 font-bold">
                <input type="checkbox" name="active" defaultChecked={user.active} className="size-5 accent-primary" />
                Can sign in
              </label>
              <SubmitButton>Save access</SubmitButton>
            </ActionForm>
          )}
        </Panel>

        <Panel title="Set a new password">
          <ActionForm action={setUserPassword.bind(null, user.id)} resetOnSuccess>
            <TextField name="password" label="New password" type="text" required minLength={10} autoComplete="off" hint="At least 10 characters. Give it to them directly and ask them to change it." />
            <SubmitButton variant="secondary">Set password</SubmitButton>
          </ActionForm>
        </Panel>
      </div>
    </>
  );
}
