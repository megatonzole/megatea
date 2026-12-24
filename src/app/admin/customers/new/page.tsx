import type { Metadata } from "next";
import { ActionForm, SubmitButton } from "@/components/ui/action-form";
import { createCustomer } from "@/features/admin/customer-actions";
import { CustomerFormFields } from "@/features/admin/customer-form-fields";
import { AdminHeading, Panel } from "@/features/admin/ui";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "Add customer" };

export default async function NewCustomerPage() {
  await requireStaff();
  return (
    <>
      <AdminHeading title="Add customer" back={{ href: "/admin/customers", label: "Customers" }} />
      <Panel className="max-w-3xl">
        <ActionForm action={createCustomer}>
          <CustomerFormFields />
          <SubmitButton>Save customer</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  );
}
