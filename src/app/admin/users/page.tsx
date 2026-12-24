import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, SelectField, SubmitButton, TextField } from "@/components/ui/action-form";
import { createUser } from "@/features/admin/user-actions";
import { AdminHeading, EmptyState, Panel, tableClass, tdClass, thClass } from "@/features/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Users" };

const roleLabel: Record<string, string> = { administrator: "Administrator", staff: "Staff" };

export default async function UsersPage() {
  const me = await requireAdmin();
  const supabase = await sessionClient();
  const { data: users, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, active")
    .order("email");

  return (
    <>
      <AdminHeading title="Users" lead="Staff who can sign in to this dashboard." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          {error || !users ? (
            <EmptyState title="Users could not be loaded" text="Reload the page to try again." />
          ) : (
            <div className="overflow-x-auto rounded-card border border-border bg-surface">
              <table className={tableClass}>
                <thead>
                  <tr>
                    <th scope="col" className={thClass}>Name</th>
                    <th scope="col" className={thClass}>Role</th>
                    <th scope="col" className={thClass}>Access</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className={tdClass}>
                        <Link href={`/admin/users/${user.id}`} className="font-bold text-primary underline underline-offset-4">
                          {user.full_name ?? user.email}
                        </Link>
                        {user.id === me.id ? <span className="text-text-muted"> (you)</span> : null}
                        <span className="block text-sm text-text-muted break-all">{user.email}</span>
                      </td>
                      <td className={tdClass}>{roleLabel[user.role]}</td>
                      <td className={tdClass}>{user.active ? "Active" : "Deactivated"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <Panel title="Add a user">
          <ActionForm action={createUser} resetOnSuccess>
            <TextField name="full_name" label="Name" required maxLength={120} autoComplete="off" />
            <TextField name="email" label="Email" type="email" inputMode="email" required autoComplete="off" />
            <SelectField name="role" label="Role" defaultValue="staff" hint="Staff handle enquiries and customers. Administrators also manage services, wording and users.">
              <option value="staff">Staff</option>
              <option value="administrator">Administrator</option>
            </SelectField>
            <TextField name="password" label="Temporary password" type="text" required minLength={10} autoComplete="off" hint="At least 10 characters. They change it after signing in." />
            <SubmitButton pendingLabel="Creating">Create account</SubmitButton>
          </ActionForm>
        </Panel>
      </div>
    </>
  );
}
