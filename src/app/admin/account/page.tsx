import type { Metadata } from "next";
import { ActionForm, SubmitButton, TextField } from "@/components/ui/action-form";
import { changePassword } from "@/features/auth/actions";
import { AdminHeading, Panel } from "@/features/admin/ui";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const user = await requireStaff();
  return (
    <>
      <AdminHeading title="My account" lead={user.email} />
      <Panel title="Change password" className="max-w-md">
        <ActionForm action={changePassword} resetOnSuccess>
          <TextField name="password" label="New password" type="password" required minLength={10} autoComplete="new-password" hint="At least 10 characters." />
          <TextField name="confirm" label="Repeat new password" type="password" required autoComplete="new-password" />
          <SubmitButton>Change password</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  );
}
